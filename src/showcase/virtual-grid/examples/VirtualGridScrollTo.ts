import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { VirtualGrid, VirtualListScrollTarget } from "effect/ui/kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import {
  VirtualGridBody,
  VirtualGridCell,
  VirtualGridHeader,
  VirtualGridHeaderCell,
  VirtualGridRow,
  VirtualGridTable,
  VirtualGridViewport
} from "#ui/virtual-grid"

const rowCount = 5000
const columnCount = 200

const Target = Schema.Struct({ row: Schema.Number, column: Schema.Number, id: Schema.Number })

const VirtualGridScrollToMessage = UiSchema.TaggedEnum({
  UpdatedRow: { value: Schema.String },
  UpdatedColumn: { value: Schema.String },
  SubmittedCell: {}
})

const clamp = (value: string, max: number) => Math.min(max, Math.max(1, Math.round(Number(value)) || 1))

export const VirtualGridScrollTo = Html.component({
  name: "VirtualGridScrollTo",
  model: Schema.Struct({ row: Schema.String, column: Schema.String, target: Schema.NullOr(Target), requests: Schema.Number }),
  message: VirtualGridScrollToMessage
}).make({
  init: () => ({ row: "2400", column: "150", target: null, requests: 0 }),
  update: {
    UpdatedRow: ($, { value }) => $.evolve({ row: value }),
    UpdatedColumn: ($, { value }) => $.evolve({ column: value }),
    SubmittedCell: ($) => {
      const row = clamp($.model.row, rowCount)
      const column = clamp($.model.column, columnCount)
      return $.evolve({
        row: String(row),
        column: String(column),
        target: { row: row - 1, column: column - 1, id: $.model.requests },
        requests: (requests) => requests + 1
      })
    }
  },
  view: (h, model) => {
    const target = model.target
    return h.div.class("flex w-full max-w-2xl flex-col gap-3").children(
      h.form.class("flex flex-wrap items-center gap-2").on("submit", VirtualGridScrollToMessage.SubmittedCell()).children(
        h.input
          .class("h-7 w-20 rounded-sm border border-input bg-background px-2 text-[13px] tabular-nums")
          .attrs({ type: "number", min: "1", max: String(rowCount), "aria-label": "Row" })
          .value(model.row)
          .on("input", ({ value }) => VirtualGridScrollToMessage.UpdatedRow({ value })),
        h.input
          .class("h-7 w-20 rounded-sm border border-input bg-background px-2 text-[13px] tabular-nums")
          .attrs({ type: "number", min: "1", max: String(columnCount), "aria-label": "Column" })
          .value(model.column)
          .on("input", ({ value }) => VirtualGridScrollToMessage.UpdatedColumn({ value })),
        Button(h, { size: "sm", props: { type: "submit" } }).children("Go to cell")
      ),
      VirtualGrid(h, {
        props: {
          rows: {
            count: rowCount,
            size: 32,
            initialCount: 10,
            firstPosition: 2,
            setSize: rowCount + 1,
            ...(target === null
              ? {}
              : { scrollTo: { target: VirtualListScrollTarget.Index({ index: target.row }), align: "center", id: target.id } })
          },
          columns: {
            count: columnCount,
            size: 96,
            initialCount: 7,
            ...(target === null
              ? {}
              : { scrollTo: { target: VirtualListScrollTarget.Index({ index: target.column }), align: "center", id: target.id } })
          }
        },
        view: (virtualGrid) =>
          VirtualGridViewport(h, virtualGrid, { class: "h-72" }).children(
            VirtualGridTable(h, virtualGrid).attr("aria-label", "Cells").children(
              VirtualGridHeader(h).children(
                virtualGrid.columns.map((column) =>
                  VirtualGridHeaderCell(h, virtualGrid, { index: column, class: "justify-center tabular-nums" }).children(
                    String(column + 1)
                  )
                )
              ),
              VirtualGridBody(h, virtualGrid).children(
                virtualGrid.rows.map((row) =>
                  VirtualGridRow(h, virtualGrid, { index: row }).children(
                    virtualGrid.columns.map((column) =>
                      VirtualGridCell(h, virtualGrid, {
                        index: column,
                        class: target !== null && target.row === row && target.column === column
                          ? "justify-center bg-brand font-medium text-brand-foreground tabular-nums"
                          : "justify-center font-mono text-xs text-muted-foreground tabular-nums"
                      }).children(`${row + 1}:${column + 1}`)
                    )
                  )
                )
              )
            )
          )
      })
    )
  }
})
