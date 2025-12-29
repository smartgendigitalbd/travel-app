"use client"

import "./Youtube.css"
import { useState } from "react";

export default function YouTubeLazy({ videoId }) {
  const [isPlaying, setIsPlaying] = useState(false);

  const thumbnail = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

  return (
    <div className="yt-wrapper" onClick={() => setIsPlaying(true)}>
      {isPlaying ? (
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          allow="autoplay; encrypted-media"
          allowFullScreen
        />
      ) : (
        <>
          <img src={thumbnail} alt="YouTube thumbnail" />
          <div className="play-btn"><i className="fa-solid fa-play"></i></div>
        </>
      )}
    </div>
  );
}