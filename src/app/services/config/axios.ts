import axios from "axios"
import { environment } from '../../../environments/environment';


const axiosInstance = axios.create({
    baseURL: environment.apiUrl,
    timeout: 100000,
    headers: {
        "Content-Type": "application/json"
    }
})

axiosInstance.interceptors.response.use(
    (res) => res,
    (error) => Promise.reject(error)
);

export default axiosInstance