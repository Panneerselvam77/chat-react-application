import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { roomService } from "../services/roomService";
import { userService } from "../services/userService";
import { messageService } from "../services/messageService";

// ---- Thunks ----

export const fetchRooms = createAsyncThunk(
  "chat/fetchRooms",
  async (_, { rejectWithValue }) => {
    try {
      return await roomService.fetchRooms();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

export const createRoom = createAsyncThunk(
  "chat/createRoom",
  async (payload, { rejectWithValue }) => {
    try {
      return await roomService.createRoom(payload);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

export const fetchUsers = createAsyncThunk(
  "chat/fetchUsers",
  async (_, { rejectWithValue }) => {
    try {
      return await userService.fetchAllUsers();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

export const fetchMessages = createAsyncThunk(
  "chat/fetchMessages",
  async ({ roomId, userId, peerId }, { rejectWithValue }) => {
    try {
      const messages = await messageService.fetchMessages({
        roomId,
        userId,
        peerId,
      });
      return {
        key: roomId || `dm:${[userId, peerId].sort().join("-")}`,
        messages,
      };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

export const sendMessage = createAsyncThunk(
  "chat/sendMessage",
  async (payload, { rejectWithValue }) => {
    try {
      const message = await messageService.sendMessage(payload);
      const key = payload.roomId
        ? payload.roomId
        : `dm:${[payload.senderId, payload.receiverId].sort().join("-")}`;
      return { key, message };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

// ---- Slice ----

const chatSlice = createSlice({
  name: "chat",
  initialState: {
    rooms: [],
    users: [],
    activeConversation: null, // { type: "room"|"dm", id, peerId? }
    // messagesByKey: { [roomId or "dm:idA-idB"]: Message[] }
    messagesByKey: {},
    status: {
      rooms: "idle",
      users: "idle",
      messages: "idle",
      sending: "idle",
    },
    error: null,
  },
  reducers: {
    setActiveConversation(state, action) {
      state.activeConversation = action.payload;
    },
    // Used by the polling hook to merge freshly-polled messages without duplicates.
    mergePolledMessages(state, action) {
      const { key, messages } = action.payload;
      const existing = state.messagesByKey[key] || [];
      const existingIds = new Set(existing.map((m) => m.id));
      const merged = [
        ...existing,
        ...messages.filter((m) => !existingIds.has(m.id)),
      ];
      merged.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
      state.messagesByKey[key] = merged;
    },
  },
  extraReducers: (builder) => {
    builder
      // rooms
      .addCase(fetchRooms.pending, (state) => {
        state.status.rooms = "loading";
      })
      .addCase(fetchRooms.fulfilled, (state, action) => {
        state.status.rooms = "succeeded";
        state.rooms = action.payload;
      })
      .addCase(fetchRooms.rejected, (state, action) => {
        state.status.rooms = "failed";
        state.error = action.payload;
      })
      .addCase(createRoom.fulfilled, (state, action) => {
        state.rooms.push(action.payload);
      })
      // users
      .addCase(fetchUsers.pending, (state) => {
        state.status.users = "loading";
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status.users = "succeeded";
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status.users = "failed";
        state.error = action.payload;
      })
      // messages
      .addCase(fetchMessages.pending, (state) => {
        state.status.messages = "loading";
      })
      .addCase(fetchMessages.fulfilled, (state, action) => {
        state.status.messages = "succeeded";
        state.messagesByKey[action.payload.key] = action.payload.messages;
      })
      .addCase(fetchMessages.rejected, (state, action) => {
        state.status.messages = "failed";
        state.error = action.payload;
      })
      // sending
      .addCase(sendMessage.pending, (state) => {
        state.status.sending = "loading";
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.status.sending = "succeeded";
        const { key, message } = action.payload;
        if (!state.messagesByKey[key]) state.messagesByKey[key] = [];
        state.messagesByKey[key].push(message);
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.status.sending = "failed";
        state.error = action.payload;
      });
  },
});

export const { setActiveConversation, mergePolledMessages } = chatSlice.actions;
export default chatSlice.reducer;
