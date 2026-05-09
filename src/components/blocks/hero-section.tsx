import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRightIcon } from "lucide-react";
import { Mockup, MockupFrame } from "@/components/ui/mockup";
import { Glow } from "@/components/ui/glow";
import { cn } from "@/lib/utils";

interface HeroAction {
  text: string;
  href: string;
  icon?: React.ReactNode;
  variant?: "default" | "glow" | "outline" | "secondary" | "destructive" | "ghost" | "link";
}

interface HeroProps {
  badge?: {
    text: string;
    action: {
      text: string;
      href: string;
    };
  };
  title: React.ReactNode;
  description: string;
  actions: HeroAction[];
  image: {
    light: string;
    dark: string;
    alt: string;
  };
}

export function HeroSection({
  badge,
  title,
  description,
  actions,
  image,
}: HeroProps) {
  const imageSrc = image.light; // Hardcoded to light for now, as this is a Vite app without next-themes

  return (
    <section
      className={cn(
        "bg-background text-foreground",
        "py-8 sm:py-12 md:py-16 px-4",
        "fade-bottom overflow-hidden pb-0 relative"
      )}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-12 sm:gap-16 relative z-10">
        <div className="flex flex-col items-center gap-6 text-center sm:gap-12">
          {/* Badge */}
          {badge && (
            <Badge variant="outline" className="animate-appear gap-2">
              <span className="text-muted-foreground">{badge.text}</span>
              <a href={badge.action.href} className="flex items-center gap-1 hover:underline">
                {badge.action.text}
                <ArrowRightIcon className="h-3 w-3" />
              </a>
            </Badge>
          )}

          {/* Title */}
          <h1 className="relative z-10 inline-block animate-appear bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-4xl font-semibold leading-tight text-transparent drop-shadow-2xl sm:text-6xl sm:leading-tight md:text-8xl md:leading-tight px-4">
            {title}
          </h1>

          {/* Description */}
          <p className="text-md relative z-10 max-w-[550px] animate-appear font-medium text-muted-foreground opacity-0 delay-100 sm:text-xl">
            {description}
          </p>

          {/* Actions */}
          <div className="relative z-10 flex animate-appear justify-center gap-4 opacity-0 delay-300">
            {actions.map((action, index) => (
              <a key={index} href={action.href}>
                <Button variant={action.variant} size="lg" className="flex items-center gap-2">
                  {action.icon}
                  {action.text}
                </Button>
              </a>
            ))}
          </div>

          {/* Image with Premium Background Decorations */}
          <div className="relative pt-12 w-full max-w-[1000px] mx-auto mt-8">
            {/* Abstract Background Decor (Inspired by twenty.com) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] z-0 pointer-events-none">
              <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-blue-500/20 rounded-full blur-[100px] mix-blend-multiply opacity-70 animate-pulse"></div>
              <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-indigo-500/20 rounded-full blur-[100px] mix-blend-multiply opacity-70 animate-pulse delay-700"></div>
            </div>

            <MockupFrame
              className="animate-appear opacity-0 delay-700 relative z-10 bg-white/50 backdrop-blur-sm p-3 border border-white/20 shadow-2xl"
              size="small"
            >
              <Mockup type="responsive">
                <img
                  src={imageSrc}
                  alt={image.alt}
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </Mockup>
            </MockupFrame>
            <Glow
              variant="top"
              className="animate-appear-zoom opacity-0 delay-1000"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
