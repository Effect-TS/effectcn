import type { Showcase } from "#lib/showcase"
import source from "../../ui/breadcrumb.ts?code"
import { BreadcrumbBasic } from "./examples/BreadcrumbBasic.ts"
import breadcrumbBasicCode from "./examples/BreadcrumbBasic.ts?code"
import { BreadcrumbCollapsed } from "./examples/BreadcrumbCollapsed.ts"
import breadcrumbCollapsedCode from "./examples/BreadcrumbCollapsed.ts?code"
import { BreadcrumbCustomSeparator } from "./examples/BreadcrumbCustomSeparator.ts"
import breadcrumbCustomSeparatorCode from "./examples/BreadcrumbCustomSeparator.ts?code"
import { BreadcrumbResponsive } from "./examples/BreadcrumbResponsive.ts"
import breadcrumbResponsiveCode from "./examples/BreadcrumbResponsive.ts?code"
import { BreadcrumbWithIcons } from "./examples/BreadcrumbWithIcons.ts"
import breadcrumbWithIconsCode from "./examples/BreadcrumbWithIcons.ts?code"

export const showcase: Showcase = {
  slug: "breadcrumb",
  name: "Breadcrumb",
  kind: "element",
  description: "The trail of levels from the top of a site down to the current page.",
  source,
  examples: [
    { id: "basic", title: "Basic", description: "Links up the trail, and the current page.", code: breadcrumbBasicCode, render: (h) => BreadcrumbBasic(h, {}) },
    { id: "custom-separator", title: "Custom separator", description: "A slash, a dot or an arrow between levels.", code: breadcrumbCustomSeparatorCode, render: (h) => BreadcrumbCustomSeparator(h, {}) },
    { id: "collapsed", title: "Collapsed", description: "The middle levels behind a menu.", code: breadcrumbCollapsedCode, render: (h) => BreadcrumbCollapsed(h, {}) },
    { id: "with-icons", title: "With icons", description: "An icon-only home link and folder icons.", code: breadcrumbWithIconsCode, render: (h) => BreadcrumbWithIcons(h, {}) },
    { id: "responsive", title: "Responsive", description: "Long names truncate, and middle levels fold on small screens.", code: breadcrumbResponsiveCode, render: (h) => BreadcrumbResponsive(h, {}) }
  ]
}
