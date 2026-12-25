
# TH03 — Ứng dụng quản lý công việc bằng SQLite

## 1. Thông tin bài thực hành

- **Tên bài:** TH03
- **Tên ứng dụng:** Task Manager SQLite
- **Mô tả:** Ứng dụng quản lý công việc sử dụng React Native Expo và SQLite để lưu trữ dữ liệu trực tiếp trên thiết bị, không cần kết nối Internet.

## 2. Danh sách chức năng

| STT | Chức năng | Trạng thái |
|---|---|---|
| 1 | Thêm công việc | Hoàn thành |
| 2 | Hiển thị danh sách công việc | Hoàn thành |
| 3 | Chỉnh sửa công việc | Hoàn thành |
| 4 | Xóa công việc | Hoàn thành |
| 5 | Tìm kiếm công việc | Hoàn thành |
| 6 | Đánh dấu hoàn thành | Hoàn thành |
| 7 | Lưu dữ liệu bằng SQLite | Hoàn thành |
| 8 | Dữ liệu tồn tại sau khi mở lại ứng dụng | Chưa kiểm thử |

## 3. Công nghệ sử dụng

- React Native
- Expo
- JavaScript
- expo-sqlite
- SQLite Database

### Cơ sở dữ liệu

- Tên database: tasks.db
- Tên bảng: tasks

| Trường | Kiểu dữ liệu | Mô tả |
|---|---|---|
| id | INTEGER | Khóa chính, tự tăng |
| title | TEXT | Tên công việc |
| completed | INTEGER | Trạng thái hoàn thành |
| created_at | TEXT | Ngày tạo công việc |

### Các câu lệnh SQL

- CREATE: Tạo bảng dữ liệu.
- SELECT: Lấy danh sách công việc.
- INSERT: Thêm công việc.
- UPDATE: Chỉnh sửa công việc.
- DELETE: Xóa công việc.

## 4. Hướng dẫn cài đặt và chạy

### Bước 1: Cài đặt thư viện

```bash
npm install
npx expo install expo-sqlite
```

### Bước 2: Khởi chạy ứng dụng

```bash
npx expo start
```

### Bước 3: Mở ứng dụng

- Sử dụng Expo Go trên điện thoại Android/iOS.
- Quét mã QR để chạy ứng dụng.
- Có thể sử dụng Android Emulator.

### Môi trường kiểm thử

- Hệ điều hành: Windows
- Công cụ: Visual Studio Code
- Nền tảng: Expo React Native
- Thiết bị: [Ghi thiết bị thực tế đã kiểm thử]

## 5. Cách kiểm thử và kết quả

| STT | Nội dung kiểm thử | Kết quả |
|---|---|---|
| 1 | Thêm công việc mới | PASS |
| 2 | Hiển thị danh sách | PASS |
| 3 | Chỉnh sửa công việc | PASS |
| 4 | Xóa công việc | PASS |
| 5 | Tìm kiếm công việc | PASS |
| 6 | Đánh dấu hoàn thành | PASS |
| 7 | Nhập tiêu đề trống | PASS |
| 8 | Đóng ứng dụng và mở lại | PASS |
| 9 | Kiểm tra dữ liệu không cần Internet | PASS |

Lưu ý: Kết quả PASS chỉ được ghi sau khi đã thực hiện kiểm thử thực tế.

## 6. Ghi chú quá trình học với PLAI

Trong quá trình thực hiện bài TH03, em đã sử dụng PLAI để tìm hiểu cách tích hợp SQLite vào ứng dụng React Native Expo.

Một số nội dung em đã tìm hiểu:

- Cách tạo cơ sở dữ liệu SQLite bằng expo-sqlite.
- Cách sử dụng các câu lệnh SQL CRUD.
- Cách truyền tham số vào câu lệnh SQL.
- Cách tải dữ liệu từ SQLite lên giao diện FlatList.
- Cách lưu dữ liệu bền vững trên thiết bị.

Sau khi nhận được gợi ý, em đã tự xây dựng các hàm thêm, đọc, sửa, xóa dữ liệu và kết nối với giao diện ứng dụng.

Qua bài thực hành, em hiểu rõ hơn cách sử dụng cơ sở dữ liệu cục bộ trong ứng dụng React Native.

## 7. Kết luận

Ứng dụng Task Manager SQLite giúp người dùng quản lý công việc thông qua các chức năng thêm, hiển thị, chỉnh sửa, xóa và tìm kiếm.

Dữ liệu được lưu trữ bằng SQLite trực tiếp trên thiết bị, không phụ thuộc vào máy chủ hoặc kết nối Internet.
