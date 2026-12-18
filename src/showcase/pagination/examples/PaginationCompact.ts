import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Pagination, PaginationContent, PaginationItem, PaginationNext, PaginationPrevious } from "#ui/pagination"

const PaginationCompactMessage = UiSchema.TaggedEnum({ PickedPage: { page: Schema.Number } })

const total = 12

export const PaginationCompact = Html.component({
  name: "PaginationCompact",
  model: Schema.Struct({ page: Schema.Number }),
  message: PaginationCompactMessage
}).make({
  init: () => ({ page: 3 }),
  update: {
    PickedPage: ($, { page }) => $.evolve({ page })
  },
  view: (h, model) =>
    Pagination(h).children(
      PaginationContent(h, { class: "gap-2" }).children(
        PaginationItem(h).key("previous").children(
          PaginationPrevious(h, { iconOnly: true, variant: "outline" })
            .disabled(model.page === 1)
            .on("click", PaginationCompactMessage.PickedPage({ page: model.page - 1 }))
        ),
        PaginationItem(h, { class: "px-1 text-[13px] text-muted-foreground tabular-nums" }).key("status")
          .attr("aria-live", "polite")
          .children(
            h.span.children("Page ", h.span.class("font-medium text-foreground").children(String(model.page)), ` of ${total}`)
          ),
        PaginationItem(h).key("next").children(
          PaginationNext(h, { iconOnly: true, variant: "outline" })
            .disabled(model.page === total)
            .on("click", PaginationCompactMessage.PickedPage({ page: model.page + 1 }))
        )
      )
    )
})
