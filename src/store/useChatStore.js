import { create } from "zustand";
import api from "../service/api.js";
import { useAuthStore } from "./useAuthStore.js";
import toast from "react-hot-toast";

export const useChatStore = create((set, get) => ({
  users: [],
  messages: [],
  selectedUser: null,
  isUserLoading: false,
  isMessageLoading: false,

  getUsers: async () => {
  set({ isUserLoading: true });
  try {
    const response = await api.get("/message/users");
      
      // ตรวจสอบว่าข้อมูลที่ได้มาเป็น Array หรือไม่
      const userData = Array.isArray(response.data) ? response.data : (response.data.data || []);
      set({ users: userData });
    } catch (error) {
      set({ users: [] }); 
      console.error("API Error:", error);
    } finally {
      set({ isUserLoading: false });
    }
  },

  sendMessage: async (messageData) => {
    const { selectedUser, messages } = get();
    try {
      const response = await api.post(
        "/message/send/" + selectedUser._id,
        messageData,
      );
      set({
        messages: [...messages, response.data],
      });
    } catch (error) {
      toast.error(error.response.data.message || "Sending Message Failed");
    }
  },

  getMessage: async (userId) => {
    set({ isMessageLoading: true });
    try {
      const response = await api.get(`/message/${userId}`);
      set({
        messages: response.data,
      });
    } catch (error) {
      toast.error(error.response.data.message || "getting Message Failed");
    } finally {
      set({ isMessageLoading: false });
    }
  },

  setSelectedUser: (selectedUser) => {
    set({
      selectedUser,
    });
  },

  subscribeToMessage: () => {
    const { selectedUser } = get();
    if (!selectedUser) return;

    const socket = useAuthStore.getState().socket;

    socket.on("newMessage", (newMessage) => {
      const isMessageSentFromSelectedUser = newMessage.senderId === selectedUser._id;
      if (!isMessageSentFromSelectedUser) return;

      set({
        messages: [...get().messages, newMessage],
      });
    });
  },

  unsubscribeFromMessage: () => {
    const socket = useAuthStore.getState().socket;
    socket.off("newMessage");
  }
}));