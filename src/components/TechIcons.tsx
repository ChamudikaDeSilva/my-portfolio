"use client";

import type { IconType } from "react-icons";
import { FaAws, FaJava } from "react-icons/fa";
import {
  SiAngular,
  SiCplusplus,
  SiCss,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFigma,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiJquery,
  SiLaravel,
  SiMariadb,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiOpencv,
  SiPhp,
  SiPython,
  SiReact,
  SiScikitlearn,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";
import { Code2 } from "lucide-react";

interface IconEntry {
  Icon: IconType;
  color: string;
}

const SKILL_ICON_MAP: Record<string, IconEntry[]> = {
  HTML5: [{ Icon: SiHtml5, color: "#E34F26" }],
  "CSS3 & Tailwind": [
    { Icon: SiCss, color: "#38BDF8" },
    { Icon: SiTailwindcss, color: "#06B6D4" },
  ],
  PHP: [{ Icon: SiPhp, color: "#8993BE" }],
  JavaScript: [{ Icon: SiJavascript, color: "#F7DF1E" }],
  TypeScript: [{ Icon: SiTypescript, color: "#3178C6" }],
  Laravel: [{ Icon: SiLaravel, color: "#FF2D20" }],
  "AJAX & jQuery": [{ Icon: SiJquery, color: "#38BDF8" }],
  "Spring Boot": [{ Icon: SiSpringboot, color: "#6DB33F" }],
  AngularJS: [{ Icon: SiAngular, color: "#E23237" }],
  Angular: [{ Icon: SiAngular, color: "#DD0031" }],
  "MERN Stack": [
    { Icon: SiMongodb, color: "#47A248" },
    { Icon: SiExpress, color: "#E2E8F0" },
    { Icon: SiReact, color: "#61DAFB" },
    { Icon: SiNodedotjs, color: "#5FA04E" },
  ],
  "React & Next.js": [
    { Icon: SiReact, color: "#61DAFB" },
    { Icon: SiNextdotjs, color: "#FFFFFF" },
  ],
  Java: [{ Icon: FaJava, color: "#F89820" }],
  Python: [{ Icon: SiPython, color: "#4B8BBE" }],
  "Node.js & Express": [
    { Icon: SiNodedotjs, color: "#5FA04E" },
    { Icon: SiExpress, color: "#E2E8F0" },
  ],
  FastAPI: [{ Icon: SiFastapi, color: "#009688" }],
  "Vue.js": [{ Icon: SiVuedotjs, color: "#4FC08D" }],
  "React Native": [{ Icon: SiReact, color: "#61DAFB" }],
  "C# / C++ / C": [
    { Icon: TbBrandCSharp, color: "#A78BFA" },
    { Icon: SiCplusplus, color: "#00599C" },
  ],
  "MySQL & MariaDB": [
    { Icon: SiMysql, color: "#4479A1" },
    { Icon: SiMariadb, color: "#38BDF8" },
  ],
  MongoDB: [{ Icon: SiMongodb, color: "#47A248" }],
  Docker: [{ Icon: SiDocker, color: "#2496ED" }],
  AWS: [{ Icon: FaAws, color: "#FF9900" }],
  "Computer Vision & ML": [
    { Icon: SiOpencv, color: "#60A5FA" },
    { Icon: SiScikitlearn, color: "#F7931E" },
  ],
  "Git & Figma": [
    { Icon: SiGit, color: "#F05032" },
    { Icon: SiFigma, color: "#F24E1E" },
  ],
};

export function SkillIconBadge({
  name,
  compact = false,
}: {
  name: string;
  compact?: boolean;
}) {
  const icons = SKILL_ICON_MAP[name];

  if (!icons || icons.length === 0) {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-slate-300 ${
          compact ? "h-8 w-8" : "h-10 w-10"
        }`}
      >
        <Code2 className={compact ? "h-4 w-4" : "h-5 w-5"} />
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.05] transition-transform duration-300 group-hover:scale-105 group-hover:border-white/20 ${
        compact ? "px-2 py-1.5" : "px-2.5 py-2"
      }`}
    >
      {icons.map(({ Icon, color }, idx) => (
        <Icon
          key={idx}
          style={{ color }}
          className={compact ? "h-4 w-4 shrink-0" : "h-5 w-5 shrink-0"}
        />
      ))}
    </span>
  );
}
