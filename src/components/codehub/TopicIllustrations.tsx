import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { topics } from "@/data/topics";
import graphsImage from "@/assets/topic-graphs.jpg";
import treesImage from "@/assets/topic-trees.jpg";
import binarySearchImage from "@/assets/topic-binary-search.jpg";
import dpImage from "@/assets/topic-dp.jpg";
import linkedListImage from "@/assets/topic-linked-list.jpg";
import heapImage from "@/assets/topic-heap.jpg";
import backtrackingImage from "@/assets/topic-backtracking.jpg";
import arraysImage from "@/assets/topic-arrays.jpg";
import stringsImage from "@/assets/topic-strings.jpg";
import stackImage from "@/assets/topic-stack.jpg";
import twoPointersImage from "@/assets/topic-two-pointers.jpg";

const art: Record<string, { image: string; alt: string; color: string }> = {
  graphs: { image: graphsImage, alt: "Mint nodes connected into a graph", color: "text-easy" },
  trees: { image: treesImage, alt: "Golden nodes branching into a binary tree", color: "text-medium" },
  "binary-search": { image: binarySearchImage, alt: "Ordered coral blocks with the middle one selected", color: "text-hard" },
  "dynamic-programming": { image: dpImage, alt: "A grid of mint cells with a glowing diagonal path", color: "text-easy" },
  "linked-list": { image: linkedListImage, alt: "Amber capsules linked by arrows", color: "text-medium" },
  heap: { image: heapImage, alt: "Coral spheres arranged as a heap", color: "text-hard" },
  backtracking: { image: backtrackingImage, alt: "Branching paths with one highlighted route", color: "text-easy" },
  arrays: { image: arraysImage, alt: "A row of pale blue blocks with one lifted", color: "text-primary-glow" },
  strings: { image: stringsImage, alt: "Amber beads threaded on a wave", color: "text-medium" },
  stack: { image: stackImage, alt: "Mint slabs stacked with the top one lifted", color: "text-easy" },
  "two-pointers": { image: twoPointersImage, alt: "Grey blocks with coral markers at both ends", color: "text-hard" },
};

const arrow =
  "flex size-10 items-center justify-center rounded-full bg-surface text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground disabled:pointer-events-none disabled:opacity-30";

export function TopicIllustrations({ counts }: { counts: Record<string, number> }) {
  const [api, setApi] = useState<CarouselApi>();
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  useEffect(() => {
    if (!api) return;
    const update = () => {
      setCanPrev(api.canScrollPrev());
      setCanNext(api.canScrollNext());
    };
    update();
    api.on("select", update).on("reInit", update);
    return () => {
      api.off("select", update).off("reInit", update);
    };
  }, [api]);

  return (
    <section aria-label="Explore by topic" className="mt-16">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-faint">Explore by topic</p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight">Pick a path, start practising</h2>
        </div>
        <div className="flex gap-2">
          <button className={arrow} onClick={() => api?.scrollPrev()} disabled={!canPrev} aria-label="Previous topics">
            <ChevronLeft className="size-4" />
          </button>
          <button className={arrow} onClick={() => api?.scrollNext()} disabled={!canNext} aria-label="Next topics">
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>

      <Carousel setApi={setApi} opts={{ align: "start", slidesToScroll: "auto" }}>
        <CarouselContent className="-ml-4 sm:-ml-6">
          {topics.map((topic) => {
            const a = art[topic.slug];
            if (!a) return null;
            return (
              <CarouselItem key={topic.slug} className="basis-1/2 pl-4 sm:basis-1/3 sm:pl-6 md:basis-1/4 lg:basis-1/5">
                <Link
                  to="/"
                  search={{ topic: topic.slug }}
                  resetScroll={false}
                  className="group block rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="overflow-hidden rounded-2xl">
                    <img
                      src={a.image}
                      alt={a.alt}
                      width={816}
                      height={816}
                      loading="lazy"
                      className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-3 px-1">
                    <p className={cn("font-display text-base font-medium", a.color)}>{topic.title}</p>
                    <p className="mt-0.5 text-sm text-muted-foreground transition-colors group-hover:text-foreground">
                      {counts[topic.slug] ?? 0} problems →
                    </p>
                  </div>
                </Link>
              </CarouselItem>
            );
          })}
        </CarouselContent>
      </Carousel>
    </section>
  );
}
