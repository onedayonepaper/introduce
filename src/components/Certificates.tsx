"use client";

import Card from "./Card";
import { Award } from "lucide-react";

interface CertificateItemProps {
  title: string;
  detail: string;
}

function CertificateItem({ title, detail }: CertificateItemProps) {
  return (
    <div className="bg-muted rounded-xl p-4">
      <p className="font-medium">{title}</p>
      <p className="text-muted-foreground text-sm">{detail}</p>
    </div>
  );
}

const certificates = [
  { title: "Information Processing", detail: "Craftsman • 2022/12" },
  { title: "TOEIC", detail: "Scored 980 • 2023/03" },
  { title: "JLPT", detail: "N3 • 2024/01" },
  { title: "Network Advisor", detail: "Grade 2 • 2024/07" },
];

export default function Certificates() {
  return (
    <Card delay={600}>
      <div className="flex items-center gap-2 text-muted-foreground mb-4">
        <Award className="w-4 h-4" />
        <h4 className="text-sm font-medium">Certificates</h4>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {certificates.map((cert) => (
          <CertificateItem key={cert.title} {...cert} />
        ))}
      </div>
    </Card>
  );
}
