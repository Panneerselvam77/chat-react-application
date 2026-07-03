import axiosInstance from "../api/axiosInstance";

export const userService = {
  async fetchAllUsers() {
    const { data } = await axiosInstance.get("/users");
    return data;
  },
};
