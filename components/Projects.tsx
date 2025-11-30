import { Card, CardHeader, CardBody, Image, Button } from "@heroui/react";
import { motion } from "motion/react";
import NextImage from "next/image";
import SectionTitle from "./ui/SectionTitle";

export default function Projects() {
  return (
    <div className="">
      <SectionTitle title="Projects" />

      <div className="  grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto px-6">
        <motion.div
          whileHover={{
            scale: 1.05,
            rotateZ: -2,
          }}
          transition={{
            duration: 0.3,
            ease: "easeOut",
          }}
        >
          <Card className="bg-background w-full md:max-w-[350px] ring-1 ring-red p-8">
            <CardHeader>
              <Image
                shadow="sm"
                as={NextImage}
                src="/images/jewelsport.png"
                className="object-cover"
                width={800}
                height={200}
                alt="Portfoilo"
              />
            </CardHeader>
            <CardBody className="overflow-visible  gap-y-3">
              <p className="text-base">Simple Portfoilo</p>
              <p className="text-gray-400 text-justify text-sm">
                My first complete Next.js project featuring smooth scrolling,
                animated components, and mobile-responsive navigation. Built
                with TypeScript, Tailwind CSS, HeroUI, and Framer Motion.
              </p>
              <Button color="primary" variant="shadow">
                View Project
              </Button>
            </CardBody>
          </Card>
        </motion.div>
        <motion.div
          whileHover={{
            scale: 1.05,
            rotateZ: -2,
          }}
          transition={{
            duration: 0.3,
            ease: "easeOut",
          }}
        >
          <Card className="bg-background w-full md:max-w-[350px] ring-1 ring-red p-8">
            <CardHeader>
              <Image
                shadow="sm"
                as={NextImage}
                src="/images/jewelsport.png"
                className="object-cover"
                width={800}
                height={200}
                alt="Portfoilo"
              />
            </CardHeader>
            <CardBody className="overflow-visible  gap-y-3">
              <p className="text-base">Simple Portfoilo</p>
              <p className="text-gray-400 text-justify text-sm">
                My first complete Next.js project featuring smooth scrolling,
                animated components, and mobile-responsive navigation. Built
                with TypeScript, Tailwind CSS, HeroUI, and Framer Motion.
              </p>
              <Button color="primary" variant="shadow">
                View Project
              </Button>
            </CardBody>
          </Card>
        </motion.div>
        <motion.div
          whileHover={{
            scale: 1.05,
            rotateZ: -2,
          }}
          transition={{
            duration: 0.3,
            ease: "easeOut",
          }}
        >
          <Card className="bg-background w-full md:max-w-[350px] ring-1 ring-red p-8">
            <CardHeader>
              <Image
                shadow="sm"
                as={NextImage}
                src="/images/jewelsport.png"
                className="object-cover"
                width={800}
                height={200}
                alt="Portfoilo"
              />
            </CardHeader>
            <CardBody className="overflow-visible  gap-y-3">
              <p className="text-base">Simple Portfoilo</p>
              <p className="text-gray-400 text-justify text-sm">
                My first complete Next.js project featuring smooth scrolling,
                animated components, and mobile-responsive navigation. Built
                with TypeScript, Tailwind CSS, HeroUI, and Framer Motion.
              </p>
              <Button color="primary" variant="shadow">
                View Project
              </Button>
            </CardBody>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
