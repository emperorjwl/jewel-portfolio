import { IBM_Plex_Mono, Fira_Code as FontMono } from "next/font/google";

export const fontSans = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"],
});
export const fontMono = FontMono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600", "700"],
});
