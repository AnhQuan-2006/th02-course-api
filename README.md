# H02 – Ứng dụng danh sách học liệu từ REST API

## 1. Giới thiệu
Ứng dụng được xây dựng bằng React Native và Expo, sử dụng REST API JSONPlaceholder để lấy và hiển thị danh sách học liệu. Không cần xây dựng Backend.

API: https://jsonplaceholder.typicode.com/posts?_limit=24

## 2. Các chức năng chính

### 2.1. Hiển thị danh sách học liệu
Lấy dữ liệu từ API và hiển thị mã, tiêu đề, nội dung bằng FlatList.

**Hình ảnh:**
<img width="1895" height="972" alt="image" src="https://github.com/user-attachments/assets/39e299f2-5cfc-4a95-bd35-c2af5fa4b730" />


### 2.2. Tìm kiếm học liệu
Cho phép nhập từ khóa để tìm kiếm theo tiêu đề hoặc nội dung. Nếu không có kết quả, hiển thị thông báo phù hợp.

**Hình ảnh:**
<img width="1906" height="961" alt="image" src="https://github.com/user-attachments/assets/457d26a8-9257-4bc8-9482-d23e202e593a" />


### 2.3. Trạng thái tải dữ liệu
Hiển thị ActivityIndicator khi ứng dụng đang lấy dữ liệu từ API.

**Hình ảnh:**
<img width="1917" height="938" alt="image" src="https://github.com/user-attachments/assets/54bf5e11-6cb8-4f6d-8112-1a5d0e2c12d3" />


### 2.4. Xử lý lỗi và tải lại
Khi mất kết nối hoặc API gặp lỗi, ứng dụng hiển thị thông báo lỗi và cung cấp nút Tải lại để lấy dữ liệu lần nữa.

**Hình ảnh:**
<img width="1895" height="963" alt="image" src="https://github.com/user-attachments/assets/7ff66b34-4e14-4531-a97e-917fc6bdeb8a" />


## 3. Công nghệ sử dụng
- React Native, Expo.
- JavaScript.
- REST API, Fetch.
- useState, useEffect.
- FlatList, TextInput, ActivityIndicator.

## 4. Kết luận
Ứng dụng giúp sinh viên thực hành gọi REST API, hiển thị danh sách, tìm kiếm dữ liệu, quản lý trạng thái loading và xử lý lỗi kết nối.
