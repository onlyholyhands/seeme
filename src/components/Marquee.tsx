import React from "react";

const defaultTechStack = [
  "KOTLIN",
  "KMP",
  "KTOR",
  "HILT",
  "KOIN",
  "JETPACK COMPOSE",
  "MVVM",
  "MVI",
  "CLEAN ARCHITECTURE",
  "ROOM",
  "RETROFIT",
  "OFFLINE-FIRST",
  "DOCKER",
  "CI / CD",
  "AWS",
];

function MarqueeTrack({ items }: { items: string[] }) {
  return (
    <div className="marquee-track">
      {items.map((tech, idx) => (
        <span key={idx}>
          {tech}
          {idx < items.length - 1 && (
            <span className="diamond" style={{ margin: "0 20px" }}>
              ◆
            </span>
          )}
        </span>
      ))}
    </div>
  );
}

export function Marquee({
  skills = [],
}: {
  skills?: { name: string }[];
}) {
  const items =
    skills.length > 0
      ? skills.map((s) => s.name.toUpperCase())
      : defaultTechStack;

  return (
    <section className="marquee-wrap" aria-hidden="true">
      <div className="marquee">
        <MarqueeTrack items={items} />
        <MarqueeTrack items={items} />
      </div>
    </section>
  );
}
