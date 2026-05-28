# Phase 0 — Research: Trợ lý ảo AI cho tour outbound IMOS DH Group

## Mục tiêu

Khoá lại các quyết định kỹ thuật để Phase 1 (data-model + contracts) có thể bắt đầu mà không còn `NEEDS CLARIFICATION`. Spec đã có 5 clarifications (Session 2026-05-26) — phần dưới chỉ chốt các quyết định *kỹ thuật* còn lại.

## Decisions

### D1. Framework & ngôn ngữ

- **Decision**: Next.js (App Router) + TypeScript + Tailwind CSS. Phiên bản chính xác sẽ chốt khi tạo `package.json` (đầu Phase tasks).
- **Rationale**: Bắt buộc bởi Hiến pháp (Technology Stack Constraints). App Router cho phép viết Route Handler ngay cạnh UI, không cần backend riêng. SSR/streaming hỗ trợ tốt cho UX chat.
- **Alternatives considered**:
  - Vite + React SPA: nhẹ hơn nhưng phải tự build backend mỏng cho LLM proxy → vi phạm tinh thần "minimal moving parts".
  - Pure static + client-side LLM: lộ API key, không kiểm soát được fallback.

### D2. Persistence cho mock data

- **Decision**: JSON tĩnh trong `data/mock/`, đọc qua `fs/promises` từ Route Handler; cache in-memory theo `tourId`.
- **Rationale**: Demo prototype, không có DB, dễ chỉnh sửa và review bằng diff Git. Một số file (tours, embassies, hotlines) load eager khi app khởi động; data theo tour load lazy.
- **Alternatives**:
  - SQLite: vượt yêu cầu, thêm dependency.
  - Bundling vào client: lộ toàn bộ customer profile → vi phạm FR-006.

### D3. Intent recognition

- **Decision**: Rule-based intent router gồm 5 tầng theo thứ tự ưu tiên:
  1. SOS command (`/sos` hoặc click button → bypass mọi thứ).
  2. Translation pattern (`dịch sang …`, ngôn ngữ source ≠ tiếng Việt phát hiện qua regex unicode block).
  3. On-tour personal lookup (`tra cứu <sđt|mã>`).
  4. Itinerary query (chứa `lịch trình`, `ngày N`, `tập trung`, `mấy giờ`, `khách sạn`, `hôm nay`, `ngày mai`, `tối nay`).
  5. FAQ keyword search trên knowledge base của tour (token overlap + topic tag).
- Mỗi tầng trả về `{ matched: boolean, confidence: 0..1, payload }`. Ngưỡng tin cậy tối thiểu (cho việc đếm out-of-scope, FR-012) = **0.4** cho mọi module.
- **Rationale**: Mock data nhỏ + miền hẹp → rule-based đủ chính xác mà không cần LLM cho mọi câu. Tránh dependency lớn, dễ debug, đáp ứng nguyên tắc IV (Minimal Dependencies).
- **Alternatives**:
  - LLM cho mọi câu: tăng dependency, latency, chi phí, khó tái lập kết quả demo.
  - Vector embeddings: yêu cầu cài model + lưu vector → vượt yêu cầu prototype.

### D4. Translation engine

- **Decision**: Hybrid 2 lớp đúng theo FR-009a/b:
  1. **Phrase-book lookup** trên `data/mock/phrases/<lang>.json` (normalize bỏ dấu, lower-case, so khớp gần nhất bằng Levenshtein đơn giản hoặc token-set ratio thủ công < 30 dòng code). Trả kết quả kèm phiên âm Latin (đã có sẵn trong mock).
  2. **LLM fallback** qua `app/api/translate/route.ts` gọi Claude (`claude-haiku-4-5`) nếu có biến môi trường `ANTHROPIC_API_KEY`. Nếu thiếu env → trả thông báo "Chưa có kết quả dịch tự động — vui lòng dùng phrase mẫu" (vẫn ghi nhận label).
- Mọi kết quả từ tầng 2 được gắn flag `auto: true` để UI render badge "bản dịch tự động" (FR-009b).
- **Rationale**: Đáp ứng FR-009a/b với độ phụ thuộc tối thiểu; LLM tuỳ chọn → demo vẫn chạy được khi không có API key (giáo viên/người chấm chỉ cần phrase book).
- **Alternatives**:
  - Google Translate API: cần billing + key, không có phiên âm.
  - On-device transformer.js: bundle size lớn, không đáp ứng "minimal deps".

### D5. Session model & lazy authentication

- **Decision**: Phiên là một object trong React state + `sessionStorage`, gồm `tourId`, `currentDayIndex` (mirror từ tour mock cho dễ truy cập), `identity?: { phone | code }`, `outOfScopeStreak: number`, `messages[]`. Không lưu server-side.
- Khi intent là "on-tour personal lookup" mà `identity` chưa có → render `IdentityPrompt`; sau khi nhập, gọi `/api/chat` lại với identity. Identity tồn tại đến hết phiên.
- **Rationale**: Khớp clarification "lazy authentication"; không cần auth thật cho demo; tránh database.
- **Alternatives**: Bắt nhập định danh ngay đầu phiên — vi phạm clarification.

### D6. Out-of-scope counter & handoff

- **Decision**: Mỗi response từ `/api/chat` trả thêm `outOfScope: boolean`. Client tăng counter khi `outOfScope = true`, reset khi `false`. Khi counter đạt 3 → client render `HandoffBanner` thay vì bubble thường, đồng thời reset counter sau khi banner hiển thị một lần (theo spec scenario 5.2 — câu thành công tiếp theo reset; nếu out-of-scope tiếp theo sẽ lại tích luỹ).
- Tiêu chí `outOfScope` (đúng clarification + FR-012): cả 4 module router không vượt ngưỡng 0.4 HOẶC module được chọn ra response là "default apology".
- **Rationale**: Tập trung state ở client để code đơn giản, dễ debug; server stateless.

### D7. "Ngày hiện tại" của tour

- **Decision**: Đọc `current_day_index` từ `data/mock/tours.json` cho mỗi tour. Mọi truy vấn tương đối được giải bằng helper `lib/i18n.ts#resolveRelativeDay(text, currentDayIndex, totalDays)` → trả ra `dayIndex` cụ thể. Không bao giờ đọc `new Date()` để suy diễn ngày tour.
- **Rationale**: Khớp clarification + FR-003, đảm bảo demo tái lập được.

### D8. SOS performance budget

- **Decision**: SOS không đi qua intent router LLM nào cả; khi message khớp `/sos` hoặc nút Khẩn cấp được bấm, client gọi thẳng helper local `modules/sos/build(tourId)` (đã có dữ liệu cache từ mock-loader) → render `SosCard` trong cùng tick render. Latency mục tiêu < 200 ms thực tế (SC-002 yêu cầu < 2 s).
- **Rationale**: An toàn tính mạng là P1; loại bỏ mọi phụ thuộc mạng/AI khỏi đường đi SOS.

### D9. UI/UX — chốt qua ui-ux-pro-max

- **Decision**: Trước khi viết components ở Phase implement, gọi skill `ui-ux-pro-max` (action: plan/design) cho 3 nhóm view chính: (i) Tour picker + chat shell, (ii) SOS card + Handoff banner, (iii) Cards thông tin (Itinerary, CustomerProfile, Suggestions, Translation). Các quyết định màu/typography/spacing được khoá ở giai đoạn đó.
- **Rationale**: Bắt buộc bởi Hiến pháp II.

### D10. Optional dependencies — biện hộ

| Lib | Bắt buộc? | Lý do | Thay thế |
|-----|-----------|-------|----------|
| `@anthropic-ai/sdk` | Optional | LLM fallback cho FR-009a/b (~10 lòng code dùng) | Fetch HTTP trực tiếp tới Anthropic API; tương đương ngắn gọn → có thể bỏ SDK nếu reviewer yêu cầu. |
| (Không thêm gì khác) | — | next/react/tailwind là đủ | — |

Cấm: lodash, date-fns, axios, react-icons (dùng SVG inline), zustand/redux (dùng `useReducer`), form-libs.

## Outstanding clarifications

Không còn `NEEDS CLARIFICATION` nào ở Phase 0. Mọi câu hỏi đã được giải bằng spec.Clarifications hoặc các decision D1–D10 ở trên.
