"use client";
import { motion } from "motion/react";
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Divider,
  Chip,
} from "@heroui/react";
import {
  IconBrandReact,
  IconBrandLaravel,
  IconDeviceMobile,
  IconSchool,
} from "@tabler/icons-react";
import SectionTitle from "./ui/SectionTitle";

export default function AboutCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="mb-30"
    >
      <SectionTitle title="About" />

      <div className="px-4 max-w-5xl mx-auto">
        <Card
          className="
          bg-background
          border border-red
          shadow-[0_0_30px_-5px_rgba(255,45,45,0.3)]
          rounded-xl
        "
        >
          <CardBody className="p-8 md:p-12">
            <p className="text-sm md:text-2xl leading-relaxed text-justify mb-6 text-foreground">
              Hi, I'm <span className="text-red font-semibold">Jewel</span>. I
              love turning ideas into real projects that feel smooth, look
              clean, and actually work well. I'm always learning, experimenting,
              and finding better ways to build web applications.
            </p>
            <p className="text-xs md:text-lg leading-relaxed text-justify text-gray-light">
              I enjoy UI, I enjoy backend logic, and I like pushing myself to
              improve with every project I build.
            </p>
          </CardBody>

          <CardFooter className="px-4 flex flex-wrap md:flex-nowrap gap-3 justify-center border-t border-border">
            <Chip
              className="bg-red/30 text-foreground ring-1 ring-red/50 hover:ring-red transition-all text-xs md:text-base min-w-0 whitespace-normal flex-shrink-0"
              startContent={<IconSchool size={16} />}
            >
              Software Engineering Student
            </Chip>

            <Chip
              className="bg-red/30 text-foreground ring-1 ring-red/50 hover:ring-red transition-all text-xs md:text-base min-w-0 whitespace-normal flex-shrink-0"
              startContent={<IconDeviceMobile size={16} />}
            >
              UI Enthusiast
            </Chip>

            <Chip
              className="bg-red/30 text-foreground ring-1 ring-red/50 hover:ring-red transition-all text-xs md:text-base min-w-0 whitespace-normal flex-shrink-0"
              startContent={<IconBrandReact size={16} />}
            >
              Curious about Tech
            </Chip>
          </CardFooter>
        </Card>
      </div>
    </motion.div>
  );
}
