import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Pagination, PaginationContent, PaginationItem, PaginationNext, PaginationPrevious } from "#ui/pagination"

const PaginationSimpleMessage = UiSchema.TaggedEnum({ PickedChapter: { index: Schema.Number } })

const chapters = ["Introduction", "Installation", "Theming", "Deployment"]

export const PaginationSimple = Html.component({
  name: "PaginationSimple",
  model: Schema.Struct({ index: Schema.Number }),
  message: PaginationSimpleMessage
}).make({
  init: () => ({ index: 1 }),
  update: {
    PickedChapter: ($, { index }) => $.evolve({ index })
  },
  view: (h, model) => {
    const previous = chapters[model.index - 1]
    const next = chapters[model.index + 1]

    return h.div.class("flex w-full max-w-md flex-col gap-4").children(
      h.h3.class("m-0 text-center text-sm font-semibold").attr("aria-live", "polite").children(chapters[model.index] ?? ""),
      Pagination(h, { label: "Chapters" }).children(
        PaginationContent(h, { class: "w-full justify-between" }).children(
          PaginationItem(h).key("previous").children(
            previous === undefined
              ? undefined
              : PaginationPrevious(h, { variant: "outline", class: "h-auto py-1.5" })
                .on("click", PaginationSimpleMessage.PickedChapter({ index: model.index - 1 }))
                .children(previous)
          ),
          PaginationItem(h).key("next").children(
            next === undefined
              ? undefined
              : PaginationNext(h, { variant: "outline", class: "h-auto py-1.5" })
                .on("click", PaginationSimpleMessage.PickedChapter({ index: model.index + 1 }))
                .children(next)
          )
        )
      )
    )
  }
})
