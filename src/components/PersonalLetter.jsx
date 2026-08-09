import { useEffect, useState } from "react";
import "./PersonalLetter.css";

function PersonalLetter({ onContinue }) {
  const [showLetter, setShowLetter] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLetter(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="personal-letter-page">

      {!showLetter ? (
        <div className="letter-opening">

          <div className="letter-heart">
            ❤️
          </div>

          <p>
            Something from my heart...
          </p>

        </div>
      ) : (
        <div className="letter-card">

          <div className="letter-decoration">
            ♡
          </div>

          <p className="letter-small-title">
            A little letter for you...
          </p>

          <h1>
            To My Love ❤️
          </h1>

          <div className="letter-divider">
            <span></span>
            <b>♡</b>
            <span></span>
          </div>

          <div className="letter-content">

            <p>
              Hey baby… <strong>thank God I said yes.</strong> ❤️
            </p>

            <p>
              Because this isn’t just 100 days of us.
              It’s <strong>265 days</strong> of knowing you,
              choosing you, understanding you, fighting with you,
              laughing with you, and slowly becoming <em>us.</em>
            </p>

            <p>
              Do you still remember our initial days? When neither
              of us really knew what was going to happen next…
              or where this was going? When we were still trying
              to understand each other, understand <em>us</em>,
              and figure out what life had planned for us?
            </p>

            <p>
              I still remember our first meet.
              <br />
              The day I decided to choose you. ❤️
            </p>

            <p>
              But then came the typical marriage obstacles…
              the uncertainty, the questions, the moments when
              neither of us knew what would happen next.
              And through all of that, there were those late-night
              calls, those conversations that somehow made everything
              feel a little less scary.
            </p>

            <p>
              And you remember when you said,
              <strong>“Endhino vendi thilakana sambar?”</strong> 😂❤️
              <br />
              <br />
              Well… after everything we went through, I think I
              finally understand.
              <br />
              <br />
              That sambar was actually
              <strong> thilakaling for you.</strong> 😂❤️
            </p>

            <p>
              From the first pennukaanal, to the second official
              pennukaanal, to the third official chekkan kanal…
              and somehow, after all those moments, all those
              uncertainties, and everything in between…
            </p>

            <p>
              <strong>Here we are.</strong> ❤️
            </p>

            <p>
              Finally engaged.
              And today, <strong>100 days as fiancés.</strong>
              <br />
              And <strong>265 days since we first started knowing each other.</strong>
            </p>

            <p>
              Somehow, we made it through that strange little era
              where we were once almost strangers, and stepped into
              something so much more beautiful —
              <strong> we became fiancés, partners, and each other’s people.</strong>
            </p>

            <p>
              Of course, it wasn’t always perfect.
            </p>

            <p>
              We’ve had our fights.
              <br />
              Our misunderstandings.
              <br />
              Our stubborn moments.
              <br />
              Our days when we probably wondered how two people
              could annoy each other this much. 😂
            </p>

            <p>
              But strangely, after every fight, every misunderstanding,
              and every difficult moment, my love for you only grew deeper.
            </p>

            <p>
              Because every time we broke a little, we somehow found
              a way to fix ourselves again.
            </p>

            <p>
              <strong>We love. We fight. We fix. We stay.</strong> ❤️
            </p>

            <p>
              We both know that I’m the chaos in your peaceful life…
              your <em>samadhanam</em> and your <em>samadhanaked</em>
              at the same time. 😂❤️
            </p>

            <p>
              And honestly, I think I’m going to keep that position
              for the rest of your life. I’ll try my best to keep
              disturbing your peace in the most lovable way possible. 😂❤️
            </p>

            <p>
              But you…
            </p>

            <p>
              <strong>You are the peace in my chaotic life.</strong>
              <br />
              The <em>samadhanam</em> in my stressful days.
              The person who makes things feel a little lighter
              when everything feels too much.
            </p>

            <p>
              And that is something I will always be grateful for.
            </p>

            <p>
              Baby, I think we have exactly
              <strong> 97 days left — approximately 3 months and 5 days — </strong>
              before we step into the next chapter of our lives. ❤️
            </p>

            <p>
              A chapter where “you and me” becomes something even bigger.
            </p>

            <p>
              <strong>A lifetime.</strong>
            </p>

            <p>
              Thank you for being there for me, especially when I needed
              you the most. Thank you for understanding me, putting up
              with me, choosing me, and loving me even when I’m not the
              easiest person to love.
            </p>

            <p>
              And like I told you before…
            </p>

            <p>
              <strong>
                I really did get the best in this vrithiketta generation.
              </strong> 😂❤️
            </p>

            <p>
              I didn’t choose you after years of dating or because
              I had known you forever.
            </p>

            <p>
              I chose you with <strong>faith.</strong>
              <br />
              I chose you with <strong>trust.</strong>
              <br />
              And every day, you keep proving that I was right to choose you.
            </p>

            <p>
              At the same time, I know loving me isn’t always easy.
            </p>

            <p>
              I know I come with my own chaos, overthinking, moods,
              stubbornness, and everything else that makes me…
              <em>me.</em>
            </p>

            <p>
              So thank you for loving me anyway.
              <br />
              Thank you for staying anyway.
              <br />
              Thank you for choosing me anyway.
            </p>

            <p>
              <strong>
                You are, without a doubt, the best unplanned thing
                that ever happened to me.
              </strong> ❤️
            </p>

            <p>
              And honestly…
            </p>

            <p>
              <strong>Thank God I didn’t say no.</strong> 🥹❤️
            </p>

            <p>
              Because if I had, I would have missed out on <em>you.</em>
            </p>

            <p>
              And I never want to imagine a life where I didn’t get
              to know you, love you, annoy you, fight with you,
              laugh with you, and eventually call you <strong>mine.</strong>
            </p>

            <p>
              So here’s to our first 100 days as fiancés,
              our 265 days of knowing each other,
              and the countless days still waiting for us.
            </p>

            <p>
              <strong>100 days down.</strong>
              <br />
              <strong>97 days to our next chapter.</strong>
              <br />
              <strong>And a whole lifetime to go.</strong> ❤️
            </p>

            <p>
              I love you, baby.
              <br />
              More than you probably know.
              <br />
              More than I can ever put into words.
            </p>

            <p className="letter-ending">
              <strong>Always you. ❤️</strong>
            </p>

          </div>

          <div className="letter-signature">
            Forever yours,
            <br />
            <strong>Allu ❤️</strong>
          </div>

          <button
            className="letter-continue-btn"
            onClick={() => setShowLogoutModal(true)}
          >
            LOGOUT ❤️
          </button>

        </div>
      )}

      {/* =========================================
          LOGOUT MODAL
      ========================================= */}

      {showLogoutModal && (
        <div
          className="logout-modal-overlay"
          onClick={() => setShowLogoutModal(false)}
        >
          <div
            className="logout-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="logout-modal-heart">
              🔒❤️
            </div>

            <h2>
              Oops!!
            </h2>

            <p>
              Too late to escape now…<br />
              you’re trapped with me for life. 😂❤️🔒
            </p>

            <button
              className="logout-modal-btn"
              onClick={() => setShowLogoutModal(false)}
            >
              OKAY, I ACCEPT 😂❤️
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default PersonalLetter;