import React from "react";

function VideoPlayer({ videoUrl }) {
  if (!videoUrl) return null;

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Video Preview</h3>
      <video width="600" controls>
        <source src={videoUrl} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}

export default VideoPlayer;
