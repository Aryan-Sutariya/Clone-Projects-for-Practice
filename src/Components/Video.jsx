import React from "react";

const Video = () => {
  return (
    <>
      <div className="video w-full max-h-[85vh] overflow-hidden">
        <video
          src="../3.mp4"
          className="h-full w-full object-cover object-center"
          autoPlay
          loop
          muted
        ></video>
      </div>
    </>
  );
};

export default Video;
