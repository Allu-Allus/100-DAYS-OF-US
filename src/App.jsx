import { useState, useEffect } from "react";
import "./App.css";
import PhotoHeart from "./PhotoHeart";
import FirstCallChat from "./components/FirstCallChat";
import FirstChat from "./components/FirstChat";
import VideoPage from "./components/VideoPage";
import PersonalLetter from "./components/PersonalLetter";
function App() {
  const [password, setPassword] = useState("");
const [showFinalPhotoHeart, setShowFinalPhotoHeart] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [showHeart, setShowHeart] = useState(false);
  const [showPhotoHeart, setShowPhotoHeart] = useState(false);
const [showFirstChat, setShowFirstChat] = useState(false);
const [showVideo, setShowVideo] = useState(false);
  const [attempts, setAttempts] = useState(0);
const [showLetter, setShowLetter] = useState(false);
  const [error, setError] = useState("");

  const [showErrorModal, setShowErrorModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

  const [showForgot, setShowForgot] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);
  const [forgotUsed, setForgotUsed] = useState(false);

  // =====================================================
  // SECRET PASSWORD
  // =====================================================

  const SECRET_PASSWORD = "032912";

  // =====================================================
  // WRONG PASSWORD MESSAGES
  // =====================================================

  const wrongMessages = {
    1: " Ariyarn.. Thettikkun... Engagement Date Polum Orma Illallee... ? 🤭",

    2: "Aaa Veendum!!! Sherii ... Engagement Date koode enda Bday add chey . ❤️",

    3: "Adhum thettich!! Enna Pinna .. Engagement Date koode Nammada 2 perdem Bday add chey 💕",

    4: "Raksha Illaaaa... 🥺 You can use Forgot Password now. ❤️",
  };

  // =====================================================
  // HEART POP ANIMATION
  // =====================================================

  useEffect(() => {
    if (unlocked) {
      const timer = setTimeout(() => {
        setShowHeart(true);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [unlocked]);

  // =====================================================
  // PASSWORD HANDLER
  // =====================================================

  const handleUnlock = () => {
    if (!password.trim()) {
      setError("Enter our secret first, handsome. ❤️");
      return;
    }

    // =================================================
    // CORRECT PASSWORD
    // =================================================

    if (password === SECRET_PASSWORD) {
      setPassword("");
      setError("");
      setUnlocked(true);

      return;
    }

    // =================================================
    // FORGOT PASSWORD FINAL ATTEMPT
    // =================================================

    if (forgotMode) {
      setPassword("");
      setForgotMode(false);
      setForgotUsed(true);

      setModalMessage(
        "Aaa avasana chansum thettich!! Ini ariyanongi oreee oru vazhi ollu. 😭 Call me. ❤️"
      );

      setShowErrorModal(true);

      return;
    }

    // =================================================
    // NORMAL ATTEMPT
    // =================================================

    const newAttempt = attempts + 1;

    setAttempts(newAttempt);
    setPassword("");
    setError("");

    setModalMessage(wrongMessages[newAttempt]);
    setShowErrorModal(true);
  };

  // =====================================================
  // FORGOT PASSWORD
  // =====================================================

  const handleForgotPassword = () => {
    if (attempts >= 4 && !forgotUsed) {
      setShowForgot(true);
    }
  };

  // =====================================================
  // START FINAL ATTEMPT
  // =====================================================

  const startForgotAttempt = () => {
    setShowForgot(false);
    setForgotMode(true);
    setPassword("");
    setError("");
  };

  // =====================================================
  // HEART POP SCREEN
  // =====================================================

  if (unlocked && !showHeart) {
    return (
      <div className="heart-pop-screen">

        {/* Main heart */}

        <div className="pop-heart">
          ❤️
        </div>

        {/* Popping hearts */}

        <span className="pop-heart-small heart-a">❤️</span>
        <span className="pop-heart-small heart-b">💕</span>
        <span className="pop-heart-small heart-c">💗</span>
        <span className="pop-heart-small heart-d">💖</span>
        <span className="pop-heart-small heart-e">💓</span>
        <span className="pop-heart-small heart-f">❤️</span>
        <span className="pop-heart-small heart-g">💕</span>
        <span className="pop-heart-small heart-h">💗</span>
        <span className="pop-heart-small heart-i">💖</span>
        <span className="pop-heart-small heart-j">❤️</span>
        <span className="pop-heart-small heart-k">💞</span>
        <span className="pop-heart-small heart-l">💓</span>

        <div className="pop-text">
          Just for you... ❤️
        </div>

      </div>
    );
  }

  return (
    <div className="app">

      {/* =================================================
          DECORATIVE ELEMENTS
      ================================================= */}

      <div className="fairy fairy1">✦</div>
      <div className="fairy fairy2">✦</div>

      <div className="heart heart1">♥</div>
      <div className="heart heart2">♡</div>
      <div className="heart heart3">♥</div>


      {/* =================================================
          FLOWERS
      ================================================= */}

      <div className="flowers flowers-left">
        <span>🌸</span>
        <span>🌸</span>
        <span>🌿</span>
      </div>

      <div className="flowers flowers-right">
        <span>🌸</span>
        <span>🌿</span>
        <span>🌸</span>
      </div>


      {/* =================================================
          LOGIN
      ================================================= */}

      {!unlocked && (

        <div className="card">

          {/* Ring */}

          {/* Ring */}

<div className="ring-icon">
  <div className="wedding-ring ring-one"></div>
  <div className="wedding-ring ring-two"></div>

  <div className="tiny-heart">
    ♡
  </div>
</div>


          {/* 100 DAYS */}

          <div className="title">
            <span className="number">
              100
            </span>

            <span className="days">
              Days
            </span>
          </div>


          <div className="since">
            SINCE WE SAID YES
          </div>


          {/* Divider */}

          <div className="divider">
            <span></span>
            <b>♡</b>
            <span></span>
          </div>


          {/* Text */}

          <p className="surprise-text">
            A little surprise is waiting for you,
          </p>

          <p className="my-love">
            my love <span>♥</span>
          </p>


          {/* Password */}

          <div className="input-wrapper">

            <span className="lock">
              🔐
            </span>

            <input
              type="password"
              value={password}
              disabled={attempts >= 4 && !forgotMode}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleUnlock();
                }
              }}
              placeholder={
                forgotMode
                  ? "One final chance..."
                  : attempts >= 4
                  ? "Use Forgot Password ❤️"
                  : "Enter our secret..."
              }
            />

            <span className="input-heart">
              ♥
            </span>

          </div>


          {/* Attempt counter */}

          <div className="attempt-counter">

  {forgotMode && "Final attempt remaining ❤️"}

  {!forgotMode &&
    attempts === 1 &&
    "3 attempts koode ollu 💕"}

  {!forgotMode &&
    attempts === 2 &&
    "2 attempts koode ollu 💗"}

  {!forgotMode &&
    attempts === 3 &&
    "1 attempt koode ollu 💖"}

  {!forgotMode &&
    attempts >= 4 &&
    "Shemikanen Oru Limit Indu ❤️"}

</div>


          {/* Unlock button */}

          <button
            className="unlock-btn"
            onClick={handleUnlock}
            disabled={attempts >= 4 && !forgotMode}
          >
            {forgotMode
              ? "TRY MY FINAL CHANCE"
              : "UNLOCK MY MESSAGE"}

            <span>
              ♥
            </span>
          </button>


          {/* Forgot password */}

          {attempts >= 4 &&
            !forgotMode &&
            !forgotUsed && (

              <button
                className="forgot-btn"
                onClick={handleForgotPassword}
              >
                Forgot password? 💭
              </button>

            )}


          {/* Final attempt text */}

          {forgotMode && (
            <p className="final-attempt-text">
              This is your final chance, handsome. 🥺❤️
            </p>
          )}


          {/* Error */}

          {error && (
            <p className="error">
              {error}
            </p>
          )}


          {/* Hint */}

          <p className="hint">
            Hint: It's a date that changed everything. ✧
          </p>


          {/* Note */}

          <div className="note">

            <div className="ribbon">
              <div className="ribbon-left"></div>
              <div className="ribbon-knot"></div>
              <div className="ribbon-right"></div>
            </div>

            <p>
              Our story is
              <br />
              my favorite
            </p>

            <span>
              ♡
            </span>

          </div>

        </div>
      )}


      {/* =================================================
          AFTER HEART
      ================================================= */}

      {unlocked && showHeart && (

        <div className="surprise">

          {!showPhotoHeart ? (

          <>
  <p className="surprise-message">
    Hey handsome, this is for you. ❤️
  </p>

  <p className="surprise-note">
    I don’t know what kind of emotions are waiting for you,
    but I’ve put together something from my heart—just for you. ❤️
  </p>

  <button
    className="next-btn"
    onClick={() => setShowPhotoHeart(true)}
  >
    OPEN WITH A SMILE ❤️
  </button>
</>

          ): !showFirstChat ? (

      <FirstCallChat
        onContinue={() => setShowFirstChat(true)}
      />

    ) : !showVideo ?  (

      <FirstChat
        onContinue={() => setShowVideo(true)}
 />)  : !showFinalPhotoHeart ? (

      <VideoPage
        onContinue={() => setShowFinalPhotoHeart(true)}
      />

    )  : !showLetter ? (

      <PhotoHeart
        onContinue={() => setShowLetter(true)}
      />

    ) : (

      <PersonalLetter
        onContinue={() => {
          // next page later
        }}
      />

    )}

        </div>

      )}


      {/* =================================================
          WRONG PASSWORD MODAL
      ================================================= */}

      {showErrorModal && (

        <div className="forgot-overlay">

          <div className="forgot-modal">

            <div className="forgot-heart">
              💕
            </div>

            <h2>
              {attempts >= 4
                ? "Oh nooo! 🥺"
                : "Oops! 🤭"}
            </h2>

            <p>
              {modalMessage}
            </p>

            {!forgotMode &&
              attempts < 4 && (

                <p className="modal-attempts">
                  {4 - attempts}{" "}
                  {4 - attempts === 1
                    ? "attempt"
                    : "attempts"}{" "}
                  remaining ❤️
                </p>

              )}

          <button
  className="close-forgot-btn"
  onClick={() => setShowErrorModal(false)}
>
  {attempts === 1 && "Oooo 😯"}
  {attempts === 2 && "🤔"}
  {attempts === 3 && "😒"}
  {attempts >= 4 && "Oooo 🥺"}
</button>

          </div>

        </div>

      )}


      {/* =================================================
          FORGOT PASSWORD MODAL
      ================================================= */}

      {showForgot && (

        <div className="forgot-overlay">

          <div className="forgot-modal">

            <button
              className="close-forgot"
              onClick={() => setShowForgot(false)}
            >
              ×
            </button>

            <div className="forgot-heart">
              💕
            </div>

            <h2>
              Onnum Orma Illallee? 🥺
            </h2>

            <p>
              Okay handsome... let's see
              if you really remember. ❤️
            </p>

            <div className="forgot-clues">

              <div>
                💍 <strong>Engagement date</strong>
              </div>

              <div>
                🎂 <strong>My birthday</strong>
              </div>

              <div>
                ❤️ <strong>Your birthday</strong>
              </div>

            </div>

            <p className="forgot-warning">
           Idh aane Last Chance.. 🤭
            </p>

            <button
              className="close-forgot-btn"
              onClick={startForgotAttempt}
            >
              Mmm ❤️
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default App;