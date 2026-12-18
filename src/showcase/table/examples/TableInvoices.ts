import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Table, TableBody, TableCaption, TableCell, TableContainer, TableFooter, TableHead, TableHeader, TableRow } from "#ui/table"

const invoices = [
  { id: "INV-001", status: "Paid", method: "Card", amount: 250 },
  { id: "INV-002", status: "Pending", method: "Bank transfer", amount: 150 },
  { id: "INV-003", status: "Unpaid", method: "Card", amount: 350 },
  { id: "INV-004", status: "Paid", method: "Bank transfer", amount: 450 },
  { id: "INV-005", status: "Paid", method: "Card", amount: 550 }
]

const statusClass = {
  Paid: "text-success",
  Pending: "text-warning",
  Unpaid: "text-muted-foreground"
} as const

const usd = (amount: number) => `$${amount.toFixed(2)}`

export const TableInvoices = Html.component({
  name: "TableInvoices",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    TableContainer(h, { class: "max-w-xl" }).children(
      Table(h).children(
        TableCaption(h).children("Your five most recent invoices."),
        TableHeader(h).children(
          TableRow(h).children(
            TableHead(h).children("Invoice"),
            TableHead(h).children("Status"),
            TableHead(h).children("Method"),
            TableHead(h, { class: "text-right" }).children("Amount")
          )
        ),
        TableBody(h).children(
          invoices.map((invoice) =>
            TableRow(h).key(invoice.id).children(
              TableCell(h, { class: "font-medium" }).children(invoice.id),
              TableCell(h, { class: statusClass[invoice.status as keyof typeof statusClass] }).children(invoice.status),
              TableCell(h, { class: "text-muted-foreground" }).children(invoice.method),
              TableCell(h, { class: "text-right tabular-nums" }).children(usd(invoice.amount))
            )
          )
        ),
        TableFooter(h).children(
          TableRow(h).children(
            TableCell(h).attr("colspan", "3").children("Total"),
            TableCell(h, { class: "text-right tabular-nums" }).children(usd(invoices.reduce((sum, { amount }) => sum + amount, 0)))
          )
        )
      )
    )
})
