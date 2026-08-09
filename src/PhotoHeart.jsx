import "./PhotoHeart.css";

const photos = [
  "/PHOTOS/AJ__0880.JPG",
  "/PHOTOS/AJ__1051.JPG",
  "/PHOTOS/AJ__1057.JPG",
  "/PHOTOS/AJ__1067.JPG",
  "/PHOTOS/AJ__1075.JPG",
  "/PHOTOS/AJ__1081.JPG",
  "/PHOTOS/AJ__1104.JPG",
  "/PHOTOS/AJ__1109.JPG",
  "/PHOTOS/AJ__1129.JPG",
  "/PHOTOS/AJ__1162.JPG",
  "/PHOTOS/DW3A7164.JPG",
  "/PHOTOS/DW3A7170.JPG",
  "/PHOTOS/DW3A7173.JPG",
  "/PHOTOS/DW3A7202.JPG",
  "/PHOTOS/DW3A7299.JPG",
  "/PHOTOS/DW3A7313.JPG",
  "/PHOTOS/DW3A7322.JPG",
  "/PHOTOS/DW3A7331.JPG",
  "/PHOTOS/DW3A7455.JPG",
  "/PHOTOS/AJ__1167.JPG",
  "/PHOTOS/AJ__1176.JPG",
  "/PHOTOS/AJ__1193.JPG",
  "/PHOTOS/AJ__1201.JPG",
  "/PHOTOS/AJ__1294.JPG",
];

// Repeat the photos to create a dense collage
const photoList = Array.from({ length: 48 }, (_, index) => {
  return photos[index % photos.length];
});

function PhotoHeart({ onContinue }) {
  return (
    <div className="photo-heart-page">

      <div className="heart-shape">

        <div className="heart-collage">

          {photoList.map((photo, index) => (
            <div className="heart-photo" key={index}>
              <img
                src={photo}
                alt={`Engagement memory ${index + 1}`}
              />
            </div>
          ))}

        </div>

      </div>

      {/* =====================================
          LOVE ARROW → NEXT SECTION
      ===================================== */}

      <button
        className="photo-heart-continue"
        onClick={onContinue}
        aria-label="Continue to my letter"
      >
        <span>❤️</span>
        <span className="arrow-line">→</span>
      </button>

    </div>
  );
}

export default PhotoHeart;