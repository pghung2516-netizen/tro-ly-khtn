---
name: mo-hinh-3d
description: Lấy hoặc tạo mô hình tương tác cho Khoa học tự nhiên THCS như phân tử 3D, tinh thể, lớp vỏ electron, liên kết hoá học, thấu kính, mạch điện. Mỗi mô hình là một file mở bằng trình duyệt, không cần mạng. Dùng khi cô nói mô hình, 3D, mô phỏng, cho học sinh xem cấu tạo.
---

# Mô hình tương tác

## 1. Tìm trong kho trước
Đọc `kho-mo-hinh/MUC-LUC.md`. Có sẵn thì chép file HTML vào thư mục bài của cô, xong. Đừng dựng lại thứ đã có.

Cô hỏi đúng một chất có trong `phan-tu.html` hoặc `lien-ket-hoa-hoc.html` thì đừng chép, chạy lệnh sau để mở ra là thấy ngay chất đó:

    node cong-cu/dong-goi.mjs phan-tu H2O "<thư mục bài>/Mô hình phân tử nước.html"
    node cong-cu/dong-goi.mjs lien-ket MgO "<thư mục bài>/Liên kết trong MgO.html"

## 2. Phân tử chưa có trong kho
Viết file dữ liệu theo mẫu `kho-mo-hinh/du-lieu/phan-tu-co-ban.json` (chỉ giữ chất cần dùng), rồi:

    node cong-cu/dong-goi.mjs phan-tu "du-lieu.json" "Tên mô hình.html"

- Toạ độ tính bằng ångström. Lấy độ dài liên kết và góc từ số đo thực nghiệm; phân tử lớn thì dùng toạ độ 3D của PubChem (`https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/TÊN_TIẾNG_ANH/SDF?record_type=3d`). PubChem là số **tính bằng mô hình**, lệch vài phần trăm so với đo, nên ghi nguồn vào `ghiChu` và tắt ý nói "số đo thực nghiệm".
- Không có mạng và không chắc số liệu thì nói với cô, không đoán toạ độ.
- `lienKet` ghi `[nguyên tử 1, nguyên tử 2, bậc]`, đếm từ 0. `goc` ghi `[bên này, ở giữa, bên kia]`.
- Chất ion (NaCl, MgO, CaCl₂...) **không** vẽ thành phân tử.

## 3. Loại khác
| Cần | Lệnh | Mẫu dữ liệu |
|---|---|---|
| Liên kết ion hoặc cộng hoá trị khác | `dong-goi.mjs lien-ket` | `lien-ket-hoa-hoc.json` |
| Thấu kính | `dong-goi.mjs thau-kinh` | `thau-kinh.json` |
| Tinh thể kiểu NaCl | `dong-goi.mjs tinh-the` | `tinh-the-nacl.json` |

## 4. Thứ kho chưa có (nam châm, pH, chuyển động...)
Hỏi cô chọn một, nghiêng về cách đầu nếu cô cần gấp:

- **Mô phỏng PhET** tại phet.colorado.edu, hoặc ứng dụng PhET để dùng không cần mạng. Chỉ đưa liên kết, **không chép file PhET** vào thư mục vì giấy phép không cho dùng thương mại.
- **Tự viết bằng khuôn chung**:
  1. Đọc `kho-mo-hinh/nguon/mach-dien.js` (mẫu) và `khung-rieng.js` (đồ nghề có sẵn: `khung`, `nhomNut`, `keo`, `congTac`, `vungVe`, `ketQua`, `so`).
  2. Viết `<thư mục bài>/_nguồn/mo-hinh.js` theo đúng cấu trúc đó: hàm tính tách riêng, vẽ trong khung 1000 × 640, số liệu và câu kết luận đưa qua `ketQua` để nút Che đáp án che được. Số ghi ngay trên hình thì thêm `dapAn:true`.
  3. `node cong-cu/dong-goi.mjs rieng "<...>/_nguồn/mo-hinh.js" "<thư mục bài>/Tên mô hình.html"`. Máy chạy thử mọi nút và thanh trượt, thấy lỗi hay số NaN thì không cho đóng gói.
  4. Thử hàm tính với ít nhất 5 bộ số tính tay, ghi vào báo cáo.

Không viết file HTML rời kiểu khác: sẽ nhỏ xíu một góc tivi và mỗi mô hình một kiểu.

## Luôn có
- Câu ghi rõ mô hình đơn giản hoá chỗ nào (tỉ lệ, màu sắc).
- Chữ đủ to để đọc trên tivi.
- Một câu hỏi để cô hỏi lớp **trước khi** bấm "Hiện đáp án".

Tự mở file kiểm nếu trình duyệt dùng được. Không mở được thì nói rõ là chưa xem tận mắt.
