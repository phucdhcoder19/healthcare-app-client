import { createContext, useContext, useEffect, useState } from "react"
import { AuthContext } from "./AuthContext";
import toast from "react-hot-toast";

export const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [message, setMessage] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [unseenMessages, setUnseenMessages] = useState({});

  const { socket, axios } = useContext(AuthContext);

  // Function to get all users all side bar
  const getUsers = async () => {
    try {
      const { data } = await axios.get('api/messages/users');
      if (data.success) {
        setUsers(data.users);
        setUnseenMessages(data.unseenMessages)
      }
    } catch (error) {
      toast.error("Failed to fetch users. Please try again.");
      console.error("Error fetching users:", error);
    }
  }


  // Function to get messages between two users
  const getMessages = async (userId) => {
    try {
      const { data } = await axios.get(`api/messages/${userId}`);
      if (data.success) {
        setMessage(data.messages);
        // setSelectedUser(userId);
        // // Reset unseen messages for the selected user 
        // setUnseenMessages(prev => ({ ...prev, [userId]: 0 }));
      }
    } catch (error) {
      toast.error("Failed to fetch messages. Please try again.");
      console.error("Error fetching messages:", error);
    }
  }

  const sendMessage = async (messageData) => {
    try {
      const { data } = await axios.post(`api/messages/send/${selectedUser._id}`,
        messageData
      )
      if (data.success) {
        toast.success("Message sent successfully");
        setMessage((prevMessage) => [...prevMessage, data.newMessage]);
      } else {
        toast.error("Failed to send message. Please try again.");
      }
    } catch (error) {
      toast.error("Failed to send message. Please try again.");
      console.error("Error sending message:", error);
    }
  }

  // function to subcribe to message for selecter user
  const subscribeToMessages = () => {
    if (!socket) return;
    socket.on("newMessage", (newMessage) => {
      if (selectedUser && newMessage.senderId === selectedUser._id) {
        newMessage.seen = true; // Mark as seen if it's the selected user
        setMessage((prevMessages) => [...prevMessages, newMessage]);
        axios.put(`api/messages/mark/${newMessage._id}`)
      } else {
        // If the message is not for the selected user, update unseen messages count
        setUnseenMessages((prev) => ({
          ...prev,
          [newMessage.senderId]: (prev[newMessage.senderId]) ? 
          prev[newMessage.senderId] + 1 : 1
        })); 
      }
    });
  }

  // function to unsubscribe from messages
  const unsubscribeFromMessages = () => {
    if (socket) socket.off("newMessage");

  }

  useEffect(() => {
      subscribeToMessages();
      return () => {
        unsubscribeFromMessages();
      }
  }, [socket, selectedUser])

  const value = {
    message,
    setMessage,
    users,
    setUsers,
    selectedUser,
    setSelectedUser,
    unseenMessages,
    setUnseenMessages,
    getUsers,
    getMessages,
    sendMessage,
  }
  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
}