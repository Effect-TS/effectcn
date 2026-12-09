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

const PaginationFirstLastMessage = UiSchema.TaggedEnum({ PickedPage: { page: Schema.Number } })

const total = 20

export const PaginationFirstLast = Html.component({
  name: "PaginationFirstLast",
  model: Schema.Struct({ page: Schema.Number }),
  message: PaginationFirstLastMessage
}).make({
  init: () => ({ page: 1 }),
  update: {
    PickedPage: ($, { page }) => $.evolve({ page })
  },
  view: (h, model) => {
    const icon = (d: string) =>
      h.el("svg")
        .attrs({
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2",
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          "aria-hidden": "true"
        })
        .children(h.el("path").attr("d", d))
    const atStart = model.page === 1
    const atEnd = model.page === total

    return Pagination(h).children(
      PaginationContent(h).children(
        PaginationItem(h).key("first").children(
          PaginationButton(h, { variant: "outline" })
            .attr("aria-label", "First page")
            .disabled(atStart)
            .on("click", PaginationFirstLastMessage.PickedPage({ page: 1 }))
            .children(icon("M11 17l-5-5 5-5M18 17l-5-5 5-5"))
        ),
        PaginationItem(h).key("previous").children(
          PaginationPrevious(h, { iconOnly: true, variant: "outline" })
            .disabled(atStart)
            .on("click", PaginationFirstLastMessage.PickedPage({ page: model.page - 1 }))
        ),
        paginationRange(model.page, total).map((item) =>
          PaginationItem(h).key(String(item)).children(
            typeof item === "number"
              ? PaginationButton(h, { active: item === model.page })
                .attr("aria-label", `Page ${item}`)
                .on("click", PaginationFirstLastMessage.PickedPage({ page: item }))
                .children(String(item))
              : PaginationEllipsis(h)
          )
        ),
        PaginationItem(h).key("next").children(
          PaginationNext(h, { iconOnly: true, variant: "outline" })
            .disabled(atEnd)
            .on("click", PaginationFirstLastMessage.PickedPage({ page: model.page + 1 }))
        ),
        PaginationItem(h).key("last").children(
          PaginationButton(h, { variant: "outline" })
            .attr("aria-label", "Last page")
            .disabled(atEnd)
            .on("click", PaginationFirstLastMessage.PickedPage({ page: total }))
            .children(icon("M13 17l5-5-5-5M6 17l5-5-5-5"))
        )
      )
    )
  }
})
