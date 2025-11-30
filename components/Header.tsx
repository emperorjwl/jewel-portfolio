"use client";
import { RefObject } from "react";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
} from "@heroui/react";
import React from "react";

interface HeaderProps {
  refs: {
    homeRef: RefObject<HTMLDivElement>;
    aboutRef: RefObject<HTMLDivElement>;
    skillsRef: RefObject<HTMLDivElement>;
    projectRef: RefObject<HTMLDivElement>;
    contactRef: RefObject<HTMLDivElement>;
  };
  scrollIntoSection: (ref: RefObject<HTMLDivElement>) => void;
}

export default function App({ refs, scrollIntoSection }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState("home");

  const handleMobileClick = (
    ref: RefObject<HTMLDivElement>,
    section: string
  ) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
    setActiveSection(section);
  };

  const handleDesktopClick = (
    ref: RefObject<HTMLDivElement>,
    section: string
  ) => {
    scrollIntoSection(ref);
    setActiveSection(section);
  };

  return (
    <Navbar
      isBlurred
      isMenuOpen={isMenuOpen}
      onMenuOpenChange={setIsMenuOpen}
      classNames={{
        item: ["[&[data-active=true]>button]:text-red-500"],
      }}
    >
      {/* Mobile: Hamburger + Brand together on left */}
      <NavbarContent className="sm:hidden" justify="start">
        <NavbarMenuToggle />
        <NavbarBrand className="ml-2">
          <p className="font-bold text-foreground">JEWEL</p>
        </NavbarBrand>
      </NavbarContent>

      {/* Desktop: Brand on left */}
      <NavbarBrand className="hidden sm:flex">
        <p className="font-bold text-foreground">JEWEL</p>
      </NavbarBrand>

      {/* Desktop: Menu items in center */}
      <NavbarContent className="hidden sm:flex gap-4" justify="center">
        <NavbarItem isActive={activeSection === "home"}>
          <button
            onClick={() => handleDesktopClick(refs.homeRef, "home")}
            className="text-foreground hover:text-red transition-colors cursor-pointer"
          >
            Home
          </button>
        </NavbarItem>
        <NavbarItem isActive={activeSection === "about"}>
          <button
            onClick={() => handleDesktopClick(refs.aboutRef, "about")}
            className="text-foreground hover:text-red-500 transition-colors cursor-pointer"
          >
            About
          </button>
        </NavbarItem>
        <NavbarItem isActive={activeSection === "skills"}>
          <button
            onClick={() => handleDesktopClick(refs.skillsRef, "skills")}
            className="text-foreground hover:text-red-500 transition-colors cursor-pointer"
          >
            Skills
          </button>
        </NavbarItem>
        <NavbarItem isActive={activeSection === "project"}>
          <button
            onClick={() => handleDesktopClick(refs.projectRef, "project")}
            className="text-foreground hover:text-red-500 transition-colors cursor-pointer"
          >
            Projects
          </button>
        </NavbarItem>
        <NavbarItem isActive={activeSection === "contact"}>
          <button
            onClick={() => handleDesktopClick(refs.contactRef, "contact")}
            className="text-foreground hover:text-red-500 transition-colors cursor-pointer"
          >
            Contact
          </button>
        </NavbarItem>
      </NavbarContent>

      {/* Mobile: Dropdown menu (only menu items) */}
      <NavbarMenu>
        <NavbarMenuItem>
          <button
            onClick={() => handleMobileClick(refs.homeRef, "home")}
            className={`w-full text-left py-2 ${
              activeSection === "home" ? "text-red-500" : "text-foreground"
            }`}
          >
            Home
          </button>
        </NavbarMenuItem>
        <NavbarMenuItem>
          <button
            onClick={() => handleMobileClick(refs.aboutRef, "about")}
            className={`w-full text-left py-2 ${
              activeSection === "about" ? "text-red-500" : "text-foreground"
            }`}
          >
            About
          </button>
        </NavbarMenuItem>
        <NavbarMenuItem>
          <button
            onClick={() => handleMobileClick(refs.skillsRef, "skills")}
            className={`w-full text-left py-2 ${
              activeSection === "skills" ? "text-red-500" : "text-foreground"
            }`}
          >
            Skills
          </button>
        </NavbarMenuItem>
        <NavbarMenuItem>
          <button
            onClick={() => handleMobileClick(refs.projectRef, "project")}
            className={`w-full text-left py-2 ${
              activeSection === "project" ? "text-red-500" : "text-foreground"
            }`}
          >
            Projects
          </button>
        </NavbarMenuItem>
        <NavbarMenuItem>
          <button
            onClick={() => handleMobileClick(refs.contactRef, "contact")}
            className={`w-full text-left py-2 ${
              activeSection === "contact" ? "text-red-500" : "text-foreground"
            }`}
          >
            Contact
          </button>
        </NavbarMenuItem>
      </NavbarMenu>
    </Navbar>
  );
}
