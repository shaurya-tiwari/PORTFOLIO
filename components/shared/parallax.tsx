"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, ReactNode } from "react";

interface ParallaxProps {
    children: ReactNode;
    speed?: number;
    className?: string;
    id?: string;
}

export const Parallax = ({
    children,
    speed = 0.5,
    className = "",
    id,
}: ParallaxProps) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], [0, speed * 200]);

    return (
        <motion.div
            ref={ref}
            id={id}
            style={{ y }}
            className={className}
        >
            {children}
        </motion.div>
    );
};
