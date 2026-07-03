import { useDispatch, useSelector } from "react-redux";
import { setActiveConversation, fetchMessages } from "../../store/chatSlice";

export default function RoomList() {
  const dispatch = useDispatch();
  const rooms = useSelector((s) => s.chat.rooms);
  const active = useSelector((s) => s.chat.activeConversation);

  function handleSelect(room) {
    dispatch(
      setActiveConversation({ type: "room", id: room.id, name: room.name }),
    );
    dispatch(fetchMessages({ roomId: room.id }));
  }

  if (rooms.length === 0) return <p className="sidebar-empty">No rooms yet</p>;

  return (
    <ul className="sidebar-list">
      {rooms.map((room) => (
        <li key={room.id}>
          <button
            className={`sidebar-list-item ${
              active?.type === "room" && active.id === room.id ? "active" : ""
            }`}
            onClick={() => handleSelect(room)}
          >
            <span className="room-hash">#</span> {room.name}
          </button>
        </li>
      ))}
    </ul>
  );
}
