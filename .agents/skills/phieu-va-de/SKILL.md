---
name: phieu-va-de
description: Soạn phiếu học tập, bài tập, trò chơi ôn bài, đề kiểm tra Khoa học tự nhiên THCS có đáp án, thang điểm, ma trận và bản đặc tả. Dùng khi cô nói phiếu học tập, bài tập, trắc nghiệm, đề 15 phút, giữa kì, cuối kì, ma trận.
---

# Phiếu học tập và đề kiểm tra

Viết nội dung vào `<thư mục bài>/_nguồn/phieu.md`, dòng đầu là `---`, `kieu: phieu`, `---`, rồi chạy `node cong-cu/lam-word.mjs "<file .md>" "<tên>.docx"`. Dòng họ tên, lớp tự có. Cách viết giống giáo án (xem `mau/giao-an-mau.md`), thêm `[[dòng 3]]` là ba dòng kẻ cho học sinh viết.

## Phiếu học tập
- Vừa **một mặt A4**, có chỗ trống đủ rộng để viết tay (mỗi dòng cao ít nhất 0,8 cm). In đen trắng vẫn đọc được.
- Đi theo việc trên lớp: quan sát gì, ghi gì, rút ra gì. Không chép lại sách.
- Phiếu và đáp án là **hai file**. Đáp án có lời giải từng bước và lỗi hay gặp.
- Cô cần phân hoá thì làm ba mức Cơ bản, Vững, Thử thách: cùng mục tiêu, khác mức gợi ý. Trên phiếu không ghi chữ "yếu", "kém".

## Đề kiểm tra
1. Hỏi cô nếu chưa rõ: phạm vi, thời gian, tỉ lệ trắc nghiệm và tự luận. Cô không có quy định riêng thì lấy 40% nhận biết, 30% thông hiểu, 20% vận dụng, 10% vận dụng cao, và ghi vào "Cô cần xem lại" vì mỗi Sở có mẫu riêng.
2. Lập **ma trận và bản đặc tả trước**, mỗi câu gắn với một yêu cầu cần đạt trong `chuan/yeu-cau-can-dat/`.
3. Viết câu hỏi, đáp án, thang điểm chi tiết tới 0,25.

## Câu trắc nghiệm tốt
- Đúng một đáp án. Ba phương án sai lấy từ **lỗi học sinh thật sự hay mắc**, ghi lỗi đó trong đáp án.
- Bốn phương án dài tương đương, cùng kiểu. Không "tất cả đều đúng", hạn chế "không". Vị trí đáp án đúng rải đều A, B, C, D.
- Câu này không lộ đáp án câu khác.

## Bài tính
- Tự giải lại từ đầu **bằng cách thứ hai** trước khi ghi đáp số. Phương trình, khối lượng phân tử, thấu kính thì chạy `cong-cu/kiem.mjs`.
- Số liệu ra kết quả gọn và hợp lí ngoài đời (xe đạp không chạy 80 km/h).
- Khí ở đkc dùng 24,79 L/mol.

Trộn đề thì kiểm lại đáp án **sau khi trộn**. Xong chạy `kiem-dung-sai`.
