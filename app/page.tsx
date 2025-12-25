"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Copy,
  Save,
  Users,
  Plus,
  FileText,
  FolderOpen,
  Share2,
  Bold,
  Italic,
  Underline,
  Heading1,
  Heading2,
  List,
  ListOrdered,
  Menu,
  X,
  Cloud,
  Loader2,
  MessageSquare,
  MessageCircle,
  Send,
  Wifi,
  WifiOff,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useSocket } from "@/hooks/use-socket"

const mockDocuments = [
  { id: "doc1", title: "Project Proposal", lastEdited: "2 hours ago" },
  { id: "doc2", title: "Meeting Notes", lastEdited: "Yesterday" },
  { id: "doc3", title: "Technical Spec", lastEdited: "3 days ago" },
]

export default function CollaborativeEditor() {
  const [documentTitle, setDocumentTitle] = useState("Untitled Document")
  const [documentContent, setDocumentContent] = useState(
    `Welcome to the Collaborative Editor!

This is a real-time collaborative document where multiple users can edit simultaneously.

Important Note: This section has been commented on by Alice.

Features include:
• Real-time synchronization via Socket.IO
• User presence indicators
• Role-based permissions
• Inline commenting
• Private chat between collaborators`,
  )
  const [documentId, setDocumentId] = useState("abc123xyz")
  const [leftSidebarOpen, setLeftSidebarOpen] = useState(false)
  const [rightSidebarOpen, setRightSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<"collaborators" | "chat">("collaborators")
  const [chatMessage, setChatMessage] = useState("")
  const [userName] = useState("You")
  const { toast } = useToast()

  const {
    isConnected,
    collaborators,
    messages,
    connectionStatus,
    joinRoom,
    sendDocumentUpdate,
    sendChatMessage,
    setTypingStatus,
  } = useSocket("wss://collab-editor.app")

  const shareLink = `https://collab-editor.app/doc/${documentId}`

  useEffect(() => {
    if (isConnected && documentId) {
      joinRoom(documentId, userName)
    }
  }, [isConnected, documentId, joinRoom, userName])

  const handleContentChange = useCallback(
    (newContent: string) => {
      setDocumentContent(newContent)
      setTypingStatus(true)

      // Debounce document updates
      const timeoutId = setTimeout(() => {
        sendDocumentUpdate(newContent)
        setTypingStatus(false)
      }, 500)

      return () => clearTimeout(timeoutId)
    },
    [sendDocumentUpdate, setTypingStatus],
  )

  const handleCreateNewDocument = () => {
    const newId = Math.random().toString(36).substring(2, 15)
    setDocumentId(newId)
    setDocumentTitle("Untitled Document")
    setDocumentContent("")
    toast({
      title: "New document created",
      description: `Document ID: ${newId}`,
    })
  }

  const handleSave = () => {
    sendDocumentUpdate(documentContent)
    toast({
      title: "Document saved",
      description: "Your changes have been synced to all collaborators.",
    })
  }

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareLink)
    toast({
      title: "Link copied",
      description: "Invite link copied to clipboard.",
    })
  }

  const handleOpenDocument = (docId: string, title: string) => {
    setDocumentId(docId)
    setDocumentTitle(title)
    setLeftSidebarOpen(false)
  }

  const handleAddComment = () => {
    toast({
      title: "Add Comment",
      description: "Select text in the editor to add a comment.",
    })
  }

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      sendChatMessage(chatMessage)
      setChatMessage("")
    }
  }

  const ConnectionIndicator = () => {
    const statusConfig = {
      connected: { icon: Cloud, text: "Connected", color: "text-emerald-600", bg: "bg-emerald-500" },
      connecting: { icon: Wifi, text: "Connecting...", color: "text-amber-600", bg: "bg-amber-500" },
      disconnected: { icon: WifiOff, text: "Disconnected", color: "text-red-600", bg: "bg-red-500" },
      syncing: { icon: Loader2, text: "Syncing...", color: "text-amber-600", bg: "bg-amber-500" },
    }
    const config = statusConfig[connectionStatus]
    const Icon = config.icon

    return (
      <div className="flex items-center gap-2">
        <div
          className={`w-2 h-2 rounded-full ${config.bg} ${connectionStatus === "syncing" || connectionStatus === "connecting" ? "animate-pulse" : ""}`}
        />
        <Icon
          className={`w-4 h-4 ${config.color} ${connectionStatus === "syncing" || connectionStatus === "connecting" ? "animate-spin" : ""}`}
        />
        <span className={`text-sm font-medium ${config.color}`}>{config.text}</span>
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col bg-background text-foreground">
      {/* Mobile Header */}
      <header className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-border bg-card">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setLeftSidebarOpen(true)}
          className="text-muted-foreground hover:text-foreground hover:bg-secondary"
        >
          <Menu className="w-5 h-5" />
        </Button>
        <h1 className="text-sm font-semibold text-foreground truncate max-w-[200px]">{documentTitle}</h1>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setRightSidebarOpen(true)}
          className="text-muted-foreground hover:text-foreground hover:bg-secondary"
        >
          <Users className="w-5 h-5" />
        </Button>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Navigation Sidebar (15%) */}
        <aside
          className={`
            fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform lg:relative lg:translate-x-0 lg:w-[15%] lg:min-w-[200px]
            ${leftSidebarOpen ? "translate-x-0" : "-translate-x-full"}
          `}
        >
          <div className="flex flex-col h-full">
            {/* Sidebar Header */}
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                    <FileText className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <span className="font-semibold text-foreground">CollabDocs</span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setLeftSidebarOpen(false)}
                  className="lg:hidden text-muted-foreground hover:text-foreground hover:bg-secondary"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* New Document Button */}
            <div className="p-4">
              <Button
                onClick={handleCreateNewDocument}
                className="w-full gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
              >
                <Plus className="w-4 h-4" />
                New Document
              </Button>
            </div>

            {/* Navigation Links */}
            <nav className="px-2 space-y-1">
              <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
                <FileText className="w-4 h-4" />
                My Documents
              </button>
              <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
                <Share2 className="w-4 h-4" />
                Shared with Me
              </button>
            </nav>

            {/* Document List */}
            <div className="flex-1 overflow-y-auto p-4">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                Recent Documents
              </h3>
              <div className="space-y-1">
                {mockDocuments.map((doc) => (
                  <button
                    key={doc.id}
                    onClick={() => handleOpenDocument(doc.id, doc.title)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                      documentId === doc.id
                        ? "bg-primary/10 text-primary border border-primary/20"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    <FolderOpen className="w-4 h-4 flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">{doc.title}</p>
                      <p className="text-xs text-muted-foreground">{doc.lastEdited}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 border-t border-border">
              <div className="flex items-center gap-2 text-sm">
                <div className={`w-2 h-2 rounded-full ${isConnected ? "bg-emerald-500" : "bg-red-500"}`} />
                <span className="text-muted-foreground">{isConnected ? "Real-time sync active" : "Offline mode"}</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Center Panel - Editor (70%) */}
        <main className="flex-1 flex flex-col min-w-0 lg:w-[70%] bg-background">
          {/* Editor Header with Title and Status */}
          <div className="flex items-center justify-between px-4 lg:px-6 py-3 border-b border-border bg-card">
            <Input
              value={documentTitle}
              onChange={(e) => setDocumentTitle(e.target.value)}
              className="text-lg font-semibold bg-transparent border-0 px-0 focus-visible:ring-0 focus-visible:ring-offset-0 text-foreground placeholder:text-muted-foreground max-w-md"
              placeholder="Document Title"
            />
            <ConnectionIndicator />
          </div>

          {/* Floating Toolbar */}
          <div className="px-4 lg:px-6 py-3 border-b border-border bg-muted/30">
            <div className="flex items-center gap-1 flex-wrap">
              <div className="flex items-center gap-1 pr-3 border-r border-border">
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-8 h-8 text-muted-foreground hover:text-foreground hover:bg-secondary"
                >
                  <Bold className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-8 h-8 text-muted-foreground hover:text-foreground hover:bg-secondary"
                >
                  <Italic className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-8 h-8 text-muted-foreground hover:text-foreground hover:bg-secondary"
                >
                  <Underline className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex items-center gap-1 px-3 border-r border-border">
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-8 h-8 text-muted-foreground hover:text-foreground hover:bg-secondary"
                >
                  <Heading1 className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-8 h-8 text-muted-foreground hover:text-foreground hover:bg-secondary"
                >
                  <Heading2 className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex items-center gap-1 px-3 border-r border-border">
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-8 h-8 text-muted-foreground hover:text-foreground hover:bg-secondary"
                >
                  <List className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-8 h-8 text-muted-foreground hover:text-foreground hover:bg-secondary"
                >
                  <ListOrdered className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex items-center gap-2 pl-3">
                <Button
                  onClick={handleAddComment}
                  variant="outline"
                  size="sm"
                  className="gap-2 border-primary/30 text-primary hover:bg-primary/10 bg-transparent"
                >
                  <MessageSquare className="w-4 h-4" />
                  Add Comment
                </Button>
                <Button
                  onClick={handleSave}
                  size="sm"
                  className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <Save className="w-4 h-4" />
                  Save
                </Button>
              </div>
            </div>
          </div>

          {/* Editor Content Area */}
          <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-white">
            <div className="max-w-4xl mx-auto">
              <div className="prose prose-gray max-w-none">
                <textarea
                  value={documentContent}
                  onChange={(e) => handleContentChange(e.target.value)}
                  className="w-full h-full min-h-[calc(100vh-300px)] bg-transparent text-foreground placeholder:text-muted-foreground resize-none focus:outline-none text-base leading-relaxed"
                  placeholder="Start typing your document here..."
                />
              </div>
              {/* Inline Comment Simulation */}
              <div className="mt-4 p-3 bg-amber-50 border-l-4 border-amber-400 rounded-r-lg flex items-start gap-3">
                <MessageSquare className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-amber-800">Alice commented on "Important Note"</p>
                  <p className="text-sm text-amber-700 mt-1">
                    "This section needs more details about the implementation."
                  </p>
                  <p className="text-xs text-amber-600 mt-2">2 minutes ago</p>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Right Panel - Collaboration Sidebar (15%) */}
        <aside
          className={`
            fixed inset-y-0 right-0 z-50 w-80 bg-card border-l border-border transform transition-transform lg:relative lg:translate-x-0 lg:w-[15%] lg:min-w-[280px]
            ${rightSidebarOpen ? "translate-x-0" : "translate-x-full"}
          `}
        >
          <div className="flex flex-col h-full">
            {/* Sidebar Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h2 className="font-semibold text-foreground">Active Collaboration</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setRightSidebarOpen(false)}
                className="lg:hidden text-muted-foreground hover:text-foreground hover:bg-secondary"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Tabbed Interface */}
            <div className="flex border-b border-border">
              <button
                onClick={() => setActiveTab("collaborators")}
                className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === "collaborators"
                    ? "text-primary border-b-2 border-primary bg-primary/5"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Users className="w-4 h-4 inline mr-2" />
                Collaborators
              </button>
              <button
                onClick={() => setActiveTab("chat")}
                className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === "chat"
                    ? "text-primary border-b-2 border-primary bg-primary/5"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <MessageCircle className="w-4 h-4 inline mr-2" />
                Chat
              </button>
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto">
              {activeTab === "collaborators" ? (
                <div className="p-4 space-y-4">
                  <div>
                    <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                      Active Collaborators ({collaborators.length})
                    </h3>
                    <div className="space-y-2">
                      {collaborators.map((user) => (
                        <div key={user.id} className="flex items-center gap-3 px-3 py-2 rounded-lg bg-secondary/50">
                          <div className="relative">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-sm font-medium text-primary-foreground">
                              {user.avatar}
                            </div>
                            <div
                              className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-card ${
                                user.status === "typing" ? "bg-emerald-500" : "bg-gray-400"
                              }`}
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-medium text-foreground truncate">{user.name}</p>
                              <span
                                className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                                  user.role === "Editor"
                                    ? "bg-primary/10 text-primary"
                                    : "bg-muted text-muted-foreground"
                                }`}
                              >
                                {user.role}
                              </span>
                            </div>
                            <p className="text-xs text-muted-foreground">
                              {user.status === "typing" ? <span className="text-emerald-600">typing...</span> : "idle"}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Cursor Locations */}
                  <div className="border-t border-border pt-4">
                    <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                      Cursor Locations
                    </h3>
                    <div className="space-y-2">
                      {collaborators.map((user) => (
                        <div key={user.id} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className="w-2 h-2 rounded-full bg-primary" />
                          <span>
                            <span className="text-foreground">{user.name}</span> is editing{" "}
                            <span className="text-primary font-medium">line {user.cursorLine}</span>
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                /* Private Chat Tab with Socket.IO messages */
                <div className="flex flex-col h-full">
                  <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {messages.map((msg) => (
                      <div key={msg.id} className={`flex flex-col ${msg.user === "You" ? "items-end" : "items-start"}`}>
                        <div
                          className={`max-w-[85%] px-3 py-2 rounded-lg ${
                            msg.user === "You" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"
                          }`}
                        >
                          <p className="text-xs font-medium mb-1 opacity-80">{msg.user}</p>
                          <p className="text-sm">{msg.message}</p>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">{msg.time}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 border-t border-border">
                    <div className="flex gap-2">
                      <Input
                        value={chatMessage}
                        onChange={(e) => setChatMessage(e.target.value)}
                        placeholder="Type a message..."
                        className="bg-secondary border-border"
                        onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                      />
                      <Button onClick={handleSendMessage} size="icon" className="bg-primary hover:bg-primary/90">
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Share Controls */}
            {activeTab === "collaborators" && (
              <div className="p-4 border-t border-border">
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                  Invite Link
                </h3>
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <Input
                      value={shareLink}
                      readOnly
                      className="bg-secondary border-border text-foreground text-xs font-mono"
                    />
                    <Button
                      onClick={handleCopyLink}
                      size="icon"
                      variant="ghost"
                      className="flex-shrink-0 text-muted-foreground hover:text-foreground hover:bg-secondary"
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                  <Button
                    onClick={handleCopyLink}
                    className="w-full gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
                  >
                    <Share2 className="w-4 h-4" />
                    Share
                  </Button>
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Mobile Overlay */}
        {(leftSidebarOpen || rightSidebarOpen) && (
          <div
            className="fixed inset-0 bg-black/40 z-40 lg:hidden"
            onClick={() => {
              setLeftSidebarOpen(false)
              setRightSidebarOpen(false)
            }}
          />
        )}
      </div>
    </div>
  )
}
