// src/api/axiosClient.js
import axios from 'axios';

// Thay IP 10.133.1.191 của bạn vào đây
// Port 5285 là port backend của bạn (xem lại trong launchSettings.json nếu khác)
const BASE_URL = 'http://172.30.57.152:5285/api';

const axiosClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // Chờ tối đa 10 giây
});

// Interceptor: Xử lý trước khi nhận phản hồi (Ví dụ: log lỗi ra console)
axiosClient.interceptors.response.use(
  (response) => {
    return response.data; // Chỉ lấy cục data, bỏ qua header thừa
  },
  (error) => {
    if (error.response) {
      // Server trả về lỗi (400, 401, 500...)
      console.log('Server Error:', error.response.data);
      return Promise.reject(error.response.data);
    } else if (error.request) {
      // Không kết nối được Server (Sai IP, Server chưa bật...)
      console.log('Network Error:', error.request);
      return Promise.reject({ message: "Không thể kết nối đến Server. Kiểm tra Wifi!" });
    } else {
      return Promise.reject(error);
    }
  }
);

export default axiosClient;