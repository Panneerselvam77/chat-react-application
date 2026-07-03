export default function ChatHeader({ conversation }) {
  return (
    <header className="chat-header">
      <h2>
        {conversation?.type === "room"
          ? `# ${conversation.name}`
          : conversation?.name}
      </h2>
      <span className="chat-header-subtitle">
        {conversation?.type === "room" ? "Group chat" : "Direct message"}
      </span>
    </header>
  );
}
