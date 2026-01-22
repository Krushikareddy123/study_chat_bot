import React, { useEffect, useRef } from "react";
import { User, Bot } from "lucide-react";
import ReactMarkdown from "react-markdown";

const Chat = ({ messages, isLoading }) => {
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    return (
        <div className="chat-container">
            {messages.map((msg, index) => (
                <div
                    key={index}
                    className={`message-wrapper ${msg.role === "user" ? "user-wrapper" : "bot-wrapper"}`}
                >
                    <div className="message-content">
                        <div className={`avatar ${msg.role === "user" ? "user-avatar" : "bot-avatar"}`}>
                            {msg.role === "user" ? <User size={20} /> : <Bot size={20} />}
                        </div>
                        <div className={`bubble ${msg.role === "user" ? "user-bubble" : "bot-bubble"}`}>
                            {msg.role === "user" ? (
                                <p>{msg.content}</p>
                            ) : (
                                <div className="markdown-content">
                                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            ))}

            {isLoading && (
                <div className="message-wrapper bot-wrapper">
                    <div className="message-content">
                        <div className="avatar bot-avatar">
                            <Bot size={20} />
                        </div>
                        <div className="bubble bot-bubble loading-bubble">
                            <div className="dot"></div>
                            <div className="dot"></div>
                            <div className="dot"></div>
                        </div>
                    </div>
                </div>
            )}
            <div ref={messagesEndRef} />
        </div>
    );
};

export default Chat;
