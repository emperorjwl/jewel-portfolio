"use client";
import SectionTitle from "./ui/SectionTitle";
import { Link } from "@heroui/link";
import { motion } from "motion/react";
import { IconBrandWhatsapp, IconMail, IconPhone } from "@tabler/icons-react";

export default function ContactUs() {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-10 select-none">
          <SectionTitle title="Contact Me" />
          <p className="text-foreground">
            Thanks for checking out my work! If you have a project, an idea, or
            just need someone who really cares about what they build, hit me up.
            I usually reply fast.
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-between gap-8 md:gap-x-10">
          <motion.div
            whileHover={{
              scale: 1.05,
            }}
            transition={{
              duration: 0.3,
              ease: "easeOut",
            }}
            className="flex flex-col items-start gap-2 px-10 py-5 w-full md:w-1/2 ring ring-red rounded-3xl"
          >
            <span className="inline-flex p-3 rounded-full bg-red/20 text-red">
              <IconMail size={24} />
            </span>
            <h2 className="text-lg font-semibold text-white">Email</h2>
            <p className="text-gray-400">
              Email me anytime, I usually reply fast.
            </p>
            <p className="text-foreground">jeweladegor21@gmail.com</p>

            <Link
              isExternal
              showAnchorIcon
              color="primary"
              href="mailto:jeweladegor21@gmail.com?subject=&body=Hello Jewel,"
            >
              Email Me
            </Link>
          </motion.div>

          <motion.div
            whileHover={{
              scale: 1.05,
            }}
            transition={{
              duration: 0.3,
              ease: "easeOut",
            }}
            className="flex flex-col items-start gap-2 w-full md:w-1/2 px-10 py-5 ring ring-red rounded-3xl"
          >
            <span className="inline-flex p-3 rounded-full bg-red/20 text-red">
              <IconBrandWhatsapp size={24} />
            </span>
            <h2 className="text-lg font-semibold text-white">WhatsApp</h2>
            <p className="text-gray-400">Ping me here for a quick reply.</p>
            <p className="text-foreground">+234 803-526-7974</p>

            <Link
              href="https://wa.link/vroa8y"
              isExternal
              showAnchorIcon
              color="primary"
              className="text-red"
            >
              Whatsapp Me
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
