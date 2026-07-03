import axiosInstance from "../api/axiosInstance";

export const roomService = {
  async fetchRooms() {
    const { data } = await axiosInstance.get("/rooms");
    return data;
  },

  async createRoom({ name, description }) {
    const { data } = await axiosInstance.post("/rooms", {
      name,
      description,
      type: "group",
    });
    return data;
  },
};
