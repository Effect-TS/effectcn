import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { ContextMenu } from "#ui/context-menu"

const ContextMenuBasicMessage = UiSchema.TaggedEnum({
  RequestedOpenContextMenu: {},
  RequestedCloseContextMenu: {},
  PickedContextMenuItem: { value: Schema.String }
})

const navigation = [
  { value: "back", label: "Back", shortcut: "⌘[" },
  { value: "forward", label: "Forward", shortcut: "⌘]", disabled: true },
  { value: "reload", label: "Reload", shortcut: "⌘R" }
]

const page = [
  { value: "save", label: "Save page as…", shortcut: "⌘S" },
  { value: "print", label: "Print…", shortcut: "⌘P" },
  { value: "source", label: "View page source", shortcut: "⌥⌘U" }
]

const area =
  "grid min-h-36 w-80 max-w-full place-items-center rounded-md border border-dashed border-input p-4 text-center " +
  "text-[13px] text-muted-foreground transition-colors data-[popup-open]:border-ring data-[popup-open]:bg-brand-wash"

export const ContextMenuBasic = Html.component({
  name: "ContextMenuBasic",
  model: Schema.Struct({ open: Schema.Boolean, picked: Schema.NullOr(Schema.String) }),
  message: ContextMenuBasicMessage
}).make({
  init: () => ({ open: false, picked: null }),
  update: {
    RequestedOpenContextMenu: ($) => $.evolve({ open: true }),
    RequestedCloseContextMenu: ($) => $.evolve({ open: false }),
    PickedContextMenuItem: ($, { value }) => $.evolve({ picked: value })
  },
  view: (h, model) =>
    ContextMenu(h, {
      props: { open: model.open, items: [...navigation, ...page] },
      onEmit: {
        RequestedOpen: () => ContextMenuBasicMessage.RequestedOpenContextMenu(),
        RequestedClose: () => ContextMenuBasicMessage.RequestedCloseContextMenu(),
        Picked: ({ value }) => ContextMenuBasicMessage.PickedContextMenuItem({ value }),
        Highlighted: () => undefined,
        Settled: () => undefined
      },
      view: (contextMenu) => {
        const item = ({ label, shortcut, value }: { readonly value: string; readonly label: string; readonly shortcut: string }) =>
          contextMenu.item({ element: h.div, value }).children(
            label,
            contextMenu.shortcut(h.span).children(shortcut)
          )
        return h.div.class("flex flex-col items-center gap-4").children(
          contextMenu.trigger(h.div.class(area)).children(
            model.picked === null ? "Right click here" : `Picked ${model.picked}`
          ),
          contextMenu.positioner(h.div).children(
            contextMenu.popup(h.div).children(
              navigation.map(item),
              contextMenu.separator(h.div),
              page.map(item)
            )
          )
        )
      }
    })
})
