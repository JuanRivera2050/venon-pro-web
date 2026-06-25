import Image from "next/image";
import { cn } from "@/lib/utils";

type EditorialImageProps = {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  overlay?: "navy" | "copper" | "none";
};

export function EditorialImage({
  src,
  alt,
  caption,
  className,
  imageClassName,
  priority,
  overlay = "navy",
}: EditorialImageProps) {
  return (
    <figure className={cn("group relative overflow-hidden rounded-2xl shadow-elevated lg:rounded-3xl", className)}>
      <div className="relative aspect-[4/3] w-full bg-graphite sm:aspect-[16/11]">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          className={cn("object-cover transition-transform duration-700 group-hover:scale-[1.02]", imageClassName)}
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        {overlay !== "none" && (
          <div
            className={cn(
              "pointer-events-none absolute inset-0",
              overlay === "navy" && "bg-linear-to-t from-navy/55 via-navy/10 to-transparent",
              overlay === "copper" && "bg-linear-to-tr from-navy/40 via-transparent to-copper/15"
            )}
            aria-hidden
          />
        )}
      </div>
      {caption && (
        <figcaption className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-navy/75 px-4 py-2.5 text-xs font-medium text-white/80 backdrop-blur-sm">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
