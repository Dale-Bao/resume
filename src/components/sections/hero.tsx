import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import ContactReveal from "../contact-reveal";
import { File } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { config, socialLinks } from "@/data/config";
import { useLang } from "@/lib/i18n";

const SOCIAL_ICONS = { github: SiGithub, linkedin: SiLinkedin } as const;

import SectionWrapper from "../ui/section-wrapper";

// preloader overlay covers hero while loading -> render plain so server html carries the text,
// then swap to the animated wrappers at the same moment they used to mount
const Blur = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.ReactNode }) =>
  animate ? <BlurIn delay={delay}>{children}</BlurIn> : <div>{children}</div>;
const Box = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.JSX.Element }) =>
  animate ? (
    <BoxReveal delay={delay} width="100%">{children}</BoxReveal>
  ) : (
    <div style={{ width: "100%" }}>{children}</div>
  );

const HeroSection = () => {
  const { isLoading } = usePreloader();
  const { t } = useLang();

  return (
    <SectionWrapper id="hero" className={cn("relative w-full h-screen")}>
      <div className="grid md:grid-cols-2">
        <div
          className={cn(
            "h-[calc(100dvh-3rem)] md:h-[calc(100dvh-4rem)] z-[2]",
            "col-span-1",
            "flex flex-col justify-start md:justify-center items-center md:items-start",
            "pt-28 sm:pb-16 md:p-20 lg:p-24 xl:p-28"
          )}
        >
          <div className="flex flex-col">
            <div>
              <Blur animate={!isLoading} delay={0.7}>
                <p
                  className={cn(
                    "md:self-start mt-4 font-medium text-md text-slate-500 dark:text-zinc-400",
                    "cursor-default sm:text-xl md:text-xl whitespace-nowrap bg-clip-text "
                  )}
                >
                  {t({ en: "Hi, I am", fr: "Bonjour, je suis" })}
                  <br className="md:hidden" />
                </p>
              </Blur>

              <Blur animate={!isLoading} delay={1}>
                <Tooltip delayDuration={300}>
                  <TooltipTrigger asChild>
                    <h1
                      className={cn(
                        "-ml-[6px] leading-none text-transparent text-slate-800 text-left",
                        "font-bold text-7xl md:text-7xl lg:text-8xl xl:text-9xl",
                        "cursor-default text-edge-outline font-display "
                      )}
                    >
                      {t(config.name).split(" ")[0]}
                      <br className="md:block hiidden" />
                      {t(config.name).split(" ")[1]}
                    </h1>
                  </TooltipTrigger>
                  <TooltipContent
                    side="top"
                    className="dark:bg-white dark:text-black"
                  >
                    {t({
                      en: "there's something waiting for you in devtools",
                      fr: "quelque chose vous attend dans les devtools",
                    })}
                  </TooltipContent>
                </Tooltip>
              </Blur>
              {/* <div className="md:block hidden bg-gradient-to-r from-zinc-300/0 via-zinc-300/50 to-zinc-300/0 w-screen h-px animate-fade-right animate-glow" /> */}
              <Blur animate={!isLoading} delay={1.2}>
                <p
                  className={cn(
                    "md:self-start md:mt-4 font-medium text-md text-slate-500 dark:text-zinc-400",
                    "cursor-default sm:text-xl md:text-xl whitespace-nowrap bg-clip-text "
                  )}
                >
                  {t(config.tagline)}
                </p>
              </Blur>
              <Blur animate={!isLoading} delay={1.4}>
                <p
                  className={cn(
                    "md:self-start mt-3 max-w-md text-sm sm:text-base text-slate-500 dark:text-zinc-400",
                    "cursor-default"
                  )}
                >
                  {t(config.subtitle)}
                </p>
              </Blur>
            </div>
            <div className="mt-8 flex flex-col gap-3 w-fit">
              {config.resumePdf && (
                <Link href="/resume" className="flex-1">
                  <Box animate={!isLoading} delay={2}>
                    <Button className="flex items-center gap-2 w-full">
                      <File size={24} />
                      <p>{t({ en: "Resume", fr: "CV" })}</p>
                    </Button>
                  </Box>
                </Link>
              )}
              <div className="md:self-start flex gap-3">
                {/* reveals the e-mail address on click */}
                <ContactReveal />
                <div className="flex items-center h-full gap-2">
                  {socialLinks().map(([name, href]) => {
                    const Icon = SOCIAL_ICONS[name];
                    return (
                      <Link
                        key={name}
                        href={href}
                        target="_blank"
                        aria-label={name}
                        className="cursor-can-hover"
                      >
                        <Button variant={"outline"}>
                          <Icon size={24} />
                        </Button>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid col-span-1"></div>
      </div>
      <div className="absolute bottom-10 left-[50%] translate-x-[-50%]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
