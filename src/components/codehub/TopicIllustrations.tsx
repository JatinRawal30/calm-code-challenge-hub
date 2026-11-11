import graphsImage from "@/assets/topic-graphs.jpg";
import treesImage from "@/assets/topic-trees.jpg";
import binarySearchImage from "@/assets/topic-binary-search.jpg";

const topics = [
  { title: "Graphs", image: graphsImage, alt: "Mint nodes connected into a graph", color: "text-easy" },
  { title: "Trees", image: treesImage, alt: "Golden nodes branching into a binary tree", color: "text-medium" },
  { title: "Binary Search", image: binarySearchImage, alt: "Ordered coral blocks with the middle element selected", color: "text-hard" },
];

export function TopicIllustrations() {
  return (
    <div aria-label="Data structures and algorithms" className="grid min-w-0 grid-cols-3 gap-3 sm:gap-4">
      {topics.map((topic) => (
        <figure key={topic.title} className="min-w-0">
          <img
            src={topic.image}
            alt={topic.alt}
            width={816}
            height={816}
            className="aspect-square w-full rounded-lg object-cover"
          />
          <figcaption className={`mt-3 text-center font-display text-sm font-medium sm:text-base ${topic.color}`}>
            {topic.title}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}