/** Quy trình chi tiết từng bài — dùng cho accordion & điều hướng bước */
export interface LessonStep {
  text: string;
}

export const LESSON_STEPS: LessonStep[][] = [
  // ─── BÀI 1: Thao tác cơ bản với tệp tin và thư mục ───
  [
    { text: '1. Mở File Explorer: Nhấn tổ hợp phím Windows + E hoặc nhấp vào biểu tượng thư mục trên thanh tác vụ.' },
    { text: '2. Truy cập ổ đĩa: Nhấp vào This PC, sau đó truy cập một ổ đĩa không phải ổ hệ thống (ví dụ: ổ D: hoặc E:). Nếu chỉ có ổ C:, vào thư mục Documents.' },
    { text: '3. Tạo thư mục học thuật mới: Nhấp chuột phải vào khoảng trống → chọn New → Folder. Đặt tên thư mục là ThucHanh_NguyenTungDuong. Nhấn Enter.' },
    { text: '4. Vào thư mục vừa tạo: Nhấp đúp vào thư mục ThucHanh_NguyenTungDuong để truy cập vào bên trong.' },
    { text: '5. Tạo tệp văn bản đầu tiên: Nhấp chuột phải vào khoảng trống → New → Text Document. Đặt tên là GhiChu.txt. Nhấn Enter.' },
    { text: '6. Đổi tên tệp tin: Nhấp chuột phải vào tệp GhiChu.txt → chọn Rename. Đổi tên thành GhiChuQuanTrong.txt. Nhấn Enter.' },
    { text: '7. Tạo thư mục con TaiLieu: Trong thư mục ThucHanh_NguyenTungDuong, nhấp chuột phải → New → Folder. Đặt tên là TaiLieu.' },
    { text: '8. Sao chép tệp tin (Copy & Paste): Nhấp chuột phải vào GhiChuQuanTrong.txt → chọn Copy (hoặc Ctrl + C). Nhấp đúp vào thư mục TaiLieu, nhấp chuột phải → Paste (Ctrl + V) để tạo bản sao.' },
    { text: '9. Di chuyển tệp tin (Cut & Paste): Tạo tệp DiChuyen.txt trong ThucHanh_NguyenTungDuong. Nhấp chuột phải → chọn Cut (Ctrl + X). Vào thư mục TaiLieu, nhấp chuột phải → Paste (Ctrl + V). Tệp gốc biến mất khỏi vị trí cũ.' },
    { text: '10. Xóa tệp vào Thùng rác: Trong thư mục TaiLieu, nhấp chuột phải vào GhiChuQuanTrong.txt → chọn Delete. Tệp chuyển vào Recycle Bin.' },
    { text: '11. Xóa vĩnh viễn (không qua Thùng rác): Chọn tệp DiChuyen.txt, nhấn giữ phím Shift + Delete. Xác nhận cảnh báo để xóa hoàn toàn khỏi hệ thống.' },
    { text: '12. Khôi phục từ Thùng rác: Mở Recycle Bin trên màn hình nền. Tìm GhiChuQuanTrong.txt, nhấp chuột phải → chọn Restore. Tệp quay lại vị trí ban đầu.' },
  ],

  // ─── BÀI 2: Tìm kiếm học thuật Y khoa ───
  [
    { text: '1. Xác định chủ đề và từ khóa: Lựa chọn chủ đề "Liệu pháp miễn dịch trong điều trị ung thư (cancer immunotherapy)" và tìm hiểu cơ chế hoạt động của hệ miễn dịch, các loại liệu pháp (checkpoint inhibitors, CAR-T, vaccine).' },
    { text: '2. Truy cập cơ sở dữ liệu: Mở trình duyệt web, truy cập Google Scholar và Elicit để phục vụ tìm kiếm các bài báo khoa học đã qua phản biện.' },
    { text: '3. Xây dựng biểu thức Boolean nâng cao: Thiết lập các từ khóa chuyên sâu kết hợp toán tử Boolean: ("Artificial Intelligence" OR "AI") AND "medical diagnosis" AND "machine learning" AND "medical imaging".' },
    { text: '4. Thực hiện truy vấn trên Google Scholar: Nhập biểu thức Boolean vào thanh tìm kiếm Google Scholar và nhấn Enter để lấy danh sách các bài báo liên quan.' },
    { text: '5. Lọc kết quả theo thời gian: Áp dụng bộ lọc thời gian để giới hạn các tài liệu y học từ năm 2017 đến năm 2024 để đảm bảo tính thời sự và cập nhật.' },
    { text: '6. Khảo sát danh sách bài báo: Lọc ra các bài báo từ các tạp chí y học chính thống có tầm ảnh hưởng lớn như Nature Medicine, The Lancet Oncology, JMIR và WHO.' },
    { text: '7. Trích xuất thông tin học thuật: Ghi lại siêu dữ liệu quan trọng của 11 tài liệu gồm: Tác giả, Nhà xuất bản, Phương pháp nghiên cứu, Số lần trích dẫn và Năm xuất bản.' },
    { text: '8. Đánh giá độ tin cậy theo 5 tiêu chí: Đánh giá và chấm điểm từng nguồn tài liệu dựa trên: Uy tín tác giả, Nhà xuất bản, Phương pháp nghiên cứu, Số lần trích dẫn và Tính cập nhật.' },
    { text: '9. Tải tài liệu bản đầy đủ (PDF Full-text): Nhấp vào các liên kết PDF để tải 11 tài liệu nghiên cứu gốc về thư mục lưu trữ.' },
    { text: '10. Lập bảng đối soát Excel: Xây dựng bảng tính Excel phân loại rõ ràng 11 tài liệu theo điểm số tin cậy giảm dần để đưa ra nhận xét khoa học chính xác.' },
    { text: '11. Hoàn thiện và xuất báo cáo: Lưu bảng tính và viết phần kết luận tổng hợp thẩm định nguồn y khoa, sau đó xuất file PDF nộp bài.' },
  ],

  // ─── BÀI 3: Kỹ nghệ Prompt Dược học ───
  [
    { text: '1. Xác định 3 tác vụ học tập: Lựa chọn 3 chủ đề y dược gồm: (1) Tóm tắt bài báo về cá thể hóa điều trị, (2) Giải thích cơ chế Kháng kháng sinh (AMR), (3) Tạo tình huống ca lâm sàng về sử dụng kháng sinh.' },
    { text: '2. Tác vụ 1 - Prompt cơ bản: Nhập câu lệnh: "Hãy tóm tắt bài báo nghiên cứu về cá thể hóa trong điều trị." AI trả lời khái quát và thiếu cấu trúc.' },
    { text: '3. Tác vụ 1 - Prompt cải tiến: Thêm yêu cầu phân chia 3 phần rõ ràng: Mục tiêu nghiên cứu, Phương pháp lựa chọn bệnh nhân, Kết quả lâm sàng bằng các gạch đầu dòng ngắn gọn.' },
    { text: '4. Tác vụ 1 - Prompt nâng cao: Gán vai trò Bác sĩ chuyên khoa hướng dẫn bác sĩ nội trú. Yêu cầu báo cáo giao ban gồm 4 phần (Câu hỏi lâm sàng, Căn cứ di truyền, Tỷ lệ đáp ứng, Giá trị ứng dụng), văn văn chuyên nghiệp và sắc bén.' },
    { text: '5. Tác vụ 2 - Prompt cơ bản: Nhập câu lệnh ngắn: "Kháng kháng sinh là gì?" AI đưa ra câu trả lời định nghĩa khô khan, khó hình dung.' },
    { text: '6. Tác vụ 2 - Prompt cải tiến: Yêu cầu giải thích cơ chế vi khuẩn kháng lại thuốc theo 3 bước cơ bản, sau đó tổng quan và đưa ra khái niệm dễ nhớ.' },
    { text: '7. Tác vụ 2 - Prompt nâng cao: Gán vai trò Giảng viên Vi sinh giảng cho sinh viên năm nhất. Sử dụng phép ẩn dụ vi khuẩn lẩn tránh thuốc và kết thúc bằng câu hỏi tư duy về nguy cơ tự ý ngừng thuốc sớm.' },
    { text: '8. Tác vụ 3 - Prompt cơ bản: Nhập: "Tạo câu hỏi ôn tập về cách sử dụng thuốc kháng sinh." AI tạo câu hỏi chung chung, không có định hướng rõ ràng.' },
    { text: '9. Tác vụ 3 - Prompt cải tiến: Yêu cầu tạo 5 câu hỏi trắc nghiệm 4 đáp án về nguyên tắc sử dụng kháng sinh điều trị nhiễm khuẩn đường hô hấp, kèm đáp án ở cuối.' },
    { text: '10. Tác vụ 3 - Prompt nâng cao: Gán vai trò Dược sĩ lâm sàng hướng dẫn bác sĩ nội trú. Tạo bài tập tình huống (Case study) gồm 3 ca lâm sàng kê đơn sai nguyên tắc. Yêu cầu giải thích chi tiết dựa trên dược động học/dược lực học (PK/PD).' },
    { text: '11. Đúc kết nguyên tắc CLEAR và CRAC: Rút ra 5 nguyên tắc viết prompt hiệu quả: Context (Bối cảnh), Role (Vai trò), Action (Hành động), Audience (Độc giả), Refine/Criteria (Tiêu chí ràng buộc), kết hợp tư duy phản biện chống ảo giác AI.' },
  ],

  // ─── BÀI 4: Giao tiếp & Hợp tác đám mây ───
  [
    { text: '1. Thiết lập Board Trello: Tạo Board dự án nhóm VNU1001_E252023 về chủ đề "Phân tích case lâm sàng tăng huyết áp – đánh giá và đề xuất điều trị". Phân chia 4 cột: To Do, In Progress, Review, Done.' },
    { text: '2. Phân công công việc và nhãn (Labels): Tạo các Card công việc cho 5 thành viên (Duyên, Dũng, Diệp, Dương, Đăng). Gán due dates, checklists, và nhãn màu để trực quan hóa.' },
    { text: '3. Kết nối đa công cụ (Trello & Teams): Liên kết Trello với Microsoft Teams và Google Docs để đồng bộ hóa. Thiết lập Butler Power-Up để tự động thông báo khi có thay đổi thẻ.' },
    { text: '4. Họp đồng bộ qua Google Meet / Teams: Lên lịch họp định kỳ để chia sẻ màn hình duyệt slide PowerPoint y khoa, sử dụng Breakout Rooms thảo luận cặp và ghi hình cuộc họp.' },
    { text: '5. Đồng sáng tạo tài liệu Google Docs: Tạo tệp Docs báo cáo chính, phân quyền cho thành viên và bật chế độ ngoại tuyến (Offline mode) đề phòng mạng không ổn định.' },
    { text: '6. Biên tập chéo bằng Suggesting Mode: Đóng góp nội dung chuyên môn bằng chế độ Gợi ý (Suggesting) để tránh ghi đè nội dung của nhau.' },
    { text: '7. Sử dụng Comments để phản biện y học: Bôi đen và để lại nhận xét (Comments) để trao đổi về các chỉ số xét nghiệm (Creatinin, LDL-C) và tương tác thuốc.' },
    { text: '8. Quản lý lịch sử phiên bản (Version History): Sử dụng Version History trong Google Docs để theo dõi chi tiết đóng góp của từng thành viên và khôi phục khi cần thiết.' },
    { text: '9. Giao tiếp nhóm thông minh trên Teams: Tổ chức thảo luận theo luồng hội thoại (thread) cho từng chủ đề (VD: mục tiêu LDL-C theo ESC 2024) và ghim tin nhắn quan trọng để tránh trôi thông tin.' },
    { text: '10. Tạo không gian Drive và quy chuẩn đặt tên: Khởi tạo thư mục dùng chung phân cấp 5 thư mục con, quy định đặt tên tệp thống nhất 100% dạng [STT]_[Tên nội dung].' },
    { text: '11. Phân quyền và bảo mật tài nguyên: Thiết lập phân quyền truy cập chi tiết (Editor/Viewer) cho từng tệp trên Drive và kích hoạt bảo mật hai lớp (2FA) cho toàn bộ tài khoản nhóm.' },
  ],

  // ─── BÀI 5: Sáng tạo nội dung số với AI ───
  [
    { text: '1. Xác định đề tài chiến dịch: Lựa chọn chủ đề "Tương lai của Trí tuệ Nhân tạo trong Giáo dục: Cá nhân hóa và Chuyển đổi số" để xây dựng bài viết Blog và thiết kế Infographic.' },
    { text: '2. Lên ý tưởng dàn ý với Google Gemini: Soạn prompt yêu cầu Gemini lập dàn ý bài viết 800 từ gồm 3 luận điểm chính, số liệu dự đoán và phần kết luận mở.' },
    { text: '3. Đánh giá và chỉnh sửa dàn ý: Nhận diện điểm yếu "văn mẫu" của AI. Tiến hành gạch bỏ số liệu bịa đặt về thị trường, thay bằng số liệu thực tế về tỷ lệ SV dùng AI tại Việt Nam.' },
    { text: '4. Bổ sung tư duy phản biện cá nhân: Viết thêm phần "Hiệu ứng teo cơ nhận thức" (Cognitive Atrophy) do lạm dụng AI vào thân bài bài viết (chiếm 40% dung lượng).' },
    { text: '5. Định hình phong cách Storytelling: Viết lại mở bài bằng câu chuyện kể sinh động, điều chỉnh văn phong từ báo cáo khoa học sang gần gũi với độc giả đại chúng.' },
    { text: '6. Tạo hình ảnh minh họa bằng DALL-E 3: Nhập prompt tiếng Anh mô tả lớp học tương lai sử dụng VR và holographic. Tạo bức ảnh 3D sắc nét làm hình minh họa Slide.' },
    { text: '7. Chỉnh sửa hậu kỳ hình ảnh: Sử dụng Canva che đi các ký tự vô nghĩa do AI vẽ lỗi trên bảng đen, ghi đè tiêu đề "Giáo dục 4.0" cho đồng bộ.' },
    { text: '8. Thiết kế Infographic trên Canva AI: Nhập prompt Canva tạo template infographic phong cách tối giản xanh lá cây và công nghệ, có bố cục rõ ràng.' },
    { text: '9. Hiệu đính bố cục và phông chữ: Thay đổi phông chữ tiếng Việt không bị lỗi font, tăng cỡ chữ, bôi đậm tiêu đề để nhấn mạnh các ý chính.' },
    { text: '10. Đánh giá đạo đức sáng tạo AI: Thực hiện nguyên tắc đạo đức: ghi rõ chú thích "Sản phẩm có sự hỗ trợ của AI", kiểm chứng số liệu, và viết prompt tối ưu để tiết kiệm năng lượng máy chủ.' },
  ],

  // ─── BÀI 6: Sử dụng AI có trách nhiệm và đạo đức trong học tập ───
  [
    { text: '1. Nghiên cứu chính sách AI của VNU: Tìm hiểu quy định VNU1001 về việc AI là công cụ bổ trợ không thay thế tư duy độc lập và yêu cầu minh bạch khai báo sử dụng AI.' },
    { text: '2. So sánh đối chiếu chính sách: So sánh chính sách ĐHQGHN với VinUni và RMIT để thấy sự khác biệt giữa tự giác minh bạch và chế tài định lượng kỹ thuật.' },
    { text: '3. Soạn Prompt 1 và phân tích cấu trúc: Yêu cầu ChatGPT đóng vai chuyên gia Dược tễ học lập dàn ý tiểu luận chủ đề: "Lạm dụng Corticoid trong cộng đồng tại Việt Nam".' },
    { text: '4. Soạn Prompt 2 để tinh chỉnh chi tiết: Tinh chỉnh phần thực trạng, yêu cầu xoáy sâu vào vấn nạn tự ý mua Corticoid trị bệnh hô hấp ở trẻ em và lạm dụng Corticoid trong kem trộn.' },
    { text: '5. Thu thập từ khóa học thuật MeSH: Yêu cầu AI gợi ý các từ khóa MeSH (Self Medication, Topical Corticosteroids/adverse effects) phục vụ tra cứu trên PubMed và Cochrane.' },
    { text: '6. Soạn Prompt 3 để phản biện rủi ro: Kích hoạt vai trò thành viên hội đồng phản biện đạo đức để phát hiện ảo giác AI, thiên lệch logic (Blaming Bias) và rủi ro tự ý cai corticoid.' },
    { text: '7. Kiểm chứng và loại bỏ ảo giác: Phát hiện AI tự bịa số liệu "65% nhà thuốc bán corticoid không đơn". Loại bỏ con số này và thay bằng số liệu thực tế từ nghiên cứu PubMed.' },
    { text: '8. Đối chiếu chéo Dược lý và Pháp lý: Đối chiếu các cơ chế của Corticoid với Dược thư Quốc gia Việt Nam 2022 và Thông tư 52/2017/TT-BYT của Bộ Y tế về quản lý thuốc kê đơn.' },
    { text: '9. Biên soạn lại bằng ngôn ngữ cá nhân: Viết lại bài luận bằng ngôn ngữ học thuật cá nhân, tích hợp các từ khóa đã kiểm chứng, tránh copy-paste trực tiếp từ AI.' },
    { text: '10. Xây dựng 6 nguyên tắc sử dụng AI: Đúc kết Bộ 6 Nguyên Tắc Vàng (Tư duy độc lập, Hoài nghi lâm sàng, Đối chiếu chéo, Bảo mật dữ liệu, Minh bạch liêm chính, Không làm hại) và thiết kế Infographic Canva.' },
  ],
];
