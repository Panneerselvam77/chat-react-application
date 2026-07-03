import { formatTimestamp } from "../../utils/formatters";

export default function MessageBubble({ message, isOwn }) {
  return (
    <article className={`message-bubble ${isOwn ? "own" : "other"}`}>
      <p className="message-text">{message.text}</p>
      <time className="message-timestamp" dateTime={message.timestamp}>
        {formatTimestamp(message.timestamp)}
      </time>
    </article>
  );
}
