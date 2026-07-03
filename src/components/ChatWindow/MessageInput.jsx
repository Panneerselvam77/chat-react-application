import { useActionState, useRef } from "react";
import { useDispatch } from "react-redux";
import { sendMessage } from "../../store/chatSlice";
import SendButton from "./SendButton";

const initialState = { error: null };

export default function MessageInput({ currentUserId, roomId, peerId }) {
  const dispatch = useDispatch();
  const formRef = useRef(null);

  async function sendMessageAction(prevState, formData) {
    const text = formData.get("text")?.trim();
    if (!text) {
      return { error: "Message cannot be empty" };
    }

    try {
      await dispatch(
        sendMessage({
          senderId: currentUserId,
          receiverId: peerId,
          roomId,
          text,
        }),
      ).unwrap();
      formRef.current?.reset();
      return { error: null };
    } catch (err) {
      return { error: err || "Failed to send message" };
    }
  }

  const [state, formAction] = useActionState(sendMessageAction, initialState);

  return (
    <form action={formAction} ref={formRef} className="message-input-form">
      {state.error && <p className="message-input-error">{state.error}</p>}
      <div className="message-input-row">
        <label htmlFor="text" className="sr-only">
          Message
        </label>
        <input
          id="text"
          name="text"
          type="text"
          placeholder="Type a message…"
          autoComplete="off"
          className="message-input-field"
        />
        <SendButton />
      </div>
    </form>
  );
}
