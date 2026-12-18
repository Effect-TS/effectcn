import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Table, TableBody, TableCell, TableContainer, TableHead, TableHeader, TableRow } from "#ui/table"

const deploys = [
  { id: "a1f3c9e", branch: "main", author: "Mira", duration: "42s", when: "2m ago" },
  { id: "7be20d4", branch: "feat/search", author: "Theo", duration: "1m 08s", when: "18m ago" },
  { id: "c90e11a", branch: "main", author: "Grace", duration: "39s", when: "1h ago" },
  { id: "4d7a2f0", branch: "fix/login", author: "Linus", duration: "51s", when: "3h ago" },
  { id: "e3b8817", branch: "main", author: "Ada", duration: "44s", when: "Yesterday" },
  { id: "19fc6b2", branch: "chore/deps", author: "Noor", duration: "1m 20s", when: "Yesterday" }
]

export const TableStriped = Html.component({
  name: "TableStriped",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    TableContainer(h, { class: "max-w-xl rounded-lg border" }).children(
      Table(h, { size: "sm", striped: true }).children(
        TableHeader(h).children(
          TableRow(h).children(
            TableHead(h).children("Commit"),
            TableHead(h).children("Branch"),
            TableHead(h).children("Author"),
            TableHead(h, { class: "text-right" }).children("Duration"),
            TableHead(h, { class: "text-right" }).children("Deployed")
          )
        ),
        TableBody(h).children(
          deploys.map((deploy) =>
            TableRow(h, { class: "border-0" }).key(deploy.id).children(
              TableCell(h, { class: "font-mono" }).children(deploy.id),
              TableCell(h).children(deploy.branch),
              TableCell(h).children(deploy.author),
              TableCell(h, { class: "text-right tabular-nums" }).children(deploy.duration),
              TableCell(h, { class: "text-right text-muted-foreground" }).children(deploy.when)
            )
          )
        )
      )
    )
})
