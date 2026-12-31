---
name: kiem-dung-sai
description: Kiểm kiến thức, phương trình, số liệu, tên chất, cỡ chữ và mục bắt buộc của giáo án, slide, phiếu, đề, mô hình trước khi giao cho cô. Bắt buộc chạy với mọi thành phẩm; cũng dùng khi cô nhờ soát lỗi một file có sẵn.
---

# Kiểm đúng sai

Cô sẽ đứng trước 40 học sinh với file này. Một lỗi kiến thức làm mất tin nhiều hơn mười slide đẹp.

## 1. Máy kiểm
    node cong-cu/kiem.mjs file "giáo án.docx" "slide.pptx" "phiếu.docx"

- **LỖI**: sửa hết rồi chạy lại tới khi không còn. Lỗi do trích sách cũ hoặc cố ý cho sai để học sinh tìm thì giữ và ghi vào "Cô cần xem lại".
- **Xem lại**: đọc từng dòng, sửa nếu đúng là lỗi.
- "đã kiểm 0 phương trình" trong bài có phương trình nghĩa là máy không đọc được (công thức nằm trong hình): chép từng phương trình ra và chạy `node cong-cu/kiem.mjs pt "..."`.

Còn có `khoi-luong H2SO4` và `thau-kinh <f> <d> <cao>`.

## 2. Tự kiểm, máy không làm thay
Đọc lại **file đã xuất**, không đọc bản nháp trong đầu.
- Từng câu kết luận: có trong sách hoặc yêu cầu cần đạt không? Có trường hợp ngoại lệ làm câu sai không ("mọi", "luôn", "chỉ")?
- Từng đáp số: giải lại bằng cách khác.
- Từng hình: nhãn đúng chỗ, chiều mũi tên, số electron, chiều dòng điện, tia sáng có mũi tên, tia kéo dài vẽ nét đứt.
- Đơn vị, chữ số, dấu phẩy thập phân.
- Giáo án, slide, phiếu dùng **cùng** số liệu, cùng tên gọi.
- Vừa sức lớp: không dùng kiến thức lớp trên. Ví dụ lớp 7 chưa học phương trình hoá học, lớp 9 vẽ ảnh qua thấu kính bằng sơ đồ tỉ lệ chứ không bắt buộc công thức thấu kính.
- Lỗi hiểu sai kinh điển: "phân tử NaCl", electron chạy theo quỹ đạo tròn thật, nặng rơi nhanh hơn, dòng điện bị "dùng hết" qua bóng đèn, ảnh ảo hứng được trên màn.
- Mở ảnh từng trang, từng slide: chữ không tràn, không đè, không mất dấu.

Sửa file sau khi kiểm thì **kiểm lại từ đầu**.

## 3. Báo cho cô
- **Đã kiểm**: kể việc thật sự đã làm, có số ("5 phương trình, 3 đáp số tính lại").
- **Cô cần xem lại**: tối đa 6 dòng, việc quan trọng trước, chỉ rõ trang hoặc slide. Luôn nêu: phần nào chưa đối chiếu sách giáo khoa, thí nghiệm nào cần làm thử.

Không nói "chính xác tuyệt đối". Không nói đã kiểm thứ chưa kiểm.
