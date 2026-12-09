import type { Showcase } from "#lib/showcase"
import source from "../../ui/card.ts?code"
import { CardLink } from "./examples/CardLink.ts"
import cardLinkCode from "./examples/CardLink.ts?code"
import { CardSignIn } from "./examples/CardSignIn.ts"
import cardSignInCode from "./examples/CardSignIn.ts?code"
import { CardStats } from "./examples/CardStats.ts"
import cardStatsCode from "./examples/CardStats.ts?code"
import { CardVariants } from "./examples/CardVariants.ts"
import cardVariantsCode from "./examples/CardVariants.ts?code"
import { CardWithImage } from "./examples/CardWithImage.ts"
import cardWithImageCode from "./examples/CardWithImage.ts?code"
import { CardWithMenu } from "./examples/CardWithMenu.ts"
import cardWithMenuCode from "./examples/CardWithMenu.ts?code"

export const showcase: Showcase = {
  slug: "card",
  name: "Card",
  kind: "element",
  description: "A box that groups a header, content and actions about one subject.",
  source,
  examples: [
    { id: "sign-in", title: "Sign in", description: "A form in a card, with a header action.", code: cardSignInCode, render: (h) => CardSignIn(h, {}) },
    { id: "stats", title: "Stats", description: "Compact cards in a grid of figures.", code: cardStatsCode, render: (h) => CardStats(h, {}) },
    { id: "with-image", title: "With image", description: "Media that runs to the edges, and a footer.", code: cardWithImageCode, render: (h) => CardWithImage(h, {}) },
    { id: "link", title: "Link", description: "Whole cards that are links.", code: cardLinkCode, render: (h) => CardLink(h, {}) },
    { id: "with-menu", title: "With menu", description: "A menu of actions in the header's corner.", code: cardWithMenuCode, render: (h) => CardWithMenu(h, {}) },
    { id: "variants", title: "Variants", description: "Default, outline and muted, in two sizes.", code: cardVariantsCode, render: (h) => CardVariants(h, {}) }
  ]
}
