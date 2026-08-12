"use client";

export default function AnimatedDivider() {
  return (
    <div className="relative h-16 overflow-hidden" aria-hidden="true">
      <svg
        className="absolute inset-0 w-full h-full animate-steam"
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
      >
        <path
          d="M0,30 C150,60 350,0 600,30 C850,60 1050,0 1200,30"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-bune-gold/30"
        />
      </svg>
    </div>
  );
}