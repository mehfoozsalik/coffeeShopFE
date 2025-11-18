import React, { useLayoutEffect, useRef, useState } from "react";
import ModalVideo from "react-modal-video";
import { imageZoomInOut } from "../../helper/main";

import aboutVideoBg from "/assets/img/about/aboutVideoBg.jpg";

export default function Videos({ videoId }) {
  const [isOpen, setOpen] = useState(false);
  const imageContainer = useRef(null);
  const imageZoomIn = useRef(null);

  useLayoutEffect(() => {
    imageZoomInOut(imageContainer.current, imageZoomIn.current);
  }, [videoId]);

  return (
    <div
      style={{ width: "100%", paddingBottom: "26.25%", position: "relative" }}
    >
      <iframe
        width="100%"
        height="100%"
        style={{ position: "absolute", top: "0", left: "0" }}
        src="https://www.youtube.com/embed/aTC_RNYtEb0?autoplay=1&controls=0&loop=1&playlist=aTC_RNYtEb0&mute=1&modestbranding=0&rel=0&showinfo=0&iv_load_policy=0"
        frameborder="0"
        allow="autoplay; encrypted-media"
        referrerpolicy="strict-origin-when-cross-origin"
      ></iframe>

      {/* <div className="video-section" ref={imageContainer}>
        <ModalVideo
          channel="youtube"
          youtube={{ mute: 0, autoplay: 0 }}
          isOpen={isOpen}
          videoId={videoId}
          onClose={() => setOpen(false)}
        />
        <img
          src={aboutVideoBg}
          alt="..."
          className="video-section-bg-img ak-bg"
          ref={imageZoomIn}
        />{" "}
        <button className="video-section-btn">
          <span
            className="ak-player-btn ak-accent-color"
            onClick={() => setOpen(true)}
          >
            <span></span>
          </span>
        </button>
      </div> */}
    </div>
  );
}
