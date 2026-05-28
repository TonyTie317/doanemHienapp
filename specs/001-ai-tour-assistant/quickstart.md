# Quickstart — Verify trợ lý ảo AI cục bộ

Hiến pháp V cấm test tự động. Tài liệu này là **kịch bản verification thủ công** sẽ được dùng để xác nhận feature "done" trước khi merge.

## 1. Cài đặt

```bash
# Tại repo root (lần đầu — sau khi /speckit-implement đã sinh package.json)
npm install
cp .env.example .env.local        # tuỳ chọn — chỉ cần nếu muốn bật LLM fallback dịch
# .env.local có thể chứa: ANTHROPIC_API_KEY=sk-ant-…
npm run dev                       # mặc định http://localhost:3000
```

## 2. Kịch bản verify (đi từ P1 → P2)

### A. SOS (US1, FR-010..013, SC-002)

1. Mở `http://localhost:3000` → chọn tour "Nga 8N7Đ" (region EE_RU).
2. Trong chat, gõ `/sos` → quan sát thẻ SOS hiển thị **trong ≤ 2 s** với:
   - Hotline IMOS DH Group.
   - HDV của đoàn (tên + số).
   - Đại sứ quán Việt Nam tại LB Nga (địa chỉ + số).
   - Mỗi số có nút "Gọi ngay" (touch ≥ 44 px).
3. Bấm nút Khẩn cấp ở thanh công cụ → kết quả tương đương `/sos`.
4. Chọn tour không có embassy mock (ví dụ tour `xx-test-noembassy`) → SOS vẫn trả IMOS + HDV và thông báo "Chưa có dữ liệu Đại sứ quán…".

### B. FAQ & lịch trình (US2, FR-001..003, SC-001)

Chọn tour "Hàn Quốc 5N4Đ" (`current_day_index = 2`):

1. Hỏi "Tôi cần visa gì để đi Hàn?" → câu trả lời visa Hàn từ mock.
2. Hỏi "lịch trình ngày 2" → card itinerary đầy đủ items.
3. Hỏi "mấy giờ tập trung ở sảnh ngày mai" → hệ thống suy ra `dayIndex = 3`, trả giờ tập trung ngày 3.
4. Hỏi "thời tiết Seoul ngày 3?" → trả mô phỏng theo season trong mock (không gọi API thật — disable mạng và verify lại).

### C. On-tour personal lookup (US3, FR-004..006)

1. Gõ "tra cứu 0901234567" → AI yêu cầu xác nhận identity (lazy auth modal) → sau khi xác nhận, trả thẻ profile có đủ phòng/biển số/HDV.
2. Gõ "tra cứu 0000000000" → "Không tìm thấy thông tin…".
3. Trường hợp 2 customer cùng SĐT → AI hỏi lại "Bạn là ai trong các thành viên sau?" và liệt kê tên.
4. Hỏi "Quán ăn Việt gần khách sạn" → 3–5 gợi ý quanh khách sạn của `current_day_index`.

### D. Translation (US4, FR-007..009b, SC-007)

1. Gõ "dịch sang tiếng Hàn: Cho tôi một bát phở" → câu Hàn + phiên âm Latin. **Không có** badge "bản dịch tự động" (đến từ phrase-book).
2. Gõ "Where is the nearest pharmacy?" → AI tự nhận diện EN, trả tiếng Việt.
3. Gõ một câu ngoài phrase-book (ví dụ "Tôi muốn đổi sang phòng có view biển") với env LLM bật → câu Hàn + badge "bản dịch tự động".
4. Tắt env LLM, lặp bước 3 → AI trả "Chưa có kết quả dịch tự động — vui lòng dùng phrase mẫu", **counter out-of-scope không tăng quá 1** (vẫn được tính là out-of-scope cho lượt này).

### E. Handoff (US5, FR-012, SC-004)

1. Trong cùng phiên, hỏi liên tiếp 3 câu vô lý ("giá vàng hôm nay", "lịch chiếu phim Inception", "thủ tục đăng ký kết hôn ở Iceland"):
   - Lượt 1, 2 → câu xin lỗi mặc định, counter = 1, 2.
   - Lượt 3 → banner handoff: "Yêu cầu của bạn đang được chuyển đến điều hành viên trực tour, vui lòng liên hệ hotline …".
2. Hỏi câu hợp lệ (ví dụ `/sos`) → counter reset về 0 (quan sát qua dev tools / console log debug).

## 3. Responsive verification (Hiến pháp III)

Dùng Chrome DevTools device toolbar:

- **320 px (iPhone SE landscape rotate)**: chat shell vẫn 1 cột, SOS button không bị ép vỡ layout, composer luôn nằm cuối.
- **768 px (iPad portrait)**: thẻ SOS hiển thị 2 cột (info / actions), padding tăng.
- **1280 px (desktop)**: chat shell giới hạn max-width 720 px ở giữa, viền 2 bên là background trung tính.

Touch target check: mọi button có `min-h-[44px] min-w-[44px]` (hover-only state cấm).

## 4. UI/UX gate (Hiến pháp II)

Trước khi ký "done":

- Mọi component trong `components/` đã được phát hành qua skill `ui-ux-pro-max` (xem PR description liệt kê các action đã chạy).
- Không có inline style ad-hoc; chỉ dùng class Tailwind.

## 5. Tiêu chí pass cho feature

- 5/5 kịch bản A–E ở §2 chạy đúng kỳ vọng.
- 3/3 breakpoint ở §3 không có overflow ngang.
- 0 lỗi đỏ trong console / Next.js terminal.
- LLM fallback có thể bật/tắt bằng env mà không crash app.
