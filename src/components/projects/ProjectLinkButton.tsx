import ArrowUpRightIcon from "@/assets/icons/arrow-up-right.svg";
import { twMerge } from "tailwind-merge";

type Props = {
  link: string;
  label?: string;
  className?: string;
  /** "solid" = white button (primary CTA), "outline" = subtle bordered button. */
  variant?: "solid" | "outline";
};

const base =
  "inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl font-semibold text-sm transition-all duration-300";

const variants = {
  solid: "bg-white text-gray-950 hover:scale-105",
  outline:
    "border border-white/15 text-white hover:border-transparent hover:bg-white hover:text-gray-950",
};

export const ProjectLinkButton = ({
  link,
  label = "Visit Live Site",
  className,
  variant = "solid",
}: Props) => {
  if (!link) {
    return (
      <span
        aria-disabled="true"
        className={twMerge(
          base,
          "border border-dashed border-white/15 text-white/40 cursor-not-allowed",
          className
        )}
      >
        Deploying soon
      </span>
    );
  }

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className={twMerge(base, variants[variant], className)}
    >
      <span>{label}</span>
      <ArrowUpRightIcon className="size-4" />
    </a>
  );
};
