import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

const ease = [0.22, 1, 0.36, 1] as const;

/** Titre de section : repère en DM Mono + grand titre en DM Serif Display. */
export function SectionHeading({
  number,
  label,
  title,
  light = false,
  align = "left",
  className,
  as: Tag = "h2",
  children,
}: {
  number?: string;
  label?: string;
  title: ReactNode;
  light?: boolean;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2" | "h3";
  children?: ReactNode;
}) {
  return (
    <div className={cn(align === "center" && "mx-auto text-center", "max-w-4xl", className)}>
      {(number || label) && (
        <motion.p
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
          className={cn(
            "eyebrow mb-5 flex items-center gap-3",
            align === "center" && "justify-center",
            light ? "text-champagne" : "text-champagne-dark",
          )}
        >
          {number && <span>{number}</span>}
          {number && label && <span aria-hidden className="h-px w-8 bg-current opacity-60" />}
          {label && <span>{label}</span>}
        </motion.p>
      )}
      <div className="overflow-hidden pb-2">
        <motion.div
          initial={{ y: "70%", opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.9, ease }}
        >
          <Tag className={cn("display-lg", light ? "text-ivory" : "text-night")}>{title}</Tag>
        </motion.div>
      </div>
      {children}
    </div>
  );
}
