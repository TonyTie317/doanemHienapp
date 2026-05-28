# Contract — Intent Router

Logic tập trung của `modules/router/index.ts`. Pure function: `(input) => ChatResponse`.

## Input

```ts
type RouterInput = {
  tourId: string;
  message: string;                    // đã trim
  identity?: { kind: "phone" | "code"; value: string };
  // Server đã preload tour + itinerary + customers + suggestions + faq country tương ứng.
  ctx: {
    tour: Tour;
    itinerary: Itinerary;
    customers: CustomerProfile[];
    suggestions: LocalSuggestion[];
    faq: FaqItem[];
    embassy: Embassy | null;
    imos: ImosHotline;
  };
};
```

## Thứ tự ưu tiên & matcher

Mỗi module trả `{ matched: boolean; confidence: number; build(): ChatResponse }`.

### 1. SOS

- Match khi `message` (đã normalize) khớp một trong: `/^\/?sos\b/`, chứa từ `khẩn cấp`, `emergency`. Hoặc khi flag `forceSos: true` (UI click button) — UI sẽ chuyển message thành `/sos`.
- `confidence = 1.0` khi match.
- `build()` → `{ kind: "sos", payload: SosCardPayload, outOfScope: false }`.

### 2. Translation

- Match khi:
  - Có prefix `dịch sang <lang>:` hoặc `dịch:` (target = tour.destinationLanguages[0]).
  - HOẶC text chứa nhiều ký tự ngoài bảng Latin/VN → mặc định dịch về `vi`.
- Quy trình:
  1. Normalize source text → tra phrase book theo `(normalizedVi, lang)`. Nếu Levenshtein ratio ≥ 0.8 → `auto = false`, confidence = 0.95.
  2. Không khớp → gọi `translateWithLLM()` (nếu env có). Confidence = 0.7, `auto = true`.
  3. Không có env → confidence = 0.3 (out-of-scope), build apology kèm gợi ý phrase gần nhất.
- `build()` → `{ kind: "translation", payload, outOfScope: confidence < 0.4 }`.

### 3. On-tour personal lookup

- Match khi message khớp regex `(tra cứu|lookup|thông tin)\s*(?<id>0\d{9,10}|[A-Z0-9-]{4,})` HOẶC chứa cụm `số phòng`, `biển số`, `hdv của tôi`.
- Nếu match nhưng `identity` không có → `build()` trả `kind: "need_identity"` (không out-of-scope, không tăng counter).
- Khớp identity với `customers`:
  - 1 record → `kind: "profile"`.
  - >1 record → `kind: "profile_choices"`.
  - 0 record → text "Không tìm thấy thông tin — vui lòng kiểm tra lại số điện thoại hoặc liên hệ HDV", `outOfScope: false` (đây là thông báo hợp lệ, không tính handoff).
- Confidence = 0.9 khi pattern match.

### 4. Itinerary

- Match khi normalize chứa: `lịch trình`, `ngày \d+`, `mấy giờ`, `tập trung`, `khách sạn`, `hôm nay`, `ngày mai`, `tối nay`.
- `resolveRelativeDay()` (D7) → `dayIndex`.
- Confidence:
  - Khớp `ngày N` cụ thể với N hợp lệ → 0.95.
  - Khớp từ tương đối → 0.85.
  - Chỉ có keyword `khách sạn`/`tập trung` không kèm ngày → 0.6, dùng `current_day_index`.
- `build()` → `kind: "itinerary"`.

### 5. FAQ

- Tokenize message + bỏ stopword tiếng Việt (`là`, `gì`, `cho`, `tôi`, …).
- Với mỗi `FaqItem` cùng country, tính overlap = |query_tokens ∩ item.keywords| / |query_tokens|.
- Confidence = overlap; chọn item có overlap cao nhất.
- Trường hợp đặc biệt: nếu topic = `weather`, chèn vào answer dữ liệu `seasonal` theo `current_day_index` (tính season từ startDate + dayIndex của tour — vẫn không dùng `new Date()`, mà dùng `startDate` field trong mock).
- `build()` → `kind: "text"`, `outOfScope = confidence < 0.4`.

### 6. Default / apology

Khi không module nào > 0.4:

```ts
{ kind: "apology", text: "Mình chưa có thông tin cho câu hỏi này — bạn có thể hỏi cách khác hoặc liên hệ HDV.", outOfScope: true }
```

## Out-of-scope counter (chú thích lại từ D6)

Counter sống ở **client**. Server chỉ set `outOfScope` boolean. Khi client thấy counter chạm 3:

```ts
{ kind: "handoff", payload: { hotline: ctx.imos.phone }, outOfScope: false }
```

được render thay cho bubble thường, sau đó counter reset về 0.

## Performance budget

- SOS: client-side build (không gọi API) → < 200 ms.
- Itinerary/FAQ/On-tour: < 1.5 s (đọc JSON + match in-memory).
- Translation phrase-book: < 1.5 s.
- Translation LLM fallback: < 4 s; UI MUST hiển thị loading state.

## Quy tắc bất biến

- KHÔNG bao giờ trả về `CustomerProfile` nếu identity không khớp (FR-006).
- KHÔNG bao giờ đọc `new Date()` cho logic "hôm nay/ngày mai" — luôn qua `current_day_index` (FR-003).
- LLM fallback luôn `auto: true`; UI MUST tôn trọng flag (FR-009b).
