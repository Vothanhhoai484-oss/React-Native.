MÔ TẢ ỨNG DỤNG NOTEBOOKAPP
NotebookApp là ứng dụng ghi chú được xây dựng bằng React Native và Expo, giúp người dùng quản lý các ghi chú cá nhân một cách đơn giản, thuận tiện. Ứng dụng cho phép tạo, chỉnh sửa, xóa và tìm kiếm ghi chú, đồng thời hỗ trợ phân loại ghi chú theo từng chủ đề.
1. Các chức năng chính
- Thêm ghi chú: Cho phép nhập tiêu đề, nội dung và chọn danh mục.
- Chỉnh sửa ghi chú: Cập nhật thông tin của ghi chú đã tạo.
- Xóa ghi chú: Xóa từng ghi chú hoặc xóa toàn bộ danh sách.
- Tìm kiếm: Tìm ghi chú theo tiêu đề hoặc nội dung.
- Phân loại: Sắp xếp ghi chú theo các danh mục Học tập, Công việc, Cá nhân và Khác.
- Thống kê: Hiển thị tổng số ghi chú và số lượng ghi chú theo từng danh mục.
- Lưu dữ liệu: Sử dụng FileSystem để lưu danh sách ghi chú vào tệp notes.json.
- Sao lưu và khôi phục: Cho phép tạo bản sao lưu và khôi phục dữ liệu khi cần thiết.
2. Công nghệ sử dụng
- React Native: Xây dựng giao diện ứng dụng di động.
- Expo: Hỗ trợ phát triển và chạy ứng dụng.
- JavaScript: Xử lý chức năng và dữ liệu.
- FlatList: Hiển thị danh sách ghi chú.
- expo-file-system: Đọc và ghi dữ liệu vào tệp JSON.
- StyleSheet: Thiết kế giao diện ứng dụng.
3. Quy trình hoạt động
1. Khi mở ứng dụng, hệ thống đọc dữ liệu ghi chú từ tệp notes.json.
2. Người dùng nhập thông tin để tạo ghi chú mới.
3. Khi lưu, ứng dụng cập nhật danh sách và ghi dữ liệu vào tệp.
4. Người dùng có thể tìm kiếm, chỉnh sửa hoặc xóa ghi chú.
5. Khi cần, người dùng tạo bản sao lưu dữ liệu.
6. Nếu dữ liệu bị xóa, người dùng có thể sử dụng chức năng khôi phục để lấy lại dữ liệu đã sao lưu.
4. Kết quả đạt được
Ứng dụng NotebookApp giúp người dùng quản lý ghi chú hiệu quả, lưu trữ dữ liệu có hệ thống và hạn chế mất dữ liệu. Qua bài thực hành, sinh viên hiểu cách sử dụng React Native, quản lý State, hiển thị danh sách bằng FlatList và thao tác đọc ghi dữ liệu JSON bằng FileSystem.
5. Kết luận
Thông qua bài thực hành, em đã xây dựng được ứng dụng NotebookApp với các chức năng quản lý ghi chú cơ bản, hỗ trợ lưu trữ, sao lưu và khôi phục dữ liệu. Ứng dụng đáp ứng các yêu cầu chính của bài thực hành và giúp em củng cố kiến thức lập trình ứng dụng di động bằng React Native và Expo.