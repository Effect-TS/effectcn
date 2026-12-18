import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Table, TableBody, TableCell, TableContainer, TableHead, TableHeader, TableRow, TableSortButton } from "#ui/table"

const Column = Schema.Literals(["name", "plan", "seats"])
type Column = typeof Column.Type

const TableSortableMessage = UiSchema.TaggedEnum({ ClickedSortColumn: { column: Column } })

const teams = [
  { name: "Northwind", plan: "Pro", seats: 24 },
  { name: "Bluebird", plan: "Team", seats: 8 },
  { name: "Atlas Labs", plan: "Enterprise", seats: 120 },
  { name: "Kettle & Co", plan: "Pro", seats: 15 },
  { name: "Driftwood", plan: "Team", seats: 4 }
]

const columns: ReadonlyArray<{ readonly column: Column; readonly label: string; readonly numeric: boolean }> = [
  { column: "name", label: "Team", numeric: false },
  { column: "plan", label: "Plan", numeric: false },
  { column: "seats", label: "Seats", numeric: true }
]

export const TableSortable = Html.component({
  name: "TableSortable",
  model: Schema.Struct({ column: Column, direction: Schema.Literals(["ascending", "descending"]) }),
  message: TableSortableMessage
}).make({
  init: () => ({ column: "name" as const, direction: "ascending" as const }),
  update: {
    ClickedSortColumn: ($, { column }) =>
      $.evolve({
        column,
        direction: (direction) =>
          $.model.column === column && direction === "ascending" ? "descending" : "ascending"
      })
  },
  view: (h, model) => {
    const sign = model.direction === "ascending" ? 1 : -1
    const sorted = [...teams].sort((a, b) => {
      const x = a[model.column]
      const y = b[model.column]
      return sign * (typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y)))
    })

    return TableContainer(h, { class: "max-w-md" }).children(
      Table(h).children(
        TableHeader(h).children(
          TableRow(h).children(
            columns.map(({ column, label, numeric }) => {
              const direction = model.column === column ? model.direction : "none"
              return TableHead(h, { class: numeric ? "text-right" : undefined })
                .key(column)
                .attr("aria-sort", direction)
                .children(
                  TableSortButton(h, { direction, class: numeric ? "flex-row-reverse" : undefined })
                    .on("click", TableSortableMessage.ClickedSortColumn({ column }))
                    .children(label)
                )
            })
          )
        ),
        TableBody(h).children(
          sorted.map((team) =>
            TableRow(h).key(team.name).children(
              TableCell(h, { class: "font-medium" }).children(team.name),
              TableCell(h, { class: "text-muted-foreground" }).children(team.plan),
              TableCell(h, { class: "text-right tabular-nums" }).children(String(team.seats))
            )
          )
        )
      )
    )
  }
})
