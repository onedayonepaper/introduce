"use client";

import Card from "./Card";
import { Phone, Link2, Mail, Github } from "lucide-react";

export default function ContactsSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card delay={300}>
        <div className="flex items-center gap-2 text-muted-foreground mb-3">
          <Phone className="w-4 h-4" />
          <h4 className="text-sm font-medium">Contact</h4>
        </div>
        <a
          href="mailto:onedayonepaper@gmail.com"
          className="flex items-center gap-2 text-sm hover:text-cyan-400 transition-colors"
        >
          <Mail className="w-4 h-4" />
          <span>onedayonepaper@gmail.com</span>
        </a>
      </Card>
      <Card delay={300}>
        <div className="flex items-center gap-2 text-muted-foreground mb-3">
          <Link2 className="w-4 h-4" />
          <h4 className="text-sm font-medium">Links</h4>
        </div>
        <a
          href="https://github.com/onedayonepaper"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm hover:text-cyan-400 transition-colors"
        >
          <Github className="w-4 h-4" />
          <span>GitHub</span>
        </a>
      </Card>
    </div>
  );
}
