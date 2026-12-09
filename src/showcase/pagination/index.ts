import type { Showcase } from "#lib/showcase"
import source from "../../ui/pagination.ts?code"
import { PaginationCompact } from "./examples/PaginationCompact.ts"
import paginationCompactCode from "./examples/PaginationCompact.ts?code"
import { PaginationControlled } from "./examples/PaginationControlled.ts"
import paginationControlledCode from "./examples/PaginationControlled.ts?code"
import { PaginationFirstLast } from "./examples/PaginationFirstLast.ts"
import paginationFirstLastCode from "./examples/PaginationFirstLast.ts?code"
import { PaginationLinks } from "./examples/PaginationLinks.ts"
import paginationLinksCode from "./examples/PaginationLinks.ts?code"
import { PaginationPageSize } from "./examples/PaginationPageSize.ts"
import paginationPageSizeCode from "./examples/PaginationPageSize.ts?code"
import { PaginationSimple } from "./examples/PaginationSimple.ts"
import paginationSimpleCode from "./examples/PaginationSimple.ts?code"

export const showcase: Showcase = {
  slug: "pagination",
  name: "Pagination",
  kind: "element",
  description: "Buttons or links that move between the pages of a long list.",
  source,
  examples: [
    { id: "controlled", title: "Controlled", description: "The page lives in the Model; the ends disable themselves.", code: paginationControlledCode, render: (h) => PaginationControlled(h, {}) },
    { id: "page-size", title: "With page size", description: "A select for rows per page, and the range shown.", code: paginationPageSizeCode, render: (h) => PaginationPageSize(h, {}) },
    { id: "compact", title: "Compact", description: "Page 3 of 12 between two arrows.", code: paginationCompactCode, render: (h) => PaginationCompact(h, {}) },
    { id: "simple", title: "Previous and next", description: "Named neighbours, as at the end of a guide.", code: paginationSimpleCode, render: (h) => PaginationSimple(h, {}) },
    { id: "first-last", title: "First and last", description: "Jumps to either end, disabled when already there.", code: paginationFirstLastCode, render: (h) => PaginationFirstLast(h, {}) },
    { id: "links", title: "Links", description: "Pages with their own URL, in the small size.", code: paginationLinksCode, render: (h) => PaginationLinks(h, {}) }
  ]
}
