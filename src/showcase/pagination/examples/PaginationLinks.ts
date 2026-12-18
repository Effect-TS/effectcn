import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Pagination, PaginationContent, PaginationItem, PaginationLink } from "#ui/pagination"

const PaginationLinksMessage = UiSchema.TaggedEnum({ ClickedPageLink: { page: Schema.Number } })

const total = 5

export const PaginationLinks = Html.component({
  name: "PaginationLinks",
  model: Schema.Struct({ page: Schema.Number }),
  message: PaginationLinksMessage
}).make({
  init: () => ({ page: 1 }),
  update: {
    ClickedPageLink: ($, { page }) => $.evolve({ page })
  },
  view: (h, model) => {
    const link = (page: number, label: string, ariaLabel: string, disabled: boolean) =>
      PaginationLink(h, { href: `?page=${page}`, size: "sm", disabled, active: label === String(model.page) })
        .attr("aria-label", ariaLabel)
        .on("click", PaginationLinksMessage.ClickedPageLink({ page }), { preventDefault: "always" })
        .children(label)

    return h.div.class("flex flex-col items-center gap-4").children(
      Pagination(h).children(
        PaginationContent(h).children(
          PaginationItem(h).key("previous").children(
            link(model.page - 1, "Prev", "Previous page", model.page === 1)
          ),
          Array.from({ length: total }, (_, index) => index + 1).map((page) =>
            PaginationItem(h).key(String(page)).children(link(page, String(page), `Page ${page}`, false))
          ),
          PaginationItem(h).key("next").children(
            link(model.page + 1, "Next", "Next page", model.page === total)
          )
        )
      ),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(`Showing page ${model.page} of ${total}`)
    )
  }
})
