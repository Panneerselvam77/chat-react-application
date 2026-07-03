import { useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import axiosInstance from "../api/axiosInstance";
import { mergePolledMessages } from "../store/chatSlice";

/**
 * Polls JSON Server's /messages endpoint at a fixed interval to simulate
 * real-time delivery (a stand-in for WebSockets).
 */
export function usePolling({ roomId, userId, peerId, intervalMs = 3000 }) {
  const dispatch = useDispatch();
  const timerRef = useRef(null);

  useEffect(() => {
    if (!roomId && !(userId && peerId)) return undefined;

    const key = roomId ? roomId : `dm:${[userId, peerId].sort().join("-")}`;

    async function poll() {
      try {
        let messages;
        if (roomId) {
          const { data } = await axiosInstance.get("/messages", {
            params: { roomId },
          });
          messages = data;
        } else {
          const [sent, received] = await Promise.all([
            axiosInstance.get("/messages", {
              params: { senderId: userId, receiverId: peerId },
            }),
            axiosInstance.get("/messages", {
              params: { senderId: peerId, receiverId: userId },
            }),
          ]);
          messages = [...sent.data, ...received.data];
        }
        dispatch(mergePolledMessages({ key, messages }));
      } catch (err) {
        // Silently ignore transient polling errors; UI keeps last known state.
        console.warn("Polling error:", err.message);
      }
    }

    poll(); // immediate first fetch
    timerRef.current = setInterval(poll, intervalMs);

    return () => clearInterval(timerRef.current);
  }, [roomId, userId, peerId, intervalMs, dispatch]);
}
