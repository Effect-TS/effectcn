import type { Showcase } from "#lib/showcase"
import source from "../../ui/empty.ts?code"
import { EmptyCompact } from "./examples/EmptyCompact.ts"
import emptyCompactCode from "./examples/EmptyCompact.ts?code"
import { EmptyFirstProject } from "./examples/EmptyFirstProject.ts"
import emptyFirstProjectCode from "./examples/EmptyFirstProject.ts?code"
import { EmptyInbox } from "./examples/EmptyInbox.ts"
import emptyInboxCode from "./examples/EmptyInbox.ts?code"
import { EmptyInCard } from "./examples/EmptyInCard.ts"
import emptyInCardCode from "./examples/EmptyInCard.ts?code"
import { EmptyNoResults } from "./examples/EmptyNoResults.ts"
import emptyNoResultsCode from "./examples/EmptyNoResults.ts?code"

export const showcase: Showcase = {
  slug: "empty",
  name: "Empty",
  kind: "element",
  description: "What a list or page shows when it has nothing in it, with an icon, a title, a description and actions.",
  source,
  examples: [
    { id: "no-results", title: "No results", description: "A search that matches nothing, with a button that clears it.", code: emptyNoResultsCode, render: (h) => EmptyNoResults(h, {}) },
    { id: "inbox", title: "Empty inbox", description: "An icon, a title and a description, with nothing to do.", code: emptyInboxCode, render: (h) => EmptyInbox(h, {}) },
    { id: "first-project", title: "First project", description: "A call to action that disappears once there is something.", code: emptyFirstProjectCode, render: (h) => EmptyFirstProject(h, {}) },
    { id: "in-card", title: "In a card", description: "A dashed outline inside a card section.", code: emptyInCardCode, render: (h) => EmptyInCard(h, {}) },
    { id: "compact", title: "Compact", description: "The small size, in a narrow panel.", code: emptyCompactCode, render: (h) => EmptyCompact(h, {}) }
  ]
}
