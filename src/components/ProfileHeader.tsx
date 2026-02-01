"use client";

import Image from "next/image";

export default function ProfileHeader() {
  return (
    <header className="flex flex-col items-center lg:items-start gap-2 lg:sticky lg:top-8 opacity-0 animate-fade-up">
      <Image
        src="/profile.jpg"
        alt="kimcore"
        width={100}
        height={100}
        className="rounded-2xl"
      />
      <div className="text-center lg:text-left mt-2">
        <h1 className="text-2xl font-bold">onedayonepaper</h1>
        <p className="text-muted-foreground text-sm">Full-Stack Developer</p>
      </div>
    </header>
  );
}
