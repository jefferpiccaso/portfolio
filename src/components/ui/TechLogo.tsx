"use client";

import { useState } from "react";
import {
  Bot,
  BrainCircuit,
  CircuitBoard,
  Code,
  Database,
  Layers,
  Sparkles,
  Terminal,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { Family } from "@/lib/data";

/** Skill / tech name -> devicon slug (files are fetched with `npm run logos`). */
export const BRAND: Record<string, string> = {
  Java: "java",
  Python: "python",
  "C++": "cplusplus",
  PHP: "php",
  HTML: "html5",
  Dart: "dart",
  Flutter: "flutter",
  "Node.js": "nodejs",
  TensorFlow: "tensorflow",
  Moodle: "moodle",
  MySQL: "mysql",
  PostgreSQL: "postgresql",
  GitHub: "github",
  Postman: "postman",
  Figma: "figma",
  XAMPP: "xampp",
};

export function isBrand(name: string): boolean {
  return name in BRAND;
}

/** Thin line icons (Lucide) for concepts and for any brand logo that is not on disk. */
const CONCEPT: Record<string, LucideIcon> = {
  "Generative AI automation": Sparkles,
  "AI-assisted development": Bot,
  "Machine Learning": BrainCircuit,
  "IoT/Arduino": CircuitBoard,
  SQL: Database,
  OpenCart: Layers,
  Orange: Layers,
};

const FAMILY_ICON: Record<Family, LucideIcon> = {
  Languages: Code,
  "Frameworks & Platforms": Terminal,
  "Databases & Tools": Wrench,
  Others: Sparkles,
};

type Props = {
  name: string;
  family?: Family;
  size?: number;
  /** For chips: render nothing when there is no logo. */
  bare?: boolean;
};

export default function TechLogo({ name, family, size = 150, bare = false }: Props) {
  const [failed, setFailed] = useState(false);
  const slug = BRAND[name];

  if (slug && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={`/logos/${slug}.svg`}
        alt=""
        width={size}
        height={size}
        style={{ width: size, height: size, objectFit: "contain" }}
        onError={() => setFailed(true)}
      />
    );
  }
  if (bare) return null;

  const Icon = CONCEPT[name] ?? FAMILY_ICON[family ?? "Others"];
  return <Icon aria-hidden size={Math.round(size * 0.55)} strokeWidth={1.1} />;
}
