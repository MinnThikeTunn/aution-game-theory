import React, { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';

import { resolveSocketUrl } from './utils/socketUrlResolver';

const SocketContext = createContext();

export const useSocket = () => useContext(SocketContext);

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    // Rely on relative proxy connection (window.location.origin) for seamless ngrok support
    const socketUrl = resolveSocketUrl();
    const newSocket = io(socketUrl);
    setSocket(newSocket);

    return () => newSocket.close();
  }, []);

  return (
    <SocketContext.Provider value={socket}>
      {children}
    </SocketContext.Provider>
  );
};
