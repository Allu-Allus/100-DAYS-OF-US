import { useEffect, useState } from "react";

import "./FirstCallChat.css";

function FirstCallChat({ onContinue }) {
  const [visibleMessages, setVisibleMessages] = useState(0);
  const [typing, setTyping] = useState(false);
  const [finished, setFinished] = useState(false);

  // =========================================
  // YOUR FIRST CALL CONVERSATION
  // =========================================

  const messages = [
    {
      sender: "me",
      text: "Hello...",
      time: "10:42 PM",
    },
    {
      sender: "you",
      text: "Amma aano ?",
      time: "10:42 PM",
    },
    {
      sender: "me",
      text: "Alla Njana",
      time: "10:43 PM",
    },
    {
      sender: "you",
      text: "Amma aano ?",
      time: "10:43 PM",
    },
    {
      sender: "me",
      text: "Alla Allu aanu",
      time: "10:44 PM",
    },
    {
      sender: "you",
      text: "Aah... Pennkutty aano 🤭",
      time: "10:44 PM",
    },
    {
      sender: "me",
      text: "Adhee.. ❤️",
      time: "10:45 PM",
    },
  ];

  // =========================================
  // MESSAGE ANIMATION
  // =========================================

  useEffect(() => {
    if (visibleMessages < messages.length) {
      setTyping(true);

      const typingTimer = setTimeout(() => {
        setTyping(false);

        setVisibleMessages((prev) => prev + 1);
      }, 1800);

      return () => clearTimeout(typingTimer);
    }

    if (visibleMessages === messages.length) {
      const finishTimer = setTimeout(() => {
        setFinished(true);
      }, 1200);

      return () => clearTimeout(finishTimer);
    }
  }, [visibleMessages, messages.length]);

  return (
    <div>

      {/* =========================================
          FLOATING HEARTS
      ========================================= */}

      <div className="chat-hearts">

        <span className="chat-heart heart-1">♥</span>
        <span className="chat-heart heart-2">♡</span>
        <span className="chat-heart heart-3">♥</span>
        <span className="chat-heart heart-4">♡</span>
        <span className="chat-heart heart-5">♥</span>
        <span className="chat-heart heart-6">♡</span>
        <span className="chat-heart heart-7">♥</span>
        <span className="chat-heart heart-8">♡</span>

      </div>


      {/* =========================================
          CHAT WINDOW
      ========================================= */}

      <div className="chat-container">

        {/* HEADER */}

        <div className="chat-header">

          <div className="back-heart">
            ❤️
          </div>

          <div className="header-details">

            <h2>
              Our First Call
            </h2>

            <p>
              Where everything quietly began...
            </p>

          </div>

          <div className="header-phone">
            ♡
          </div>

        </div>


        {/* DATE */}

        <div className="chat-date">

          <span>
            The beginning of us ❤️ 19/11/2025
          </span>

        </div>


        {/* MESSAGES */}

        <div className="chat-messages">

          {messages
            .slice(0, visibleMessages)
            .map((message, index) => (

              <div
                key={index}
                className={`message-row ${message.sender}`}
              >

                <div className="message-bubble">

                  <p>
                    {message.text}
                  </p>

                  <span className="message-time">
                    {message.time}
                  </span>

                </div>

              </div>

            ))}


          {/* TYPING INDICATOR */}

          {typing && (

            <div className="message-row him">

              <div className="typing-bubble">

                <span></span>
                <span></span>
                <span></span>

              </div>

            </div>

          )}


          {/* FINAL MESSAGE */}

          {finished && (

            <div className="ending-section">

              <div className="ending-line">

                <span></span>

                <b>
                  ♡
                </b>

                <span></span>

              </div>


              <p className="ending-small">
                And somehow...
              </p>


              <h3>
                that little conversation
                <br />
                became the beginning of us. ❤️
              </h3>


              <p className="ending-text">
                We didn't know it then,
                but that first call would become
                one of my favorite beginnings.
              </p>


              {/* CONTINUE */}

              <button
                className="continue-btn"
                onClick={onContinue}
              >
                CONTINUE ❤️
              </button>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default FirstCallChat;