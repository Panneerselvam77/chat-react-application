import { use } from "react";
import { useSelector } from "react-redux";
import { useAuthSession } from "../../hooks/useAuthSession";
import { usePolling } from "../../hooks/usePolling";
import { UserPreferencesContext } from "../../context/UserPreferencesContext";
import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import "./ChatWindow.css";

export default function ChatWindow() {
  const { user } = useAuthSession();
  const activeConversation = useSelector((s) => s.chat.activeConversation);

  // React 19 `use` hook — reads context value directly, replacing useContext.
  const { bubbleStyle } = use(UserPreferencesContext);

  const roomId =
    activeConversation?.type === "room" ? activeConversation.id : null;
  const peerId =
    activeConversation?.type === "dm" ? activeConversation.id : null;

  // Simulated real-time updates via polling.
  usePolling({ roomId, userId: user?.id, peerId, intervalMs: 3000 });

  const key = roomId ? roomId : `dm:${[user?.id, peerId].sort().join("-")}`;
  const messages = useSelector((s) => s.chat.messagesByKey[key] || []);

  return (
    <section className={`chat-window bubble-${bubbleStyle}`}>
      <ChatHeader conversation={activeConversation} />
      <MessageList messages={messages} currentUserId={user?.id} />
      <MessageInput currentUserId={user?.id} roomId={roomId} peerId={peerId} />
    </section>
  );
}
