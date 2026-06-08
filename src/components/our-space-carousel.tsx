import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const AUTOPLAY_MS = 4000;

export type OurSpaceImage = {
  src: string;
  alt: string;
};

type OurSpaceCarouselProps = {
  images: OurSpaceImage[];
};

export function OurSpaceCarousel({ images }: OurSpaceCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    duration: 28,
    dragFree: false,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("reInit", onSelect);
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("reInit", onSelect);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (!emblaApi || isHovered) return;
    const id = window.setInterval(() => {
      emblaApi.scrollNext();
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [emblaApi, isHovered]);

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index);
    },
    [emblaApi],
  );

  return (
    <div
      className="relative mx-auto max-w-5xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/50 shadow-[0_0_60px_-20px_rgba(168,85,247,0.15)] ring-1 ring-white/5">
        <div ref={emblaRef} className="touch-pan-y">
          <div className="flex">
            {images.map((img, i) => (
              <div key={img.src} className="min-w-0 flex-[0_0_100%]">
                <div className="relative aspect-[16/10] w-full md:aspect-[21/9]">
                  <img
                    src={img.src}
                    alt={img.alt}
                    width={1680}
                    height={720}
                    loading={i === 0 ? "eager" : "lazy"}
                    draggable={false}
                    className="h-full w-full object-cover object-center select-none"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={scrollPrev}
        aria-label="Previous image"
        className="absolute left-2 top-1/2 z-10 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-black/50 text-zinc-300 backdrop-blur-sm transition-colors hover:border-white/15 hover:bg-black/65 hover:text-zinc-50 md:flex"
      >
        <ChevronLeft className="size-5" strokeWidth={1.5} aria-hidden />
      </button>
      <button
        type="button"
        onClick={scrollNext}
        aria-label="Next image"
        className="absolute right-2 top-1/2 z-10 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-black/50 text-zinc-300 backdrop-blur-sm transition-colors hover:border-white/15 hover:bg-black/65 hover:text-zinc-50 md:flex"
      >
        <ChevronRight className="size-5" strokeWidth={1.5} aria-hidden />
      </button>

      <div className="mt-6 flex justify-center gap-2" role="tablist" aria-label="Slide indicators">
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === selectedIndex}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => scrollTo(i)}
            className={`flex min-h-11 min-w-11 items-center justify-center rounded-full p-2 transition-colors ${
              i === selectedIndex ? "text-purple-400" : "text-zinc-500 hover:text-zinc-400"
            }`}
          >
            <span
              className={
                i === selectedIndex
                  ? "size-2 rounded-full bg-purple-400/90 shadow-[0_0_12px_rgba(168,85,247,0.5)] transition-all duration-300"
                  : "size-1.5 rounded-full bg-zinc-600/80 transition-all duration-300"
              }
            />
          </button>
        ))}
      </div>
    </div>
  );
}
