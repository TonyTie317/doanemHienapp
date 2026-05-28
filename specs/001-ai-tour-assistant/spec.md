# Feature Specification: Trợ lý ảo AI cho tour outbound IMOS DH Group

**Feature Branch**: `001-ai-tour-assistant`
**Created**: 2026-05-26
**Status**: Draft
**Input**: User description: "Hệ thống Trợ lý ảo AI tương tác qua ngôn ngữ tự nhiên (text-based) phục vụ khách du lịch outbound của IMOS DH Group, gồm 4 mô-đun: FAQ, On-tour Query, Translation, Safety & SOS. Dữ liệu thử nghiệm là Mock data dựa trên các tuyến tour outbound thực tế (Đông Nam Á, Châu Á, Đông Âu/Nga)."

## Clarifications

### Session 2026-05-26

- Q: Hệ thống xác định "ngày hiện tại" của tour bằng cách nào? → A: Mock data gán sẵn `current_day_index` cho mỗi tour mẫu; mọi truy vấn tương đối ("hôm nay", "ngày mai", "tối nay") đều bám theo trường này để demo ổn định, không phụ thuộc thời gian thực.
- Q: Mô hình phiên & định danh khách hoạt động thế nào? → A: Lazy authentication — đầu phiên khách chỉ cần chọn tour (đủ cho FAQ/lịch trình/SOS theo quốc gia); chỉ khi gọi truy vấn cá nhân (số phòng, biển số, HDV của bản thân) hệ thống mới yêu cầu nhập mã định danh/SĐT.
- Q: Phạm vi engine dịch thuật? → A: Hybrid — ưu tiên tra bộ phrase mock đã biên soạn (đảm bảo chuẩn ngữ cảnh tour và có phiên âm Latin sẵn); với câu ngoài bộ phrase, fallback sang dịch tự động (LLM/dịch máy) và gắn nhãn rõ ràng "bản dịch tự động" để khách biết mức độ tin cậy.
- Q: Tiêu chí kỹ thuật xác định "câu hỏi out-of-scope" để đếm vào bộ đếm handoff? → A: Một lượt được tính out-of-scope khi (i) không mô-đun nào (FAQ, On-tour, Translation) trả ra kết quả trên ngưỡng tin cậy tối thiểu, HOẶC (ii) AI buộc phải trả lời bằng câu xin lỗi/không biết mặc định. Mỗi lượt khách hỏi tối đa tăng bộ đếm 1; câu trả lời thành công bất kỳ reset bộ đếm về 0.
- Q: Vai trò HDV/điều hành viên trong demo có cần UI riêng không? → A: Không. Bản demo chỉ làm phía customer-facing; HDV và điều hành viên chỉ xuất hiện như dữ liệu trong mock (hotline, tên, vai trò trong thông báo handoff), không có dashboard/giao diện riêng trong phạm vi đồ án.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Kích hoạt SOS khẩn cấp và nhận thông tin cứu hộ (Priority: P1)

Khi đang ở nước ngoài, du khách gặp tình huống khẩn cấp (lạc đoàn, tai nạn, mất giấy tờ, vấn đề y tế). Họ mở ứng dụng chat, gõ lệnh `/sos` hoặc bấm nút **Khẩn cấp**. Hệ thống lập tức hiển thị một thẻ thông tin cứu hộ chứa: hotline khẩn cấp của IMOS DH Group, số điện thoại của hướng dẫn viên đang dẫn đoàn, địa chỉ và hotline của Đại sứ quán Việt Nam tại quốc gia hiện tại của tour.

**Why this priority**: An toàn tính mạng và an toàn pháp lý của khách hàng outbound là ưu tiên cao nhất; đây là chức năng giải quyết bài toán an toàn cốt lõi mà đồ án đặt ra và phải hoạt động đáng tin cậy 100% khi cần.

**Independent Test**: Có thể kiểm thử độc lập bằng cách mở phiên chat, gõ `/sos` (hoặc bấm nút Khẩn cấp), và xác nhận màn hình hiển thị đầy đủ và đúng 3 nhóm thông tin liên lạc tương ứng với quốc gia điểm đến của tour đã chọn — không phụ thuộc vào các mô-đun khác.

**Acceptance Scenarios**:

1. **Given** du khách đang trong phiên chat của một tour Nga, **When** gõ `/sos`, **Then** hệ thống trả về tin nhắn nổi bật chứa hotline IMOS DH Group, hotline HDV của đoàn, địa chỉ + hotline Đại sứ quán Việt Nam tại Liên bang Nga, hiển thị trong vòng 2 giây.
2. **Given** du khách đang xem giao diện chat, **When** bấm nút Khẩn cấp ở thanh công cụ, **Then** kết quả hiển thị tương đương lệnh `/sos`, và có nút "Gọi ngay" cho từng số điện thoại.
3. **Given** tour không có dữ liệu Đại sứ quán cho quốc gia hiện tại, **When** kích hoạt SOS, **Then** hệ thống vẫn trả về hotline IMOS và HDV, đồng thời thông báo rõ "Chưa có dữ liệu Đại sứ quán cho điểm đến này — vui lòng gọi hotline IMOS".

---

### User Story 2 - Hỏi đáp tự động về thủ tục & lịch trình tour (FAQ + Tra cứu lịch trình) (Priority: P1)

Trước và trong chuyến đi, du khách đặt câu hỏi bằng ngôn ngữ tự nhiên về visa, quy định hành lý ký gửi, thời tiết, tiền tệ, văn hóa nước sở tại; hoặc tra cứu chi tiết lịch trình ("lịch trình ngày 2", "mấy giờ tập trung sáng mai", "khách sạn ngày 3 ở đâu"). Trợ lý ảo nhận diện câu hỏi và phản hồi bằng đoạn nội dung tương ứng từ cơ sở tri thức/lịch trình tour đã nạp sẵn.

**Why this priority**: Đây là khối lượng tương tác lớn nhất (giải quyết bài toán điều hành/giảm tải nhân viên trực tour); là giá trị cốt lõi của bản demo bên cạnh SOS.

**Independent Test**: Nạp mock data của một tour cụ thể (ví dụ tuyến Hàn Quốc 5N4Đ), đặt 10 câu hỏi mẫu trộn giữa FAQ và tra cứu lịch trình, đo tỉ lệ trả lời đúng đoạn nội dung mong đợi.

**Acceptance Scenarios**:

1. **Given** du khách đã chọn tour "Hàn Quốc 5N4Đ", **When** hỏi "Tôi cần visa gì để đi Hàn?", **Then** AI trả về thông tin visa Hàn Quốc theo mock data của tour đó.
2. **Given** lịch trình tour đã được nạp, **When** du khách gõ "lịch trình ngày 2", **Then** AI trích xuất và hiển thị đúng đoạn lịch trình ngày 2 (hoạt động, thời gian, địa điểm).
3. **Given** du khách hỏi "mấy giờ tập trung ở sảnh ngày mai", **When** AI xử lý, **Then** AI suy luận "ngày mai" theo ngày hiện tại của tour và trả lời đúng giờ tập trung của ngày tương ứng.
4. **Given** du khách hỏi về thời tiết điểm đến, **When** AI xử lý, **Then** AI trả về thông tin thời tiết mô phỏng theo mùa từ mock data (không gọi API thật cho bản demo).

---

### User Story 3 - Tra cứu thông tin cá nhân & gợi ý điểm đến bản địa (On-tour Query) (Priority: P2)

Khi đã ở điểm đến, du khách nhập **Mã định danh** hoặc **Số điện thoại** đã đăng ký tour để tra cứu nhanh các thông tin thực tế của mình: số phòng khách sạn, biển số xe đón đoàn, tên + số điện thoại HDV. Ngoài ra, du khách có thể hỏi "Gợi ý quán ăn gần khách sạn" và nhận về 3–5 gợi ý (quán ăn, mua sắm, hiệu thuốc) gần khách sạn theo mock data tour.

**Why this priority**: Tăng trải nghiệm cá nhân hóa và giảm câu hỏi lặp lại tới HDV; quan trọng nhưng không khẩn cấp như SOS hay FAQ cơ bản.

**Independent Test**: Với mock data chứa 5 hồ sơ khách trong một tour, nhập từng mã định danh và xác nhận trả về đúng số phòng/biển số/HDV; đồng thời hỏi gợi ý quán ăn và kiểm tra trả về 3–5 gợi ý gần khách sạn của ngày hiện tại.

**Acceptance Scenarios**:

1. **Given** mock data có khách "NGUYEN VAN A — SĐT 0901234567 — phòng 502 — xe 50A-12345 — HDV: Trần B / 0987654321", **When** du khách nhập "tra cứu 0901234567", **Then** AI trả về đầy đủ các trường trên dưới dạng thẻ thông tin có cấu trúc.
2. **Given** số điện thoại không tồn tại trong mock data, **When** du khách nhập tra cứu, **Then** AI thông báo "Không tìm thấy thông tin — vui lòng kiểm tra lại số điện thoại hoặc liên hệ HDV".
3. **Given** du khách đang ở Seoul và hỏi "Quán ăn Việt gần khách sạn", **When** AI xử lý, **Then** AI trả về 3–5 gợi ý quán ăn từ mock data quanh khách sạn của tour với tên, địa chỉ, khoảng cách ước lượng.

---

### User Story 4 - Dịch thuật hội thoại cơ bản (Translation) (Priority: P2)

Du khách cần dịch nhanh các câu giao tiếp thường gặp (mua sắm, hỏi đường, gọi món, đến gặp bác sĩ). Họ gõ câu tiếng Việt kèm yêu cầu dịch (hoặc chọn ngôn ngữ đích), AI trả về câu dịch ở ngôn ngữ điểm đến (Anh, Nga, Hàn, …) và ngược lại từ ngôn ngữ điểm đến sang tiếng Việt.

**Why this priority**: Giải quyết rào cản ngôn ngữ — quan trọng và sử dụng thường xuyên, nhưng có nhiều giải pháp thay thế trên thị trường nên không phải P1.

**Independent Test**: Cung cấp 20 câu giao tiếp mẫu (10 chiều Việt→ngôn ngữ đích, 10 chiều ngược lại) và đo tỉ lệ dịch chính xác, ngữ cảnh phù hợp với tour.

**Acceptance Scenarios**:

1. **Given** tour đang ở Hàn Quốc, **When** du khách gõ "dịch sang tiếng Hàn: Cho tôi một bát phở", **Then** AI trả về câu tiếng Hàn tương ứng kèm phiên âm latin để đọc.
2. **Given** du khách gõ một câu tiếng Anh "Where is the nearest pharmacy?", **When** AI nhận diện ngôn ngữ nguồn, **Then** AI trả về bản dịch tiếng Việt mà không cần khách chỉ định.

---

### User Story 5 - Chuyển cấp người-máy (Human Handoff) khi AI không xử lý được (Priority: P2)

Nếu AI gặp 3 câu hỏi liên tiếp không có lời giải trong cơ sở tri thức (out-of-scope), hệ thống tự động hiển thị thông báo chuyển hướng đến điều hành viên trực tour kèm hotline để khách liên hệ.

**Why this priority**: Đảm bảo an toàn nguyên tắc phối hợp người-máy — không bao giờ để khách "treo" mà không có phương án; tuy nhiên là chức năng đỡ lưng cho các module chính.

**Independent Test**: Mô phỏng 3 câu hỏi out-of-scope liên tiếp trong cùng phiên chat và xác nhận lần thứ 3 hệ thống xuất thông báo chuyển hướng.

**Acceptance Scenarios**:

1. **Given** phiên chat mới, **When** du khách đặt 3 câu hỏi liên tiếp mà AI không tìm thấy câu trả lời, **Then** ở lần thứ 3 AI trả lời "Yêu cầu của bạn đang được chuyển đến điều hành viên trực tour, vui lòng liên hệ hotline [HOTLINE]" thay vì câu xin lỗi thông thường.
2. **Given** sau handoff, du khách đặt một câu hỏi mà AI có thể trả lời, **When** AI xử lý thành công, **Then** bộ đếm out-of-scope reset về 0.

### Edge Cases

- Du khách kích hoạt `/sos` nhiều lần liên tiếp → hệ thống vẫn trả về thông tin (không khóa/giới hạn) vì đây là tình huống khẩn cấp.
- Mock data thiếu một trường (ví dụ chưa có biển số xe) → AI trả phần dữ liệu sẵn có và đánh dấu rõ trường thiếu, không bịa giá trị.
- Du khách gõ câu hỏi cực ngắn, lỗi chính tả, hoặc trộn tiếng Việt không dấu → AI vẫn nhận diện được ý định (intent) chính ở mức cơ bản.
- Khách nhập mã định danh trùng với nhiều bản ghi (vd. cùng SĐT cho 2 thành viên gia đình) → AI hỏi lại để khách chọn đúng cá nhân.
- Phiên chat không được xác định tour (chưa chọn tour) → AI yêu cầu khách chọn/nhập tour trước khi trả lời các câu hỏi cá nhân hóa hoặc SOS chính xác theo quốc gia.
- Du khách dùng cú pháp `/sos` ngoài ngữ cảnh tour → hệ thống vẫn trả về hotline tổng đài IMOS DH Group dù chưa có thông tin HDV/Đại sứ quán cụ thể.

## Requirements *(mandatory)*

### Functional Requirements

**Mô-đun A — FAQ & Lịch trình**

- **FR-001**: Hệ thống MUST trả lời tự động các câu hỏi thường gặp về visa, hành lý ký gửi, thời tiết, tiền tệ, lưu ý văn hóa dựa trên cơ sở tri thức mock data của tour hiện tại.
- **FR-002**: Hệ thống MUST nhận diện truy vấn dạng "lịch trình ngày N" hoặc câu hỏi về giờ/địa điểm trong lịch trình và trích xuất đúng đoạn nội dung tương ứng.
- **FR-003**: Hệ thống MUST hỗ trợ truy vấn tương đối theo thời gian ("hôm nay", "ngày mai", "tối nay") dựa trên trường `current_day_index` được gán sẵn cho mỗi tour trong mock data (không dùng đồng hồ hệ thống), để kết quả demo ổn định và tái lập được.

**Mô-đun B — On-tour Query**

- **FR-004**: Hệ thống MUST cho phép du khách nhập Mã định danh hoặc Số điện thoại để tra cứu: số phòng khách sạn, biển số xe đón đoàn, tên + số điện thoại HDV của tour mình. Việc nhập mã/SĐT chỉ được yêu cầu khi khách thực sự kích hoạt truy vấn cá nhân (lazy authentication), không bắt buộc ở đầu phiên.
- **FR-005**: Hệ thống MUST trả về 3–5 gợi ý điểm đến bản địa (quán ăn / mua sắm / hiệu thuốc) gần khách sạn của tour khi khách yêu cầu, với tối thiểu các trường: tên địa điểm, loại, địa chỉ.
- **FR-006**: Hệ thống MUST không trả về dữ liệu cá nhân của khách nếu không khớp mã định danh / số điện thoại trong mock data.

**Mô-đun C — Translation**

- **FR-007**: Hệ thống MUST dịch câu hội thoại thông dụng giữa tiếng Việt và ngôn ngữ điểm đến của tour (tối thiểu: Anh, Nga, Hàn cho phạm vi demo).
- **FR-008**: Hệ thống MUST tự nhận diện ngôn ngữ nguồn khi du khách không chỉ rõ và chọn chiều dịch hợp lý theo điểm đến của tour.
- **FR-009**: Khi dịch sang ngôn ngữ không dùng bảng chữ Latin (Hàn, Nga, …), hệ thống MUST kèm phiên âm Latin để du khách có thể đọc.
- **FR-009a**: Hệ thống MUST áp dụng chiến lược dịch hybrid — ưu tiên tra cứu trong bộ phrase mock đã biên soạn trước; chỉ khi không tìm thấy phrase phù hợp mới fallback sang dịch tự động (LLM/dịch máy).
- **FR-009b**: Kết quả dịch fallback (từ LLM/dịch máy, không có trong bộ phrase mock) MUST được gắn nhãn hiển thị "bản dịch tự động" để du khách phân biệt với phrase đã được biên soạn kiểm chứng.

**Mô-đun D — Safety & SOS**

- **FR-010**: Hệ thống MUST hỗ trợ kích hoạt SOS qua lệnh `/sos` và qua nút Khẩn cấp trên giao diện.
- **FR-011**: Khi SOS được kích hoạt, hệ thống MUST hiển thị (trong vòng 2 giây) một thẻ thông tin chứa: hotline IMOS DH Group, số điện thoại HDV đang dẫn đoàn, địa chỉ và hotline Đại sứ quán Việt Nam tại quốc gia tour hiện tại.
- **FR-012**: Hệ thống MUST duy trì bộ đếm câu hỏi out-of-scope liên tiếp trong phiên; khi đạt 3, MUST hiển thị thông báo chuyển cấp tới điều hành viên trực tour kèm hotline; bộ đếm reset khi có câu trả lời thành công. Một lượt được tính out-of-scope khi không mô-đun nào (FAQ, On-tour, Translation) trả ra kết quả trên ngưỡng tin cậy tối thiểu, HOẶC khi AI buộc phải dùng câu xin lỗi/không biết mặc định.
- **FR-013**: Thông tin trong thẻ SOS MUST được lấy hoàn toàn từ mock data đã nạp, không phụ thuộc kết nối ngoài.

**Yêu cầu chung**

- **FR-014**: Hệ thống MUST nạp được cơ sở tri thức mock data theo từng tuyến tour outbound mẫu (tối thiểu các tuyến đại diện: Đông Nam Á, Đông Á, Đông Âu/Nga).
- **FR-015**: Mỗi phiên chat MUST gắn với một tour cụ thể được chọn ở đầu phiên; chỉ riêng các thao tác truy vấn cá nhân (FR-004) mới yêu cầu thêm mã định danh/SĐT tại thời điểm sử dụng. FAQ, lịch trình, dịch thuật và SOS hoạt động chỉ với thông tin tour, không cần định danh khách.
- **FR-016**: Giao diện chat MUST hiển thị lịch sử hội thoại trong phiên hiện tại để khách tham chiếu lại các câu trả lời trước đó.

### Key Entities *(include if feature involves data)*

- **Tour**: Tuyến tour outbound — gồm mã tour, tên, quốc gia/điểm đến, ngày khởi hành, tổng số ngày, `current_day_index` (ngày hiện tại của tour dùng cho truy vấn tương đối), ngôn ngữ điểm đến chính, hotline HDV của đoàn.
- **Itinerary (Lịch trình)**: Danh sách các ngày của tour, mỗi ngày gồm các mục hoạt động với giờ, địa điểm, ghi chú.
- **Knowledge Item (FAQ)**: Mục tri thức theo chủ đề (visa, hành lý, thời tiết, tiền tệ, văn hóa) gắn với một quốc gia/tour.
- **Customer Profile**: Hồ sơ khách trong tour — mã định danh, số điện thoại, số phòng khách sạn, biển số xe đón, HDV phụ trách.
- **Local Suggestion**: Gợi ý địa điểm bản địa — tên, loại (ăn uống/mua sắm/y tế), địa chỉ, khoảng cách tới khách sạn của tour.
- **Phrase (Cụm dịch)**: Cặp câu Việt ↔ ngôn ngữ điểm đến, có phiên âm Latin nếu cần, phân loại theo ngữ cảnh (mua sắm, hỏi đường, gọi món, y tế).
- **Emergency Contact**: Đầu mối khẩn cấp — hotline IMOS, HDV của tour, Đại sứ quán Việt Nam tại quốc gia tour.
- **Chat Session**: Phiên chat — gắn với một tour, một khách (tuỳ chọn), giữ lịch sử tin nhắn và bộ đếm out-of-scope.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 95% câu hỏi FAQ và tra cứu lịch trình thuộc bộ kiểm thử mẫu (≥ 50 câu) được trả lời đúng nội dung mong đợi.
- **SC-002**: 100% lượt kích hoạt `/sos` hoặc nút Khẩn cấp hiển thị đầy đủ thẻ thông tin cứu hộ trong vòng 2 giây.
- **SC-003**: 100% tra cứu cá nhân bằng mã định danh/SĐT hợp lệ trả về đúng hồ sơ trong mock data; 100% trường hợp không hợp lệ trả về thông báo không tìm thấy mà không lộ dữ liệu khác.
- **SC-004**: Sau đúng 3 câu hỏi out-of-scope liên tiếp, hệ thống hiển thị thông báo chuyển cấp với độ tin cậy 100% trên bộ kiểm thử kịch bản handoff.
- **SC-005**: Khách hoàn thành một thao tác phổ biến (đặt câu hỏi và nhận câu trả lời, hoặc kích hoạt SOS) trong ≤ 3 lần chạm trên điện thoại di động.
- **SC-006**: ≥ 80% khảo sát người dùng thử nghiệm đánh giá giao diện chat "dễ sử dụng trên điện thoại" ở mức 4/5 trở lên.
- **SC-007**: Bộ phrase dịch thuật bao phủ ít nhất 50 cụm giao tiếp thông dụng cho mỗi ngôn ngữ điểm đến trong phạm vi demo (Anh, Nga, Hàn).

## Assumptions

- Phạm vi đồ án là **prototype/demo**: toàn bộ dữ liệu tour, lịch trình, hồ sơ khách, danh bạ Đại sứ quán, gợi ý địa điểm bản địa, và bộ phrase dịch là **mock data** được chuẩn bị sẵn, không tích hợp realtime với hệ thống điều hành tour của IMOS DH Group.
- Ứng dụng được giả định chạy trên **trình duyệt web mobile-first** (responsive), không cần build app native cho bản demo.
- Xác thực khách dựa trên **mã định danh / số điện thoại đã đăng ký tour**; không triển khai cơ chế đăng ký/đăng nhập đầy đủ ở bản demo.
- Trợ lý chỉ tương tác bằng **văn bản (text)**; không có voice input/output trong phạm vi demo.
- Mô-đun thời tiết và gợi ý địa điểm dùng dữ liệu **mô phỏng theo mùa/tour**, không gọi API thời tiết hay bản đồ thật.
- Các tuyến tour mẫu để demo: tối thiểu một tuyến Đông Nam Á (vd. Thái Lan/Singapore), một tuyến Đông Á (vd. Hàn Quốc/Nhật Bản), một tuyến Đông Âu/Nga.
- "Câu hỏi out-of-scope" được định nghĩa cụ thể trong FR-012 (không mô-đun nào trả kết quả trên ngưỡng tin cậy, hoặc rơi vào câu xin lỗi mặc định); giá trị ngưỡng tin cậy cụ thể sẽ chốt ở giai đoạn plan.
- Hotline IMOS DH Group và danh bạ Đại sứ quán dùng trong demo là dữ liệu mẫu mang tính minh hoạ, không phải đường dây vận hành thực.
- Phạm vi demo **chỉ là phía khách (customer-facing)**; không xây dashboard hay giao diện riêng cho HDV/điều hành viên trong đồ án này. HDV/điều hành viên chỉ xuất hiện dưới dạng dữ liệu trong mock và trong thông báo handoff.
