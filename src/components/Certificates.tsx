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
  { title: "정보처리기사", detail: "Engineer Information Processing" },
  { title: "네트워크관리사 2급", detail: "Network Administrator Grade 2" },
  { title: "PC정비사 2급", detail: "PC Maintenance Engineer Grade 2" },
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
