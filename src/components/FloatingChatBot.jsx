import React, { useState } from 'react';
import { FaRobot } from 'react-icons/fa';
import './FloatingChatBot.css';

function FloatingChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: '¡Hola! Soy LLamaBot 🤖 ¿En qué puedo ayudarte hoy?' },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const toggleChat = () => setIsOpen(!isOpen);

  const sendMessage = async () => {
    if (input.trim() === '') return;

    // Mensaje del usuario en pantalla
    const userMessage = { sender: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);

    const userText = input;
    setInput('');
    setLoading(true);

    try {
      const response = await fetch("http://localhost:8080/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: userText })
      });

      if (!response.ok) throw new Error("Error en el servidor");

      const data = await response.json();

      const botReply = data.response || "Lo siento 😅, no pude responder.";

      // Agrega el mensaje del bot
      setMessages((prev) => [...prev, { sender: 'bot', text: botReply }]);

    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        { sender: 'bot', text: '⚠️ Error al conectar con la IA.' },
      ]);
    }

    setLoading(false);
  };

  return (
    <div className={`chatbot-container ${isOpen ? 'open' : ''}`}>
      {isOpen && (
        <div className="chatbot-box">
          <div className="chatbot-header">
            Chat con LLamaBot
            <button onClick={toggleChat}>&times;</button>
          </div>

          <div className="chatbot-body">
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.sender}`}>
                {msg.text}
              </div>
            ))}
            {loading && <div className="message bot">Escribiendo...</div>}
          </div>

          <div className="chatbot-input">
            <input
              type="text"
              placeholder="Escribe un mensaje..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            />
            <button onClick={sendMessage}>Enviar</button>
          </div>
        </div>
      )}

      <button className="chatbot-toggle" onClick={toggleChat}>
        <FaRobot size={28} />
      </button>
    </div>
  );
}

export default FloatingChatBot;
