import { useEffect, useState } from "react";
import "./FirstChat.css";

function FirstChat({ onContinue }) {
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    // Show screenshot for 5 seconds
    const timer = setTimeout(() => {
      setShowMessage(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (

    <div className="first-chat-page">

      {!showMessage ? (

        // =====================================
        // SCREENSHOT PAGE
        // =====================================

        <div className="first-chat-image-wrapper">

          <img
            src="/PHOTOS/first-chat.jpeg"
            alt="Our first chat"
            className="first-chat-image"
          />

        </div>

      ) : (

        // =====================================
        // MESSAGE AFTER 5 SECONDS
        // =====================================

        <div className="first-chat-message">

          <div className="message-heart">
            ❤️
          </div>

          <p>
            Hey… look at how one simple{" "}
            <strong>“Hi”</strong> and a little{" "}
            <strong>“Hello”</strong> turned into{" "}
            <strong>our forever.</strong> ❤️
          </p>

          <p>
            I’m so glad I sent that{" "}
            <strong>“Hi,”</strong> and even more grateful
            that you replied.
          </p>

          <p>
            Because that one little conversation gave me{" "}
            <strong>you</strong>—and I wouldn’t trade our story
            for anything in this world. ❤️
          </p>

          <p>
            Who knew two strangers saying{" "}
            <strong>“Hi”</strong> would one day become{" "}
            <strong>us, a home, and a forever?</strong> 🥹❤️
          </p>

          {/* =====================================
              CONTINUE BUTTON
          ===================================== */}

          <button
            className="continue-btn"
            onClick={onContinue}
          >
            CONTINUE ❤️
          </button>

        </div>

      )}

    </div>
  );
}

export default FirstChat;