"use client";

import Card from "./Card";
import { Code2 } from "lucide-react";

interface TechBadgeProps {
  name: string;
  icon: string;
}

function TechBadge({ name, icon }: TechBadgeProps) {
  return (
    <div className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-full text-sm">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://skillicons.dev/icons?i=${icon}&theme=dark`}
        alt={name}
        width={20}
        height={20}
        className="rounded"
      />
      <span>{name}</span>
    </div>
  );
}

interface TechCategoryProps {
  emoji: string;
  title: string;
  techs: { name: string; icon: string }[];
}

function TechCategory({ emoji, title, techs }: TechCategoryProps) {
  return (
    <div className="space-y-3">
      <p className="text-muted-foreground text-sm">
        {emoji} {title}
      </p>
      <div className="flex flex-wrap gap-2">
        {techs.map((tech) => (
          <TechBadge key={tech.name} {...tech} />
        ))}
      </div>
    </div>
  );
}

const techData = {
  languages: [
    { name: "Kotlin", icon: "kotlin" },
    { name: "Java", icon: "java" },
    { name: "TypeScript", icon: "ts" },
    { name: "JavaScript", icon: "js" },
    { name: "Python", icon: "py" },
    { name: "C#", icon: "cs" },
    { name: "PHP", icon: "php" },
  ],
  web: [
    { name: "Next.js", icon: "nextjs" },
    { name: "Astro", icon: "astro" },
    { name: "React", icon: "react" },
    { name: "TailwindCSS", icon: "tailwind" },
  ],
  database: [
    { name: "PostgreSQL", icon: "postgres" },
    { name: "MongoDB", icon: "mongodb" },
    { name: "Redis", icon: "redis" },
    { name: "DynamoDB", icon: "dynamodb" },
  ],
  others: [
    { name: "Docker", icon: "docker" },
    { name: "Kubernetes", icon: "kubernetes" },
    { name: "AWS", icon: "aws" },
    { name: "OCI", icon: "oracle" },
    { name: "GCP", icon: "gcp" },
    { name: "Firebase", icon: "firebase" },
    { name: "Unity", icon: "unity" },
  ],
};

export default function TechStack() {
  return (
    <Card delay={400}>
      <div className="flex items-center gap-2 text-muted-foreground mb-6">
        <Code2 className="w-4 h-4" />
        <h4 className="text-sm font-medium">Tech Stack</h4>
      </div>
      <div className="space-y-6">
        <TechCategory emoji="⌨️" title="Languages" techs={techData.languages} />
        <TechCategory emoji="🪐" title="Web" techs={techData.web} />
        <TechCategory emoji="🗄" title="Database" techs={techData.database} />
        <TechCategory emoji="💬" title="Others" techs={techData.others} />
      </div>
    </Card>
  );
}
