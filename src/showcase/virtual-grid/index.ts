import type { Showcase } from "#lib/showcase"
import source from "../../ui/virtual-grid.ts?code"
import { VirtualGridColumnSizes } from "./examples/VirtualGridColumnSizes.ts"
import virtualGridColumnSizesCode from "./examples/VirtualGridColumnSizes.ts?code"
import { VirtualGridEmoji } from "./examples/VirtualGridEmoji.ts"
import virtualGridEmojiCode from "./examples/VirtualGridEmoji.ts?code"
import { VirtualGridScrollTo } from "./examples/VirtualGridScrollTo.ts"
import virtualGridScrollToCode from "./examples/VirtualGridScrollTo.ts?code"
import { VirtualGridSpreadsheet } from "./examples/VirtualGridSpreadsheet.ts"
import virtualGridSpreadsheetCode from "./examples/VirtualGridSpreadsheet.ts?code"

export const showcase: Showcase = {
  slug: "virtual-grid",
  name: "VirtualGrid",
  description:
    "A grid that renders only the rows and columns near the visible part of its scroll container, and keeps room for the rest.",
  kind: "component",
  source,
  examples: [
    {
      id: "spreadsheet",
      title: "Spreadsheet",
      description: "10,000 rows by 60 columns with a sticky header. Only the cells in view and a few around them are drawn.",
      code: virtualGridSpreadsheetCode,
      render: (h) => VirtualGridSpreadsheet(h, {})
    },
    {
      id: "column-sizes",
      title: "Column widths",
      description: "sizes gives each column its own width. ScrolledRows reports the visible rows for a status line.",
      code: virtualGridColumnSizesCode,
      render: (h) => VirtualGridColumnSizes(h, {})
    },
    {
      id: "symbols",
      title: "Symbol picker",
      description: "A grid of buttons. The focused cell stays rendered while you scroll, so Tab picks up where you left.",
      code: virtualGridEmojiCode,
      render: (h) => VirtualGridEmoji(h, {})
    },
    {
      id: "scroll-to",
      title: "Scroll to a cell",
      description: "Each axis takes its own scrollTo. A new id repeats a request for the same cell.",
      code: virtualGridScrollToCode,
      render: (h) => VirtualGridScrollTo(h, {})
    }
  ],
  parts: [
    { name: "viewport", description: "<div>: the element that scrolls. It needs a bounded size and an overflow that scrolls." },
    { name: "grid", description: "<div>, role=\"table\": carries the mount, aria-rowcount, aria-colcount and the full width." },
    { name: "body", description: "<div>, role=\"rowgroup\": the rows, after any header in grid. Padded for the rows left out." },
    { name: "row", description: "Takes { element, index }: one per index in rows, a flex row of the given height." },
    { name: "cell", description: "Takes { element, index }: one per index in columns in each row, and in a header row." },
    { name: "rows / columns", description: "The row and column indices to render, in order." },
    { name: "scrolling", description: "Whether the grid is scrolling, for cells that skip costly content meanwhile." }
  ],
  props: [
    { name: "rows / columns", type: "VirtualGridAxis", description: "One axis each: count, size, and the options below." },
    { name: "count", type: "number", description: "How many rows or columns the grid has." },
    { name: "size", type: "number", description: "The height of a row or the width of a column, in pixels. Nothing is measured." },
    { name: "sizes", type: "number[]", description: "The size of each row or column by index, in place of size." },
    { name: "overscan", type: "number", description: "How many to render on each side of the visible ones. 3 by default." },
    { name: "initialCount", type: "number", description: "How many to render before the viewport is known, and on the server." },
    { name: "scrollTo", type: "{ target, align?, id? }", description: "Scrolls this axis to an Index, an Offset or the End." },
    { name: "firstPosition / setSize", type: "number", description: "Where the axis sits in a larger set, for aria-rowindex and aria-colindex. A header row takes firstPosition: 2." }
  ],
  events: [
    { name: "ScrolledRows", description: "{ first, last, atStart, atEnd, scrolling, offset, height, length } for the rows." },
    { name: "ScrolledColumns", description: "The same fields for the columns." }
  ],
  dataAttributes: [{ name: "data-index", description: "On row and cell: the index of the row or the column." }]
}
