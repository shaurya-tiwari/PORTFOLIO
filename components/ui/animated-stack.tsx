"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const STACK_DATA = [
  {
    category: "Programming",
    skills: ["Python", "Java"],
    color: "bg-white",
    textColor: "text-black",
    borderColor: "border-black/10"
  },
  {
    category: "AI & Data",
    skills: ["YOLO (Ultralytics)", "Computer Vision", "RAG", "LangChain", "HuggingFace Embeddings", "EDA"],
    color: "bg-[#FB9C28]", // Signature orange
    textColor: "text-black",
    borderColor: "border-black/10"
  },
  {
    category: "Frontend",
    skills: ["React.js", "Next.js", "Tailwind CSS"],
    color: "bg-black",
    textColor: "text-white",
    borderColor: "border-white/10"
  },
  {
    category: "Backend",
    skills: ["Node.js", "REST APIs", "Socket.io"],
    color: "bg-white",
    textColor: "text-black",
    borderColor: "border-black/10"
  },
  {
    category: "Databases",
    skills: ["SQL", "Vector Databases (FAISS)"],
    color: "bg-black",
    textColor: "text-white",
    borderColor: "border-white/10"
  },
  {
    category: "Tools & Cloud",
    skills: ["GitHub", "Jupyter Notebook", "Docker", "GitHub Actions", "Vercel", "Render"],
    color: "bg-zinc-100",
    textColor: "text-black",
    borderColor: "border-black/10"
  },
];

export function AnimatedStack() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="w-full mb-16 md:mb-24 h-[700px] md:h-[500px] flex flex-col md:flex-row border border-black/10 bg-white overflow-hidden">
      {STACK_DATA.map((item, index) => {
        const isHovered = hoveredIndex === index;
        const isAnyHovered = hoveredIndex !== null;

        return (
          <motion.div
            key={item.category}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            className={`relative flex flex-col justify-between overflow-hidden cursor-crosshair border-r last:border-r-0 border-b md:border-b-0 ${item.color} ${item.borderColor}`}
            initial={{ flex: 1, x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            animate={{
              flex: isHovered ? 5 : (isAnyHovered ? 0.3 : 1)
            }}
            transition={{
              flex: { type: "spring", stiffness: 200, damping: 25 },
              x: { duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: index * 0.2 },
              opacity: { duration: 1.2, ease: "linear", delay: index * 0.2 }
            }}
          >
            {/* Grid Pattern Background */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-difference" style={{
              backgroundImage: "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
              backgroundSize: "20px 20px"
            }} />

            {/* Desktop Title */}
            <motion.div
              className={`hidden md:flex absolute top-8 left-8 origin-top-left items-center ${item.textColor}`}
              animate={{
                rotate: isHovered ? 0 : 90,
                x: isHovered ? 0 : 10,
                opacity: (isHovered || !isAnyHovered) ? 1 : 0.2
              }}
              transition={{ duration: 0.3 }}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] mr-4 opacity-50">
                0{index + 1}
              </span>
              <h3 className="font-black uppercase tracking-tighter text-3xl whitespace-nowrap">
                {item.category}
              </h3>
            </motion.div>

            {/* Mobile Title */}
            <motion.div
              className={`flex md:hidden absolute top-4 left-4 origin-top-left items-center ${item.textColor}`}
              animate={{
                opacity: (isHovered || !isAnyHovered) ? 1 : 0.2
              }}
              transition={{ duration: 0.3 }}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] mr-3 opacity-50">
                0{index + 1}
              </span>
              <h3 className="font-black uppercase tracking-tighter text-xl whitespace-nowrap">
                {item.category}
              </h3>
            </motion.div>

            {/* Skills Content (Revealed on hover) */}
            <div className="flex flex-col h-full justify-start pt-16 md:pt-24 px-4 md:px-8 pb-4 md:pb-8 z-10 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: isHovered ? 1 : 0,
                  y: isHovered ? 0 : 20
                }}
                transition={{ duration: 0.4, delay: isHovered ? 0.1 : 0 }}
                className="flex flex-col items-start gap-1.5 md:gap-3 mt-4"
              >
                {item.skills.map((skill) => (
                  <div
                    key={skill}
                    className={`px-2.5 py-1 md:px-4 md:py-2 border text-[10px] md:text-sm font-mono uppercase tracking-widest ${item.textColor} ${item.borderColor} backdrop-blur-sm bg-black/5`}
                  >
                    {skill}
                  </div>
                ))}
              </motion.div>
            </div>

          </motion.div>
        );
      })}
    </div>
  );
}
