import { Html } from "effect/ui/html"
import { VirtualGrid } from "effect/ui/kit"
import { Schema } from "effect"
import {
  VirtualGridBody,
  VirtualGridCell,
  VirtualGridHeader,
  VirtualGridHeaderCell,
  VirtualGridRow,
  VirtualGridTable,
  VirtualGridViewport
} from "#ui/virtual-grid"

const rowCount = 10_000
const columnCount = 60

const columnName = (index: number): string =>
  index < 26 ? String.fromCharCode(65 + index) : columnName(Math.floor(index / 26) - 1) + String.fromCharCode(65 + (index % 26))

const value = (row: number, column: number) => (((row + 1) * 7919 + (column + 1) * 104_729) % 100_000) / 100

export const VirtualGridSpreadsheet = Html.component({
  name: "VirtualGridSpreadsheet",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    VirtualGrid(h, {
      props: {
        rows: { count: rowCount, size: 32, initialCount: 14, firstPosition: 2, setSize: rowCount + 1 },
        columns: { count: columnCount, size: 104, initialCount: 7 }
      },
      view: (virtualGrid) =>
        VirtualGridViewport(h, virtualGrid, { class: "max-w-2xl" }).children(
          VirtualGridTable(h, virtualGrid).attr("aria-label", "Sheet 1").children(
            VirtualGridHeader(h).children(
              virtualGrid.columns.map((column) =>
                VirtualGridHeaderCell(h, virtualGrid, { index: column, class: "justify-center font-mono" }).children(
                  columnName(column)
                )
              )
            ),
            VirtualGridBody(h, virtualGrid).children(
              virtualGrid.rows.map((row) =>
                VirtualGridRow(h, virtualGrid, { index: row }).children(
                  virtualGrid.columns.map((column) =>
                    VirtualGridCell(h, virtualGrid, {
                      index: column,
                      class: column === 0 ? "font-mono text-xs text-muted-foreground" : "justify-end tabular-nums"
                    }).children(column === 0 ? `Row ${row + 1}` : value(row, column).toFixed(2))
                  )
                )
              )
            )
          )
        )
    })
})
