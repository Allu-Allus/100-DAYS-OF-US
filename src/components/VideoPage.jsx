import "./VideoPage.css";

function VideoPage({ onContinue }) {
  return (
    <div className="video-page">

      <div className="video-content">

        <div className="video-heart">
          ❤️
        </div>

        <p className="video-small-text">
          And then came all those little moments...
        </p>

        <h2 className="video-title">
          A little piece of us 🎥❤️
        </h2>

        <div className="video-wrapper">

          <video
            className="our-story-video"
            controls
            playsInline
          >
            <source
              src="/VIDEOS/our-story.mp4"
              type="video/mp4"
            />

            Your browser does not support the video tag.
          </video>

        </div>

        <p className="video-caption">
          Some moments are too special to put into words. ❤️
        </p>

        <button
          className="video-continue-btn"
          onClick={onContinue}
        >
          CONTINUE ❤️
        </button>

      </div>

    </div>
  );
}

export default VideoPage;