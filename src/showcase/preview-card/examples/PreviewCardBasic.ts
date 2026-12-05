import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { PreviewCard } from "#ui/preview-card"

const PreviewCardBasicMessage = UiSchema.TaggedEnum({
  RequestedOpenPreviewCard: {},
  RequestedClosePreviewCard: {}
})

export const PreviewCardBasic = Html.component({
  name: "PreviewCardBasic",
  model: Schema.Struct({ open: Schema.Boolean }),
  message: PreviewCardBasicMessage
}).make({
  init: () => ({ open: false }),
  update: {
    RequestedOpenPreviewCard: ($) => $.evolve({ open: true }),
    RequestedClosePreviewCard: ($) => $.evolve({ open: false })
  },
  view: (h, model) =>
    PreviewCard(h, {
      props: { open: model.open, sideOffset: 8 },
      onEmit: {
        RequestedOpen: () => PreviewCardBasicMessage.RequestedOpenPreviewCard(),
        RequestedClose: () => PreviewCardBasicMessage.RequestedClosePreviewCard(),
        Settled: () => undefined
      },
      view: (previewCard) =>
        h.div(
          h.p.class("m-0 max-w-sm text-sm leading-relaxed text-muted-foreground").children(
            "The principles of good ",
            previewCard.trigger({ element: h.a.attr("href", "https://en.wikipedia.org/wiki/Typography") }).children("typography"),
            " remain the same in a digital interface."
          ),
          // Drawn right after the link's paragraph, so the card's own links follow it in the tab order.
          previewCard.portal(h.div)?.children(
            previewCard.positioner(h.div).children(
              previewCard.popup(h.div).children(
                h.div
                  .class(
                    "mb-1.5 grid h-28 place-items-center rounded-md bg-brand-wash font-serif text-5xl text-brand select-none"
                  )
                  .attr("aria-hidden", "true")
                  .children("Aa"),
                h.strong.class("text-sm").children("Typography"),
                h.p("The art and technique of arranging type to make written language legible and appealing."),
                previewCard.meta(h.span).children("en.wikipedia.org")
              )
            )
          )
        )
    })
})
