import React from "react";

// The ID is the part after "v=" or "youtu.be/" in your video link
const VIDEO_ID = "Hu74XvLq2e4";

function Header() {
  return (
    <div className="inner-wrapper">
      <div className="content">
        <div className="header-area">
          <div className="header-markus-hall">
            <h1>Stille Nacht</h1>
            <p>heilige Nacht</p>
          </div>
          <div className="drums-img">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}`}
              title="Markus Hall video"
              style={{
                width: "100%",
                maxWidth: 360,
                aspectRatio: "9 / 16",
                border: 0,
                display: "block",
              }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
            <div className="shadow" style={{ pointerEvents: "none" }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
