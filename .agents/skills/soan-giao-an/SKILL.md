---
name: soan-giao-an
description: Soạn giáo án, kế hoạch bài dạy môn Khoa học tự nhiên THCS (Vật lí, Hoá học, Sinh học lớp 6 đến 9) thành file Word theo Phụ lục IV Công văn 5512. Dùng khi cô nói soạn giáo án, kế hoạch bài dạy, KHBD, chia tiết, sửa giáo án cũ.
---

# Soạn giáo án

Ra một file Word cô in nộp được và cầm lên lớp dạy được.

## Trước khi viết
1. Đọc `chuan/quy-dinh-hien-hanh.md`, `chuan/phu-luc-4-cv5512.md`. Tìm bài trong `chuan/yeu-cau-can-dat/lop-N.md`, **chép đúng** các yêu cầu cần đạt liên quan.
2. Có sách trong `BAI-CUA-CO/2-sach-giao-khoa` thì đọc đúng bài đó. Có `BAI-CUA-CO/phong-cach.md` thì đọc.
3. Bài nhiều tiết: cô không nói rõ thì soạn đủ cả bài, tách rõ từng tiết, ghi tổng số tiết vào "Cô cần xem lại" vì tuỳ phân phối chương trình của trường.
4. Chọn **một hiện tượng thật** học sinh thấy được để mở bài, và quay lại giải thích nó ở cuối bài.

## Khung bắt buộc
Đầu trang: phần Trường, Tổ, Họ và tên giáo viên **máy tự đặt, không gõ lại** (cô cho tên thì ghi `truong:`, `to:`, `giaoVien:` ở đầu file; không cho thì để máy chừa dấu chấm, không bịa). Em viết TÊN BÀI DẠY, Môn học, lớp, Thời gian thực hiện.

- **I. Mục tiêu**: 1. Kiến thức, 2. Năng lực (năng lực khoa học tự nhiên, năng lực chung), 3. Phẩm chất. Mỗi mục tiêu bắt đầu bằng động từ đo được: nêu, vẽ, tính, giải thích, tiến hành. Không dùng "hiểu", "nắm được".
- **II. Thiết bị dạy học và học liệu**: chia giáo viên, học sinh; ghi số lượng cho mỗi nhóm; ghi tên file slide, mô hình, phiếu đi kèm.
- **III. Tiến trình dạy học**: Hoạt động 1 Mở đầu, 2 Hình thành kiến thức mới (chia 2.1, 2.2... mỗi mục một ý), 3 Luyện tập, 4 Vận dụng. Tên hoạt động có số phút.

Mỗi hoạt động, kể cả 2.1, 2.2, đủ bốn mục: a) Mục tiêu, b) Nội dung, c) Sản phẩm, d) Tổ chức thực hiện. Mục d là bảng hai cột "Hoạt động của giáo viên và học sinh" và "Sản phẩm dự kiến", chia bốn bước đúng tên: Chuyển giao nhiệm vụ; Thực hiện nhiệm vụ; Báo cáo, thảo luận; Kết luận, nhận định.

## Dạy cho ra khoa học
- Học sinh **quan sát, đo, thử trước**, giáo viên giải thích sau. Không để kết luận xuất hiện trước khi học sinh có bằng chứng.
- Hoạt động hình thành kiến thức có ít nhất một chỗ học sinh trả lời theo ba ý: em khẳng định gì, bằng chứng nào, vì sao.
- Mỗi hoạt động chính ghi một **lỗi học sinh hay mắc** và câu hỏi gợi mở để gỡ.
- Có việc cho em làm nhanh và gợi ý cho em còn yếu.
- Sản phẩm phải là **đáp án cụ thể**, không viết "câu trả lời của học sinh".
- Tổng số phút mỗi tiết là 45, tính cả ổn định và chuyển hoạt động. Cộng lại bằng máy.
- Thí nghiệm thì theo `thi-nghiem`.

## Trình bày
Em chỉ viết **nội dung** bằng Markdown, máy dựng thành Word đúng thể thức (A4, lề trái 3 cm, Times New Roman 13, bảng lặp dòng tiêu đề). Không tự viết mã tạo Word.

1. Đọc `mau/giao-an-mau.md`, viết `<thư mục bài>/_nguồn/giao-an.md` theo đúng khung đó, giữ nguyên tên mục.
2. Chạy `node cong-cu/lam-word.mjs "<...>/_nguồn/giao-an.md" "<thư mục bài>/Giáo án - <Tên bài>.docx"`.

Cách viết: `**đậm**`, `*nghiêng*`; công thức gõ thường `H2O` là có chỉ số dưới; ion gõ `Na^+^`, `SO~4~^2-^`. Trong ô bảng, xuống dòng bằng `<br>`, gạch đầu dòng bằng `- `. `{cột 6 4}` trước bảng chỉnh tỉ lệ cột. `![Chú thích](kho:lien-ket-NaCl-2-sau){9 cm}` chèn ảnh trong kho. `===` sang trang.

Mỗi bước tổ chức thực hiện là **một hàng riêng** của bảng, sản phẩm đặt ngang hàng với bước sinh ra nó. Bước không sinh sản phẩm thì **để trống ô**, không viết câu đệm như "Học sinh nhắc lại nhiệm vụ". Mỗi việc mở đầu bằng "GV" hoặc "HS", câu cô hỏi viết nguyên văn trong ngoặc kép.

Soạn theo kiểu của cô thì dùng skill `documents` có sẵn của Codex, lấy file cũ gần nhất làm khuôn, giữ phông, bảng, cách đánh số; nhưng vẫn đủ các mục trên. Kiểu của cô thiếu mục nào thì thêm và nói cho cô biết.

Xem lại từng trang nếu mở được, rồi chạy `kiem-dung-sai`.
