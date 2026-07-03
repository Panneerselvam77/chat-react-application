import { useAutoScroll } from "../../hooks/useAutoScroll";
import MessageBubble from "./MessageBubble";

export default function MessageList({ messages, currentUserId }) {
  const containerRef = useAutoScroll(messages.length);

  return (
    <div
      className="message-list"
      ref={containerRef}
      role="log"
      aria-live="polite"
    >
      {messages.length === 0 && (
        <p className="message-list-empty">No messages yet. Say hello!</p>
      )}
      {messages.map((msg) => (
        <MessageBubble
          key={msg.id}
          message={msg}
          isOwn={msg.senderId === currentUserId}
        />
      ))}
    </div>
  );
}
