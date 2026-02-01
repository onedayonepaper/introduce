"use client";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="text-center py-8 text-muted-foreground text-sm opacity-0 animate-fade-up animation-delay-700">
      <p>© {year} onedayonepaper.</p>
    </footer>
  );
}
