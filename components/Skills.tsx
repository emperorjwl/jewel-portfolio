"use client";
import { motion } from "motion/react";

import SectionTitle from "./ui/SectionTitle";

export default function Skills() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="pb-30 select-none"
    >
      <SectionTitle title="Skills" />

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-6 md:px-0">
        {/* Frontend Card */}
        <motion.div
          whileHover={{
            scale: 1.05,
            rotateZ: 2,
          }}
          transition={{
            duration: 0.3,
            ease: "easeOut",
          }}
          className="bg-background shadow-lg p-8 space-y-4 relative overflow-hidden rounded-2xl border border-red"
        >
          <div className="w-20 h-20 bg-red rounded-full absolute -right-3 -top-3 flex items-center justify-center">
            <p className="text-white text-2xl font-bold">01</p>
          </div>
          <div className="fill-red w-12">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 14l9-5-9-5-9 5 9 5z" />
              <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              <path d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
            </svg>
          </div>
          <h2 className="font-bold text-2xl text-foreground">Frontend</h2>
          <ul className="text-sm text-gray-light leading-relaxed space-y-2">
            <li>• Next.js</li>
            <li>• Tailwind CSS</li>
            <li>• jQuery</li>
            <li>• Responsive UI</li>
          </ul>
        </motion.div>

        {/* Backend Card */}
        <motion.div
          whileHover={{
            scale: 1.05,
            rotateZ: 2,
          }}
          transition={{
            duration: 0.3,
            ease: "easeOut",
          }}
          className="bg-background shadow-lg p-8 space-y-4 relative overflow-hidden rounded-2xl border border-red"
        >
          <div className="w-20 h-20 bg-red rounded-full absolute -right-3 -top-3 flex items-center justify-center">
            <p className="text-white text-2xl font-bold">02</p>
          </div>
          <div className="fill-red w-12">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          </div>
          <h2 className="font-bold text-2xl text-foreground">Backend</h2>
          <ul className="text-sm text-gray-light leading-relaxed space-y-2">
            <li>• Laravel</li>
            <li>• APIs</li>
            <li>• MySQL basics</li>
          </ul>
        </motion.div>

        {/* Tools Card */}
        <motion.div
          whileHover={{
            scale: 1.05,
            rotateZ: 2,
          }}
          transition={{
            duration: 0.3,
            ease: "easeOut",
          }}
          className="bg-background shadow-lg p-8 space-y-4 relative overflow-hidden rounded-2xl border border-red"
        >
          <div className="w-20 h-20 bg-red rounded-full absolute -right-3 -top-3 flex items-center justify-center">
            <p className="text-white text-2xl font-bold">03</p>
          </div>
          <div className="fill-red w-12">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
          </div>
          <h2 className="font-bold text-2xl text-foreground">Tools</h2>
          <ul className="text-sm text-gray-light leading-relaxed space-y-2">
            <li>• Git/GitHub</li>
            <li>• VS Code</li>
            <li>• Terminal</li>
            <li>• Design sense</li>
          </ul>
        </motion.div>
      </div>
    </motion.div>
  );
}
