import type { Showcase } from "#lib/showcase"
import source from "../../ui/table.ts?code"
import { TableInvoices } from "./examples/TableInvoices.ts"
import tableInvoicesCode from "./examples/TableInvoices.ts?code"
import { TableRowActions } from "./examples/TableRowActions.ts"
import tableRowActionsCode from "./examples/TableRowActions.ts?code"
import { TableSelection } from "./examples/TableSelection.ts"
import tableSelectionCode from "./examples/TableSelection.ts?code"
import { TableSortable } from "./examples/TableSortable.ts"
import tableSortableCode from "./examples/TableSortable.ts?code"
import { TableStickyHeader } from "./examples/TableStickyHeader.ts"
import tableStickyHeaderCode from "./examples/TableStickyHeader.ts?code"
import { TableStriped } from "./examples/TableStriped.ts"
import tableStripedCode from "./examples/TableStriped.ts?code"

export const showcase: Showcase = {
  slug: "table",
  name: "Table",
  kind: "element",
  description: "A styled native table with a header, rows, a footer and a caption.",
  source,
  examples: [
    { id: "invoices", title: "Invoices", description: "A caption, and totals in the footer.", code: tableInvoicesCode, render: (h) => TableInvoices(h, {}) },
    { id: "selection", title: "Row selection", description: "Checkboxes, with select all and selected rows.", code: tableSelectionCode, render: (h) => TableSelection(h, {}) },
    { id: "sortable", title: "Sortable", description: "Header buttons sort by their column.", code: tableSortableCode, render: (h) => TableSortable(h, {}) },
    { id: "striped", title: "Striped and compact", description: "Shaded rows and tighter cells.", code: tableStripedCode, render: (h) => TableStriped(h, {}) },
    { id: "sticky-header", title: "Sticky header", description: "The header stays while the rows scroll.", code: tableStickyHeaderCode, render: (h) => TableStickyHeader(h, {}) },
    { id: "row-actions", title: "Row actions", description: "A menu of actions on each row.", code: tableRowActionsCode, render: (h) => TableRowActions(h, {}) }
  ]
}
