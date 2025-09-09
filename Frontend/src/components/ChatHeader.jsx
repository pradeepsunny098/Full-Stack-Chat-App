import { X } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";

const ChatHeader = () => {
  const { selectedUser, setSelectedUser } = useChatStore();
  const { onlineUsers } = useAuthStore();

  
  console.log("Selected user in header:", selectedUser);
  console.log("Selected user fields:", Object.keys(selectedUser || {}));

  return (
    <div className="p-2.5 border-b border-base-300">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="avatar">
            <div className="size-10 rounded-full relative">
              <img 
                src={selectedUser?.profilepic || "/avatar.png"} 
                alt={selectedUser?.fullname || "User"} 
              />
            </div>
          </div>

          <div>
            <h3 className="font-medium">
              {selectedUser?.fullname || selectedUser?.name || selectedUser?.email || "Unknown User"}
            </h3>
            <p className="text-sm text-base-content/70">
              {onlineUsers.includes(selectedUser?._id) ? "Online" : "Offline"}
            </p>
          </div>
        </div>

        <button onClick={() => setSelectedUser(null)}>
          <X />
        </button>
      </div>
    </div>
  );
};
export default ChatHeader;