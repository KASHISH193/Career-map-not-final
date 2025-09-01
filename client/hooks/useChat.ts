import { useState, useEffect, useCallback } from 'react';
import { io, Socket } from 'socket.io-client';
import { ChatMessage, ChatRoom } from '@shared/chat';

interface UseChatProps {
  currentUser: {
    id: string;
    name: string;
  };
}

export const useChat = ({ currentUser }: UseChatProps) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [activeChats, setActiveChats] = useState<Map<string, ChatRoom>>(new Map());

  useEffect(() => {
    const newSocket = io();
    setSocket(newSocket);

    newSocket.on('connect', () => {
      setIsConnected(true);
      newSocket.emit('join', currentUser.id);
    });

    newSocket.on('disconnect', () => {
      setIsConnected(false);
    });

    newSocket.on('chat-history', (data: { roomId: string; messages: ChatMessage[] }) => {
      setActiveChats(prev => {
        const updated = new Map(prev);
        const room = updated.get(data.roomId);
        if (room) {
          updated.set(data.roomId, { ...room, messages: data.messages });
        }
        return updated;
      });
    });

    newSocket.on('new-message', (message: ChatMessage) => {
      const roomId = [message.senderId, message.receiverId].sort().join('-');
      setActiveChats(prev => {
        const updated = new Map(prev);
        const room = updated.get(roomId);
        if (room) {
          updated.set(roomId, {
            ...room,
            messages: [...room.messages, message],
            lastActivity: new Date()
          });
        }
        return updated;
      });
    });

    return () => {
      newSocket.disconnect();
    };
  }, [currentUser.id]);

  const startChat = useCallback((mentorId: string, mentorName: string) => {
    if (!socket) return null;

    const roomId = [currentUser.id, mentorId].sort().join('-');
    
    // Add to active chats if not already present
    setActiveChats(prev => {
      if (!prev.has(roomId)) {
        const newChats = new Map(prev);
        newChats.set(roomId, {
          id: roomId,
          participants: [currentUser.id, mentorId],
          messages: [],
          lastActivity: new Date()
        });
        return newChats;
      }
      return prev;
    });

    socket.emit('join-chat', { userId: currentUser.id, mentorId });
    return roomId;
  }, [socket, currentUser.id]);

  const sendMessage = useCallback((roomId: string, receiverId: string, content: string) => {
    if (!socket || !content.trim()) return;

    socket.emit('send-message', {
      roomId,
      senderId: currentUser.id,
      senderName: currentUser.name,
      receiverId,
      content,
      type: 'text'
    });
  }, [socket, currentUser]);

  const closeChat = useCallback((roomId: string) => {
    setActiveChats(prev => {
      const updated = new Map(prev);
      updated.delete(roomId);
      return updated;
    });
  }, []);

  return {
    socket,
    isConnected,
    activeChats,
    startChat,
    sendMessage,
    closeChat
  };
};
