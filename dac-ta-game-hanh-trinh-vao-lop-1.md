# TÀI LIỆU ĐẶC TẢ SẢN PHẨM
## Game giáo dục tiền tiểu học & lớp 1: **Hành Trình Vào Lớp 1**

**Phiên bản:** 1.0  
**Định dạng:** Tài liệu đặc tả (Markdown)  
**Nền tảng:** Web Browser  
**Công nghệ:** HTML5, CSS3, JavaScript ES6+  

---

## 1. Giới thiệu sản phẩm

### 1.1 Mục tiêu sản phẩm
Xây dựng một tựa game giáo dục nhỏ, phù hợp cho trẻ **4 tuổi, 5 tuổi, 6 tuổi** và **học sinh lớp 1**, giúp các bé vừa chơi vừa học các kỹ năng nền tảng về **Toán** và **Tiếng Việt** theo hướng nhẹ nhàng, trực quan, không áp lực.

### 1.2 Định hướng thiết kế
Sản phẩm được thiết kế theo triết lý:

- Học qua chơi.
- Nội dung chia theo **độ tuổi / năng lực** thay vì chia cứng theo môn học.
- Tăng độ khó theo lộ trình tự nhiên.
- Phản hồi tích cực, khuyến khích trẻ thử lại.
- Tương thích trên điện thoại, tablet và máy tính.

### 1.3 Tên sản phẩm
**Hành Trình Vào Lớp 1**

### 1.4 Đối tượng sử dụng
- Trẻ 4 tuổi
- Trẻ 5 tuổi
- Trẻ 6 tuổi
- Học sinh lớp 1
- Phụ huynh đồng hành cùng trẻ

---

## 2. Phạm vi và mục tiêu học tập

### 2.1 Phạm vi kiến thức Toán
Game hỗ trợ lộ trình học từ cơ bản đến nâng cao vừa đủ cho trẻ mẫu giáo và lớp 1:

- Nhận biết số từ **0 đến 100**
- Đếm số lượng
- So sánh số
- Ghép số với vật thể
- Tìm số còn thiếu
- Sắp xếp thứ tự số
- Cộng trong phạm vi 10, 20, 50, 100
- Trừ trong phạm vi 10, 20, 50, 100

### 2.2 Phạm vi kiến thức Tiếng Việt
Game hỗ trợ:

- Nhận biết chữ cái tiếng Việt
- Chữ hoa và chữ thường
- Ghép chữ, ghép âm đơn giản
- Ghép vần đơn giản
- Tìm chữ còn thiếu
- Ghép hình với từ
- Đọc từ đơn
- Đọc cụm từ ngắn
- Nhận diện câu ngắn đơn giản cho lớp 1

---

## 3. Nguyên tắc thiết kế sản phẩm

### 3.1 Thiết kế theo độ tuổi
Sản phẩm không chia theo nhãn “Toán” và “Tiếng Việt” ở cấp giao diện chính, mà chia theo **thế giới học tập** theo độ tuổi:

- **Preschool A**: 4 tuổi
- **Preschool B**: 5–6 tuổi
- **Grade 1**: lớp 1

Cách tổ chức này giúp trẻ cảm nhận đang chơi và khám phá, thay vì “đi học”.

### 3.2 Thiết kế phù hợp trẻ nhỏ
- Nút bấm lớn, dễ chạm.
- Màu sắc tươi sáng nhưng không chói.
- Ít chữ trên màn hình.
- Nhiều hình minh họa và âm thanh.
- Luôn có phản hồi động viên.
- Không dùng thông báo gây căng thẳng như “Sai rồi!”; thay bằng “Con thử lại nhé!”.

### 3.3 Thiết kế mở rộng được
Nội dung game phải được thiết kế theo hướng **data-driven** để có thể bổ sung câu hỏi, bài học, mini game mới mà không cần sửa nhiều logic lõi.

---

## 4. Cấu trúc tổng thể sản phẩm

```text
Hành Trình Vào Lớp 1
│
├── Màn hình chào
├── Chọn nhân vật
├── Chọn thế giới học tập
│   ├── Preschool A (4 tuổi)
│   ├── Preschool B (5–6 tuổi)
│   └── Grade 1 (lớp 1)
├── Mini game học tập
├── Hệ thống thưởng
├── Lưu tiến trình
└── Parent Dashboard
```

---

## 5. Hệ thống thế giới học tập

### 5.1 Preschool A – 4 tuổi
#### Mục tiêu
- Làm quen với con số và chữ cái.
- Rèn nhận biết hình ảnh, âm thanh, số lượng.
- Không tạo áp lực học thuật.

#### Toán
- Số từ 0 đến 10
- Đếm đồ vật
- So sánh nhiều – ít

#### Tiếng Việt
- Nhận biết chữ cái cơ bản
- Nhận diện chữ hoa và chữ thường
- Chọn chữ đúng theo âm thanh

#### Mini game gợi ý
- Bắt táo đếm số lượng
- Chọn bong bóng đúng số
- Ghép chữ lên toa tàu
- Chọn chữ đúng theo âm thanh

---

### 5.2 Preschool B – 5 đến 6 tuổi
#### Mục tiêu
- Nâng cao khả năng nhận biết số và chữ.
- Bắt đầu ghép chữ, ghép vần, cộng trừ đơn giản.

#### Toán
- Số từ 0 đến 50
- Đếm nâng cao
- So sánh số
- Cộng đơn giản
- Trừ đơn giản

#### Tiếng Việt
- Ghép chữ
- Ghép vần đơn giản
- Tìm chữ bị thiếu
- Ghép hình với từ

#### Mini game gợi ý
- Khu vườn toán học
- Ghép hình thành từ
- Đi tìm chữ mất tích
- Chọn đáp án đúng theo số lượng

---

### 5.3 Grade 1 – Lớp 1
#### Mục tiêu
- Củng cố nền tảng học tập lớp 1.
- Mở rộng khả năng đọc, đếm, cộng trừ và quan sát.

#### Toán
- Số từ 0 đến 100
- Cộng trong phạm vi 100
- Trừ trong phạm vi 100
- Sắp xếp số
- Điền số còn thiếu
- So sánh và chọn dấu thích hợp

#### Tiếng Việt
- Đọc từ
- Đọc cụm từ ngắn
- Đọc câu ngắn
- Ghép từ theo hình
- Nhận diện từ qua âm thanh

#### Mini game gợi ý
- Chuyến xe kiến thức
- Nhà máy số học
- Đọc và chọn hình đúng
- Ghép từ để hoàn thành câu ngắn

---

## 6. Thiết kế gameplay

### 6.1 Luồng chơi chính

```text
Màn hình chính
   ↓
Chọn nhân vật
   ↓
Chọn thế giới học tập
   ↓
Chọn mini game
   ↓
Thực hiện thử thách
   ↓
Nhận sao / điểm / phản hồi
   ↓
Mở khóa nội dung mới
```

### 6.2 Cơ chế tương tác
- Chạm / click để chọn.
- Kéo thả trong các màn ghép nối.
- Chọn đáp án từ 2–4 lựa chọn.
- Nghe âm thanh hướng dẫn.
- Hiệu ứng đúng / sai tức thì.

### 6.3 Cơ chế phản hồi
- Đúng: phát âm thanh khích lệ, sáng hiệu ứng, thưởng sao.
- Sai: gợi ý nhẹ nhàng, cho thử lại, không phạt nặng.

---

## 7. Hệ thống mini game

### 7.1 Mini game cho Toán
#### MG-M1: Đếm số lượng
Hiển thị 1 nhóm vật thể. Trẻ chọn số lượng tương ứng.

#### MG-M2: Ghép số với vật thể
Kéo số đúng vào nhóm hình tương ứng.

#### MG-M3: So sánh số
Chọn dấu `<`, `>` hoặc `=` giữa hai số.

#### MG-M4: Cộng hình ảnh
Quan sát hình và chọn tổng đúng.

#### MG-M5: Trừ hình ảnh
Quan sát bớt vật thể và chọn đáp án đúng.

#### MG-M6: Điền số còn thiếu
Điền vào dãy số bị khuyết.

#### MG-M7: Sắp xếp số
Sắp xếp các số theo thứ tự tăng dần hoặc giảm dần.

---

### 7.2 Mini game cho Tiếng Việt
#### MG-V1: Chọn chữ đúng
Nghe âm thanh và chọn chữ đúng trong 3–4 lựa chọn.

#### MG-V2: Ghép chữ thành từ
Sắp xếp các ký tự để tạo thành từ đúng.

#### MG-V3: Chữ bị thiếu
Điền chữ còn thiếu trong một từ ngắn.

#### MG-V4: Ghép hình với từ
Chọn từ đúng tương ứng với hình ảnh.

#### MG-V5: Ghép vần đơn giản
Ghép âm đầu và vần để tạo thành tiếng.

#### MG-V6: Đọc từ / chọn hình
Nghe hoặc nhìn từ rồi chọn hình đúng.

#### MG-V7: Đọc câu ngắn
Dành cho lớp 1, tập trung vào nhận diện câu đơn giản.

---

## 8. Hệ thống cấp độ, tiến trình và thưởng

### 8.1 Cấp độ tài khoản
- Level từ 1 đến 100.
- Level phản ánh tiến trình của tài khoản, không phụ thuộc độ tuổi.

### 8.2 Sao và điểm kinh nghiệm
- Hoàn thành một thử thách đúng: nhận sao và XP.
- Hoàn thành liên tiếp nhiều câu đúng: cộng thưởng chuỗi.
- Sai không trừ điểm nặng, chỉ nhắc làm lại.

### 8.3 Thành tích
- Siêu đếm số
- Vua chữ cái
- Nhà thông thái
- Chinh phục 100 thử thách
- Hoàn thành thế giới học tập

### 8.4 Mở khóa nội dung
- Thế giới mới mở dần theo số sao hoặc tiến độ.
- Có thể đặt mốc mở khóa theo cấp độ hoặc số nhiệm vụ hoàn thành.

Ví dụ:

```text
World 1: mở mặc định
World 2: 20 sao
World 3: 50 sao
World 4: 100 sao
```

---

## 9. Hệ thống nhân vật

### 9.1 Mục tiêu
- Tạo cảm giác đồng hành.
- Giúp trẻ chọn nhân vật yêu thích để gắn bó với game.

### 9.2 Loại nhân vật
- Bé trai
- Bé gái
- Nhân vật thú ngộ nghĩnh
- Có thể mở rộng nhiều skin

### 9.3 Yêu cầu thiết kế
- Hình ảnh dễ thương
- Tông màu thân thiện
- Biểu cảm vui tươi
- Không gây sợ hãi

---

## 10. Giao diện người dùng (UI/UX)

### 10.1 Nguyên tắc UI
- Mỗi màn hình chỉ nên có 1 mục tiêu chính.
- Giữ màn hình thoáng, ít chi tiết rối.
- Nút thao tác lớn, dễ nhìn.
- Hạn chế văn bản dài.
- Luôn có icon và minh họa.

### 10.2 Màu sắc
Khuyến nghị dùng:
- Màu chính tươi sáng, thân thiện
- Màu phụ để phân biệt khu vực
- Màu phản hồi đúng / sai rõ ràng nhưng mềm mại

### 10.3 Font chữ
Nên dùng font sans-serif dễ đọc, thân thiện với trẻ em.

### 10.4 Kích thước chạm
- Nút thao tác tối thiểu 48px
- Khoảng cách giữa các nút đủ rộng để tránh bấm nhầm

---

## 11. Yêu cầu kỹ thuật

### 11.1 Công nghệ bắt buộc
- HTML5
- CSS3
- JavaScript ES6+

### 11.2 Công nghệ khuyến nghị
- Canvas API cho hiệu ứng / mini game động
- Web Audio API cho âm thanh phản hồi
- LocalStorage để lưu tiến trình
- ES Modules để tách mã nguồn

### 11.3 Kiến trúc đề xuất
Nên xây dựng theo các khối:

- `GameEngine`
- `QuestionEngine`
- `RewardEngine`
- `AudioEngine`
- `ProgressEngine`
- `StorageManager`

### 11.4 Nguyên tắc thiết kế dữ liệu
Toàn bộ nội dung câu hỏi, bài học, world, mini game nên lưu dưới dạng JSON để dễ mở rộng.

Ví dụ:

```json
{
  "world": "preschool_b",
  "subject": "math",
  "type": "addition",
  "difficulty": 2,
  "question": "12 + 3",
  "answer": 15
}
```

---

## 12. Cấu trúc thư mục đề xuất

```text
project/
├── index.html
├── css/
│   ├── reset.css
│   ├── variables.css
│   ├── layout.css
│   ├── components.css
│   ├── animations.css
│   └── responsive.css
├── js/
│   ├── app.js
│   ├── core/
│   │   ├── GameEngine.js
│   │   ├── Router.js
│   │   ├── AudioManager.js
│   │   ├── StorageManager.js
│   │   └── EventBus.js
│   ├── scenes/
│   ├── games/
│   ├── components/
│   └── data/
├── assets/
│   ├── images/
│   ├── audio/
│   ├── fonts/
│   └── animations/
└── docs/
```

---

## 13. Lưu tiến trình người chơi

### 13.1 Dữ liệu cần lưu
- Tên nhân vật
- World hiện tại
- Số sao
- XP
- Level
- Nội dung đã mở khóa
- Kết quả học tập theo chủ đề

### 13.2 Đề xuất lưu bằng LocalStorage
Phù hợp với phiên bản web đơn giản, không cần tài khoản.

Ví dụ:

```json
{
  "level": 12,
  "stars": 150,
  "xp": 850,
  "unlockedWorlds": [1, 2, 3],
  "currentAgeGroup": "grade1"
}
```

---

## 14. Hệ thống phụ huynh

### 14.1 Mục tiêu
Giúp phụ huynh theo dõi tiến bộ của trẻ mà không làm ảnh hưởng trải nghiệm của bé.

### 14.2 Thông tin hiển thị
- Tổng số sao
- Tổng thời gian chơi
- Tỷ lệ đúng Toán
- Tỷ lệ đúng Tiếng Việt
- Kỹ năng mạnh
- Kỹ năng cần luyện thêm

### 14.3 Màn hình Parent Dashboard
- Dễ đọc
- Tóm tắt ngắn
- Có biểu đồ hoặc thống kê cơ bản
- Có thể xem theo ngày / tuần

---

## 15. Yêu cầu phi chức năng

### 15.1 Hiệu năng
- Màn hình tải nhanh
- Tương tác mượt
- Ưu tiên chạy ổn định trên thiết bị cấu hình thấp

### 15.2 Khả năng tương thích
- Desktop
- Tablet
- Mobile browser

### 15.3 Khả năng tiếp cận
- Văn bản dễ đọc
- Âm thanh rõ ràng
- Tương phản màu tốt
- Không phụ thuộc thao tác phức tạp

### 15.4 Trải nghiệm trẻ em
- Không tạo áp lực
- Không có thông báo tiêu cực mạnh
- Luôn khuyến khích thử lại
- Hiệu ứng sinh động vừa phải

---

## 16. Phạm vi MVP đề xuất

### 16.1 Phiên bản khởi đầu
Chỉ cần xây dựng trước các thành phần cốt lõi:

- Màn hình chào
- Chọn nhân vật
- 3 world học tập
- 6 đến 8 mini game cốt lõi
- Lưu tiến trình
- Hệ thống sao và level

### 16.2 Ưu tiên MVP
1. Preschool A
2. Preschool B
3. Grade 1
4. Reward system
5. Parent dashboard cơ bản

---

## 17. Lộ trình mở rộng

### Giai đoạn 2
- Bổ sung thêm mini game mới
- Bổ sung câu hỏi động bằng JSON
- Thêm âm thanh đọc chữ, đọc số

### Giai đoạn 3
- Thống kê học tập chi tiết hơn
- Cải thiện dashboard phụ huynh
- Tạo hệ thống nhiệm vụ hằng ngày

### Giai đoạn 4
- Đồng bộ cloud
- Nhiều hồ sơ trẻ em
- Cá nhân hóa theo năng lực

---

## 18. Kết luận

Sản phẩm **Hành Trình Vào Lớp 1** nên được thiết kế như một ứng dụng giáo dục theo lộ trình độ tuổi, không chỉ là một bộ câu hỏi học tập. Cách thiết kế tối ưu là:

- Chia nội dung theo **Preschool A / Preschool B / Grade 1**
- Lấy **gameplay đơn giản, vui, lặp lại hợp lý** làm trung tâm
- Dùng **HTML5, CSS3, JavaScript ES6+**
- Dữ liệu hóa nội dung bằng JSON
- Có khả năng mở rộng lâu dài

Tài liệu này có thể dùng làm nền để tiếp tục triển khai:
- thiết kế UI/UX,
- đặc tả chức năng chi tiết,
- hoặc dựng bộ khung code HTML5/CSS3/ES6 cho phiên bản đầu tiên.
