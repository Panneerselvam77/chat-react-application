import { useDispatch, useSelector } from "react-redux";
import { useAuthSession } from "../../hooks/useAuthSession";
import { setActiveConversation, fetchMessages } from "../../store/chatSlice";
import Avatar from "../common/Avatar";

export default function ContactList() {
  const dispatch = useDispatch();
  const { user } = useAuthSession();
  const users = useSelector((s) => s.chat.users);
  const active = useSelector((s) => s.chat.activeConversation);

  const contacts = users.filter((u) => u.id !== user?.id);

  function handleSelect(peer) {
    dispatch(
      setActiveConversation({ type: "dm", id: peer.id, name: peer.username }),
    );
    dispatch(fetchMessages({ userId: user.id, peerId: peer.id }));
  }

  if (contacts.length === 0)
    return <p className="sidebar-empty">No contacts</p>;

  return (
    <ul className="sidebar-list">
      {contacts.map((peer) => (
        <li key={peer.id}>
          <button
            className={`sidebar-list-item ${
              active?.type === "dm" && active.id === peer.id ? "active" : ""
            }`}
            onClick={() => handleSelect(peer)}
          >
            <Avatar src={peer.avatarUrl} alt={peer.username} size={24} />
            {peer.username}
          </button>
        </li>
      ))}
    </ul>
  );
}
