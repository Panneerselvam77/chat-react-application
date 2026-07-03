import { useActionState } from "react";
import { useDispatch } from "react-redux";
import { createRoom } from "../../store/chatSlice";

const initialState = { error: null };

export default function CreateRoomModal({ onClose }) {
  const dispatch = useDispatch();

  async function createRoomAction(prevState, formData) {
    const name = formData.get("name")?.trim();
    const description = formData.get("description")?.trim();

    if (!name) {
      return { error: "Room name is required" };
    }

    try {
      await dispatch(createRoom({ name, description })).unwrap();
      onClose();
      return { error: null };
    } catch (err) {
      return { error: err || "Failed to create room" };
    }
  }

  const [state, formAction, isPending] = useActionState(
    createRoomAction,
    initialState,
  );

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal-card">
        <h3>Create a New Room</h3>
        {state.error && <p className="modal-error">{state.error}</p>}
        <form action={formAction} className="modal-form">
          <label>
            Room Name
            <input type="text" name="name" required />
          </label>
          <label>
            Description
            <input type="text" name="description" />
          </label>
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="modal-cancel">
              Cancel
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="modal-confirm"
            >
              {isPending ? "Creating…" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
