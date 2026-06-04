"use client";

import { cn } from "@/lib/utils";
import {
  IconHome,
  IconUser,
  IconBriefcase,
  IconCode,
  IconTimeline,
  IconMail,
  IconLayoutNavbarCollapse,
} from "@tabler/icons-react";
import {
  AnimatePresence,
  MotionValue,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import Link from "next/link";
import { useRef, useState } from "react";
import Magnetic from "@/components/ui/magnetic";

const navLinks = [
  { title: "Home", icon: <IconHome className="h-full w-full text-[#a1a4a5] hover:text-[#f0f0f0] transition-colors" />, href: "#hero" },
  { title: "About", icon: <IconUser className="h-full w-full text-[#a1a4a5] hover:text-[#f0f0f0] transition-colors" />, href: "#about" },
  { title: "Projects", icon: <IconBriefcase className="h-full w-full text-[#a1a4a5] hover:text-[#f0f0f0] transition-colors" />, href: "#projects" },
  { title: "Skills", icon: <IconCode className="h-full w-full text-[#a1a4a5] hover:text-[#f0f0f0] transition-colors" />, href: "#skills" },
  { title: "Experience", icon: <IconTimeline className="h-full w-full text-[#a1a4a5] hover:text-[#f0f0f0] transition-colors" />, href: "#experience" },
  { title: "Contact", icon: <IconMail className="h-full w-full text-[#a1a4a5] hover:text-[#f0f0f0] transition-colors" />, href: "#contact" },
];

export default function FloatingDock({
  desktopClassName,
  mobileClassName,
}: {
  desktopClassName?: string;
  mobileClassName?: string;
}) {
  return (
    <>
      <FloatingDockDesktop items={navLinks} className={desktopClassName} />
      <FloatingDockMobile items={navLinks} className={mobileClassName} />
    </>
  );
}

const FloatingDockDesktop = ({
  items,
  className,
}: {
  items: { title: string; icon: React.ReactNode; href: string }[];
  className?: string;
}) => {
  const mouseX = useMotionValue(Infinity);
  return (
    <motion.div
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn(
        "mx-auto hidden md:flex h-16 gap-4 items-end rounded-full bg-[#000000]/60 backdrop-blur-xl border border-[#292d30] px-4 pb-3 fixed top-8 left-1/2 -translate-x-1/2 z-50",
        className
      )}
    >
      {items.map((item) => (
        <IconContainer mouseX={mouseX} key={item.title} {...item} />
      ))}
    </motion.div>
  );
};

function IconContainer({
  mouseX,
  title,
  icon,
  href,
}: {
  mouseX: MotionValue;
  title: string;
  icon: React.ReactNode;
  href: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthTransform = useTransform(distance, [-150, 0, 150], [40, 80, 40]);
  const heightTransform = useTransform(distance, [-150, 0, 150], [40, 80, 40]);

  const widthTransformIcon = useTransform(distance, [-150, 0, 150], [20, 40, 20]);
  const heightTransformIcon = useTransform(
    distance,
    [-150, 0, 150],
    [20, 40, 20]
  );

  const width = useSpring(widthTransform, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });
  const height = useSpring(heightTransform, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  const widthIcon = useSpring(widthTransformIcon, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });
  const heightIcon = useSpring(heightTransformIcon, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  const [hovered, setHovered] = useState(false);

  return (
    <Magnetic strength={20}>
      <Link href={href}>
        <motion.div
          ref={ref}
          style={{ width, height }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="aspect-square rounded-full bg-[#1b1b1b] border border-[#292d30] flex items-center justify-center relative hover:bg-[#292d30] transition-colors"
        >
          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ opacity: 0, y: -10, x: "-50%" }}
                animate={{ opacity: 1, y: 0, x: "-50%" }}
                exit={{ opacity: 0, y: -2, x: "-50%" }}
                className="px-2 py-0.5 whitespace-nowrap rounded-[6px] bg-[#000000] border border-[#292d30] text-[#f0f0f0] absolute left-1/2 -translate-x-1/2 -bottom-8 w-fit text-[11px] font-sans"
              >
                {title}
              </motion.div>
            )}
          </AnimatePresence>
          <motion.div
            style={{ width: widthIcon, height: heightIcon }}
            className="flex items-center justify-center"
          >
            {icon}
          </motion.div>
        </motion.div>
      </Link>
    </Magnetic>
  );
}

const FloatingDockMobile = ({
  items,
  className,
}: {
  items: { title: string; icon: React.ReactNode; href: string }[];
  className?: string;
}) => {
  const [open, setOpen] = useState(false);
  return (
    <div className={cn("relative block md:hidden fixed top-6 right-6 z-50", className)}>
      <AnimatePresence>
        {open && (
          <motion.div
            layoutId="nav"
            className="absolute top-full mt-2 inset-x-0 flex flex-col gap-2"
          >
            {items.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: -10 }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: -10,
                  transition: {
                    delay: idx * 0.05,
                  },
                }}
                transition={{ delay: (items.length - 1 - idx) * 0.05 }}
              >
                <Link
                  href={item.href}
                  key={item.title}
                  className="h-12 w-12 rounded-full bg-[#1b1b1b] border border-[#292d30] flex items-center justify-center"
                >
                  <div className="h-5 w-5">{item.icon}</div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      <button
        onClick={() => setOpen(!open)}
        className="h-12 w-12 rounded-full bg-[#000000] border border-[#292d30] flex items-center justify-center text-[#a1a4a5] hover:text-[#f0f0f0] transition-colors"
      >
        <IconLayoutNavbarCollapse className="h-5 w-5" />
      </button>
    </div>
  );
};
