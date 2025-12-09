import React, { useEffect, useState } from "react";
import "./Clock.css";

const Clock = () => {
  const [time, setTime] = useState(new Date());
  const [visible, setVisible] = useState(true);

  // Update time every second (keeps running even when hidden)
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const hours = time.getHours();
  const isDay = hours >= 6 && hours < 18;

  // Toggle visibility (handled on container so it works even when clock visually hidden)
  const toggle = (e) => {
    // prevent toggling if user clicks the small "info" buttons in future (not used now)
    setVisible((v) => !v);
  };

  return (
    // container captures clicks anywhere in the area
    <div
      className={`clock-container ${isDay ? "day-mode" : "night-mode"}`}
      onClick={toggle}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") toggle(); }}
    >
      {/* Clock box: visibility controlled via CSS class.
          When hidden we keep its layout presence so reveal is predictable,
          but make it visually invisible. */}
      <div className={`clock-box ${visible ? "show" : "hide"}`}>
        <div className="clock-inner">
          <div className="icon">
            {isDay ? "☀️" : "🌙"}
          </div>
          <h1 className="time">{time.toLocaleTimeString()}</h1>
          <p className="date">{time.toDateString()}</p>
        </div>
      </div>

      {/* small hint that appears when hidden to show user where to click */}
      <div className={`hint ${visible ? "hidden" : "visible"}`}>
        Click anywhere to reveal the clock
      </div>

      {/* instruction always visible */}
      <p className="instruction">
        Click anywhere in this area to toggle (clock runs in background)
      </p>
    </div>
  );
};

export default Clock;

