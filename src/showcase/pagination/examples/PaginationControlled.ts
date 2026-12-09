import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import {
  Pagination,
  PaginationButton,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
  paginationRange
} from "#ui/pagination"

const PaginationControlledMessage = UiSchema.TaggedEnum({ PickedPage: { page: Schema.Number } })

const total = 12

export const PaginationControlled = Html.component({
  name: "PaginationControlled",
  model: Schema.Struct({ page: Schema.Number }),
  message: PaginationControlledMessage
}).make({
  init: () => ({ page: 4 }),
  update: {
    PickedPage: ($, { page }) => $.evolve({ page: Math.min(total, Math.max(1, page)) })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      Pagination(h).children(
        PaginationContent(h).children(
          PaginationItem(h).key("previous").children(
            PaginationPrevious(h)
              .disabled(model.page === 1)
              .on("click", PaginationControlledMessage.PickedPage({ page: model.page - 1 }))
              .children("Previous")
          ),
          paginationRange(model.page, total).map((item) =>
            PaginationItem(h).key(String(item)).children(
              typeof item === "number"
                ? PaginationButton(h, { active: item === model.page })
                  .attr("aria-label", `Page ${item}`)
                  .on("click", PaginationControlledMessage.PickedPage({ page: item }))
                  .children(String(item))
                : PaginationEllipsis(h)
            )
          ),
          PaginationItem(h).key("next").children(
            PaginationNext(h)
              .disabled(model.page === total)
              .on("click", PaginationControlledMessage.PickedPage({ page: model.page + 1 }))
              .children("Next")
          )
        )
      ),
      h.p.class("text-xs text-muted-foreground tabular-nums").attr("role", "status").children(`Page ${model.page} of ${total}`)
    )
})
