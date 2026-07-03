import { useFormStatus } from "react-dom";

export default function SendButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" className="send-button" disabled={pending}>
      {pending ? "Sending…" : "Send"}
    </button>
  );
}
