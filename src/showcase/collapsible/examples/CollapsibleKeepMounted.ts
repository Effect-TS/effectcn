import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Collapsible } from "#ui/collapsible"

const CollapsibleKeepMountedMessage = UiSchema.TaggedEnum({
  ToggledCollapsible: { open: Schema.Boolean }
})

export const CollapsibleKeepMounted = Html.component({
  name: "CollapsibleKeepMounted",
  model: Schema.Struct({ open: Schema.Boolean }),
  message: CollapsibleKeepMountedMessage
}).make({
  init: () => ({ open: true }),
  update: {
    ToggledCollapsible: ($, { open }) => $.evolve({ open })
  },
  view: (h, model) =>
    // The closed panel stays in the page with `hidden`, so the draft survives.
    Collapsible(h, {
      props: { open: model.open, keepMounted: true },
      onEmit: {
        Toggled: ({ open }) => CollapsibleKeepMountedMessage.ToggledCollapsible({ open }),
        Settled: () => undefined
      },
      view: (collapsible) =>
        collapsible.root(h.div.class("max-w-xs")).children(
          collapsible.trigger(h.button).children("Delivery note"),
          collapsible.panel(h.div)?.children(
            h.div.class("p-1 pt-2").children(
              h.textarea
                .class(
                  "block min-h-20 w-full resize-y rounded-sm border border-input bg-background px-2.5 py-2 " +
                    "text-[13px] placeholder:text-muted-foreground"
                )
                .attrs({
                  "aria-label": "Delivery note",
                  placeholder: "Type a note, close the section and open it again."
                })
            )
          ),
          h.p.class("m-0 mt-2.5 px-2.5 text-xs text-muted-foreground").children(
            collapsible.open ? "The section is open." : "Closed, and the note is still in the page."
          )
        )
    })
})
