// src/api/surveyService.js
import axiosClient from './axiosClient';

const surveyService = {
  // 1. Đăng nhập
  login: async (email, password) => {
    return axiosClient.post('/Auth/login', { email, password });
  },

  // 2. Đăng ký (ĐÃ SỬA: Bỏ fullName)
  register: async (email, password) => {
    return axiosClient.post('/Auth/register', { 
      email, 
      password 
    });
  },

  // 3. Quên mật khẩu (Chỉ gửi email để check tồn tại)
  forgotPassword: async (email) => {
    return axiosClient.post('/Auth/forgot-password', { email });
  },

  // 4. Đặt lại mật khẩu (ĐÃ SỬA: Bỏ otpCode, đổi luôn password mới)
  resetPassword: async (email, newPassword) => {
    return axiosClient.post('/Auth/reset-password', { 
      email, 
      newPassword 
    });
  },

  // 5. Lấy danh sách khảo sát
  getAllSurveys: async () => {
    return axiosClient.get('/Surveys');
  },

  // 6. Lấy chi tiết 1 bài khảo sát
  getSurveyDetail: async (id) => {
    return axiosClient.get(`/Surveys/${id}`);
  },

  // 7. Nộp bài
  submitSurvey: async (data) => {
    return axiosClient.post('/Surveys/submit', data);
  }
};

export default surveyService;