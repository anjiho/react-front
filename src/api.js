import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
  timeout: 10000, // 5초 타임아웃
});

// 요청/응답 로깅 (선택)
api.interceptors.request.use(config => {
  console.log(`[Request] ${config.method?.toUpperCase()} ${config.url}`);
  return config;
});

api.interceptors.response.use(
  response => response,
  error => {
    console.error(`[Error] ${error}`);
    return Promise.reject(error);
  }
);

export default api;