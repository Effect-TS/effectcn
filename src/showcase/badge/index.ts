import type { Showcase } from "#lib/showcase"
import source from "../../ui/badge.ts?code"
import { BadgeCounts } from "./examples/BadgeCounts.ts"
import badgeCountsCode from "./examples/BadgeCounts.ts?code"
import { BadgeLink } from "./examples/BadgeLink.ts"
import badgeLinkCode from "./examples/BadgeLink.ts?code"
import { BadgeRemovable } from "./examples/BadgeRemovable.ts"
import badgeRemovableCode from "./examples/BadgeRemovable.ts?code"
import { BadgeSizes } from "./examples/BadgeSizes.ts"
import badgeSizesCode from "./examples/BadgeSizes.ts?code"
import { BadgeVariants } from "./examples/BadgeVariants.ts"
import badgeVariantsCode from "./examples/BadgeVariants.ts?code"
import { BadgeWithIcon } from "./examples/BadgeWithIcon.ts"
import badgeWithIconCode from "./examples/BadgeWithIcon.ts?code"

export const showcase: Showcase = {
  slug: "badge",
  name: "Badge",
  kind: "element",
  description: "A short label for a status, a category or a count.",
  source,
  examples: [
    { id: "variants", title: "Variants", description: "Seven looks, from neutral to status colours.", code: badgeVariantsCode, render: (h) => BadgeVariants(h, {}) },
    { id: "sizes", title: "Sizes", description: "Small, default and large.", code: badgeSizesCode, render: (h) => BadgeSizes(h, {}) },
    { id: "with-icon", title: "With icon or dot", description: "An icon or a coloured dot before the label.", code: badgeWithIconCode, render: (h) => BadgeWithIcon(h, {}) },
    { id: "link", title: "As a link", description: "An anchor with the badge's look.", code: badgeLinkCode, render: (h) => BadgeLink(h, {}) },
    { id: "removable", title: "Removable", description: "Tags with a button that removes each one.", code: badgeRemovableCode, render: (h) => BadgeRemovable(h, {}) },
    { id: "counts", title: "Counts", description: "An unread count on a button and on an avatar.", code: badgeCountsCode, render: (h) => BadgeCounts(h, {}) }
  ]
}
