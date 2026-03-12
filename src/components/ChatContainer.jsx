import { useEffect, useRef } from "react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";
import ChatPage from "../pages/ChatPage";
import MessageInput from "./MessageInput";
import MessageSkeleton from "./skeleton/MessageSkeleton";
import { formatMessageTime } from "../lib/utils.js";
export const ChatContainer = () => {
  const {
    messages,
    users,
    setSelectedUser,
    selectedUser,
    subscribeToMessage,
    sendMessage,
    unsubscribeFromMessage,
    getMessage,
  } = useChatStore();
  const { authUser } = useAuthStore();
  const messageRef = useRef(null);

  useEffect(() => {
  if (selectedUser?._id) {
    getMessage(selectedUser._id);
    subscribeToMessage();
  }

  return () => unsubscribeFromMessage();
}, [getMessage, selectedUser?._id, subscribeToMessage, unsubscribeFromMessage]);


  return <div>ChatContainer</div>;
};
