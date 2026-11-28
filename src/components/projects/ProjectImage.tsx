import Image, { type StaticImageData } from "next/image";
import { twMerge } from "tailwind-merge";
import grainImage from "@/assets/images/grain.jpg";

type Props = {
  image?: StaticImageData;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/**
 * Screenshot frame with a fixed aspect ratio. Falls back to a styled
 * placeholder when a project has no screenshot yet.
 */
export const ProjectImage = ({
  image,
  alt,
  className,
  sizes = "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw",
  priority,
}: Props) => {
  return (
    <div
      className={twMerge(
        "relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-gray-900 outline outline-1 -outline-offset-1 outline-white/10",
        className
      )}
    >
      {image ? (
        <Image
          src={image}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          placeholder="blur"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-teal-500/20 via-gray-900 to-cyan-500/20">
          <div
            className="absolute inset-0 opacity-10"
            style={{ backgroundImage: `url(${grainImage.src})` }}
          />
          <span className="font-calistoga text-2xl md:text-3xl bg-gradient-to-r from-teal-300 to-cyan-400 bg-clip-text text-transparent">
            {alt}
          </span>
          <span className="text-xs uppercase tracking-widest text-white/50">
            Screenshot coming soon
          </span>
        </div>
      )}
    </div>
  );
};
