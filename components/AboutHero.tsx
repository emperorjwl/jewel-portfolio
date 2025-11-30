"use client";
import { Button } from "@heroui/react";
import DecryptedText from "./ui/DecryptedText";

export default function AboutHero() {
  return (
    <section className="relative h-[calc(100vh-64px)] flex flex-col justify-center mx-auto max-w-6xl gap-4 p-4 sm:p-0 md:text-center">
      <DecryptedText
        text="Hi, I'm Jewel."
        animateOn="view"
        revealDirection="start"
        sequential={true}
        speed={80}
        encryptedClassName="text-5xl sm:text-6xl md:text-7xl lg:text-9xl font-bold mb-4 md:mb-6 text-white text-glow-strong tracking-tight"
        className="text-5xl sm:text-6xl md:text-7xl lg:text-9xl font-bold mb-4 md:mb-6 text-white text-glow-strong tracking-tight"
      />
      <span className="text-lg sm:text-xl md:text-2xl lg:text-3xl mb-3 md:mb-4">
        I have an eye for clean, modern <br className="hidden sm:block" />
        and responsive <span className="text-red">web experiences.</span>
      </span>
      <div className="flex flex-wrap gap-4 justify-start md:justify-center mt-4 md:mt-6">
        <Button className="bg-background text-red ring-2 ring-red hover:text-white hover:bg-red text-medium font-bold">
          View My Work
        </Button>
        <Button className="bg-red text-white hover:bg-red-600 text-medium font-bold">
          Contact Me
        </Button>
      </div>
    </section>
  );
}
