"use client";

import { useState, useRef, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX, Maximize, RotateCcw } from "lucide-react";
import { video } from "@/content";

export default function VideoSection() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [showControls, setShowControls] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  if (!video.src) return null;

  const togglePlay = () => {
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
    setHasInteracted(true);
  };

  const toggleMute = () => {
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
    setHasInteracted(true);
  };

  const handleProgress = () => {
    const duration = videoRef.current.duration;
    const currentTime = videoRef.current.currentTime;
    const progress = (currentTime / duration) * 100;
    setProgress(progress);
  };

  const handleSeek = (e) => {
    const seekTime = (e.target.value / 100) * videoRef.current.duration;
    videoRef.current.currentTime = seekTime;
    setProgress(e.target.value);
  };

  const toggleFullScreen = () => {
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    } else if (videoRef.current.webkitRequestFullscreen) {
      videoRef.current.webkitRequestFullscreen();
    } else if (videoRef.current.msRequestFullscreen) {
      videoRef.current.msRequestFullscreen();
    }
  };

  // Sync state if video events happen outside our controls (e.g. autoplay, loop)
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    v.addEventListener("timeupdate", handleProgress);

    return () => {
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("timeupdate", handleProgress);
    };
  }, []);

  return (
    <section className="py-16 md:py-24 bg-[#1C160E]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#8B6914]/40 bg-[#8B6914]/10 mb-5">
            <Play size={11} className="text-[#C9A84C] fill-[#C9A84C]" />
            <span className="text-[#C9A84C] text-[11px] font-body tracking-[0.22em] uppercase font-medium">Virtual Tour</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-light text-white mb-4">{video.headline}</h2>
          <p className="text-white/50 font-body text-base max-w-xl mx-auto">{video.subheadline}</p>
        </div>

        {/* Video Player Container */}
        <div 
          className="relative group w-full rounded-2xl overflow-hidden shadow-2xl shadow-black/60 aspect-video bg-black"
          onMouseEnter={() => setShowControls(true)}
          onMouseLeave={() => setShowControls(false)}
          data-aos="zoom-in" 
          data-aos-delay="100"
        >
          {/* The Video Element */}
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover cursor-pointer"
            src={video.src}
            autoPlay
            muted
            loop
            playsInline
            poster="/images/14.webp"
            onClick={togglePlay}
          >
            Your browser does not support the video tag.
          </video>

          {/* Big Center Play Button (only shown if not playing or before first interaction) */}
          {(!isPlaying || !hasInteracted) && (
            <div 
              className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors cursor-pointer"
              onClick={togglePlay}
            >
              <div className="w-20 h-20 flex items-center justify-center rounded-full bg-[#C9A84C]/90 text-white shadow-xl transform group-hover:scale-110 transition-transform duration-300">
                <Play size={32} className="fill-current ml-1" />
              </div>
            </div>
          )}

          {/* Custom Controls Overlay */}
          <div 
            className={`absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-opacity duration-300 ${
              showControls || !isPlaying ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* Progress Bar */}
            <div className="relative w-full h-1.5 bg-white/20 rounded-full mb-4 cursor-pointer group/progress">
              <div 
                className="absolute top-0 left-0 h-full bg-[#C9A84C] rounded-full"
                style={{ width: `${progress}%` }}
              />
              <input
                type="range"
                min="0"
                max="100"
                value={progress}
                onChange={handleSeek}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>

            {/* Buttons Row */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <button 
                  onClick={togglePlay}
                  className="text-white hover:text-[#C9A84C] transition-colors p-1"
                  aria-label={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
                </button>

                <div className="flex items-center gap-2 group/volume">
                  <button 
                    onClick={toggleMute}
                    className="text-white hover:text-[#C9A84C] transition-colors p-1"
                    aria-label={isMuted ? "Unmute" : "Mute"}
                  >
                    {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
                  </button>
                  {isMuted && hasInteracted && (
                    <span className="text-[10px] text-white/70 uppercase tracking-wider hidden md:block">Unmute to hear audio</span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-4">
                <button 
                  onClick={toggleFullScreen}
                  className="text-white hover:text-[#C9A84C] transition-colors p-1"
                  aria-label="Fullscreen"
                >
                  <Maximize size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Muted Indicator (Corner) */}
          {isMuted && isPlaying && !showControls && (
            <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-2 pointer-events-none transition-opacity">
              <VolumeX size={14} className="text-white/80" />
              <span className="text-[10px] text-white/80 uppercase tracking-widest font-medium">Muted</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
