"use client"

import { useEffect, useState, useCallback, useRef } from "react"

// Types for Socket.IO events
interface Collaborator {
  id: string
  name: string
  avatar: string
  role: "Editor" | "Viewer"
  status: "typing" | "idle"
  cursorLine: number
}

interface ChatMessage {
  id: number
  user: string
  message: string
  time: string
}

interface DocumentUpdate {
  content: string
  userId: string
  timestamp: number
}

interface UseSocketReturn {
  isConnected: boolean
  collaborators: Collaborator[]
  messages: ChatMessage[]
  documentContent: string
  connectionStatus: "connected" | "connecting" | "disconnected" | "syncing"
  joinRoom: (roomId: string, userName: string) => void
  leaveRoom: () => void
  sendDocumentUpdate: (content: string) => void
  sendChatMessage: (message: string) => void
  updateCursorPosition: (line: number) => void
  setTypingStatus: (isTyping: boolean) => void
}

// Simulated Socket.IO client hook
// In production, replace with actual socket.io-client implementation:
// import { io, Socket } from "socket.io-client"
export function useSocket(serverUrl = "wss://collab-editor.app"): UseSocketReturn {
  const [isConnected, setIsConnected] = useState(false)
  const [connectionStatus, setConnectionStatus] = useState<"connected" | "connecting" | "disconnected" | "syncing">(
    "disconnected",
  )
  const [collaborators, setCollaborators] = useState<Collaborator[]>([])
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [documentContent, setDocumentContent] = useState("")
  const roomIdRef = useRef<string | null>(null)
  const userNameRef = useRef<string>("Anonymous")

  // Simulate socket connection
  useEffect(() => {
    // In production, this would be:
    // const socket = io(serverUrl, { transports: ["websocket"] })

    console.log("[Socket.IO] Initializing connection to:", serverUrl)

    // Simulate connection delay
    const connectionTimer = setTimeout(() => {
      setIsConnected(true)
      setConnectionStatus("connected")
      console.log("[Socket.IO] Connected to server")
    }, 500)

    return () => {
      clearTimeout(connectionTimer)
      setIsConnected(false)
      setConnectionStatus("disconnected")
      console.log("[Socket.IO] Disconnected from server")
    }
  }, [serverUrl])

  // Join a document room
  const joinRoom = useCallback(
    (roomId: string, userName: string) => {
      if (!isConnected) {
        console.log("[Socket.IO] Cannot join room - not connected")
        return
      }

      roomIdRef.current = roomId
      userNameRef.current = userName

      console.log("[Socket.IO] Joining room:", roomId, "as", userName)

      // In production: socket.emit("join-room", { roomId, userName })

      // Simulate receiving initial room state
      setTimeout(() => {
        // Simulate other collaborators in the room
        setCollaborators([
          { id: "user-1", name: "Alice", avatar: "A", role: "Editor", status: "typing", cursorLine: 15 },
          { id: "user-2", name: "Bob", avatar: "B", role: "Viewer", status: "idle", cursorLine: 8 },
          { id: "user-3", name: "Charlie", avatar: "C", role: "Editor", status: "typing", cursorLine: 23 },
        ])

        // Simulate existing chat messages
        setMessages([
          { id: 1, user: "Alice", message: "I've updated the introduction section.", time: "10:30 AM" },
          { id: 2, user: "Bob", message: "Looks good! Should we add more examples?", time: "10:32 AM" },
          { id: 3, user: "Charlie", message: "Yes, I'll add a few more use cases.", time: "10:35 AM" },
        ])

        console.log("[Socket.IO] Room joined, received initial state")
      }, 300)
    },
    [isConnected],
  )

  // Leave the current room
  const leaveRoom = useCallback(() => {
    if (roomIdRef.current) {
      console.log("[Socket.IO] Leaving room:", roomIdRef.current)
      // In production: socket.emit("leave-room", { roomId: roomIdRef.current })
      roomIdRef.current = null
      setCollaborators([])
      setMessages([])
    }
  }, [])

  // Send document update to other collaborators
  const sendDocumentUpdate = useCallback((content: string) => {
    if (!roomIdRef.current) return

    setConnectionStatus("syncing")
    console.log("[Socket.IO] Sending document update")

    // In production: socket.emit("document-update", { roomId, content, timestamp })

    // Simulate sync completion
    setTimeout(() => {
      setConnectionStatus("connected")
      setDocumentContent(content)
    }, 200)
  }, [])

  // Send chat message
  const sendChatMessage = useCallback((message: string) => {
    if (!roomIdRef.current || !message.trim()) return

    const newMessage: ChatMessage = {
      id: Date.now(),
      user: userNameRef.current,
      message: message.trim(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }

    console.log("[Socket.IO] Sending chat message:", message)
    // In production: socket.emit("chat-message", { roomId, message: newMessage })

    // Simulate broadcast
    setMessages((prev) => [...prev, newMessage])
  }, [])

  // Update cursor position for presence
  const updateCursorPosition = useCallback((line: number) => {
    if (!roomIdRef.current) return
    // In production: socket.emit("cursor-update", { roomId, line })
    console.log("[Socket.IO] Cursor position updated to line:", line)
  }, [])

  // Update typing status
  const setTypingStatus = useCallback((isTyping: boolean) => {
    if (!roomIdRef.current) return
    // In production: socket.emit("typing-status", { roomId, isTyping })
    console.log("[Socket.IO] Typing status:", isTyping)
  }, [])

  // Simulate receiving real-time updates from other users
  useEffect(() => {
    if (!isConnected || !roomIdRef.current) return

    // Simulate random collaborator status changes
    const statusInterval = setInterval(() => {
      setCollaborators((prev) =>
        prev.map((collab) => ({
          ...collab,
          status: Math.random() > 0.5 ? "typing" : "idle",
          cursorLine: collab.cursorLine + Math.floor(Math.random() * 3) - 1,
        })),
      )
    }, 5000)

    return () => clearInterval(statusInterval)
  }, [isConnected])

  return {
    isConnected,
    collaborators,
    messages,
    documentContent,
    connectionStatus,
    joinRoom,
    leaveRoom,
    sendDocumentUpdate,
    sendChatMessage,
    updateCursorPosition,
    setTypingStatus,
  }
}
