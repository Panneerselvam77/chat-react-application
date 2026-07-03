import { useState } from "react";
import { useSelector } from "react-redux";
import { useAuthSession } from "../../hooks/useAuthSession";
import Avatar from "../common/Avatar";
import RoomList from "./RoomList";
import ContactList from "./ContactList";
import CreateRoomModal from "./CreateRoomModal";
import { logout } from "../../store/authSlice";
import { useDispatch } from "react-redux";
import "./Sidebar.css";

export default function Sidebar() {
  const { user } = useAuthSession();
  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false);
  const roomsStatus = useSelector((s) => s.chat.status.rooms);

  return (
    <aside className="sidebar">
      <div className="sidebar-profile">
        <Avatar src={user?.avatarUrl} alt={user?.username} size={40} />
        <div className="sidebar-profile-info">
          <strong>{user?.username}</strong>
          <span>{user?.email}</span>
        </div>
        <button className="sidebar-logout" onClick={() => dispatch(logout())}>
          Logout
        </button>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-section-header">
          <h3>Rooms</h3>
          <button
            className="sidebar-add-room"
            onClick={() => setShowModal(true)}
          >
            + New
          </button>
        </div>
        {roomsStatus === "loading" ? <p>Loading rooms…</p> : <RoomList />}
      </div>

      <div className="sidebar-section">
        <h3>Direct Messages</h3>
        <ContactList />
      </div>

      {showModal && <CreateRoomModal onClose={() => setShowModal(false)} />}
    </aside>
  );
}
