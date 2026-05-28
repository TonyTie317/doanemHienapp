# Implementation Plan: Trợ lý ảo AI cho tour outbound IMOS DH Group

**Branch**: `001-ai-tour-assistant` | **Date**: 2026-05-26 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-ai-tour-assistant/spec.md`

## Summary

Xây dựng một web app mobile-first (Next.js App Router + React + Tailwind) cho phép du khách outbound của IMOS DH Group trò chuyện bằng tiếng Việt với một trợ lý AI dựa trên mock data. Bốn mô-đun nghiệp vụ — FAQ & Lịch trình, On-tour Query, Translation (hybrid phrase-book + LLM fallback), Safety & SOS — chia sẻ một intent router phía server, đọc dữ liệu từ JSON mock theo từng tour. Phiên chat gắn 1-1 với một tour đã chọn ở đầu phiên; lazy authentication chỉ kích hoạt khi khách truy vấn thông tin cá nhân. Toàn bộ trải nghiệm UI đi qua skill `ui-ux-pro-max`, không có test tự động (theo Hiến pháp V), xác minh thủ công ở 320 / 768 / 1280 px.

## Technical Context

**Language/Version**: TypeScript 5.x trên Next.js (App Router) chạy Node.js 20+.
**Primary Dependencies**: `next`, `react`, `react-dom`, `tailwindcss` (versions pinned in `package.json` khi tạo). Optional: `@anthropic-ai/sdk` cho LLM fallback dịch thuật (gated bởi env, không bắt buộc cho demo).
**Storage**: File JSON tĩnh trong `data/mock/` (tours, itineraries, faq, customers, suggestions, phrases, embassies, hotlines). Không database. State phiên chat lưu in-memory client + `sessionStorage`.
**Testing**: KHÔNG. Theo Hiến pháp V (No Testing, NON-NEGOTIABLE) — toàn bộ verification là manual trên dev server.
**Target Platform**: Trình duyệt web mobile-first (Chrome/Safari mobile + desktop), phục vụ qua Next.js dev/prod server.
**Project Type**: Web application — single Next.js app (frontend UI + Route Handlers làm backend mỏng cho intent routing và LLM fallback).
**Performance Goals**: SOS card hiển thị ≤ 2 s sau khi gõ `/sos` (SC-002); FAQ/itinerary trả lời thông thường ≤ 1.5 s; LLM fallback dịch ≤ 4 s.
**Constraints**: Responsive 320–1280 px, touch target ≥ 44 px, không hover-only. Toàn bộ dữ liệu nghiệp vụ phải đến từ mock — không gọi API thật cho thời tiết / bản đồ / điều hành tour. LLM chỉ được phép gọi cho nhánh fallback Translation và phải gắn nhãn "bản dịch tự động".
**Scale/Scope**: Demo prototype — ≥ 3 tuyến tour mẫu (Đông Nam Á, Đông Á, Đông Âu/Nga), ≥ 50 câu FAQ kiểm thử, ≥ 50 phrase/ngôn ngữ đích (Anh/Hàn/Nga), ≥ 5 customer profile/tour. Khoảng 8–10 màn hình/route trong UI.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Note |
|-----------|--------|------|
| I. Clean Code | PASS | Module boundaries rõ (`modules/{faq,ontour,translation,sos,handoff}`), pure functions cho intent matching, không speculative abstraction. |
| II. Simple UX (ui-ux-pro-max) | PASS | Toàn bộ UI (chat shell, SOS card, tour picker, lookup form, language selector) sẽ được phát hành qua skill `ui-ux-pro-max` ở Phase 1 và mỗi lần thêm view mới. |
| III. Responsive Design | PASS | Mobile-first Tailwind, kiểm tra thủ công ở 320/768/1280 px. SOS button & call buttons ≥ 44 px. |
| IV. Minimal Dependencies | PASS | Chỉ next/react/tailwind là bắt buộc. `@anthropic-ai/sdk` là optional và biện hộ: hiện thực hoá FR-009a (hybrid translation fallback) không thể giải bằng < 100 dòng code local. Không thêm utility lib (lodash/date-fns…); dùng API platform. |
| V. No Testing (NON-NEGOTIABLE) | PASS | Không có thư mục `tests/`, không jest/vitest/playwright. Tasks sinh bởi `/speckit-tasks` sẽ bỏ qua hạng mục test. Verification = chạy dev server và đi qua quickstart. |

Không có vi phạm — Complexity Tracking để trống.

## Project Structure

### Documentation (this feature)

```text
specs/001-ai-tour-assistant/
├── plan.md              # This file
├── spec.md              # Feature spec (đã có)
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (intent router + mock data schemas)
│   ├── intent-router.md
│   ├── api-routes.md
│   └── mock-data-schemas.md
└── tasks.md             # Sinh sau bởi /speckit-tasks
```

### Source Code (repository root)

Cấu trúc Next.js App Router, single project (không tách backend/frontend riêng vì backend chỉ là route handlers mỏng):

```text
app/
├── layout.tsx                # Root layout, font, Tailwind globals
├── page.tsx                  # Landing → chọn tour
├── chat/
│   └── page.tsx              # Chat shell (chính)
└── api/
    ├── chat/route.ts         # POST: nhận message → intent router → response
    └── translate/route.ts    # POST: dịch hybrid (phrase book → LLM fallback)

components/
├── chat/
│   ├── ChatShell.tsx
│   ├── MessageList.tsx
│   ├── MessageBubble.tsx
│   ├── Composer.tsx
│   └── SosButton.tsx
├── cards/
│   ├── SosCard.tsx
│   ├── ItineraryCard.tsx
│   ├── CustomerProfileCard.tsx
│   ├── SuggestionList.tsx
│   ├── TranslationCard.tsx
│   └── HandoffBanner.tsx
└── tour/
    ├── TourPicker.tsx
    └── IdentityPrompt.tsx    # Lazy auth modal

modules/
├── faq/index.ts              # Intent + retrieval cho FAQ & lịch trình
├── ontour/index.ts           # Lookup mã định danh/SĐT, gợi ý bản địa
├── translation/index.ts      # Phrase book lookup + fallback LLM
├── sos/index.ts              # Build SOS payload từ mock
├── handoff/index.ts          # Out-of-scope counter
└── router/index.ts           # Intent router phối hợp 4 module trên

lib/
├── mock-loader.ts            # Đọc + cache JSON mock theo tourId
├── intent.ts                 # Keyword/regex intent matchers, confidence score
├── session.ts                # Session state helpers (client)
└── i18n.ts                   # Helper ngôn ngữ đích / phiên âm

data/mock/
├── tours.json
├── itineraries/<tourId>.json
├── faq/<country>.json
├── customers/<tourId>.json
├── suggestions/<tourId>.json
├── phrases/<lang>.json
├── embassies.json
└── hotlines.json

public/                       # Static assets (icons, logo)
styles/                       # Tailwind base/globals nếu cần
```

**Structure Decision**: Single Next.js App Router project. Logic nghiệp vụ tách thành 4 module độc lập trong `modules/` để mỗi user story (P1/P2 trong spec) có thể được build và verify độc lập theo đúng yêu cầu "Independent Test" của spec, mặc dù không có test tự động. Route handlers `app/api/chat` và `app/api/translate` là cổng vào duy nhất; UI consume qua `fetch`. Mock data nằm trong `data/mock/` để dễ thay thế khi tương lai chuyển sang dữ liệu thật.

## Complexity Tracking

> Không có vi phạm Constitution — bảng để trống.

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| — | — | — |
