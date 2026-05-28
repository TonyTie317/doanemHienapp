# Phase 1 — Data Model

Toàn bộ entity dưới đây sống dưới dạng JSON tĩnh trong `data/mock/`. Không có quan hệ qua DB — quan hệ được biểu diễn bằng id tham chiếu giữa các file. Trường có dấu `?` là optional.

## 1. Tour

File: `data/mock/tours.json` — mảng các tour.

| Field | Type | Notes |
|-------|------|-------|
| `id` | string (slug) | VD `kr-5n4d-01`. Khoá chính. |
| `name` | string | "Hàn Quốc 5N4Đ" |
| `country` | string | "KR", "RU", "TH", … (ISO-3166 alpha-2) |
| `countryName` | string | Tên VN: "Hàn Quốc" |
| `region` | enum | `SEA` \| `EA` \| `EE_RU` |
| `startDate` | ISO date | Chỉ để hiển thị, không dùng cho logic thời gian |
| `totalDays` | int ≥ 1 | |
| `current_day_index` | int 1..totalDays | Nguồn duy nhất cho "ngày hôm nay" của tour (FR-003) |
| `destinationLanguages` | string[] | VD `["ko", "en"]` |
| `guide` | `{ name: string, phone: string }` | HDV đoàn |
| `hotelOfDay` | record<dayIndex, `{ name, address }`> | Khách sạn theo ngày |

Validation:

- `current_day_index ≤ totalDays`.
- Mỗi `destinationLanguages[i]` phải có file phrase tương ứng `data/mock/phrases/<lang>.json`.
- Có ít nhất một tour cho mỗi region.

## 2. Itinerary

File: `data/mock/itineraries/<tourId>.json`.

```ts
type Itinerary = {
  tourId: string;
  days: Array<{
    dayIndex: number;            // 1..totalDays
    title: string;               // "Ngày 2 — Seoul nội đô"
    items: Array<{
      time: string;              // "07:30"
      location: string;
      activity: string;
      note?: string;
    }>;
    meetingPoint?: { time: string; location: string };
  }>;
};
```

State transitions: không có — `current_day_index` được mock cố định, không tự động tăng.

## 3. Knowledge Item (FAQ)

File: `data/mock/faq/<country>.json`.

```ts
type FaqItem = {
  id: string;                    // "kr-visa-basic"
  country: string;               // alpha-2
  topic: "visa" | "luggage" | "weather" | "currency" | "culture" | "other";
  keywords: string[];            // matchers, đã normalize bỏ dấu, lowercase
  question: string;              // mẫu câu hỏi (hiển thị nếu cần)
  answer: string;                // markdown ngắn
  seasonal?: { season: "spring"|"summer"|"autumn"|"winter"; tempRange: string }; // dùng cho thời tiết mô phỏng
};
```

Validation: ít nhất 1 item cho mỗi topic ở mỗi country tour mẫu sử dụng.

## 4. Customer Profile

File: `data/mock/customers/<tourId>.json`.

```ts
type CustomerProfile = {
  id: string;                    // "C001"
  tourId: string;
  fullName: string;              // "NGUYEN VAN A"
  phone: string;                 // E.164 hoặc local "0901234567"
  roomNumber?: string;           // "502"
  busPlate?: string;             // "50A-12345"
  guideName: string;
  guidePhone: string;
};
```

Validation:

- `phone` unique trong cùng `tourId`; nhưng có thể trùng giữa 2 thành viên gia đình → khi xảy ra, intent router trả về list để user chọn (Edge case spec).
- Không bao giờ serialize ra client trừ khi lookup khớp (FR-006).

## 5. Local Suggestion

File: `data/mock/suggestions/<tourId>.json`.

```ts
type LocalSuggestion = {
  id: string;
  tourId: string;
  type: "food" | "shopping" | "pharmacy";
  name: string;
  address: string;
  nearHotelOfDay: number;        // dayIndex liên kết tới hotelOfDay của tour
  distanceMeters: number;        // khoảng cách ước lượng
  note?: string;
};
```

Validation: mỗi tour có ≥ 3 suggestion mỗi loại quanh khách sạn của `current_day_index`.

## 6. Phrase

File: `data/mock/phrases/<lang>.json` (lang = `en`, `ko`, `ru`, …).

```ts
type Phrase = {
  id: string;
  category: "shopping" | "directions" | "food" | "medical" | "general";
  vi: string;                    // câu tiếng Việt
  target: string;                // câu ngôn ngữ đích
  latin?: string;                // phiên âm Latin (BẮT BUỘC nếu lang dùng chữ phi-Latin)
  normalizedVi: string;          // viết thường, bỏ dấu, dùng để khớp
};
```

Validation:

- Nếu `lang ∈ {ko, ru, ja, zh, …}` → `latin` MUST có (FR-009).
- ≥ 50 phrase mỗi ngôn ngữ trong demo (SC-007).

## 7. Emergency Contact

Tách 2 file vì lifecycle khác nhau:

- `data/mock/hotlines.json` — hotline IMOS DH Group (1 record toàn cục).

```ts
type ImosHotline = { name: "IMOS DH Group"; phone: string; note?: string };
```

- `data/mock/embassies.json` — danh bạ Đại sứ quán theo quốc gia.

```ts
type Embassy = {
  country: string;               // alpha-2
  city: string;
  address: string;
  phone: string;
};
```

Validation: Có hoặc không có embassy đều hợp lệ — Edge case spec yêu cầu fallback message khi thiếu.

## 8. Chat Session (client-only, không persist server)

```ts
type ChatSession = {
  tourId: string;                // BẮT BUỘC sau khi chọn tour
  currentDayIndex: number;       // copy từ tour, không tự tăng
  identity?: { kind: "phone" | "code"; value: string }; // lazy auth
  outOfScopeStreak: number;      // 0..3, reset khi có câu thành công
  messages: Array<{
    id: string;
    role: "user" | "assistant" | "system";
    kind: "text" | "sos" | "itinerary" | "profile" | "suggestions" | "translation" | "handoff";
    payload: unknown;            // typed theo `kind`
    createdAt: number;           // Date.now()
  }>;
};
```

Lưu ở `sessionStorage` dưới key `imos-chat:<tourId>`. Một tab có thể chạy nhiều phiên (mỗi tour 1 phiên).

## Quan hệ tổng quát

```
Tour 1───* Itinerary.days
Tour 1───* CustomerProfile      (qua tourId)
Tour 1───* LocalSuggestion      (qua tourId)
Tour 1───* hotelOfDay[dayIndex]
Country 1───* FaqItem
Country 1───0..1 Embassy
Lang 1───* Phrase
ChatSession 1───1 Tour
ChatSession 0..1───1 CustomerProfile (khi identity được nhập)
```
