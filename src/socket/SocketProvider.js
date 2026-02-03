import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { io } from 'socket.io-client';
import { API } from '@env';
import { useSelector } from 'react-redux';
import { selectUser } from '../store/userSlice';

const SocketContext = createContext({
  socket: null,
  emit: () => {},
});

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within SocketProvider');
  }
  return context;
};

export const SocketProvider = ({ children }) => {
  const socketRef = useRef(null);
  const [socket, setSocket] = useState(null);
  const user = useSelector(selectUser);

  useEffect(() => {
    // 🚫 No user → disconnect socket
    if (!user?._id) {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
        setSocket(null);
      }
      return;
    }
     const domain = API || "http://localhost:4001/";
    // ✅ Create socket
    const newSocket = io(domain, {
      auth: { user },            // SAME as WEB
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    socketRef.current = newSocket;
    setSocket(newSocket);

    // 🔁 Same as WEB
    newSocket.emit('setup', user);

    newSocket.on('connected', () => {
      console.log('✅ Socket connected');
    });

    newSocket.on('disconnect', (reason) => {
      console.log('❌ Socket disconnected:', reason);
    });

    newSocket.on('connect_error', (error) => {
      //console.error('SocketError:', error.message);
    });

    return () => {
      newSocket.disconnect();
      setSocket(null);
    };
  }, [user]);

  // 🔐 Safe emit helper (same as WEB)
  const emit = (event, ...args) => {
    if (socketRef.current?.connected) {
      socketRef.current.emit(event, ...args);
    } else {
      console.warn(`Cannot emit "${event}" – socket not connected`);
    }
  };

  return (
    <SocketContext.Provider value={{ socket, emit }}>
      {children}
    </SocketContext.Provider>
  );
};
