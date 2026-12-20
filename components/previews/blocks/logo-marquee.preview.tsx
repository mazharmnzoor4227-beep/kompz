"use client";
import { LogoMarquee } from "@/components/motion/logo-marquee";
export function LogoMarqueePreview() {
  return <LogoMarquee labels="beside" logos={[{name:"Fieldnote"},{name:"Shopstack"},{name:"Glowlab"},{name:"Devkit"},{name:"Agently"},{name:"Kompz"}]} />;
}
