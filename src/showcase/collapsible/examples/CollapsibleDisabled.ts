import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { Collapsible } from "#ui/collapsible"

const CollapsibleDisabledMessage = UiSchema.TaggedEnum({
  ToggledCollapsible: { open: Schema.Boolean },
  PressedLock: {}
})

export const CollapsibleDisabled = Html.component({
  name: "CollapsibleDisabled",
  model: Schema.Struct({ open: Schema.Boolean, locked: Schema.Boolean }),
  message: CollapsibleDisabledMessage
}).make({
  init: () => ({ open: true, locked: true }),
  update: {
    ToggledCollapsible: ($, { open }) => $.evolve({ open }),
    PressedLock: ($) => $.evolve({ locked: (locked) => !locked })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-xs flex-col items-start gap-3").children(
      Collapsible(h, {
        props: { open: model.open, disabled: model.locked },
        onEmit: {
          Toggled: ({ open }) => CollapsibleDisabledMessage.ToggledCollapsible({ open }),
          Settled: () => undefined
        },
        view: (collapsible) =>
          collapsible.root(h.div).children(
            collapsible.trigger(h.button).children("Billing address"),
            collapsible.panel(h.div)?.children(
              h.p.class("m-0 px-2.5 pt-1 pb-2.5 text-[13px] text-muted-foreground").children(
                "Storgata 1, 0155 Oslo, Norway"
              )
            )
          )
      }),
      Button(h, { variant: "outline", size: "sm", onPress: CollapsibleDisabledMessage.PressedLock() })
        .children(model.locked ? "Unlock the section" : "Lock the section")
    )
})
