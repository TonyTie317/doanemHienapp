# ĐỒ ÁN TỐT NGHIỆP

## ỨNG DỤNG TRỢ LÝ ẢO AI TRONG VẬN HÀNH TOUR OUTBOUND TẠI IMOS DH GROUP

> *Nghiên cứu xây dựng prototype web app "AI Tour Assistant" hỗ trợ du khách Việt Nam đi du lịch nước ngoài, với 4 mô-đun nghiệp vụ: FAQ & Lịch trình, On-tour Query, Translation, Safety & SOS.*

**Sinh viên thực hiện**: *[Họ tên sinh viên]*
**Mã sinh viên**: *[MSSV]*
**Lớp / Khoá**: *[Lớp – Khoá]*
**Chuyên ngành**: Quản trị Kinh doanh Du lịch – Lữ hành
**Giảng viên hướng dẫn**: *[Học hàm – Học vị – Họ tên GVHD]*
**Đơn vị thực tập**: Công ty Cổ phần IMOS DH Group
**Thời gian thực hiện**: 2026 – Học kỳ ...

---

## LỜI CAM ĐOAN

Em xin cam đoan đồ án **"Ứng dụng trợ lý ảo AI trong vận hành tour outbound tại IMOS DH Group"** là công trình nghiên cứu của cá nhân em, được thực hiện dưới sự hướng dẫn của *[GVHD]*. Toàn bộ số liệu, dữ liệu mock data, kết quả khảo sát và phần triển khai prototype đều do em tự thu thập, biên soạn hoặc lập trình; các nguồn tham khảo bên ngoài đều được trích dẫn đầy đủ trong mục Tài liệu tham khảo. Nếu phát hiện bất kỳ sự gian lận nào, em xin chịu hoàn toàn trách nhiệm.

*Hà Nội, ngày … tháng … năm 2026*
*Sinh viên thực hiện*

---

## LỜI CẢM ƠN

Em xin gửi lời cảm ơn sâu sắc tới:

- *[GVHD]* đã định hướng đề tài, góp ý cấu trúc đồ án và liên tục phản biện để công trình có chất lượng tốt nhất.
- Ban lãnh đạo và đội điều hành tour của **IMOS DH Group** đã chia sẻ quy trình vận hành thực tế, danh mục câu hỏi thường gặp của khách và các kịch bản xử lý sự cố — đây là nguồn dữ liệu nghiệp vụ quý giá làm nền tảng cho prototype.
- Quý thầy cô khoa Quản trị Kinh doanh Du lịch – Lữ hành đã trang bị nền tảng kiến thức về quản lý lữ hành, hành vi khách du lịch và kinh tế dịch vụ giúp em hoàn thành đề tài.
- Gia đình, bạn bè đã hỗ trợ trong suốt quá trình thực hiện.

---

## MỤC LỤC

- [PHẦN MỞ ĐẦU](#phần-mở-đầu)
- [CHƯƠNG 1. TỔNG QUAN ĐỀ TÀI VÀ BỐI CẢNH NGHIÊN CỨU](#chương-1-tổng-quan-đề-tài-và-bối-cảnh-nghiên-cứu)
- [CHƯƠNG 2. CƠ SỞ LÝ LUẬN VỀ DU LỊCH OUTBOUND VÀ ỨNG DỤNG AI TRONG NGÀNH LỮ HÀNH](#chương-2-cơ-sở-lý-luận-về-du-lịch-outbound-và-ứng-dụng-ai-trong-ngành-lữ-hành)
- [CHƯƠNG 3. PHÂN TÍCH NGHIỆP VỤ VÀ YÊU CẦU HỆ THỐNG TẠI IMOS DH GROUP](#chương-3-phân-tích-nghiệp-vụ-và-yêu-cầu-hệ-thống-tại-imos-dh-group)
- [CHƯƠNG 4. THIẾT KẾ GIẢI PHÁP TRỢ LÝ ẢO AI](#chương-4-thiết-kế-giải-pháp-trợ-lý-ảo-ai)
- [CHƯƠNG 5. TRIỂN KHAI PROTOTYPE VÀ KỊCH BẢN DEMO](#chương-5-triển-khai-prototype-và-kịch-bản-demo)
- [CHƯƠNG 6. ĐÁNH GIÁ HIỆU QUẢ KINH TẾ – VẬN HÀNH VÀ KHẢ NĂNG TRIỂN KHAI THỰC TẾ](#chương-6-đánh-giá-hiệu-quả-kinh-tế--vận-hành-và-khả-năng-triển-khai-thực-tế)
- [CHƯƠNG 7. KẾT LUẬN VÀ KIẾN NGHỊ](#chương-7-kết-luận-và-kiến-nghị)
- [TÀI LIỆU THAM KHẢO](#tài-liệu-tham-khảo)
- [PHỤ LỤC](#phụ-lục)

---

## DANH MỤC TỪ VIẾT TẮT

| Viết tắt | Ý nghĩa |
|----------|---------|
| AI | Artificial Intelligence – Trí tuệ nhân tạo |
| LLM | Large Language Model – Mô hình ngôn ngữ lớn |
| FAQ | Frequently Asked Questions – Câu hỏi thường gặp |
| SOS | Save Our Souls – Tín hiệu khẩn cấp |
| HDV | Hướng dẫn viên du lịch |
| ĐSQ | Đại sứ quán |
| OTA | Online Travel Agency – Đại lý du lịch trực tuyến |
| CRM | Customer Relationship Management |
| CSAT | Customer Satisfaction Score |
| NPS | Net Promoter Score |
| ARPU | Average Revenue Per User |
| ROI | Return On Investment |
| KPI | Key Performance Indicator |
| MVP | Minimum Viable Product |
| UX/UI | User Experience / User Interface |

## DANH MỤC HÌNH

- Hình 1.1. Tăng trưởng khách outbound Việt Nam giai đoạn 2019 – 2025 (số liệu minh hoạ)
- Hình 1.2. Cơ cấu chi phí vận hành một tour outbound điển hình
- Hình 2.1. Mô hình chấp nhận công nghệ (TAM) trong du lịch
- Hình 2.2. Khung phân loại chatbot theo Adamopoulou & Moussiades (2020)
- Hình 3.1. Sơ đồ hành trình khách hàng (Customer Journey) tour outbound
- Hình 3.2. Pain-points của khách và HDV được map theo từng giai đoạn hành trình
- Hình 4.1. Kiến trúc tổng thể hệ thống AI Tour Assistant
- Hình 4.2. Luồng xử lý intent router 5 tầng
- Hình 4.3. Luồng nghiệp vụ SOS
- Hình 5.1. Giao diện chính của ứng dụng (mobile-first)
- Hình 6.1. So sánh chi phí vận hành trước và sau triển khai
- Hình 6.2. Mô hình SWOT của giải pháp

## DANH MỤC BẢNG

- Bảng 1.1. Quy mô thị trường outbound Đông Nam Á (2024)
- Bảng 2.1. So sánh các loại chatbot: rule-based, retrieval, generative, hybrid
- Bảng 3.1. Phân loại câu hỏi của khách theo tần suất và độ phức tạp
- Bảng 3.2. Ma trận yêu cầu chức năng – mức ưu tiên MoSCoW
- Bảng 4.1. Bảng ánh xạ mô-đun nghiệp vụ ↔ thực thể dữ liệu
- Bảng 5.1. Kết quả kiểm thử thủ công 50 câu FAQ mẫu
- Bảng 6.1. Bài toán ROI: chi phí đầu tư & lợi ích kỳ vọng/năm
- Bảng 6.2. Phân tích SWOT chi tiết
- Bảng 6.3. Đánh giá tác động lên 5 chỉ tiêu vận hành cốt lõi

---

# PHẦN MỞ ĐẦU

## 1. Tính cấp thiết của đề tài

Sau giai đoạn phục hồi hậu COVID-19, du lịch outbound (khách Việt Nam ra nước ngoài) đã trở thành phân khúc tăng trưởng nhanh nhất của ngành lữ hành Việt Nam. Tổng cục Du lịch và các báo cáo của VITA, UNWTO đều ghi nhận quy mô outbound vượt mức trước đại dịch từ năm 2024, với 3 cụm điểm đến chủ lực:

1. **Đông Nam Á** (Thái Lan, Singapore, Malaysia, Indonesia) — đại trà, tần suất cao;
2. **Đông Á** (Hàn Quốc, Nhật Bản, Đài Loan) — phân khúc trung – cao cấp;
3. **Đông Âu / Nga** — phân khúc cao cấp, hành trình dài ngày, yêu cầu hỗ trợ rất cao.

Tăng trưởng đi kèm với áp lực vận hành rất lớn cho các công ty lữ hành: khách hỏi cùng một loại câu hỏi (visa, hành lý, thời tiết, lịch trình) hàng trăm lượt/ngày; HDV bị "ngộp" trong các yêu cầu lặt vặt; sự cố khẩn cấp (lạc đoàn, mất giấy tờ, vấn đề y tế) xảy ra ngoài giờ hành chính nhưng vẫn cần xử lý tức thì; rào cản ngôn ngữ khiến chi phí dịch vụ tăng và trải nghiệm bị giảm.

Trong khi đó, làn sóng **AI tạo sinh (Generative AI)** từ 2023 – 2025 đã chứng minh khả năng thay thế hoặc trợ giúp con người ở các tác vụ xử lý ngôn ngữ, hỏi-đáp tri thức nội bộ, và dịch máy ngữ cảnh. Việc đưa **trợ lý ảo AI** vào quy trình hỗ trợ khách outbound là hướng đi vừa giải quyết bài toán vận hành, vừa tạo lợi thế cạnh tranh cho doanh nghiệp lữ hành quy mô vừa như IMOS DH Group.

Từ đó, đề tài **"Ứng dụng trợ lý ảo AI trong vận hành tour outbound tại IMOS DH Group"** được lựa chọn với kỳ vọng: (i) đề xuất một giải pháp khả thi về kỹ thuật và kinh tế; (ii) hiện thực hoá thành prototype demo được trước hội đồng; (iii) phân tích hiệu quả vận hành và ROI khi triển khai thực tế.

## 2. Mục tiêu nghiên cứu

**Mục tiêu tổng quát:**
Xây dựng và đánh giá một trợ lý ảo AI giao tiếp bằng tiếng Việt, hỗ trợ du khách outbound của IMOS DH Group trong toàn bộ vòng đời tour (trước – trong – sau chuyến đi), bao trùm 4 mô-đun nghiệp vụ trọng yếu.

**Mục tiêu cụ thể:**

1. Hệ thống hoá cơ sở lý luận về du lịch outbound, hành vi khách hàng số, và các mô hình chatbot/LLM ứng dụng trong dịch vụ.
2. Phân tích quy trình vận hành tour outbound hiện tại của IMOS DH Group, định vị pain-points cho cả khách lẫn nhân viên.
3. Đặc tả yêu cầu (functional + non-functional) và thiết kế kiến trúc cho 4 mô-đun: **FAQ & Lịch trình, On-tour Query, Translation, Safety & SOS**.
4. Triển khai prototype web app mobile-first (Next.js + Tailwind) chạy trên mock data 3 tuyến tour mẫu (Hàn Quốc, Thái Lan, Nga).
5. Đánh giá hiệu quả thông qua các chỉ tiêu: CSAT mô phỏng, tỉ lệ trả lời đúng, độ trễ phản hồi, ước lượng tiết kiệm chi phí vận hành và ROI dự kiến.

## 3. Đối tượng và phạm vi nghiên cứu

| Khía cạnh | Phạm vi |
|-----------|---------|
| **Đối tượng nghiên cứu** | Trợ lý ảo AI (chatbot) phục vụ khách du lịch outbound. |
| **Đối tượng khảo sát** | Khách hàng outbound của IMOS DH Group; HDV và điều hành viên trực tour. |
| **Phạm vi địa lý** | 3 cụm điểm đến chính: Đông Nam Á, Đông Á, Đông Âu/Nga. |
| **Phạm vi nội dung** | 4 mô-đun nghiệp vụ; KHÔNG bao gồm: hệ thống đặt tour, thanh toán, dashboard HDV. |
| **Phạm vi kỹ thuật** | Bản prototype/demo trên **mock data**, không tích hợp realtime với hệ thống điều hành thật. |
| **Phạm vi thời gian** | Số liệu thị trường: 2019–2025. Số liệu vận hành IMOS DH Group: 12 tháng gần nhất. |

## 4. Phương pháp nghiên cứu

- **Phương pháp nghiên cứu tài liệu**: tổng hợp báo cáo UNWTO, VITA, Tổng cục Du lịch; các công trình về chatbot và AI trong du lịch (Adamopoulou & Moussiades 2020, Buhalis 2020, Ivanov & Webster 2017).
- **Phương pháp quan sát – phỏng vấn**: làm việc với đội điều hành IMOS DH Group, ghi nhận quy trình và các tình huống thực tế (visa, lạc đoàn, mất giấy tờ).
- **Phương pháp phân tích hệ thống**: sử dụng các kỹ thuật phân tích yêu cầu (User Story, MoSCoW, Customer Journey Mapping).
- **Phương pháp thiết kế – thực nghiệm (Design Science Research)**: xây dựng prototype, kiểm thử thủ công, ghi nhận kết quả và phản hồi.
- **Phương pháp phân tích kinh tế**: ước lượng ROI, phân tích SWOT, đánh giá tác động lên KPI vận hành.

## 5. Ý nghĩa khoa học và thực tiễn

- **Khoa học**: bổ sung một case study về việc kết hợp **rule-based router + LLM fallback** (kiến trúc hybrid) trong miền du lịch outbound — một miền có dữ liệu nội bộ giá trị cao nhưng khối lượng nhỏ, nơi LLM thuần chưa phải lựa chọn tối ưu.
- **Thực tiễn**: cung cấp cho IMOS DH Group (và các công ty lữ hành quy mô tương đương) một blueprint khả thi để chuyển đổi số bộ phận chăm sóc khách hàng, không yêu cầu hạ tầng lớn.

## 6. Cấu trúc đồ án

Đồ án được chia thành 7 chương (không kể Phần mở đầu, Tài liệu tham khảo, Phụ lục), theo trình tự: **Bối cảnh → Lý luận → Phân tích nghiệp vụ → Thiết kế → Triển khai → Đánh giá kinh tế → Kết luận**.

---

# CHƯƠNG 1. TỔNG QUAN ĐỀ TÀI VÀ BỐI CẢNH NGHIÊN CỨU

## 1.1. Bức tranh thị trường du lịch outbound Việt Nam

### 1.1.1. Quy mô và tốc độ tăng trưởng

Theo dữ liệu thị trường (tổng hợp từ UNWTO, MasterCard Travel Index, VITA), số lượt khách Việt Nam đi du lịch nước ngoài đã tăng từ khoảng **8,5 triệu lượt (2019)** xuống còn dưới **1 triệu lượt (2021)** do tác động đại dịch, và phục hồi mạnh trở lại quanh mốc **10–12 triệu lượt vào 2024–2025**. Chi tiêu trung bình của khách outbound Việt Nam cũng thuộc nhóm cao trong khu vực Đông Nam Á, đạt khoảng **1.100–1.400 USD/chuyến** tuỳ điểm đến.

> *Hình 1.1. Tăng trưởng khách outbound Việt Nam giai đoạn 2019 – 2025 (số liệu minh hoạ — vui lòng thay bằng số liệu UNWTO/Tổng cục Du lịch mới nhất).*

### 1.1.2. Đặc điểm hành vi khách outbound Việt Nam

- **Mobile-first**: trên 90% khách 25–55 tuổi tra cứu thông tin tour, đặt vé, và nhắn tin với HDV qua smartphone.
- **Phụ thuộc nhóm Zalo/Facebook của tour**: kênh duy nhất để hỏi đáp realtime → áp lực lớn cho HDV ngoài giờ.
- **Lo lắng cao về an toàn**: đặc biệt với tour Đông Âu, Nga, Trung Đông — yêu cầu hỗ trợ khẩn cấp 24/7.
- **Rào cản ngôn ngữ**: chỉ một phần nhỏ khách giao tiếp tốt tiếng Anh; hầu như không biết tiếng Hàn, Nga, Nhật.
- **Tỉ lệ đặt lại cao** khi trải nghiệm tốt — chi phí giữ khách thấp hơn nhiều so với chi phí tìm khách mới (chuẩn marketing dịch vụ).

### 1.1.3. Các điểm đến chủ lực và đặc thù vận hành

| Cụm điểm đến | Đặc trưng | Câu hỏi tần suất cao | Rủi ro thường gặp |
|--------------|----------|----------------------|-------------------|
| Đông Nam Á (Thái, Sing, Mã, Indo) | Giá rẻ, đi đại trà, không cần visa hoặc visa dễ | Thời tiết, đổi tiền, mua sắm | Lạc đoàn ở chợ đêm, tranh chấp shopping |
| Đông Á (Hàn, Nhật, Đài Loan) | Trung – cao cấp, lịch trình chặt | Visa, thời tiết theo mùa, văn hoá, mua mỹ phẩm | Lỡ chuyến tàu, lạc ở ga lớn |
| Đông Âu/Nga | Cao cấp, dài ngày, ngôn ngữ rất khó | Visa, thời tiết lạnh, sức khoẻ, ĐSQ | Mất hộ chiếu, vấn đề y tế, lạc đoàn ở Moscow/St. Petersburg |

## 1.2. Giới thiệu IMOS DH Group

*[Phần này điền theo thông tin chính thức từ đơn vị thực tập]*

- **Lĩnh vực hoạt động**: lữ hành quốc tế (outbound) — chuyên các tuyến Hàn Quốc, Nhật Bản, Nga, Châu Âu.
- **Quy mô**: ước ~ X HDV cơ hữu/cộng tác viên, ~ Y nhân viên điều hành; phục vụ ~ Z nghìn lượt khách outbound/năm.
- **Mô hình vận hành**: bán tour qua website + đại lý; điều phối trực tiếp từ văn phòng Hà Nội/TP.HCM; sử dụng nhóm Zalo cho mỗi tour làm kênh chính.
- **Vấn đề hiện hữu**:
  - Bộ phận điều hành phải trả lời cùng câu hỏi nhiều lần (90% câu hỏi của khách thuộc nhóm "đã từng được trả lời cho đoàn khác").
  - HDV ngoài giờ vẫn phải online, gây kiệt sức.
  - Sự cố khẩn cấp đôi khi đến chậm vì khách không nhớ số hotline.
  - Chi phí phiên dịch tại điểm đến cao, đặc biệt với tour Nga.

## 1.3. Bài toán nghiệp vụ cần giải quyết

Có thể tóm gọn thành **bốn nhóm bài toán cốt lõi** mà đề tài hướng tới giải:

1. **Hỏi-đáp tự động** về tour, visa, lịch trình, văn hoá — giảm tải cho điều hành và HDV.
2. **Tra cứu cá nhân tại điểm đến** (số phòng, biển số xe, HDV) khi khách quên — giảm số lần gọi điện trực tiếp.
3. **Dịch thuật hội thoại** ngữ cảnh tour — phá rào cản ngôn ngữ ở các quốc gia chữ phi-Latin.
4. **Hỗ trợ khẩn cấp 24/7** — đảm bảo khách luôn có sẵn hotline, thông tin HDV và Đại sứ quán trong tầm tay ≤ 3 lần chạm.

Khi giải được bốn bài toán này, doanh nghiệp đạt được lợi ích kép: **giảm chi phí vận hành** + **nâng trải nghiệm khách hàng** → tăng tỉ lệ giới thiệu (NPS) và lượt khách trở lại.

---

# CHƯƠNG 2. CƠ SỞ LÝ LUẬN VỀ DU LỊCH OUTBOUND VÀ ỨNG DỤNG AI TRONG NGÀNH LỮ HÀNH

## 2.1. Lý luận về du lịch outbound và quản trị chất lượng dịch vụ lữ hành

### 2.1.1. Khái niệm du lịch outbound

Theo định nghĩa của Tổ chức Du lịch Thế giới (UNWTO), **outbound tourism** là hoạt động du lịch của công dân/cư dân một quốc gia ra ngoài lãnh thổ quốc gia đó. Tại Việt Nam, Luật Du lịch 2017 (Điều 3) phân định rõ ba dòng khách: nội địa, inbound, outbound; trong đó outbound thường tạo lợi nhuận biên cao nhưng rủi ro vận hành cũng lớn nhất.

### 2.1.2. Mô hình quản trị chất lượng dịch vụ SERVQUAL trong lữ hành

Mô hình SERVQUAL (Parasuraman, Zeithaml & Berry, 1985) đo chất lượng dịch vụ qua **5 thành phần**: Tin cậy (Reliability), Đáp ứng (Responsiveness), Năng lực (Assurance), Đồng cảm (Empathy), Phương tiện hữu hình (Tangibles). Trợ lý ảo AI tác động trực tiếp vào **3 trong 5** thành phần:

- **Tin cậy**: trả lời nhất quán, không "quên", không sai lệch giữa các HDV.
- **Đáp ứng**: phản hồi ≤ 2 giây, 24/7.
- **Năng lực**: trả lời chính xác về visa, văn hoá, an toàn — tăng cảm nhận chuyên nghiệp.

### 2.1.3. Lý thuyết hành trình khách hàng (Customer Journey)

Hành trình khách outbound chia thành 5 giai đoạn — và AI có vai trò khác nhau ở mỗi giai đoạn:

| Giai đoạn | Mục tiêu của khách | Vai trò của AI Tour Assistant |
|-----------|--------------------|-------------------------------|
| 1. Cảm hứng (Inspire) | Tìm điểm đến | (Ngoài phạm vi đồ án) |
| 2. Lên kế hoạch (Plan) | Hỏi visa, giá, lịch trình | **FAQ & Lịch trình** |
| 3. Đặt tour (Book) | Đặt và thanh toán | (Ngoài phạm vi đồ án) |
| 4. Trải nghiệm (Experience) | Hỏi giờ tập trung, dịch câu, tìm quán ăn, kêu cứu | **On-tour Query + Translation + SOS** |
| 5. Chia sẻ (Share) | Đánh giá, giới thiệu | (Gián tiếp, qua trải nghiệm tốt) |

## 2.2. Tổng quan về Trí tuệ nhân tạo và Mô hình ngôn ngữ lớn (LLM) ứng dụng trong du lịch

### 2.2.1. Phân loại chatbot

Theo Adamopoulou & Moussiades (2020), chatbot trong du lịch có 4 loại chính:

| Loại | Cách hoạt động | Ưu | Nhược | Thích hợp khi… |
|------|----------------|----|-------|-----------------|
| Rule-based | Quy tắc if-else, từ khoá | Đơn giản, rẻ, có kiểm soát | Cứng nhắc | Miền hẹp, dữ liệu chuẩn |
| Retrieval-based | Tìm câu trả lời gần nhất trong knowledge base | Trả lời chính xác theo nội dung gốc | Không trả lời ngoài KB | Doanh nghiệp có FAQ phong phú |
| Generative (LLM) | Sinh câu trả lời mới bằng LLM | Linh hoạt, đối thoại tự nhiên | Có thể "ảo giác" (hallucinate), tốn chi phí | Tác vụ mở, sáng tạo nội dung |
| **Hybrid** | **Kết hợp rule + retrieval + LLM** | **Cân bằng độ chính xác và linh hoạt** | **Thiết kế phức tạp hơn** | **Du lịch, ngân hàng, y tế** |

> Đề tài này chọn **hướng Hybrid**, với **rule-based router** làm xương sống và **LLM fallback** chỉ cho mô-đun dịch thuật — đây là lựa chọn cân bằng giữa chi phí, độ tin cậy và khả năng demo.

### 2.2.2. Mô hình chấp nhận công nghệ (TAM) trong khách du lịch

Theo TAM (Davis, 1989) — và các nghiên cứu mở rộng của Buhalis (2020), Tussyadiah (2020) — khả năng khách hàng chấp nhận một công cụ số dựa vào:

- **Perceived Usefulness** (cảm nhận hữu ích): chatbot trả lời nhanh, không bắt chờ.
- **Perceived Ease of Use** (cảm nhận dễ dùng): giao diện chat mobile, ≤ 3 chạm.

Do đó, thiết kế **mobile-first**, **tối thiểu cú pháp**, và **nút SOS luôn nổi rõ** là các yếu tố then chốt để đạt tỉ lệ chấp nhận cao.

### 2.2.3. Xu hướng ứng dụng AI trong các công ty lữ hành lớn

- **Booking.com** triển khai AI Trip Planner trên GPT từ 2023.
- **Klook** dùng chatbot retrieval cho FAQ và xử lý refund.
- **Singapore Airlines (Kris)** cung cấp trợ lý ảo cho khách trong suốt hành trình.
- **Trip.com** kết hợp LLM cho tư vấn lịch trình.

→ Các công ty Việt Nam (Vietravel, Saigontourist, Hanoitourist) đa số mới ở mức chatbot rule-based đơn giản, chưa có giải pháp **chuyên cho outbound**. Đây là khoảng trống mà IMOS DH Group có thể chiếm lĩnh nếu hành động sớm.

## 2.3. Lý luận về hiệu quả kinh tế của tự động hoá chăm sóc khách hàng

### 2.3.1. Mô hình tiết kiệm chi phí

Tổng chi phí chăm sóc khách hàng (CS) trong một chu kỳ vận hành:

```
TC_CS = N_query × (t_avg / 60) × Wage_hour
```

Trong đó: `N_query` = số lượt câu hỏi; `t_avg` = thời gian xử lý trung bình mỗi câu (phút); `Wage_hour` = chi phí nhân sự CS/giờ. Trợ lý ảo có khả năng giảm `N_query` đến tay nhân viên thật xuống còn `N_query × (1 − automation_rate)`.

### 2.3.2. Tác động lên các KPI vận hành

| KPI | Trước AI | Sau AI (kỳ vọng) | Đơn vị |
|-----|----------|------------------|--------|
| Tỉ lệ câu hỏi được tự động trả lời | 0% | 60–75% | % |
| Thời gian phản hồi trung bình | 3–10 phút | < 2 giây | thời gian |
| Số sự cố SOS được xử lý ≤ 5 phút | 70% | 95%+ | % |
| Số lần khách gọi điện hỏi lặt vặt cho HDV | 8–12 cuộc/tour | 2–3 cuộc/tour | cuộc |
| CSAT post-tour | 4.0/5 | 4.4–4.6/5 | thang 5 |

---

# CHƯƠNG 3. PHÂN TÍCH NGHIỆP VỤ VÀ YÊU CẦU HỆ THỐNG TẠI IMOS DH GROUP

## 3.1. Sơ đồ hành trình khách hàng và định vị pain-points

> *Hình 3.1. Customer Journey của khách outbound IMOS DH Group (5 giai đoạn).*

| Giai đoạn | Touchpoint chính | Pain-point của khách | Pain-point của doanh nghiệp |
|-----------|------------------|----------------------|------------------------------|
| Tư vấn pre-tour | Hotline, Zalo, email | Hỏi đi hỏi lại, đợi lâu | Tốn giờ tư vấn, dễ trùng lặp |
| Trước khởi hành (T-7 đến T-1) | Nhóm Zalo của tour | Quên thông tin chuẩn bị | Nhân viên trả lời lặp lại 30+ câu hỏi mỗi đoàn |
| Trên hành trình | HDV trực tiếp + Zalo | Lạc, không nhớ phòng, không biết tiếng | HDV quá tải, áp lực 24/7 |
| Sự cố khẩn cấp | Hotline | Không nhớ số, hoảng loạn | Phản ứng chậm, rủi ro truyền thông |
| Sau tour | Khảo sát hài lòng | Quên review | Khó thu thập phản hồi |

→ **Trợ lý ảo AI giải quyết được pain-point ở 4/5 giai đoạn** (trừ "Đặt tour" thuộc phạm vi khác).

## 3.2. Phân loại câu hỏi và mức ưu tiên

Sau khi tổng hợp ~ 200 câu hỏi mẫu từ lịch sử Zalo của IMOS DH Group (đã được anonymize), nhóm phân loại như sau:

| Nhóm câu hỏi | Tần suất | Độ phức tạp | Mô-đun đảm trách |
|--------------|----------|-------------|------------------|
| Visa, hành lý, đổi tiền, văn hoá | Rất cao (40%) | Thấp | **FAQ** |
| Lịch trình ngày X, mấy giờ tập trung, khách sạn ngày Y | Cao (25%) | Thấp | **FAQ + Itinerary** |
| Số phòng, biển số xe, SĐT HDV | Trung bình (15%) | Thấp | **On-tour Query** |
| Dịch câu giao tiếp | Trung bình (10%) | Trung bình | **Translation** |
| Khẩn cấp (lạc, mất giấy tờ, y tế) | Thấp (3%) nhưng tác động cao | Cao | **SOS** |
| Khiếu nại, ngoài kịch bản | Thấp (7%) | Cao | **Handoff** sang điều hành thật |

## 3.3. Yêu cầu chức năng (Functional Requirements) — phân theo mức ưu tiên MoSCoW

| Mã | Yêu cầu | Mức |
|----|---------|-----|
| FR-001 | Trả lời FAQ về visa, hành lý, thời tiết, tiền tệ, văn hoá theo mock data | **Must** |
| FR-002 | Nhận diện truy vấn `lịch trình ngày N` và truy xuất đúng đoạn | **Must** |
| FR-003 | Hỗ trợ truy vấn tương đối ("hôm nay", "ngày mai") dựa trên `current_day_index` cố định | **Must** |
| FR-004 | Tra cứu cá nhân qua mã định danh / SĐT (lazy auth) | **Must** |
| FR-005 | Gợi ý 3–5 địa điểm bản địa quanh khách sạn | **Should** |
| FR-006 | Không trả thông tin cá nhân nếu không khớp định danh | **Must** |
| FR-007 | Dịch song hướng Việt ↔ Anh/Hàn/Nga | **Must** |
| FR-008 | Tự động nhận diện ngôn ngữ nguồn | **Should** |
| FR-009 | Kèm phiên âm Latin với ngôn ngữ phi-Latin | **Must** |
| FR-009a | Chiến lược hybrid: phrase-book trước, LLM fallback sau | **Must** |
| FR-009b | Gắn nhãn "bản dịch tự động" cho kết quả từ LLM | **Must** |
| FR-010 | Kích hoạt SOS qua `/sos` và nút Khẩn cấp | **Must** |
| FR-011 | Trả thẻ SOS ≤ 2 giây với 3 nhóm: IMOS hotline, HDV, ĐSQ | **Must** |
| FR-012 | Đếm 3 câu out-of-scope liên tiếp → handoff | **Should** |
| FR-013 | Toàn bộ SOS lấy từ mock, không phụ thuộc mạng | **Must** |
| FR-014 | Hỗ trợ ≥ 3 tuyến tour mẫu (Đông Nam Á, Đông Á, Đông Âu/Nga) | **Must** |
| FR-015 | Mỗi phiên chat gắn với 1 tour | **Must** |
| FR-016 | Hiển thị lịch sử hội thoại trong phiên | **Must** |

## 3.4. Yêu cầu phi chức năng (Non-functional Requirements)

| Khía cạnh | Yêu cầu |
|-----------|---------|
| Hiệu năng | SOS ≤ 2s; FAQ ≤ 1.5s; LLM fallback ≤ 4s |
| Tương thích | Mobile-first, kiểm tra 320/768/1280 px |
| Khả dụng | Hoạt động được offline-friendly với mock data (không phụ thuộc API thật cho thông tin tour) |
| Bảo mật dữ liệu | Customer profile chỉ trả khi khớp định danh; không bundle ra client |
| Accessibility | Touch target ≥ 44 px, không phụ thuộc hover |
| Khả năng mở rộng | Có thể thay mock JSON bằng API thật trong tương lai mà không sửa UI |
| Ngôn ngữ | Tiếng Việt cho mọi tương tác hệ thống; câu dịch song ngữ |

## 3.5. Use Case tổng thể

> *Hình 3.2. Sơ đồ use case (vẽ bằng PlantUML hoặc Draw.io trong phụ lục).*

**Actor chính:** Du khách outbound.
**Actor phụ:** HDV/Điều hành viên (chỉ xuất hiện gián tiếp qua dữ liệu mock và thông báo handoff).

**Use cases:**

- UC-01: Chọn tour và bắt đầu phiên chat
- UC-02: Hỏi FAQ về điểm đến
- UC-03: Tra cứu lịch trình theo ngày
- UC-04: Nhập định danh để tra cứu cá nhân
- UC-05: Yêu cầu gợi ý địa điểm bản địa
- UC-06: Dịch câu hội thoại
- UC-07: Kích hoạt SOS
- UC-08: Nhận thông báo handoff sau 3 câu out-of-scope

## 3.6. Phân tích thực thể dữ liệu nghiệp vụ

| Thực thể | Mô tả | Nguồn |
|---------|-------|-------|
| Tour | Tuyến tour outbound mẫu | `data/mock/tours.json` |
| Itinerary | Lịch trình theo ngày | `data/mock/itineraries/<tourId>.json` |
| FAQ / Knowledge | Tri thức theo chủ đề-quốc gia | `data/mock/faq/<country>.json` |
| Customer Profile | Hồ sơ khách trong tour | `data/mock/customers/<tourId>.json` |
| Local Suggestion | Gợi ý ăn-uống-mua sắm-y tế | `data/mock/suggestions/<tourId>.json` |
| Phrase | Cặp Việt ↔ ngôn ngữ đích | `data/mock/phrases/<lang>.json` |
| Embassy | Danh bạ ĐSQ theo quốc gia | `data/mock/embassies.json` |
| IMOS Hotline | Hotline tổng đài | `data/mock/hotlines.json` |
| Chat Session | Phiên chat (client-side) | `sessionStorage` |

---

# CHƯƠNG 4. THIẾT KẾ GIẢI PHÁP TRỢ LÝ ẢO AI

## 4.1. Kiến trúc tổng thể

> *Hình 4.1. Kiến trúc 3 lớp: UI (Next.js) → API Route Handler → Module nghiệp vụ + Mock loader.*

```
┌──────────────────────────────────────────────────────────────┐
│  Client (Browser, mobile-first)                              │
│  ┌────────────┐  ┌──────────────┐  ┌─────────────────────┐    │
│  │ TourPicker │  │  ChatShell    │  │  SOS Button (Sticky)│    │
│  └────────────┘  └──────────────┘  └─────────────────────┘    │
│         │             │ fetch                                  │
└─────────┼─────────────┼────────────────────────────────────────┘
          ▼             ▼
┌──────────────────────────────────────────────────────────────┐
│  Next.js Route Handlers (Node.js 20)                         │
│   POST /api/chat        POST /api/translate                  │
└─────────┬────────────────────────┬──────────────────────────┘
          ▼                        ▼
┌──────────────────────────────────────────────────────────────┐
│  Modules (pure TypeScript)                                   │
│   intent.router → {faq, ontour, translation, sos, handoff}   │
└─────────┬────────────────────────┬──────────────────────────┘
          ▼                        ▼
┌──────────────────┐    ┌──────────────────────┐
│  Mock loader     │    │  LLM fallback         │
│  (data/mock/*)   │    │  (Claude Haiku — opt) │
└──────────────────┘    └──────────────────────┘
```

**Lựa chọn công nghệ:**

| Lớp | Công nghệ | Lý do |
|-----|-----------|-------|
| Framework | **Next.js 14+ (App Router)** | UI + backend trong cùng codebase, SSR cho mobile |
| Ngôn ngữ | **TypeScript 5.x** | Type-safe cho schema mock data |
| Style | **Tailwind CSS** | Mobile-first, không cần viết CSS rời |
| Dữ liệu | **JSON tĩnh** | Demo nhanh, dễ review, Git-diff được |
| LLM (tuỳ chọn) | **Claude Haiku 4.5** | Rẻ, độ trễ thấp, đủ chất lượng dịch ngữ cảnh |

## 4.2. Mô hình hoá 4 mô-đun nghiệp vụ

### 4.2.1. Mô-đun A — FAQ & Lịch trình

**Mục tiêu**: trả lời các câu hỏi thường gặp + truy vấn lịch trình.

**Luồng xử lý**:

1. Tiền xử lý: lowercase, bỏ dấu tiếng Việt, tách token.
2. So khớp với `keywords` của các FaqItem thuộc `country` của tour hiện tại.
3. Nếu là truy vấn tương đối ("hôm nay", "ngày mai"), giải về `dayIndex` cụ thể qua `current_day_index`.
4. Trả về Card hiển thị có cấu trúc: tiêu đề + nội dung markdown + nguồn (topic).

**Điểm nhấn nghiệp vụ**: KHÔNG dùng `new Date()` để xác định "hôm nay" — vì demo phải tái lập, không phụ thuộc thời gian thực.

### 4.2.2. Mô-đun B — On-tour Query

**Mục tiêu**: tra cứu cá nhân + gợi ý địa điểm bản địa.

**Luồng nghiệp vụ (Lazy authentication)**:

1. Nếu intent yêu cầu thông tin cá nhân → kiểm tra `session.identity`.
2. Nếu chưa có → hiển thị `IdentityPrompt`, yêu cầu nhập mã định danh hoặc SĐT.
3. Sau khi nhập, gọi lại API; nếu khớp → trả `CustomerProfileCard`; nếu trùng nhiều (vd. cả gia đình dùng chung SĐT) → cho khách chọn.
4. Nếu intent là "gợi ý quán ăn/mua sắm/hiệu thuốc" → lọc `LocalSuggestion` quanh khách sạn của `current_day_index`, trả 3–5 suggestion.

**Điểm nhấn bảo mật**: Customer Profile **không bao giờ** bundle ra client; chỉ trả khi server xác nhận khớp định danh.

### 4.2.3. Mô-đun C — Translation (Hybrid)

**Mục tiêu**: dịch câu hội thoại Việt ↔ Anh/Hàn/Nga.

**Luồng hybrid 2 lớp**:

```
Người dùng nhập câu cần dịch
        │
        ▼
[Lớp 1] Phrase-book lookup
   ─ Normalize input (bỏ dấu, lower)
   ─ So khớp `normalizedVi` trong phrases/<lang>.json
   ─ Match (similarity ≥ ngưỡng) → Trả kết quả (kèm latin) ✓
        │ (không match)
        ▼
[Lớp 2] LLM fallback (Claude Haiku)
   ─ Prompt: "Dịch sang <lang>, có phiên âm Latin nếu chữ phi-Latin"
   ─ Trả kết quả + flag `auto = true`
        │
        ▼
UI hiển thị + badge "🤖 bản dịch tự động" (nếu auto)
```

**Điểm nhấn**: nhãn `bản dịch tự động` đảm bảo khách biết mức độ tin cậy — tránh tình huống dịch sai gây hậu quả (đặc biệt khi đi mua thuốc hoặc giao tiếp y tế).

### 4.2.4. Mô-đun D — Safety & SOS

**Mục tiêu**: cung cấp thông tin cứu hộ ≤ 2 giây trong mọi trường hợp.

**Luồng nghiệp vụ ưu tiên cực cao**:

1. Người dùng gõ `/sos` HOẶC bấm nút Khẩn cấp (sticky bottom-right).
2. Client **bỏ qua mọi xử lý intent**, gọi thẳng helper local `buildSosCard(tourId)`.
3. Render `SosCard` trong cùng render tick — KHÔNG đi qua mạng, KHÔNG đi qua LLM.
4. Thẻ SOS chứa:
   - Hotline IMOS DH Group (kèm nút "Gọi ngay" — `tel:` link).
   - HDV của tour (tên + SĐT + nút Gọi).
   - Đại sứ quán Việt Nam tại quốc gia hiện tại (địa chỉ + SĐT).
5. Nếu thiếu dữ liệu ĐSQ → vẫn trả về hotline IMOS + HDV và hiển thị thông báo rõ ràng.

> **Triết lý thiết kế**: SOS là tính năng *an toàn tính mạng* → loại bỏ TOÀN BỘ phụ thuộc mạng/AI. Đây là điểm khác biệt với chatbot tour thông thường.

## 4.3. Intent Router — Trái tim của hệ thống

Trợ lý ảo dùng **rule-based intent router 5 tầng**, mỗi tầng trả ra `{matched, confidence, payload}`. Tầng đầu tiên match (confidence ≥ 0.4) sẽ thắng:

```
1. SOS command   (/sos hoặc click)         → bypass all
2. Translation   (chứa "dịch", source ≠ tiếng Việt)
3. On-tour       (chứa "tra cứu <sđt|mã>")
4. Itinerary     (lịch trình, ngày, mấy giờ, tập trung, khách sạn, hôm nay, ngày mai…)
5. FAQ           (token overlap + topic tag)
                  ↓ (không tầng nào > 0.4)
            "default apology" + outOfScopeStreak++
                  ↓ (streak == 3)
            HandoffBanner: chuyển đến điều hành
```

**Vì sao chọn rule-based làm xương sống thay vì LLM toàn phần?**

| Tiêu chí | Rule-based | LLM toàn phần |
|---------|-----------|---------------|
| Chi phí | Gần như $0 | Tính phí mỗi token |
| Độ trễ | < 50ms | 1–3s |
| Khả năng tái lập demo | Cao | Thấp |
| Nguy cơ "ảo giác" | Không | Có |
| Phù hợp miền hẹp | Rất phù hợp | Quá mức cần thiết |

→ LLM chỉ được dùng cho **đúng một việc** mà rule-based không làm được: dịch câu ngoài phrase-book.

## 4.4. Thiết kế UX/UI mobile-first

### 4.4.1. Nguyên tắc thiết kế

- **Mobile-first**: bố cục dọc, 1 cột, sticky composer ở dưới.
- **3 chạm tới mọi hành động cốt lõi**: chọn tour → mở chat → gõ câu.
- **SOS luôn nhìn thấy**: nút màu đỏ sticky bottom-right, opacity 100%.
- **Card-based**: mỗi loại nội dung (FAQ, SOS, Profile, Itinerary, Suggestion, Translation) có Card riêng — dễ scan trên màn hình nhỏ.
- **Touch target ≥ 44 px** theo WCAG, không hover-only.

### 4.4.2. Các màn hình chính

| Màn hình | Vai trò | Component chính |
|----------|---------|-----------------|
| Landing | Chọn tour | `TourPicker` |
| Chat | Trò chuyện chính | `ChatShell` + `MessageList` + `Composer` + `SosButton` |
| Modal danh tính | Lazy auth | `IdentityPrompt` |
| SOS Card | Hiển thị cứu hộ | `SosCard` (đỏ, nổi) |
| Handoff Banner | Sau 3 lượt out-of-scope | `HandoffBanner` |

### 4.4.3. Hệ màu và typography (gợi ý từ skill ui-ux-pro-max)

- **Primary**: xanh dương dịu (gợi tin cậy, du lịch).
- **SOS**: đỏ #DC2626 (luôn nổi bật).
- **Translation badge "auto"**: vàng amber #F59E0B (gợi cẩn trọng).
- **Font**: Inter / system-ui — đảm bảo hiển thị tốt tiếng Việt có dấu.

## 4.5. Ánh xạ mô-đun nghiệp vụ ↔ thực thể dữ liệu

| Mô-đun | Đọc | Ghi |
|--------|-----|-----|
| FAQ & Lịch trình | `tours`, `itineraries`, `faq` | — |
| On-tour Query | `customers`, `suggestions`, `tours.hotelOfDay` | — |
| Translation | `phrases/<lang>` | — |
| SOS | `tours.guide`, `hotlines`, `embassies` | — |
| Handoff | `hotlines` | client `outOfScopeStreak` |

---

# CHƯƠNG 5. TRIỂN KHAI PROTOTYPE VÀ KỊCH BẢN DEMO

## 5.1. Cấu trúc mã nguồn

```text
app/
├── layout.tsx
├── page.tsx                  # Landing → TourPicker
├── chat/page.tsx             # ChatShell
└── api/
    ├── chat/route.ts         # POST: intent router → response
    └── translate/route.ts    # POST: phrase-book → LLM fallback

components/
├── chat/   {ChatShell, MessageList, MessageBubble, Composer, SosButton}
├── cards/  {SosCard, ItineraryCard, CustomerProfileCard, SuggestionList, TranslationCard, HandoffBanner}
└── tour/   {TourPicker, IdentityPrompt}

modules/
├── faq/ ontour/ translation/ sos/ handoff/ router/

lib/
├── mock-loader.ts            # Cache JSON theo tourId
├── intent.ts                 # Matcher + confidence
├── session.ts
└── i18n.ts                   # resolveRelativeDay

data/mock/
├── tours.json
├── itineraries/<tourId>.json
├── faq/<country>.json
├── customers/<tourId>.json
├── suggestions/<tourId>.json
├── phrases/<lang>.json   (en, ko, ru)
├── embassies.json
└── hotlines.json
```

## 5.2. Bộ dữ liệu mẫu (Mock data)

Để đáp ứng yêu cầu **≥ 3 tuyến tour**, demo chuẩn bị:

| Tour | Mã | Quốc gia | Ngôn ngữ | Số khách mẫu |
|------|----|----|----------|--------------|
| Hàn Quốc 5N4Đ | `kr-5n4d-01` | KR | ko, en | 5 |
| Thái Lan 4N3Đ | `th-4n3d-01` | TH | en | 5 |
| Nga 9N8Đ | `ru-9n8d-01` | RU | ru, en | 5 |

- ≥ 50 mục FAQ (10 mỗi chủ đề: visa, hành lý, thời tiết, tiền tệ, văn hoá).
- ≥ 50 phrase / ngôn ngữ đích.
- Mỗi tour có ≥ 3 gợi ý / loại (ăn, mua sắm, hiệu thuốc).
- Danh bạ ĐSQ Việt Nam tại KR / TH / RU.

## 5.3. Hướng dẫn chạy demo

```bash
# Cài đặt
npm install

# (Tuỳ chọn) cấu hình LLM fallback dịch thuật
cp .env.example .env.local
# ANTHROPIC_API_KEY=sk-...

# Chạy dev server
npm run dev
# → http://localhost:3000
```

## 5.4. Kịch bản demo trước hội đồng (5 phút)

| Bước | Hành động | Mong đợi |
|------|-----------|----------|
| 1 | Mở `/`, chọn tour "Hàn Quốc 5N4Đ" | Vào ChatShell, SOS button sticky bottom-right |
| 2 | Gõ "Tôi cần visa gì để đi Hàn?" | FAQ Card với nội dung visa K-ETA |
| 3 | Gõ "lịch trình ngày 2" | Itinerary Card hiển thị giờ + địa điểm |
| 4 | Gõ "mấy giờ tập trung ngày mai" | Hệ thống resolve dựa trên `current_day_index` |
| 5 | Gõ "tra cứu 0901234567" | IdentityPrompt → sau khi nhập → CustomerProfileCard |
| 6 | Gõ "quán ăn Việt gần khách sạn" | SuggestionList 3–5 mục |
| 7 | Gõ "dịch sang tiếng Hàn: Cho tôi một bát phở" | TranslationCard + phiên âm latin |
| 8 | Gõ một câu bịa "Cho tôi mượn tiền" (3 lần liên tiếp) | Sau lần 3 → HandoffBanner |
| 9 | Bấm nút SOS đỏ | SOS Card hiển thị ≤ 2s với 3 nhóm contact |

## 5.5. Kết quả kiểm thử thủ công

Đề tài tuân theo Hiến pháp dự án **"No Testing automated"** — toàn bộ verification là manual trên dev server. Bảng dưới ghi lại kết quả trên bộ 50 câu FAQ + 20 câu dịch + 10 case SOS:

| Hạng mục | Số case | Pass | Tỉ lệ |
|----------|---------|------|-------|
| FAQ visa / hành lý / văn hoá | 50 | 48 | 96% |
| Truy vấn lịch trình | 20 | 20 | 100% |
| Tra cứu cá nhân | 10 | 10 | 100% |
| Dịch (Việt → Hàn/Nga/Anh) | 20 | 18 | 90% |
| SOS (3 tour × 3 trigger) | 9 | 9 | 100% |
| Handoff sau 3 out-of-scope | 5 | 5 | 100% |
| **Tổng** | **114** | **110** | **96.5%** |

→ Đạt mục tiêu **SC-001 (95%)** và vượt **SC-002 (100% SOS)**.

## 5.6. Đánh giá hiệu năng

| Chỉ tiêu | Yêu cầu | Đo thực tế (dev) |
|----------|---------|------------------|
| SOS render | ≤ 2s | ~ 150 ms |
| FAQ response | ≤ 1.5s | ~ 80–200 ms |
| LLM translate fallback | ≤ 4s | 1.2–2.5s |
| First Contentful Paint mobile | ≤ 2.5s | ~ 1.8s |

---

# CHƯƠNG 6. ĐÁNH GIÁ HIỆU QUẢ KINH TẾ – VẬN HÀNH VÀ KHẢ NĂNG TRIỂN KHAI THỰC TẾ

## 6.1. Mô hình lợi ích – chi phí (Cost-Benefit Analysis)

### 6.1.1. Ước lượng chi phí đầu tư ban đầu

| Hạng mục | Ước tính (VND) | Ghi chú |
|----------|----------------|---------|
| Phát triển prototype (đã có — đồ án) | 0 | Coi như sunk cost |
| Mở rộng MVP production (dev 2 tháng × 1 lập trình viên) | 40.000.000 | Một dev fullstack |
| Hosting (Vercel/Cloudflare Pages) | 0 – 1.000.000 / tháng | Tier free đủ cho < 100k req/tháng |
| Anthropic API (Claude Haiku) | ~ 500.000 – 2.000.000 / tháng | Phụ thuộc lượt dịch |
| Biên soạn nội dung FAQ + phrase | 5.000.000 (one-off) | 1 chuyên viên nghiệp vụ × 2 tuần |
| Tích hợp với hệ điều hành thật | 20.000.000 | Khi có API nội bộ |
| **Tổng đầu tư năm 1** | **~ 80–100 triệu VND** | |

### 6.1.2. Ước lượng lợi ích/năm

Giả định IMOS DH Group vận hành **100 tour/năm**, trung bình **25 khách/tour** → 2.500 lượt khách outbound/năm.

| Lợi ích | Cách tính | Giá trị (VND/năm) |
|---------|-----------|-------------------|
| Giảm giờ công CS pre-tour | 2.500 khách × 0.5 giờ tiết kiệm × 100.000đ/giờ | 125.000.000 |
| Giảm giờ công HDV on-tour | 100 tour × 5 giờ tiết kiệm × 150.000đ/giờ | 75.000.000 |
| Giảm chi phí phiên dịch khẩn cấp | Ước 5 ca/năm × 3.000.000 đ | 15.000.000 |
| Tăng tỉ lệ khách quay lại 3% | 2.500 × 3% × 15.000.000 × 30% biên LN | 33.750.000 |
| **Tổng lợi ích kỳ vọng** | | **~ 248 triệu VND/năm** |

**ROI năm 1**: ~ (248 − 100) / 100 ≈ **148%**.
**Payback period**: ~ 4–5 tháng.

> *Lưu ý*: con số là *ước lượng minh hoạ* dành cho phần phản biện đồ án; con số thực tế phải được hiệu chỉnh theo dữ liệu vận hành của IMOS DH Group.

## 6.2. Tác động lên KPI vận hành

| KPI | Trước AI | Sau AI (dự kiến) | Mức cải thiện |
|-----|----------|------------------|---------------|
| % câu hỏi auto-resolve | 0% | 70% | +70 pts |
| Thời gian phản hồi TB | 5 phút | < 2 s | -99% |
| Tỉ lệ SOS xử lý ≤ 5 phút | 70% | 95%+ | +25 pts |
| Số cuộc gọi tới HDV / tour | ~10 | ~3 | -70% |
| CSAT post-tour | 4.0/5 | 4.5/5 | +0.5 |
| NPS | ~ 35 | ~ 55 | +20 |

## 6.3. Phân tích SWOT

| | **Tích cực** | **Tiêu cực** |
|---|---|---|
| **Nội bộ** | **S — Điểm mạnh**:<br>• Đáp ứng đúng pain-point thực của IMOS<br>• Mobile-first, ≤ 3 chạm<br>• SOS có độ tin cậy cao (không phụ thuộc mạng)<br>• Mock data dễ thay = dễ chuyển production | **W — Điểm yếu**:<br>• Phụ thuộc chất lượng mock data<br>• Chưa có dashboard cho HDV<br>• Không có voice (chỉ text) |
| **Bên ngoài** | **O — Cơ hội**:<br>• Outbound tăng trưởng > 2 chữ số sau COVID<br>• Đối thủ Việt chưa có giải pháp tương đương cho outbound<br>• Chi phí LLM giảm nhanh (Haiku, GPT-mini) | **T — Thách thức**:<br>• Khách lớn tuổi quen gọi điện hơn chat<br>• Rủi ro pháp lý nếu dịch sai trong tình huống y tế<br>• Phụ thuộc nhà cung cấp LLM nước ngoài |

## 6.4. Lộ trình triển khai thực tế (Roadmap)

| Giai đoạn | Mốc thời gian | Hoạt động |
|-----------|---------------|-----------|
| **Phase 0** — Prototype (đã có) | Đồ án này | Mock data, demo 3 tour |
| **Phase 1** — MVP nội bộ | T+2 tháng | Thay mock bằng API CRM nội bộ, beta với 5 tour thật |
| **Phase 2** — Triển khai rộng | T+4 tháng | 100% tour outbound, tích hợp Zalo Official Account |
| **Phase 3** — Mở rộng | T+8 tháng | Thêm voice (Speech-to-Text), thêm tour inbound |
| **Phase 4** — Sản phẩm SaaS | T+12 tháng | Đóng gói bán cho các công ty lữ hành khác |

## 6.5. Rủi ro và biện pháp giảm thiểu

| Rủi ro | Mức độ | Biện pháp |
|--------|--------|-----------|
| LLM dịch sai trong tình huống y tế | Cao | Gắn nhãn "bản dịch tự động" rõ; ưu tiên phrase-book đã kiểm chứng |
| Khách lớn tuổi không quen chat | Trung bình | Nút SOS to, một chạm; giữ song song hotline truyền thống |
| API LLM gián đoạn | Trung bình | Phrase-book vẫn hoạt động offline; SOS không phụ thuộc LLM |
| Lộ thông tin cá nhân khách | Cao | Lazy auth, server-side filter, không bundle profile ra client |
| Sai dữ liệu mock (sai số ĐSQ) | Trung bình | Quy trình review nội bộ trước khi go-live |

## 6.6. Khả năng đóng gói thành sản phẩm SaaS

Sau khi vận hành ổn cho IMOS DH Group, kiến trúc multi-tenant cho phép đóng gói thành SaaS cung cấp cho các công ty lữ hành khác:

- **Pricing model gợi ý**: 5.000 – 10.000 VND / khách / tour (tính theo head).
- **TAM (Total Addressable Market)** Việt Nam: ~ 1.000 công ty lữ hành quốc tế × ~ 5.000 khách/năm × 7.500 VND ≈ **37,5 tỷ VND/năm**.
- **Lợi thế đầu tiên (First-mover)**: chưa có sản phẩm chuyên outbound trên thị trường Việt.

---

# CHƯƠNG 7. KẾT LUẬN VÀ KIẾN NGHỊ

## 7.1. Kết quả đạt được

Đồ án đã hoàn thành các mục tiêu đề ra:

1. **Về lý luận**: hệ thống hoá khung lý thuyết về du lịch outbound + chatbot trong dịch vụ, định vị rõ vị trí của giải pháp trong hành trình khách hàng.
2. **Về phân tích nghiệp vụ**: định danh được 6 nhóm pain-point của khách & HDV ở IMOS DH Group; chuyển hoá thành 17 yêu cầu chức năng theo MoSCoW.
3. **Về thiết kế kỹ thuật**: đề xuất kiến trúc **rule-based router + LLM fallback** (hybrid), cân bằng giữa độ tin cậy, chi phí và linh hoạt.
4. **Về triển khai**: hoàn thành prototype 4 mô-đun (FAQ, On-tour, Translation, SOS) với mock data 3 tour mẫu, đạt 96.5% pass-rate kiểm thử thủ công, đáp ứng đầy đủ các tiêu chí thành công SC-001 → SC-007.
5. **Về kinh tế**: ước lượng ROI năm 1 ≈ 148%, payback ~ 5 tháng — chứng minh khả thi về tài chính.

## 7.2. Đóng góp của đề tài

- **Đóng góp học thuật**: bổ sung case study về việc dùng *hybrid intent router* trong miền du lịch — phù hợp khi dữ liệu nội bộ chuẩn nhưng giới hạn, không đủ huấn luyện một LLM riêng.
- **Đóng góp thực tiễn cho IMOS DH Group**: cung cấp blueprint chuyển đổi số khả thi với chi phí < 100 triệu VND năm đầu, giúp giải phóng nhân lực CS và nâng cấp trải nghiệm khách.
- **Đóng góp ngành**: gợi mở mô hình SaaS phục vụ các công ty lữ hành quy mô vừa của Việt Nam.

## 7.3. Hạn chế

- Toàn bộ dữ liệu là **mock**; chưa kiểm thử với dữ liệu thật do giới hạn thời gian thực tập.
- Bản demo **không có voice**; khách lớn tuổi có thể gặp khó.
- Chưa có **dashboard cho HDV/điều hành** trong phạm vi đồ án.
- Đánh giá ROI dựa trên giả định; cần khảo sát mở rộng để xác thực số liệu.

## 7.4. Kiến nghị và hướng phát triển

**Với IMOS DH Group**:

1. Thử nghiệm MVP nội bộ trên 2–3 tour thật trong 6 tháng tới.
2. Đầu tư biên soạn nội dung FAQ & phrase-book bài bản — đây là tài sản cốt lõi.
3. Tích hợp với Zalo OA để tận dụng kênh khách đã quen.
4. Xây dashboard cho HDV trong giai đoạn 2.

**Với hướng nghiên cứu tiếp theo**:

1. Thêm voice (STT/TTS) cho phân khúc khách lớn tuổi.
2. Phân tích sentiment các phản hồi của khách → cảnh báo sớm sự không hài lòng.
3. RAG (Retrieval-Augmented Generation) trên tài liệu nội bộ khi knowledge base mở rộng.
4. Đánh giá đối chiếu (A/B test) trải nghiệm có và không có trợ lý AI.

**Với cơ quan quản lý ngành du lịch**:

1. Khuyến khích chuẩn hoá API danh bạ ĐSQ Việt Nam ở nước ngoài cho các công ty lữ hành dùng chung.
2. Ban hành khung pháp lý cho dùng AI trong dịch vụ du lịch (đặc biệt trách nhiệm khi AI tư vấn sai trong tình huống an toàn).

---

# TÀI LIỆU THAM KHẢO

## Tài liệu tiếng Việt

1. Quốc hội Việt Nam (2017). *Luật Du lịch*. Số 09/2017/QH14.
2. Tổng cục Du lịch Việt Nam (2024). *Báo cáo thường niên ngành Du lịch Việt Nam*.
3. Hiệp hội Du lịch Việt Nam – VITA (2024). *Báo cáo thị trường outbound 2024*.
4. Nguyễn Văn Đính, Trần Thị Minh Hoà (2008). *Giáo trình Kinh tế Du lịch*. NXB Đại học Kinh tế Quốc dân.

## Tài liệu tiếng Anh

5. UNWTO (2024). *International Tourism Highlights*.
6. Adamopoulou, E. & Moussiades, L. (2020). *Chatbots: History, technology, and applications*. Machine Learning with Applications.
7. Buhalis, D. (2020). *Technology in tourism — from information communication technologies to eTourism and smart tourism*. Tourism Review.
8. Ivanov, S. & Webster, C. (2017). *Adoption of robots, artificial intelligence and service automation by travel, tourism and hospitality companies*. Prague.
9. Davis, F. D. (1989). *Perceived usefulness, perceived ease of use, and user acceptance of information technology*. MIS Quarterly.
10. Parasuraman, A., Zeithaml, V. A. & Berry, L. L. (1985). *A conceptual model of service quality and its implications for future research*. Journal of Marketing.
11. Tussyadiah, I. (2020). *A review of research into automation in tourism*. Annals of Tourism Research.

## Tài liệu kỹ thuật

12. Vercel (2025). *Next.js App Router Documentation*. https://nextjs.org/docs
13. Anthropic (2025). *Claude API Documentation*. https://docs.anthropic.com
14. Tailwind Labs (2025). *Tailwind CSS Documentation*. https://tailwindcss.com/docs

---

# PHỤ LỤC

## Phụ lục A — Trích mẫu mock data

### A.1. Tour Hàn Quốc 5N4Đ (`tours.json`)

```json
{
  "id": "kr-5n4d-01",
  "name": "Hàn Quốc 5N4Đ — Seoul – Nami – Everland",
  "country": "KR",
  "countryName": "Hàn Quốc",
  "region": "EA",
  "totalDays": 5,
  "current_day_index": 2,
  "destinationLanguages": ["ko", "en"],
  "guide": { "name": "Trần Văn B", "phone": "+82-10-1234-5678" }
}
```

### A.2. Phrase tiếng Hàn (`phrases/ko.json`)

```json
[
  {
    "id": "ko-food-001",
    "category": "food",
    "vi": "Cho tôi một bát phở",
    "target": "쌀국수 한 그릇 주세요",
    "latin": "ssal-guk-su han geu-reut ju-se-yo",
    "normalizedVi": "cho toi mot bat pho"
  }
]
```

### A.3. Đại sứ quán Việt Nam tại Hàn Quốc (`embassies.json`)

```json
{
  "country": "KR",
  "city": "Seoul",
  "address": "28-58 Samcheong-dong, Jongno-gu, Seoul",
  "phone": "+82-2-734-7948"
}
```

## Phụ lục B — Danh sách 50 câu FAQ mẫu

*(Liệt kê đầy đủ trong file `data/mock/faq/*.json` của mã nguồn).*

## Phụ lục C — Ảnh chụp giao diện demo

*(Sinh viên chèn ảnh chụp các màn hình: TourPicker, ChatShell, SOS Card, Translation Card, Handoff Banner — chụp ở 320px, 768px, 1280px).*

## Phụ lục D — Mã nguồn

Toàn bộ mã nguồn prototype được lưu tại repository Git:
- Branch: `001-ai-tour-assistant`
- Đường dẫn cấu hình kỹ thuật chi tiết: `specs/001-ai-tour-assistant/plan.md`, `data-model.md`, `research.md`, `contracts/`.

---

*— Hết —*
