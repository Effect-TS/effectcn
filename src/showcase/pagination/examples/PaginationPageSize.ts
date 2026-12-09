import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Select } from "effect/ui/kit"
import { Schema } from "effect"
import { Pagination, PaginationContent, PaginationItem, PaginationNext, PaginationPrevious } from "#ui/pagination"
import { SelectIcon, SelectItem, SelectItemIndicator, SelectItemText, SelectPopup, SelectPositioner, SelectTrigger, SelectValue } from "#ui/select"

const PaginationPageSizeMessage = UiSchema.TaggedEnum({
  RequestedOpenPageSize: {},
  RequestedClosePageSize: {},
  PickedPageSize: { size: Schema.Number },
  PickedPage: { page: Schema.Number }
})

const rows = 97
const sizes = [
  { value: "10", label: "10" },
  { value: "25", label: "25" },
  { value: "50", label: "50" }
]

export const PaginationPageSize = Html.component({
  name: "PaginationPageSize",
  model: Schema.Struct({ open: Schema.Boolean, size: Schema.Number, page: Schema.Number }),
  message: PaginationPageSizeMessage
}).make({
  init: () => ({ open: false, size: 10, page: 1 }),
  update: {
    RequestedOpenPageSize: ($) => $.evolve({ open: true }),
    RequestedClosePageSize: ($) => $.evolve({ open: false }),
    PickedPageSize: ($, { size }) => $.evolve({ size, page: 1 }),
    PickedPage: ($, { page }) => $.evolve({ page })
  },
  view: (h, model) => {
    const pages = Math.ceil(rows / model.size)
    const first = (model.page - 1) * model.size + 1
    const last = Math.min(rows, model.page * model.size)

    return h.div.class("flex w-full max-w-xl flex-wrap items-center justify-between gap-4 text-[13px]").children(
      h.div.class("flex items-center gap-2").children(
        h.span.class("text-muted-foreground").attr("id", "pagination-page-size-label").children("Rows per page"),
        Select(h, {
          props: { open: model.open, value: String(model.size), items: sizes },
          onEmit: {
            RequestedOpen: () => PaginationPageSizeMessage.RequestedOpenPageSize(),
            RequestedClose: () => PaginationPageSizeMessage.RequestedClosePageSize(),
            Picked: ({ value }) =>
              typeof value === "string" ? PaginationPageSizeMessage.PickedPageSize({ size: Number(value) }) : undefined,
            Settled: () => undefined
          },
          view: (select) =>
            h.div.children(
              SelectTrigger(h, select, { size: "sm", class: "min-w-16" })
                .attr("aria-labelledby", "pagination-page-size-label")
                .children(SelectValue(h, select), SelectIcon(h, select)),
              SelectPositioner(h, select).children(
                SelectPopup(h, select, { size: "sm" }).children(
                  sizes.map(({ label, value }) =>
                    SelectItem(h, select, { value }).children(
                      SelectItemText(h, select).children(label),
                      SelectItemIndicator(h, select, { value })
                    )
                  )
                )
              )
            )
        })
      ),
      h.div.class("flex items-center gap-3").children(
        h.span.class("text-muted-foreground tabular-nums").attr("role", "status").children(`${first}–${last} of ${rows}`),
        Pagination(h).children(
          PaginationContent(h).children(
            PaginationItem(h).key("previous").children(
              PaginationPrevious(h, { iconOnly: true, variant: "outline", size: "sm" })
                .disabled(model.page === 1)
                .on("click", PaginationPageSizeMessage.PickedPage({ page: model.page - 1 }))
            ),
            PaginationItem(h).key("next").children(
              PaginationNext(h, { iconOnly: true, variant: "outline", size: "sm" })
                .disabled(model.page === pages)
                .on("click", PaginationPageSizeMessage.PickedPage({ page: model.page + 1 }))
            )
          )
        )
      )
    )
  }
})
