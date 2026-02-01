"use client";

import Card from "./Card";
import { MapPin } from "lucide-react";

export default function InfoGrid() {
  return (
    <Card delay={200}>
      <div className="flex items-center gap-2 text-muted-foreground mb-2">
        <MapPin className="w-4 h-4" />
        <h4 className="text-sm font-medium">Location</h4>
      </div>
      <p className="text-lg font-medium">🇰🇷 South Korea</p>
    </Card>
  );
}
