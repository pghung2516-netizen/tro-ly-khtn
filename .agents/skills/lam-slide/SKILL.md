---
name: lam-slide
description: Làm slide bài giảng Khoa học tự nhiên THCS thành PowerPoint sửa được và slide web có mô hình 3D xoay ngay trong slide, để cô chiếu lên tivi. Dùng khi cô nói làm slide, PowerPoint, bài giảng, trình chiếu, làm đẹp slide cũ.
---

# Làm slide

Em chỉ viết **nội dung** vào một file JSON. Máy dựng lo bố cục, cỡ chữ, màu, và chặn slide tràn chữ. Không tự viết mã dựng slide.

1. Đọc `mau/slide-mau.json` (có đủ mọi kiểu) và `kho-mo-hinh/MUC-LUC.md` (ảnh, mô hình có sẵn).
2. Viết `<thư mục bài>/_nguồn/slide.json`.
3. Chạy hai lệnh, ra hai bản cùng nội dung:
   - `node cong-cu/lam-slide.mjs "<...>/_nguồn/slide.json" "<thư mục bài>/<Tên bài>.pptx"`
   - `node cong-cu/lam-slide.mjs "<...>/_nguồn/slide.json" "<thư mục bài>/<Tên bài> (chiếu tivi).html"`
4. Máy báo "CHƯA XUẤT ĐƯỢC" thì sửa đúng chỗ đó. Dòng "Xem lại" cũng phải xử lí.

Đặt đúng hai tên đó, vì tờ hướng dẫn của cô ghi như vậy. Nói với cô: bản PowerPoint để sửa và in; bản **(chiếu tivi)** bấm đúp là chạy, không cần mạng, mô hình nằm ngay trong slide. File mô hình `.html` đi kèm phải ở cùng thư mục.

## Các kiểu slide
Trường chung: `kieu`, `tieuDe`, `phut`, `ghi` (lời giảng, bắt buộc). Đầu file có `ten`, `tongPhut`.

| kieu | Trường riêng | Dùng khi |
|---|---|---|
| `mo-dau` | `phu`, `hinh` | câu hỏi mở bài |
| `hinh` | `hinh`, `y` (0–4 ý ngắn) | quan sát, giảng một ý |
| `cau-hoi` | `hoi`, `viec`, `dapAn`, `hinh`, `hinhDapAn` (hình thay vào ở slide đáp án) | hỏi rồi mới hiện đáp án (tự tách 2 slide) |
| `so-sanh` | `cot`: 2 × `{ten, hinh, y}` | phân biệt hai thứ |
| `bang` | `cot`, `hang`, `cheCot` (cột bị che, tính từ 0), `rongCot` | bảng; có `cheCot` thì tự tách 2 slide |
| `cac-buoc` | `buoc` (≤ 5), `hinh` | quy trình, cách giải |
| `mo-hinh` | `moHinh` (tên file html), `hinh`, `hoi`, `mo` (chất mở sẵn, vd `"H2O"`) | mô hình tương tác |
| `ghi-nho` | `cau`, `y` | chốt bài, dặn về nhà |

`hinh` là một trong các dạng, hoặc mảng 2–3 hình đặt cạnh nhau. Thêm `chuThich` được.
- `"kho:phan-tu-H2O"`: ảnh trong `kho-mo-hinh/anh`.
- `{"anh":"đường dẫn"}`: ảnh PNG, JPG của cô, tính từ chỗ file JSON.
- `{"nguyenTu":"Na"}`: máy tự vẽ đúng số electron từng lớp, từ H đến Ca. Vẽ ion mà chưa ghi dấu thì thêm số electron: `{"nguyenTu":"Na","electron":10}`.
- `{"dungCu":[{"loai":"coc","mau":"F6E98A","ten":"Nước chanh"},{"loai":"ong-nghiem","luong":0.4,"ten":"Mẫu 2"}]}`: dụng cụ vẽ sẵn, đặt cạnh nhau. Loại: `coc binh-tam-giac ong-nghiem ong-dong den-con nhiet-ke giay-quy giay-chi-thi luc-ke nam-cham bong-den pin`. `mau`: màu chất lỏng, hoặc màu giấy sau khi thử; `luong`: mức từ 0 đến 1; `"sang":true` đèn sáng, `"chay":false` đèn cồn tắt.
- `{"thang":{"loai":"pH","vung":true,"danhDau":[{"tai":3,"ten":"Giấm"}]}}`: thang pH có màu. `vung` ghi tính acid, trung tính, tính base, chỉ dùng ở slide đáp án. Thang khác: `{"thang":{"tu":0,"den":100,"buoc":20,"donVi":"°C","danhDau":[...]}}`.
- `{"doThi":{"x":{"ten":"t (s)","den":10,"buoc":2},"y":{"ten":"s (m)","den":50,"buoc":10},"duong":[{"ten":"Xe A","diem":[[0,0],[10,50]]}]}}`: đồ thị vẽ đúng tỉ lệ. `"noi":false` là chỉ chấm điểm đo, `"dut":true` là nét đứt.
- `{"cot":[{"ten":"Sắt","giaTri":7.8}],"donVi":"g/cm³"}`: biểu đồ cột.
- `{"khung":[1000,520],"ve":[...]}`: tự vẽ sơ đồ bằng `{"duong":[x1,y1,x2,y2],"mui":true,"dut":true}`, `{"tron":[x,y,r]}`, `{"hop":[x,y,rộng,cao]}`, `{"chu":"...","x":,"y":,"co":40}`, `{"dungCu":"coc","x":,"y":,"cao":300}` (góc trên trái). Màu: `muc chu nhat do xanh vang luc giay trang` qua `mau`, `nen`, `vien`. Hình vẽ theo thứ tự, cái sau đè cái trước. Đặt nhãn lệch khỏi đường kẻ khoảng 45 đơn vị. **Không vẽ vật thật bằng ô vuông**: học sinh nhìn không ra.

Viết công thức bình thường (`H2O`, `CO2`), chỉ số dưới tự có. Ion viết `Na^+^`, `SO~4~^2-^`. Đậm: `**chữ**`.

## Nội dung
- Có giáo án thì bám theo, không thêm kiến thức mới. Một tiết 45 phút khoảng 10–14 mục, `tongPhut` khớp giáo án.
- **Mỗi slide một ý**, dưới 60 chữ. Tiêu đề là câu hỏi hoặc kết luận: "Muối ăn không có phân tử riêng lẻ", không phải "Liên kết ion (tiếp)".
- Ít nhất hai phần ba số slide có hình **giúp hiểu bài**. Hiện tượng đời thường không có ảnh thì vẽ sơ đồ bằng `ve`, hoặc ghi trong `ghi` là cô nên chèn ảnh nào.
- Mở bằng hiện tượng, không mở bằng "Mục tiêu bài học". Kết bằng câu hỏi kiểm tra nhanh và việc về nhà, không có slide "Cảm ơn".
- Không để ba mục liền nhau cùng một kiểu: gộp thành nhiều hình cạnh nhau, hoặc xen câu hỏi, bảng.
- Hình phải đúng với số liệu của **chính slide đó**. Câu hỏi đổi số liệu thì hình cũng đổi, không dùng tạm hình của trường hợp khác.
- Hình ở câu hỏi **không được lộ đáp án** (kí hiệu ion, đáp số, tên ảnh); bản có đáp án để ở `hinhDapAn`.
- Kết luận chỉ hiện **sau** khi học sinh đã quan sát hoặc trả lời.
- Màu giữ một nghĩa cả bài.
- `ghi` có: câu cô hỏi, đáp án phụ, lỗi hay gặp.

## Sửa và làm theo kiểu của cô
- Có `BAI-CUA-CO/phong-cach.md` thì chép dòng `kieuDang` ở đó vào đầu file JSON: `"kieuDang":{"giay":"FFFFFF","muc":"1F4E79","do":"C00000","thanh":"1F4E79","phong":"Arial","oLy":false,"le":false}` (nền, màu tiêu đề, màu nhấn, thanh màu sau tiêu đề, phông, ô li, lề đỏ). Kiểu mở bài, lời văn, loại câu hỏi cũng theo hồ sơ đó.
- Cô bảo sửa slide do em làm: chạy `kiem.mjs sua-tay` để giữ những chỗ cô đã tự sửa trong PowerPoint (xem `AGENTS.md`), sửa file JSON rồi dựng lại cả hai bản thành "(bản 2)".
- Cô muốn giống hệt khuôn PowerPoint cũ, hoặc sửa thẳng file cô đưa: dùng skill `presentations` có sẵn của Codex, lấy file cũ làm khuôn, làm trên bản sao. Máy không có skill đó thì nói thật và đưa mẫu mới.

Xong thì mở bản web xem từng slide nếu có trình duyệt; không xem được thì nói cô lướt qua một lượt. Rồi chạy `kiem-dung-sai`.
