"use client";

export default function ProfileHeader() {
  return (
    <header className="flex flex-col items-center lg:items-start gap-2 lg:sticky lg:top-8 opacity-0 animate-fade-up">
      <div className="w-24 h-24 bg-card rounded-2xl flex items-center justify-center">
        <span className="text-3xl font-bold text-cyan-400">odop</span>
      </div>
      <div className="text-center lg:text-left mt-2">
        <h1 className="text-2xl font-bold">onedayonepaper</h1>
        <p className="text-muted-foreground text-sm">Full-Stack Developer</p>
      </div>
    </header>
  );
}
