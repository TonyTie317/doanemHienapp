# Contract — Mock Data Schemas

Quy ước file & schema cho `data/mock/`. Mọi file là JSON UTF-8 không BOM, indent 2 spaces.

## Cây thư mục

```
data/mock/
├── tours.json
├── hotlines.json
├── embassies.json
├── itineraries/
│   ├── <tourId>.json
├── faq/
│   ├── KR.json
│   ├── RU.json
│   ├── TH.json
│   └── …
├── customers/
│   ├── <tourId>.json
├── suggestions/
│   ├── <tourId>.json
└── phrases/
    ├── en.json
    ├── ko.json
    └── ru.json
```

## Schemas (rút gọn từ data-model)

Mỗi schema viết dưới dạng TypeScript type — không validator runtime (giữ minimal deps); loader thực hiện validation thủ công khi đọc.

### `tours.json`

```ts
type ToursFile = Tour[];
// Tour: xem data-model.md §1
```

Yêu cầu file:

- Ít nhất 3 tour: 1 region `SEA`, 1 `EA`, 1 `EE_RU`.
- `id` unique trong file.
- `current_day_index ≤ totalDays`.

### `itineraries/<tourId>.json`

```ts
type ItineraryFile = Itinerary;       // data-model §2
```

Yêu cầu:

- `tourId` trùng tên file.
- `days.length === tour.totalDays`.
- `days[i].dayIndex === i + 1`.

### `faq/<country>.json`

```ts
type FaqFile = FaqItem[];             // data-model §3
```

Yêu cầu: ≥ 1 item/topic cho mỗi country xuất hiện trong `tours.json`.

### `customers/<tourId>.json`

```ts
type CustomersFile = CustomerProfile[];   // data-model §4
```

Yêu cầu: ≥ 5 profile/tour (theo Independent Test US3).

### `suggestions/<tourId>.json`

```ts
type SuggestionsFile = LocalSuggestion[];  // data-model §5
```

Yêu cầu: ≥ 3 suggestion/type cho `dayIndex = current_day_index`.

### `phrases/<lang>.json`

```ts
type PhrasesFile = Phrase[];              // data-model §6
```

Yêu cầu:

- `lang` ∈ `tour.destinationLanguages` cho ít nhất 1 tour.
- ≥ 50 phrase/lang (SC-007).
- Nếu `lang` không-Latin → `latin` bắt buộc trên mọi phrase.

### `hotlines.json`

```ts
type HotlinesFile = { imos: ImosHotline };
```

### `embassies.json`

```ts
type EmbassiesFile = Embassy[];          // data-model §7
```

Một country có 0 hoặc 1 embassy. Thiếu là hợp lệ (Edge case US1.3).

## Loader contract (`lib/mock-loader.ts`)

```ts
loadTours(): Promise<Tour[]>;                            // cache eager
loadHotlines(): Promise<ImosHotline>;                    // cache eager
loadEmbassies(): Promise<Embassy[]>;                     // cache eager
loadTourContext(tourId): Promise<{
  tour, itinerary, customers, suggestions, faq, embassy: Embassy | null
}>;                                                      // cache theo tourId
loadPhrases(lang): Promise<Phrase[]>;                    // cache theo lang
```

- Validate ở thời điểm load đầu tiên; lỗi schema → throw `MockDataError` với path file để debug.
- Cache là `Map<string, …>` trong module-scope. Không hết hạn (demo).

## Naming & i18n

- Country code: ISO 3166-1 alpha-2 viết hoa (`KR`, `RU`, `TH`).
- Lang code: ISO 639-1 viết thường (`en`, `ko`, `ru`, `vi`).
- Phone number giữ nguyên format hiển thị mock (có thể có space/dash); chuẩn hoá khi so khớp.
