import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Spinner } from "#ui/spinner"

const files = [
  { name: "quarterly-report.pdf", status: "Uploading" },
  { name: "brand-guide.fig", status: "Scanning" },
  { name: "invoice-0412.csv", status: "Waiting" }
] as const

export const SpinnerInline = Html.component({
  name: "SpinnerInline",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex w-full max-w-xs flex-col gap-3 text-[13px]").children(
      h.p.class("flex items-center gap-2 text-muted-foreground").children(
        Spinner(h, { size: "sm", decorative: true }),
        "Syncing 3 files"
      ),
      h.ul.class("divide-y divide-border rounded-lg border").children(
        ...files.map(({ name, status }) =>
          h.li.class("flex items-center justify-between gap-3 px-3 py-2").children(
            h.span.class("truncate").children(name),
            h.span.class("flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground").children(
              status === "Waiting" ? null : Spinner(h, { size: "xs", variant: "brand", decorative: true }),
              status
            )
          )
        )
      )
    )
})
