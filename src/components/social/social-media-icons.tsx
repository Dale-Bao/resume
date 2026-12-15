"use client";

import { useInView } from "motion/react";
import React, { useRef } from "react";
import { Button } from "../ui/button";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { socialLinks } from "@/data/config";
import Link from "next/link";

const ICONS = {
  github: <SiGithub size={"24"} color={"#fff"} />,
  linkedin: <SiLinkedin size={"24"} color={"#fff"} />,
};

const SocialMediaButtons = () => {
  const ref = useRef<HTMLDivElement>(null);
  const show = useInView(ref, { once: true });
  return (
    <div ref={ref} className="z-10">
      {show &&
        socialLinks().map(([name, href]) => (
          <Link href={href} key={name} target="_blank" aria-label={name}>
            <Button variant={"ghost"}>{ICONS[name]}</Button>
          </Link>
        ))}
    </div>
  );
};

export default SocialMediaButtons;
