import axios from 'axios';
import React from 'react';

const axiosSecure = axios.create({
    baseURL: `https://app-orbit-server-pi.vercel.app/`
})

const useAxiosSecure = () => {
    return axiosSecure;
};

export default useAxiosSecure;