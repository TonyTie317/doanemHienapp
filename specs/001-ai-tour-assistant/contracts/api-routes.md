# Contract — API Routes (Next.js Route Handlers)

Hai endpoint duy nhất phía server. Stateless (không session lưu server) — client gửi đủ context mỗi request.

## POST `/api/chat`

Phân loại intent + trả response cho 1 lượt người dùng.

### Request

```json
{
  "tourId": "kr-5n4d-01",
  "message": "lịch trình ngày 2",
  "identity": { "kind": "phone", "value": "0901234567" }   // optional
}
```

Rules:

- `tourId` BẮT BUỘC. Nếu thiếu → 400 với `{ "error": "TOUR_REQUIRED" }`.
- `message` BẮT BUỘC, độ dài 1..500 ký tự.
- `identity` chỉ truyền khi đã có (lazy auth); server không bao giờ ép nhập trừ khi intent yêu cầu (xem `NEED_IDENTITY` bên dưới).

### Response (200)

Discriminated union theo `kind`:

```ts
type ChatResponse =
  | { kind: "text"; text: string; outOfScope: boolean }
  | { kind: "sos"; payload: SosCardPayload; outOfScope: false }
  | { kind: "itinerary"; payload: ItineraryPayload; outOfScope: false }
  | { kind: "profile"; payload: CustomerProfile;  outOfScope: false }
  | { kind: "profile_choices"; payload: CustomerProfile[]; outOfScope: false }  // SĐT trùng
  | { kind: "suggestions"; payload: LocalSuggestion[]; outOfScope: false }
  | { kind: "translation"; payload: TranslationPayload; outOfScope: false }
  | { kind: "need_identity"; reason: "personal_lookup"; outOfScope: false }
  | { kind: "apology"; text: string; outOfScope: true };
```

`outOfScope = true` chỉ khi `kind ∈ { "apology" }` HOẶC kết quả module được chọn có `confidence < 0.4`. Theo D6/D3.

### Payload types

```ts
type SosCardPayload = {
  tour: { id: string; name: string; countryName: string };
  imos: { name: string; phone: string };
  guide: { name: string; phone: string };
  embassy: { city: string; address: string; phone: string } | null; // null nếu thiếu
};

type ItineraryPayload = {
  dayIndex: number;
  title: string;
  items: Array<{ time: string; location: string; activity: string; note?: string }>;
  meetingPoint?: { time: string; location: string };
};

type TranslationPayload = {
  sourceLang: string;       // ISO 639-1
  targetLang: string;
  sourceText: string;
  targetText: string;
  latin?: string;
  auto: boolean;            // true = fallback LLM → UI hiện badge "bản dịch tự động"
};
```

### Lỗi

| HTTP | code | Khi nào |
|------|------|---------|
| 400 | `TOUR_REQUIRED` | Thiếu `tourId` |
| 400 | `MESSAGE_INVALID` | Rỗng hoặc > 500 ký tự |
| 404 | `TOUR_NOT_FOUND` | `tourId` không có trong mock |
| 500 | `INTERNAL` | Lỗi đọc file mock |

### Behavior precedence

Server chạy intent router theo thứ tự (D3): `sos → translation → ontour → itinerary → faq`. Lượt đầu tiên vượt ngưỡng 0.4 thắng. Nếu là `ontour` personal lookup và `identity` không có → trả `kind: "need_identity"` (không tính là out-of-scope).

## POST `/api/translate`

Tách riêng để UI có thể gọi trực tiếp cho luồng dịch chuyên dụng (selector ngôn ngữ + text area).

### Request

```json
{
  "tourId": "kr-5n4d-01",
  "text": "Cho tôi một bát phở",
  "targetLang": "ko"          // optional — nếu thiếu thì server suy theo destinationLanguages[0]
}
```

### Response (200)

```json
{
  "sourceLang": "vi",
  "targetLang": "ko",
  "sourceText": "Cho tôi một bát phở",
  "targetText": "포 한 그릇 주세요",
  "latin": "Pho han geureut juseyo",
  "auto": false
}
```

`auto = true` nghĩa là kết quả đến từ LLM fallback; UI MUST hiển thị badge "bản dịch tự động" (FR-009b).

### Lỗi

| HTTP | code | Khi nào |
|------|------|---------|
| 400 | `TEXT_REQUIRED` | thiếu text hoặc > 500 ký tự |
| 404 | `LANG_UNSUPPORTED` | không có phrase file và không có LLM env |
| 502 | `LLM_FAILED` | LLM trả lỗi → UI hiện "Chưa có kết quả dịch tự động" |

## Versioning

Endpoint không version (demo). Mọi thay đổi breaking phải cập nhật file này trong cùng PR với code.
