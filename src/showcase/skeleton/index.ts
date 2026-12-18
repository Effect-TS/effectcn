import type { Showcase } from "#lib/showcase"
import source from "../../ui/skeleton.ts?code"
import { SkeletonCard } from "./examples/SkeletonCard.ts"
import skeletonCardCode from "./examples/SkeletonCard.ts?code"
import { SkeletonList } from "./examples/SkeletonList.ts"
import skeletonListCode from "./examples/SkeletonList.ts?code"
import { SkeletonLoaded } from "./examples/SkeletonLoaded.ts"
import skeletonLoadedCode from "./examples/SkeletonLoaded.ts?code"
import { SkeletonTable } from "./examples/SkeletonTable.ts"
import skeletonTableCode from "./examples/SkeletonTable.ts?code"
import { SkeletonText } from "./examples/SkeletonText.ts"
import skeletonTextCode from "./examples/SkeletonText.ts?code"

export const showcase: Showcase = {
  slug: "skeleton",
  name: "Skeleton",
  kind: "element",
  description: "A pulsing placeholder in the shape of content that is still loading.",
  source,
  examples: [
    { id: "card", title: "Card", description: "An article card with a picture, lines of text and an author.", code: skeletonCardCode, render: (h) => SkeletonCard(h, {}) },
    { id: "list", title: "List with avatars", description: "Rows of people.", code: skeletonListCode, render: (h) => SkeletonList(h, {}) },
    { id: "table", title: "Table rows", description: "Cells of a table whose rows haven't arrived.", code: skeletonTableCode, render: (h) => SkeletonTable(h, {}) },
    { id: "text", title: "Text", description: "A heading and a paragraph.", code: skeletonTextCode, render: (h) => SkeletonText(h, {}) },
    { id: "loaded", title: "Swap for content", description: "The Model decides whether the skeleton or the content shows.", code: skeletonLoadedCode, render: (h) => SkeletonLoaded(h, {}) }
  ]
}
