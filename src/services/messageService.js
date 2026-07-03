import axiosInstance from "../api/axiosInstance";

export const messageService = {
  // Fetch messages for a room OR a 1-to-1 conversation between two users.
  async fetchMessages({ roomId, userId, peerId }) {
    if (roomId) {
      const { data } = await axiosInstance.get("/messages", {
        params: { roomId },
      });
      return data;
    }
    // 1-to-1: fetch both directions and merge (JSON Server has no OR query).
    const [sent, received] = await Promise.all([
      axiosInstance.get("/messages", {
        params: { senderId: userId, receiverId: peerId },
      }),
      axiosInstance.get("/messages", {
        params: { senderId: peerId, receiverId: userId },
      }),
    ]);
    return [...sent.data, ...received.data].sort(
      (a, b) => new Date(a.timestamp) - new Date(b.timestamp),
    );
  },

  async sendMessage({ senderId, receiverId = null, roomId = null, text }) {
    const payload = {
      senderId,
      receiverId,
      roomId,
      text,
      timestamp: new Date().toISOString(),
    };
    const { data } = await axiosInstance.post("/messages", payload);
    return data;
  },
};
