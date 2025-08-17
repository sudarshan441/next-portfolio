"use client";
import PageWrapper from "./PageWrapper";

import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function ResumeDownload() {
  return (
    <PageWrapper>
      <a href="/resume.pdf" download>
        <Button className="flex gap-2 items-center">
          <Download className="w-4 h-4" />
          Download Resume
        </Button>
      </a>
    </PageWrapper>
  );
}
