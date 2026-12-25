
"use client";

const flakes = [
  { left: "3%", delay: "0s", duration: "13s", size: "12px" },
  { left: "9%", delay: "3s", duration: "17s", size: "9px" },
  { left: "16%", delay: "6s", duration: "14s", size: "14px" },
  { left: "23%", delay: "1s", duration: "18s", size: "10px" },
  { left: "31%", delay: "5s", duration: "15s", size: "13px" },
  { left: "39%", delay: "2s", duration: "19s", size: "9px" },
  { left: "47%", delay: "7s", duration: "14s", size: "12px" },
  { left: "55%", delay: "4s", duration: "17s", size: "10px" },
  { left: "63%", delay: "0s", duration: "16s", size: "14px" },
  { left: "71%", delay: "6s", duration: "18s", size: "9px" },
  { left: "79%", delay: "2s", duration: "15s", size: "12px" },
  { left: "87%", delay: "5s", duration: "19s", size: "10px" },
  { left: "95%", delay: "1s", duration: "16s", size: "13px" },
];

export default function ChristmasSnow() {
  return (
    <div className="christmas-snow" aria-hidden="true">
      {flakes.map((flake, index) => (
        <span
          key={index}
          className="christmas-snowflake"
          style={{
            left: flake.left,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
            fontSize: flake.size,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}
