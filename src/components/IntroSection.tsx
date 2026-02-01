"use client";

import Card from "./Card";

export default function IntroSection() {
  return (
    <Card delay={100}>
      <div className="space-y-4">
        <div>
          <span className="text-2xl font-semibold">Hello </span>
          <span className="text-2xl inline-block animate-[wave_0.5s_ease-in-out_infinite_alternate]">
            👋
          </span>
        </div>
        <h2 className="text-3xl font-bold">
          I&apos;m <span className="text-cyan-400">onedayonepaper</span>
        </h2>
        <div className="text-muted-foreground leading-relaxed space-y-1">
          <p>I&apos;m a full-stack developer based in South Korea.</p>
          <p>I enjoy building web applications and exploring new technologies.</p>
          <p>Always learning, always growing.</p>
        </div>
      </div>
    </Card>
  );
}
