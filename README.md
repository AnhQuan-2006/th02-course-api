# H02 – Ứng dụng danh sách học liệu từ REST API

## 1. Giới thiệu
Ứng dụng được xây dựng bằng React Native và Expo, sử dụng REST API JSONPlaceholder để lấy và hiển thị danh sách học liệu. Không cần xây dựng Backend.

API: https://jsonplaceholder.typicode.com/posts?_limit=24
## 2. Hướng dẫn cài đặt và chạy chương trình

**Bước 1: Mở thư mục dự án**

Mở VS Code, chọn Terminal và nhập:

```bash
cd th02-course-api
```

**Bước 2: Cài đặt thư viện**

```bash
npm install
```

**Bước 3: Cài đặt thư viện hỗ trợ Web**

```bash
npx expo install react-dom react-native-web
```

**Bước 4: Chạy ứng dụng trên Web**

```bash
npx expo start --web
```

Sau khi chạy lệnh, trình duyệt sẽ tự động mở ứng dụng tại:

```text
http://localhost:8081
```

**Bước 5: Chạy ứng dụng trên điện thoại**

Nếu muốn chạy trên điện thoại, nhập:

```bash
npx expo start
```

Sau đó mở Expo Go và quét mã QR hiển thị trong Terminal.

**Bước 6: Kiểm tra chức năng**

- Kiểm tra danh sách học liệu được tải từ REST API.
- Nhập từ khóa để tìm kiếm học liệu.
- Kiểm tra trạng thái đang tải dữ liệu (Loading).
- Thử tắt Internet và nhấn Tải lại để kiểm tra thông báo lỗi.
- Bật lại Internet và nhấn Tải lại để kiểm tra dữ liệu được tải lại.

## 3. Các chức năng chính

### 3.1. Hiển thị danh sách học liệu
Lấy dữ liệu từ API và hiển thị mã, tiêu đề, nội dung bằng FlatList.

**Hình ảnh:**
<img width="1895" height="972" alt="image" src="https://github.com/user-attachments/assets/39e299f2-5cfc-4a95-bd35-c2af5fa4b730" />


### 3.2. Tìm kiếm học liệu
Cho phép nhập từ khóa để tìm kiếm theo tiêu đề hoặc nội dung. Nếu không có kết quả, hiển thị thông báo phù hợp.

**Hình ảnh:**
<img width="1906" height="961" alt="image" src="https://github.com/user-attachments/assets/457d26a8-9257-4bc8-9482-d23e202e593a" />


### 3.3. Trạng thái tải dữ liệu
Hiển thị ActivityIndicator khi ứng dụng đang lấy dữ liệu từ API.

**Hình ảnh:**
<img width="1917" height="938" alt="image" src="https://github.com/user-attachments/assets/54bf5e11-6cb8-4f6d-8112-1a5d0e2c12d3" />


### 3.4. Xử lý lỗi và tải lại
Khi mất kết nối hoặc API gặp lỗi, ứng dụng hiển thị thông báo lỗi và cung cấp nút Tải lại để lấy dữ liệu lần nữa.

**Hình ảnh:**
<img width="1897" height="1033" alt="image" src="https://github.com/user-attachments/assets/1fbe0aaa-d815-4dfd-9fc4-6be5e9239b73" />



## 4. Công nghệ sử dụng
- React Native, Expo.
- JavaScript.
- REST API, Fetch.
- useState, useEffect.
- FlatList, TextInput, ActivityIndicator.


