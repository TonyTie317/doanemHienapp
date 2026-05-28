---
description: "Task list for AI tour assistant feature"
---

# Tasks: Trợ lý ảo AI cho tour outbound IMOS DH Group

**Input**: Design documents from `/specs/001-ai-tour-assistant/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: KHÔNG — Hiến pháp V (No Testing, NON-NEGOTIABLE). Verification thực hiện thủ công theo `quickstart.md`.

**Organization**: Tasks được tổ chức theo user story (US1–US5) để mỗi story có thể được build và verify thủ công độc lập.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Có thể chạy song song (file khác nhau, không phụ thuộc lẫn nhau)
- **[Story]**: Gắn vào user story tương ứng (US1..US5)
- Mỗi task nêu rõ file path tuyệt đối tương đối repo root

## Path Conventions

Single Next.js App Router project (theo plan.md §Project Structure):

- UI routes/handlers: `app/`
- Components: `components/`
- Business logic modules: `modules/`
- Shared helpers: `lib/`
- Mock JSON: `data/mock/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Khởi tạo dự án Next.js + Tailwind, cấu trúc thư mục, env.

- [X] T001 Khởi tạo Next.js 14+ App Router + TypeScript 5 + Node 20 tại repo root: tạo `package.json` (scripts: `dev`, `build`, `start`, `lint`), `tsconfig.json` (strict mode), `next.config.mjs`, `.gitignore` (node_modules, .next, .env.local)
- [X] T002 Cài Tailwind CSS: tạo `tailwind.config.ts` (content paths `app/**/*.{ts,tsx}`, `components/**/*.{ts,tsx}`), `postcss.config.mjs`, `app/globals.css` (base + utilities), import vào `app/layout.tsx`
- [X] T003 [P] Tạo `.env.example` với key `ANTHROPIC_API_KEY=` (optional, comment chỉ rõ chỉ cần khi muốn bật LLM fallback dịch)
- [X] T004 [P] Tạo cấu trúc thư mục rỗng theo plan.md: `app/api/chat/`, `app/api/translate/`, `app/chat/`, `components/{chat,cards,tour}/`, `modules/{faq,ontour,translation,sos,handoff,router}/`, `lib/`, `data/mock/{itineraries,faq,customers,suggestions,phrases}/`, `public/`
- [X] T005 [P] Tạo `app/layout.tsx` với root layout (html lang="vi", font system, viewport meta mobile-first, import `globals.css`)

**Checkpoint**: `npm run dev` chạy được trang mặc định Next.js.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Mock data schemas, loader, intent helpers, session state — bắt buộc xong trước khi build bất kỳ user story nào.

**⚠️ CRITICAL**: Mọi user story đều consume các module này.

### Mock data seeds (tối thiểu để mọi story chạy được)

- [X] T006 [P] Tạo `data/mock/tours.json` với ≥ 3 tour (1 SEA ví dụ `th-4n3d-01`, 1 EA `kr-5n4d-01`, 1 EE_RU `ru-8n7d-01`) đúng schema Tour ở `specs/001-ai-tour-assistant/data-model.md` §1 (gồm `current_day_index`, `guide`, `hotelOfDay`)
- [X] T007 [P] Tạo `data/mock/hotlines.json` chứa hotline IMOS DH Group (`{ imos: { name, phone, note? } }`)
- [X] T008 [P] Tạo `data/mock/embassies.json` chứa Đại sứ quán VN tại KR, RU (TH có thể bỏ để verify edge case US1.3)
- [X] T009 [P] Tạo `data/mock/itineraries/kr-5n4d-01.json`, `data/mock/itineraries/ru-8n7d-01.json`, `data/mock/itineraries/th-4n3d-01.json` (mỗi file đủ `days.length === totalDays`, có `meetingPoint`)
- [X] T010 [P] Tạo `data/mock/customers/kr-5n4d-01.json`, `data/mock/customers/ru-8n7d-01.json`, `data/mock/customers/th-4n3d-01.json` (≥ 5 profile/tour; thêm 1 cặp trùng SĐT trong KR để verify US3.3)
- [X] T011 [P] Tạo `data/mock/suggestions/kr-5n4d-01.json`, `data/mock/suggestions/ru-8n7d-01.json`, `data/mock/suggestions/th-4n3d-01.json` (≥ 3 mỗi loại food/shopping/pharmacy quanh `hotelOfDay[current_day_index]`)
- [X] T012 [P] Tạo `data/mock/faq/KR.json`, `data/mock/faq/RU.json`, `data/mock/faq/TH.json` (≥ 1 item / topic: visa, luggage, weather, currency, culture; topic weather có `seasonal`)
- [X] T013 [P] Tạo `data/mock/phrases/en.json` (≥ 50 phrase, `latin` để trống — Latin script)
- [X] T014 [P] Tạo `data/mock/phrases/ko.json` (≥ 50 phrase, `latin` BẮT BUỘC)
- [X] T015 [P] Tạo `data/mock/phrases/ru.json` (≥ 50 phrase, `latin` BẮT BUỘC)

### Shared lib

- [X] T016 Định nghĩa TypeScript types chung trong `lib/types.ts` (Tour, Itinerary, FaqItem, CustomerProfile, LocalSuggestion, Phrase, ImosHotline, Embassy, ChatSession, ChatResponse, RouterInput — sao chép từ data-model.md & contracts/)
- [X] T017 Implement `lib/mock-loader.ts` với các function `loadTours()`, `loadHotlines()`, `loadEmbassies()`, `loadTourContext(tourId)`, `loadPhrases(lang)` đọc bằng `fs/promises`, cache `Map`, throw `MockDataError` khi validate fail (theo contracts/mock-data-schemas.md §Loader contract)
- [X] T018 [P] Implement `lib/intent.ts` chứa: `normalizeVi(text)` (lowercase + bỏ dấu), `tokenize(text)`, `STOPWORDS_VI`, `overlapScore(queryTokens, keywords)`, `containsAny(text, patterns)`
- [X] T019 [P] Implement `lib/i18n.ts` chứa `resolveRelativeDay(text, currentDayIndex, totalDays)` (map `hôm nay`, `ngày mai`, `tối nay`, `ngày N` → dayIndex), `seasonFromStartDate(startDate, dayIndex)` (tính season offset thuần không dùng `new Date()` cho tour-day)
- [X] T020 [P] Implement `lib/session.ts` (client-side helpers): `loadSession(tourId)`, `saveSession(session)`, `appendMessage(session, msg)`, `resetOutOfScope(session)`, `incOutOfScope(session)` — dùng `sessionStorage` key `imos-chat:<tourId>`

**Checkpoint**: Mock data tải được, loader cache OK, lib helpers compile.

---

## Phase 3: User Story 1 - SOS khẩn cấp (Priority: P1) 🎯 MVP

**Goal**: Khi du khách gõ `/sos` hoặc bấm nút Khẩn cấp, hiển thị thẻ thông tin cứu hộ (IMOS hotline, HDV, Đại sứ quán VN) trong ≤ 2 giây.

**Independent Test**: Mở chat tour Nga, gõ `/sos` → thấy đủ 3 nhóm thông tin liên lạc trong < 2s; chọn tour không có embassy → vẫn trả IMOS + HDV + thông báo thiếu (xem quickstart §A).

### UI/UX gate (Hiến pháp II)

- [X] T021 [US1] Chạy skill `ui-ux-pro-max` (action: design) cho 2 view: TourPicker landing page + SosCard component. Lưu kết quả vào ghi chú PR/commit message.

### Implementation for User Story 1

- [X] T022 [P] [US1] Implement `modules/sos/index.ts` export `buildSosPayload(ctx)` → `SosCardPayload` (đọc tour + guide từ ctx.tour, imos từ ctx.imos, embassy từ ctx.embassy — null nếu thiếu) theo contracts/intent-router.md §1
- [X] T023 [P] [US1] Implement `components/cards/SosCard.tsx`: render IMOS / HDV / Embassy block, mỗi số có nút "Gọi ngay" (`<a href="tel:…">`) ≥ 44 px; xử lý case `embassy === null` hiển thị thông báo "Chưa có dữ liệu Đại sứ quán…"
- [X] T024 [P] [US1] Implement `components/chat/SosButton.tsx`: nút Khẩn cấp đỏ nổi bật trong thanh công cụ chat (min 44 px), `onClick` → callback gửi message `/sos`
- [X] T025 [P] [US1] Implement `components/tour/TourPicker.tsx`: list các tour từ `/api/tours` hoặc client-side fetch `data/mock/tours.json`, mobile-first card layout
- [X] T026 [US1] Implement `app/page.tsx` (landing): hiển thị `TourPicker`, sau khi chọn tour → `router.push('/chat?tourId=…')`
- [X] T027 [US1] Implement `app/chat/page.tsx` chat shell tối thiểu: đọc `tourId` từ searchParam, render header (tên tour, country), khung message list rỗng, composer + SosButton (đầy đủ tương tác SOS — chưa cần FAQ/etc.)
- [X] T028 [US1] Implement `components/chat/ChatShell.tsx`, `MessageList.tsx`, `MessageBubble.tsx`, `Composer.tsx` cơ bản (text + system messages); `MessageBubble` route theo `kind === 'sos'` → render `SosCard`
- [X] T029 [US1] Implement client-side fast-path SOS trong `components/chat/ChatShell.tsx`: khi user gõ `/sos` hoặc bấm SosButton → gọi local `buildSosPayload` qua loader đã cache (KHÔNG đi `/api/chat`) → append message kind `sos` (đáp ứng D8, SC-002 < 2s)
- [X] T030 [US1] Verify thủ công theo quickstart.md §A (3 tour × 2 cách kích hoạt + edge case không embassy); kiểm tra latency < 2s trong DevTools

**Checkpoint**: User Story 1 (SOS) hoạt động đầy đủ và verify được độc lập.

---

## Phase 4: User Story 2 - FAQ & Lịch trình (Priority: P1)

**Goal**: Trả lời câu hỏi visa/hành lý/thời tiết/tiền tệ/văn hóa + truy vấn lịch trình ("lịch trình ngày 2", "mấy giờ tập trung sáng mai") dựa trên mock data của tour hiện tại, hỗ trợ truy vấn tương đối qua `current_day_index`.

**Independent Test**: Tour KR, 10 câu hỏi mẫu trộn FAQ + itinerary, ≥ 95% trả đúng đoạn nội dung (xem quickstart §B).

### UI/UX gate

- [X] T031 [US2] Chạy skill `ui-ux-pro-max` (action: design) cho `ItineraryCard` và FAQ text bubble layout

### Implementation for User Story 2

- [X] T032 [P] [US2] Implement `modules/faq/index.ts`: export `matchFaq(message, ctx) => { matched, confidence, build() }` — tokenize message, tính overlap với `FaqItem.keywords`, chọn item max; nếu topic = `weather` inject seasonal data (theo contracts/intent-router.md §5)
- [X] T033 [P] [US2] Implement `modules/faq/itinerary.ts` (hoặc tách thành `modules/itinerary/index.ts`): export `matchItinerary(message, ctx)` — phát hiện keyword `lịch trình|ngày \d+|mấy giờ|tập trung|khách sạn|hôm nay|ngày mai|tối nay`, dùng `lib/i18n.ts#resolveRelativeDay`, trả `ItineraryPayload` (theo contracts §4)
- [X] T034 [US2] Implement `modules/router/index.ts` (lần đầu): pure function gọi tuần tự `sos → translation (stub trả matched:false) → ontour (stub) → itinerary → faq → default apology`, chọn module đầu tiên `confidence >= 0.4`, trả `ChatResponse` đúng contracts/api-routes.md
- [X] T035 [US2] Implement `app/api/chat/route.ts` POST handler: validate body (TOUR_REQUIRED, MESSAGE_INVALID 1..500), `loadTourContext(tourId)` (404 TOUR_NOT_FOUND), gọi router, trả JSON; bắt lỗi → 500 INTERNAL
- [X] T036 [P] [US2] Implement `components/cards/ItineraryCard.tsx`: hiển thị `title`, `meetingPoint` (nếu có), list `items` (time | location | activity | note) — mobile-first
- [X] T037 [US2] Wire ChatShell composer: khi user submit message thường (không phải `/sos`) → POST `/api/chat`, append response message; `kind === 'itinerary'` render `ItineraryCard`, `kind === 'text'` / `apology` render bubble text
- [X] T038 [US2] Verify thủ công theo quickstart.md §B (4 kịch bản trên tour KR `current_day_index=2`)

**Checkpoint**: US1 + US2 cùng hoạt động độc lập; MVP có thể demo.

---

## Phase 5: User Story 3 - On-tour personal lookup & gợi ý bản địa (Priority: P2)

**Goal**: Lazy auth — khi user yêu cầu tra cứu cá nhân (số phòng/biển số/HDV) bằng SĐT hoặc mã định danh, modal nhập identity hiện ra, sau đó trả profile. Gợi ý 3–5 địa điểm bản địa quanh khách sạn hiện tại.

**Independent Test**: 5 hồ sơ mock; tra đúng/sai/trùng SĐT đều xử lý theo spec; "Quán ăn Việt gần khách sạn" trả 3–5 gợi ý (xem quickstart §C).

### UI/UX gate

- [X] T039 [US3] Chạy skill `ui-ux-pro-max` (action: design) cho `CustomerProfileCard`, `SuggestionList`, `IdentityPrompt` modal

### Implementation for User Story 3

- [X] T040 [P] [US3] Implement `modules/ontour/index.ts` export `matchOntour(message, identity, ctx)`:
  - Regex `(tra cứu|lookup|thông tin)\s*(?<id>0\d{9,10}|[A-Z0-9-]{4,})` + keyword `số phòng|biển số|hdv của tôi` → personal lookup branch
  - Keyword `quán ăn|gợi ý|mua sắm|hiệu thuốc|gần khách sạn` → suggestion branch
  - Personal branch: identity thiếu → `kind: "need_identity"`; có identity → match `customers` (1 / >1 / 0 → profile | profile_choices | text not-found)
  - Suggestion branch: lọc `suggestions` theo `nearHotelOfDay === current_day_index`, slice 5
- [X] T041 [US3] Cập nhật `modules/router/index.ts`: thay stub `ontour` bằng `matchOntour`, đảm bảo precedence `sos → translation(stub) → ontour → itinerary → faq`
- [X] T042 [P] [US3] Implement `components/cards/CustomerProfileCard.tsx`: hiển thị fullName, phone, roomNumber, busPlate, guide; trường thiếu hiển thị "—" thay vì bịa
- [X] T043 [P] [US3] Implement `components/cards/SuggestionList.tsx`: render list 3–5 item (name, type icon, address, distance)
- [X] T044 [P] [US3] Implement `components/tour/IdentityPrompt.tsx`: modal nhập phone hoặc mã định danh; submit → callback re-gọi `/api/chat` với `identity` field
- [X] T045 [US3] Wire `ChatShell` xử lý `kind === 'need_identity'` → mở `IdentityPrompt`; sau khi user nhập → lưu vào session state + retry message gốc; `kind === 'profile_choices'` render danh sách button chọn fullName, click → resend với identity cụ thể
- [X] T046 [US3] Verify thủ công theo quickstart.md §C (4 kịch bản: hợp lệ / không tồn tại / trùng SĐT / suggestions)

**Checkpoint**: US1 + US2 + US3 hoạt động độc lập.

---

## Phase 6: User Story 4 - Translation hybrid (Priority: P2)

**Goal**: Dịch hội thoại Việt ↔ ngôn ngữ điểm đến (en/ko/ru). Ưu tiên phrase-book mock; fallback LLM (nếu env có) với badge "bản dịch tự động"; tự nhận diện source language.

**Independent Test**: 20 câu mẫu (10 Việt→đích, 10 đích→Việt) trả đúng + đúng badge auto/không-auto (xem quickstart §D).

### UI/UX gate

- [X] T047 [US4] Chạy skill `ui-ux-pro-max` (action: design) cho `TranslationCard` với badge "bản dịch tự động"

### Implementation for User Story 4

- [X] T048 [P] [US4] Implement `modules/translation/phrasebook.ts`: `lookupPhrase(normalizedVi, lang) → Phrase | null` dùng Levenshtein ratio ≥ 0.8 (viết Levenshtein < 30 dòng trong cùng file, không thêm dep)
- [X] T049 [P] [US4] Implement `modules/translation/llm.ts`: `translateWithLLM({ text, targetLang })` dùng `fetch` HTTP trực tiếp tới Anthropic API endpoint (claude-haiku-4-5) nếu `process.env.ANTHROPIC_API_KEY`; thiếu env → throw `LLM_DISABLED`; lỗi API → throw `LLM_FAILED`
- [X] T050 [US4] Implement `modules/translation/index.ts` export `matchTranslation(message, ctx)`:
  - Detect prefix `dịch sang <lang>:` / `dịch:` hoặc text chứa nhiều ký tự ngoài Latin/VN → set `sourceLang`/`targetLang`
  - Thử `lookupPhrase` → `auto:false, confidence:0.95`
  - Không khớp → `translateWithLLM` → `auto:true, confidence:0.7`
  - Thiếu env / LLM lỗi → `confidence:0.3`, build apology "Chưa có kết quả dịch tự động — vui lòng dùng phrase mẫu" (vẫn outOfScope:true cho counter handoff)
- [X] T051 [US4] Implement `app/api/translate/route.ts` POST handler: body `{ tourId, text, targetLang? }`, mặc định `targetLang = tour.destinationLanguages[0]`; lỗi → `TEXT_REQUIRED` 400 / `LANG_UNSUPPORTED` 404 / `LLM_FAILED` 502
- [X] T052 [US4] Cập nhật `modules/router/index.ts`: thay stub `translation` bằng `matchTranslation`; giữ precedence theo D3
- [X] T053 [P] [US4] Implement `components/cards/TranslationCard.tsx`: hiển thị sourceText / targetText / latin (nếu có) + badge "bản dịch tự động" khi `auto === true`
- [X] T054 [US4] Wire ChatShell xử lý `kind === 'translation'` → render `TranslationCard`
- [X] T055 [US4] Verify thủ công theo quickstart.md §D (4 kịch bản, bật và tắt env LLM)

**Checkpoint**: US1–US4 cùng hoạt động độc lập.

---

## Phase 7: User Story 5 - Human handoff khi out-of-scope (Priority: P2)

**Goal**: Sau 3 câu out-of-scope liên tiếp, hiển thị banner chuyển hướng kèm hotline; câu thành công reset counter.

**Independent Test**: 3 câu vô lý liên tiếp → lượt 3 ra banner; câu thành công tiếp theo reset counter (xem quickstart §E).

### UI/UX gate

- [X] T056 [US5] Chạy skill `ui-ux-pro-max` (action: design) cho `HandoffBanner` (style cảnh báo, hiển thị hotline IMOS)

### Implementation for User Story 5

- [X] T057 [P] [US5] Implement `modules/handoff/index.ts` export `shouldHandoff(streak)` và `buildHandoff(imosHotline) → { kind: "handoff", payload: { hotline } }`
- [X] T058 [P] [US5] Implement `components/cards/HandoffBanner.tsx`: banner nổi bật với câu "Yêu cầu của bạn đang được chuyển đến điều hành viên trực tour, vui lòng liên hệ hotline …", nút Gọi ngay ≥ 44px
- [X] T059 [US5] Cập nhật `components/chat/ChatShell.tsx` quản lý counter: sau mỗi response từ `/api/chat`, nếu `outOfScope === true` → `incOutOfScope`, nếu `false` → `resetOutOfScope`; khi `streak === 3` → render `HandoffBanner` thay vì bubble thường, sau đó reset counter về 0 (theo D6)
- [X] T060 [US5] Verify thủ công theo quickstart.md §E (3 câu vô lý + câu hợp lệ reset)

**Checkpoint**: Toàn bộ 5 user stories hoạt động độc lập.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Hoàn thiện responsive, performance, cleanup.

- [X] T061 [P] Responsive verification theo quickstart.md §3: kiểm 320 / 768 / 1280 px cho mọi view (TourPicker, ChatShell, SosCard, ItineraryCard, CustomerProfileCard, SuggestionList, TranslationCard, HandoffBanner, IdentityPrompt). Fix overflow, đảm bảo touch target ≥ 44 px ở mọi nút
- [X] T062 [P] UI/UX final review: chạy skill `ui-ux-pro-max` (action: review) trên `components/` tổng thể; loại bỏ inline style ad-hoc, thống nhất Tailwind tokens
- [X] T063 Performance check: SOS ≤ 2s (đo bằng DevTools Performance), FAQ/itinerary ≤ 1.5s, translation LLM ≤ 4s với loading state hiển thị
- [X] T064 [P] Bổ sung loading skeletons cho `/api/chat` và `/api/translate` (composer disable khi pending, spinner inline)
- [X] T065 [P] Cleanup: xoá console.log debug, đảm bảo 0 lỗi đỏ trong console + Next.js terminal
- [X] T066 Chạy lại đầy đủ `quickstart.md` §2 (A–E) + §3 + §4; đánh dấu pass-fail trong PR description

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Không phụ thuộc gì — bắt đầu ngay
- **Foundational (Phase 2)**: Phụ thuộc Phase 1; BLOCKS mọi user story
- **User Stories (Phase 3–7)**: Đều phụ thuộc Phase 2; sau đó có thể chạy song song nếu nhiều dev
- **Polish (Phase 8)**: Phụ thuộc tất cả user stories cần demo

### User Story Dependencies

- **US1 (P1) SOS**: Sau Phase 2 — độc lập hoàn toàn (client-side fast path, không cần `/api/chat`)
- **US2 (P1) FAQ/Itinerary**: Sau Phase 2 — tạo `/api/chat` + router skeleton (US3/4 sẽ extend router)
- **US3 (P2) On-tour**: Sau Phase 2 + US2 router skeleton (T034) — extend router với matchOntour
- **US4 (P2) Translation**: Sau Phase 2 + US2 router skeleton — extend router + thêm `/api/translate`
- **US5 (P2) Handoff**: Sau Phase 2 + bất kỳ user story tạo ra `outOfScope` (US2+) — chỉ là client logic

### Within Each User Story

- UI/UX design gate (`ui-ux-pro-max`) TRƯỚC khi viết component
- Module (logic) trước route handler/UI consume
- Components song song với module, hợp nhất ở task wiring ChatShell
- Verify thủ công cuối phase

### Parallel Opportunities

- T003, T004, T005 (setup) song song
- T006–T015 (mock data seeds) song song hoàn toàn — file khác nhau
- T018, T019, T020 (lib helpers) song song
- Trong mỗi US, các component file độc lập song song (vd T022/T023/T024/T025 cho US1; T042/T043/T044 cho US3; T048/T049/T053 cho US4)
- Sau khi Phase 2 xong: dev team có thể chia US2, US3, US4, US5 chạy song song (US5 chỉ phụ thuộc client logic — gần như độc lập)

---

## Parallel Example: User Story 1

```text
# Sau khi T021 (UI/UX design) xong, launch song song:
Task: T022 modules/sos/index.ts
Task: T023 components/cards/SosCard.tsx
Task: T024 components/chat/SosButton.tsx
Task: T025 components/tour/TourPicker.tsx
# T026–T029 phụ thuộc các task trên, chạy tuần tự
```

## Parallel Example: Phase 2 Mock Data

```text
# T006–T015 đều ghi file khác nhau, an toàn song song:
Task: T006 data/mock/tours.json
Task: T007 data/mock/hotlines.json
Task: T008 data/mock/embassies.json
Task: T009 data/mock/itineraries/*.json
Task: T010 data/mock/customers/*.json
Task: T011 data/mock/suggestions/*.json
Task: T012 data/mock/faq/*.json
Task: T013 data/mock/phrases/en.json
Task: T014 data/mock/phrases/ko.json
Task: T015 data/mock/phrases/ru.json
```

---

## Implementation Strategy

### MVP First (US1 + US2)

Cả hai đều P1 — đại diện cho 2 giá trị cốt lõi (an toàn + giảm tải FAQ).

1. Phase 1: Setup
2. Phase 2: Foundational (mock seeds + loader + lib helpers)
3. Phase 3: US1 (SOS) — STOP & VALIDATE theo quickstart §A
4. Phase 4: US2 (FAQ/Itinerary) — STOP & VALIDATE theo quickstart §B
5. Demo MVP

### Incremental Delivery

1. MVP (US1 + US2) → demo lần 1
2. + US3 (On-tour) → demo lần 2
3. + US4 (Translation) → demo lần 3
4. + US5 (Handoff) → demo cuối
5. Phase 8 Polish → đánh giá đồ án

### Parallel Team Strategy

Sau Phase 2:

- Dev A: US1 → US5 (client logic counter)
- Dev B: US2 → US3 (chia sẻ router)
- Dev C: US4 (translation tách module + endpoint riêng)

---

## Notes

- [P] = file khác nhau, không phụ thuộc
- KHÔNG có task test (Hiến pháp V) — verification là quickstart.md
- Mỗi user story độc lập verify được theo §Independent Test trong spec
- Commit theo logical group (vd: 1 commit / 1 user story phase)
- UI/UX design gate (`ui-ux-pro-max`) là bắt buộc theo Hiến pháp II — không skip
- Touch target ≥ 44 px, không hover-only — kiểm ở Phase 8
- LLM fallback phải gắn `auto: true` + badge UI "bản dịch tự động" (FR-009b)
- Không dùng `new Date()` cho logic ngày tour — luôn qua `current_day_index` (FR-003)
