"use client";

import Card from "./Card";
import { Languages as LanguagesIcon } from "lucide-react";

interface LanguageItemProps {
  flag: string;
  name: string;
  level: string;
  progress: number;
  color: string;
}

function LanguageItem({ flag, name, level, progress, color }: LanguageItemProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        <span className="text-2xl">{flag}</span>
        <p className="font-semibold text-lg">{name}</p>
      </div>
      <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{ width: `${progress}%`, backgroundColor: color }}
        />
      </div>
      <p className="text-muted-foreground text-sm">{level}</p>
    </div>
  );
}

const languageData = [
  { flag: "🇰🇷", name: "Korean", level: "Native", progress: 100, color: "#3b82f6" },
  { flag: "🇺🇸", name: "English", level: "Business", progress: 75, color: "#22c55e" },
  { flag: "🇯🇵", name: "Japanese", level: "Casual", progress: 50, color: "#ef4444" },
];

export default function Languages() {
  return (
    <Card delay={500}>
      <div className="flex items-center gap-2 text-muted-foreground mb-6">
        <LanguagesIcon className="w-4 h-4" />
        <h4 className="text-sm font-medium">Languages</h4>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {languageData.map((lang) => (
          <LanguageItem key={lang.name} {...lang} />
        ))}
      </div>
    </Card>
  );
}
