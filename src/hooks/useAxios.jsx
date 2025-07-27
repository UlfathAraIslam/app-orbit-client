import axios from "axios";

const axiosInstance = axios.create({
    baseURL: `https://app-orbit-server-pi.vercel.app/`
})

const useAxios = () => {
    return axiosInstance;
};

export default useAxios;