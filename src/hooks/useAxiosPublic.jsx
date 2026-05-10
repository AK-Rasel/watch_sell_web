import axios from "axios";
const axiosOpen = axios.create({
  baseURL: "https://watch-sell-server-xgqk.vercel.app/api/v1/",
  timeout: 10000,
});
const useAxiosPublic = () => {
  return axiosOpen;
};

export default useAxiosPublic;
