import {
    createContext,
    useContext,
    useEffect,
    useRef,
    useState,
} from "react";


import { io } from "socket.io-client";
import { useSelector } from "react-redux";
import { selectUser } from "../store/userSlice";
import {VITE_SOCKET_PATH} from '@env';


const SocketContext = createContext({
    socket: null,
    emit: () => { },
});

export const useSocket = () => {
    const context = useContext(SocketContext);
    if (!context) {
        throw new Error("useSocket must be used within SocketProvider");
    }
    return context;
};

export function SocketProvider({ children }) {

    const socketRef = useRef(null);
    const [socket, setSocket] = useState(null);
    const user = useSelector(selectUser);

    useEffect(() => {

        // If no user, disconnect socket
        if (!user?._id) {
            if (socketRef.current) {
                socketRef.current.disconnect();
                socketRef.current = null;
                setSocket(null);
            }
            return;
        }

        const domain = VITE_SOCKET_PATH || "http://localhost:4001/";

        const newSocket = io(domain, {
            auth: { user },                 //In Backend, access via socket.handshake.auth
            reconnection: true,
            reconnectionAttempts: 5,
            reconnectionDelay: 1000,
        });
        

        socketRef.current = newSocket;
        setSocket(newSocket);

        newSocket.emit("setup", user);

        newSocket.on("connected", () => {
            console.log("Connected to Socket.IO server");
        });


        newSocket.on("disconnect", (reason) => {
            console.log("Disconnected from Socket.IO server:", reason);
           
        });

        newSocket.on("connect_error", (error) => {
            console.error("Socket connection error:", error);
        
        });

        return () => {
            newSocket.disconnect();
            setSocket(null);
        };
    }, [user]);


    // Helper to safely emit events
    const emit = (event, ...args) => {
        if (socketRef.current?.connected) {
            socketRef.current.emit(event, ...args);
        } else {
            console.warn(`Cannot emit "${event}": Socket not connected`);
        }
    };

    return (
        <SocketContext.Provider value={{ socket, emit }}>
            {children}
        </SocketContext.Provider>
    );
}
