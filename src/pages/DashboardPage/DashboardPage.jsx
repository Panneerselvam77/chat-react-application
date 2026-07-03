import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRooms, fetchUsers } from "../../store/chatSlice";
import Sidebar from "../../components/Sidebar/Sidebar";
import ChatWindow from "../../components/ChatWindow/ChatWindow";
import "./DashboardPage.css";

export default function DashboardPage() {
  const dispatch = useDispatch();
  const activeConversation = useSelector((s) => s.chat.activeConversation);

  useEffect(() => {
    dispatch(fetchRooms());
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <main className="dashboard">
      <Sidebar />
      <section className="dashboard-main">
        {activeConversation ? (
          <ChatWindow />
        ) : (
          <div className="dashboard-empty">
            <h2>Select a room or contact to start chatting</h2>
          </div>
        )}
      </section>
    </main>
  );
}
