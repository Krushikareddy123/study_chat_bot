import React, { useState, useEffect } from "react";
import axios from "axios";
import { Send, Menu } from "lucide-react";
import Chat from "./components/Chat";

// API Base URL - In production this should be env var, for local prototype we use direct
const API_URL = "https://study-chat-bot.onrender.com/chat";


function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sessionName, setSessionName] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", content: input };
    const newHistory = [...messages, userMsg];

    setMessages(newHistory);
    setInput("");
    setIsLoading(true);

    try {
      // Check if user is sharing name to store locally if needed, 
      // but backend handles logic mostly. We just keep sync.

      const response = await axios.post(API_URL, {
        message: userMsg.content,
        history: messages, // Send partial history if needed, or backend manages
      });

      const botReply = response.data.reply;
      setMessages([...newHistory, { role: "assistant", content: botReply }]);
    } catch (error) {
      console.error("Error sending message:", error);
      setMessages([...newHistory, { role: "assistant", content: "Sorry, I'm having trouble connecting right now." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <div className="logo-area">
          <div className="logo-icon">C</div>
          <h1>CareerMate</h1>
        </div>
        <div className="header-status">online</div>
      </header>

      <main className="main-chat">
        <Chat messages={messages} isLoading={isLoading} />
      </main>

      <footer className="input-area">
        <div className="input-wrapper">
          <input
            type="text"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            disabled={isLoading}
          />
          <button onClick={sendMessage} disabled={isLoading || !input.trim()}>
            <Send size={20} />
          </button>
        </div>
      </footer>
    </div>
  );
}

export default App;
