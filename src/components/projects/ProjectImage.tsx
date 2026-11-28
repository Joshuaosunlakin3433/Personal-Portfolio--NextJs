import Image, { type StaticImageData } from "next/image";
import { twMerge } from "tailwind-merge";
import grainImage from "@/assets/images/grain.jpg";

type Props = {
  image?: StaticImageData;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Wrap the screenshot in a browser-window frame with a URL bar. */
  browser?: boolean;
  /** Text shown in the browser URL bar (e.g. hostname or "Coming soon"). */
  url?: string;
  /** Keep the screenshot's own aspect ratio instead of a fixed 16:9 box. */
  natural?: boolean;
};

const Placeholder = ({ alt }: { alt: string }) => (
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
);

/**
 * Project screenshot. Uses a 16:9 box anchored to the top of the screenshot
 * (where the hero lives) so mixed-size screenshots line up in grids.
 */
export const ProjectImage = ({
  image,
  alt,
  className,
  sizes = "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw",
  priority,
  browser,
  url,
  natural,
}: Props) => {
  const zoom =
    "transition-transform duration-500 ease-out group-hover:scale-[1.03]";

  const screen =
    natural && image ? (
      <Image
        src={image}
        alt={alt}
        sizes={sizes}
        priority={priority}
        placeholder="blur"
        className={twMerge("block h-auto w-full origin-top", zoom)}
      />
    ) : (
      <div className="relative aspect-video w-full overflow-hidden bg-gray-900">
        {image ? (
          <Image
            src={image}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            placeholder="blur"
            className={twMerge("object-cover object-top origin-top", zoom)}
          />
        ) : (
          <Placeholder alt={alt} />
        )}
      </div>
    );

  if (!browser) {
    return (
      <div
        className={twMerge(
          "overflow-hidden rounded-xl outline outline-1 -outline-offset-1 outline-white/10",
          className
        )}
      >
        {screen}
      </div>
    );
  }

  return (
    <div
      className={twMerge(
        "overflow-hidden rounded-xl border border-white/10 bg-gray-950 shadow-xl shadow-black/40",
        className
      )}
    >
      <div className="flex items-center gap-3 border-b border-white/10 bg-gray-900/80 px-3 py-2">
        <div className="flex shrink-0 gap-1.5">
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
        </div>
        {url && (
          <div className="mx-auto min-w-0 max-w-[70%] truncate rounded-md bg-white/5 px-3 py-0.5 text-center text-[11px] text-white/50">
            {url}
          </div>
        )}
        <div className="w-[42px] shrink-0" aria-hidden />
      </div>
      <div className="overflow-hidden">{screen}</div>
    </div>
  );
};
