# Cài lên máy cô (Windows 10, 11)

Dành cho người cài. Làm một lần, cần mạng.

## 1. Cài phần mềm
Mở **PowerShell** rồi chạy từng dòng:

    winget install --id 9PLM9XGG6VKS -s msstore
    winget install Git.Git
    winget install OpenJS.NodeJS.LTS
    winget install --id Microsoft.PowerShell --source winget

Dòng cuối cài PowerShell 7. Dòng đầu cài ứng dụng ChatGPT, Codex nằm trong đó. Thiếu PowerShell 7 thì Codex dùng PowerShell cũ của Windows, dễ đọc vỡ chữ tiếng Việt.

Không có lệnh `winget` thì cài "App Installer" trong Microsoft Store, hoặc tải ứng dụng ChatGPT từ Microsoft Store, Git và Node.js LTS từ trang chủ của chúng. Cài xong thì **đóng PowerShell rồi mở lại**.

## 2. Lấy bộ trợ lý về

    cd "$HOME\Documents"
    git clone https://github.com/pghung2516-netizen/tro-ly-khtn.git "Tro ly KHTN"
    cd "Tro ly KHTN"
    node cong-cu/thu.mjs

Dòng cuối phải là **Đạt 13/13**. Đường dẫn nên ngắn; tránh đặt trong OneDrive vì file đang đồng bộ dễ bị khoá.

Tạo lối tắt ngoài màn hình nền cho cô (chuyển thư mục đi chỗ khác thì chạy lại):

    node cong-cu/loi-tat.mjs

Có bốn biểu tượng: **Soạn bài mới**, **Bài mới của cô**, **Bài cũ của cô**, **Hướng dẫn trợ lý**.

## 3. Mở trong Codex
1. Mở ứng dụng ChatGPT, đăng nhập bằng tài khoản của cô, chọn **Codex** ở góc trên bên trái.
2. Bấm Ctrl+O, chọn thư mục `Tro ly KHTN`, để chế độ **Local**. Sau đó bấm đúp **Soạn bài mới** ngoài màn hình: phải mở đúng thư mục này.
3. Để quyền ở mức chỉ được ghi trong thư mục dự án. Lần đầu Windows có thể hỏi quyền quản trị để dựng vùng an toàn, bấm đồng ý.
4. Gõ: `em làm được gì cho cô?`. Trả lời xưng "em", gọi "cô" và kể đúng các việc là đã nhận bộ trợ lý.

## 4. Đưa bài cũ của cô vào
- Chép 5 đến 10 giáo án, slide cô ưng nhất vào `BAI-CUA-CO\1-bai-cu` (chép, không chuyển).
- Sách giáo khoa PDF nếu có: `BAI-CUA-CO\2-sach-giao-khoa`.
- Gõ: `học theo bài cũ của cô`, rồi để cô đọc và sửa phần tóm tắt.

Các file này chỉ nằm ở máy cô, đã chặn không cho đưa lên GitHub. Khi soạn bài, phần nội dung Codex đọc vẫn được gửi tới OpenAI để xử lí, nên **không bỏ bảng điểm, danh sách học sinh** vào đây. Nên tắt mục cho phép dùng nội dung để huấn luyện trong phần Data controls của tài khoản ChatGPT.

## 5. Thử trước giờ dạy
Cắm HDMI, mở một file `(chiếu tivi).html` bằng Chrome hoặc Edge, bấm F. Mở file PowerPoint cùng bài, xem hết một lượt, bấm thử nút "Mở mô hình tương tác".

In `HUONG-DAN-CHO-CO.pdf` (4 trang) cho cô, ghi tên và số điện thoại của mình vào cuối trang 4.

## Cập nhật về sau
Cô gõ `cập nhật trợ lý`. Codex cần mạng để tải bản mới nên sẽ hỏi quyền, bấm đồng ý. Bài của cô không bị đụng tới.

## Hỏng thì xem
| Dấu hiệu | Làm gì |
|---|---|
| `node` không nhận ra | Đóng hết cửa sổ Codex, PowerShell rồi mở lại. Chưa cài thì trợ lý sẽ xin phép cài giúp |
| Codex đọc file ra chữ lạ kiểu `GiÃ¡o Ã¡n` | Chưa có PowerShell 7. Cài theo mục 1 rồi mở lại Codex |
| Codex không biết soạn theo mẫu | Đang mở nhầm thư mục. Phải mở đúng thư mục có file `AGENTS.md` |
| Báo "KHÔNG GHI ĐƯỢC" khi xuất file | File đó đang mở trong Word, PowerPoint. Đóng lại rồi bảo làm tiếp |
| Cập nhật báo lỗi | Chụp màn hình gửi người cài, đừng bấm gì thêm |
