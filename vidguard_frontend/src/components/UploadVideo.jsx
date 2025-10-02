import React, { useState } from "react";
import { Button } from "@mui/material";
import VideoPlayer from "./VideoPlayer";

function UploadVideo() {
  const [video, setVideo] = useState(null);

  const handleFileChange = (e) => {
    setVideo(URL.createObjectURL(e.target.files[0]));
  };

  const applyWatermark = () => {
    alert("Watermark will be applied (backend integration later).");
  };

  return (
    <div style={{ margin: "20px" }}>
      <input
        accept="video/*"
        style={{ display: "none" }}
        id="upload-video"
        type="file"
        onChange={handleFileChange}
      />
      <label htmlFor="upload-video">
        <Button variant="contained" component="span">
          Upload Video
        </Button>
      </label>

      {video && (
        <>
          <VideoPlayer videoUrl={video} />
          <Button
            variant="contained"
            color="success"
            style={{ marginTop: "20px" }}
            onClick={applyWatermark}
          >
            Apply Watermark
          </Button>
        </>
      )}
    </div>
  );
}

export default UploadVideo;
