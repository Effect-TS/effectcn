import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { buttonVariants } from "#ui/button"
import { Popover } from "#ui/popover"

const PopoverBasicMessage = UiSchema.TaggedEnum({
  RequestedOpenPopover: {},
  RequestedClosePopover: {}
})

export const PopoverBasic = Html.component({
  name: "PopoverBasic",
  model: Schema.Struct({ open: Schema.Boolean }),
  message: PopoverBasicMessage
}).make({
  init: () => ({ open: false }),
  update: {
    RequestedOpenPopover: ($) => $.evolve({ open: true }),
    RequestedClosePopover: ($) => $.evolve({ open: false })
  },
  view: (h, model) =>
    Popover(h, {
      props: { open: model.open, sideOffset: 8 },
      onEmit: {
        RequestedOpen: () => PopoverBasicMessage.RequestedOpenPopover(),
        RequestedClose: () => PopoverBasicMessage.RequestedClosePopover(),
        Settled: () => undefined
      },
      view: (popover) =>
        h.div(
          popover.trigger({ element: h.button.class(buttonVariants({ variant: "outline" })) }).children(
            "Notifications"
          ),
          popover.portal(h.div)?.children(
            popover.positioner(h.div).children(
              popover.popup(h.div).children(
                popover.title(h.h2).children("You're all caught up"),
                popover.description(h.p).children(
                  "New mentions and review requests show up here as they arrive."
                ),
                popover.footer(h.div).children(
                  popover.close(h.button.class(buttonVariants({ variant: "outline", size: "sm" })))
                    .children("Close")
                )
              )
            )
          )
        )
    })
})
