import axios from "axios";
import type {
  AxiosError,
  AxiosInstance,
  AxiosResponse,
} from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ??
  "http://127.0.0.1:8000";

export interface ApiErrorResponse {
  success?: boolean;
  message?: string;
  detail?: string | { detail?: string };
}

const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response: AxiosResponse) => response,

  (error: AxiosError<ApiErrorResponse>) => {
    let message = "Unexpected server error.";

    if (error.response) {
      const data = error.response.data;

      if (typeof data?.detail === "string") {
        message = data.detail;
      } else if (
        typeof data?.detail === "object" &&
        data.detail?.detail
      ) {
        message = data.detail.detail;
      } else if (data?.message) {
        message = data.message;
      } else {
        message = `Request failed (${error.response.status})`;
      }
    } else if (error.request) {
      message =
        "Unable to connect to CloudWise backend.";
    } else if (error.message) {
      message = error.message;
    }

    return Promise.reject(new Error(message));
  }
);

export default api;