import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Menu } from "effect/ui/kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { ButtonGroup, ButtonGroupSeparator } from "#ui/button-group"
import { MenuChevron, MenuItem, MenuPopup, MenuPositioner, MenuSeparator, MenuTrigger } from "#ui/menu"

const ButtonGroupSplitMessage = UiSchema.TaggedEnum({
  PressedMerge: {},
  RequestedOpenMergeMenu: {},
  RequestedCloseMergeMenu: {},
  PickedMergeOption: { value: Schema.String }
})

const methods = [
  { value: "merge", label: "Create a merge commit" },
  { value: "squash", label: "Squash and merge" },
  { value: "rebase", label: "Rebase and merge" }
]

const items = [...methods, { value: "close", label: "Close without merging" }]

export const ButtonGroupSplit = Html.component({
  name: "ButtonGroupSplit",
  model: Schema.Struct({ open: Schema.Boolean, method: Schema.String, status: Schema.NullOr(Schema.String) }),
  message: ButtonGroupSplitMessage
}).make({
  init: () => ({ open: false, method: "squash", status: null }),
  update: {
    PressedMerge: ($) =>
      $.evolve({ status: `${methods.find(({ value }) => value === $.model.method)?.label ?? "Merged"}: done.` }),
    RequestedOpenMergeMenu: ($) => $.evolve({ open: true }),
    RequestedCloseMergeMenu: ($) => $.evolve({ open: false }),
    PickedMergeOption: ($, { value }) =>
      value === "close" ? $.evolve({ status: "Closed without merging." }) : $.evolve({ method: value, status: null })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      ButtonGroup(h, { label: "Merge" }).children(
        Button(h, { onPress: ButtonGroupSplitMessage.PressedMerge() }).children(
          methods.find(({ value }) => value === model.method)?.label ?? "Merge"
        ),
        ButtonGroupSeparator(h, { class: "bg-primary-foreground/25" }),
        Menu(h, {
          props: { open: model.open, items, align: "end", sideOffset: 4 },
          onEmit: {
            RequestedOpen: () => ButtonGroupSplitMessage.RequestedOpenMergeMenu(),
            RequestedClose: () => ButtonGroupSplitMessage.RequestedCloseMergeMenu(),
            Picked: ({ value }) => ButtonGroupSplitMessage.PickedMergeOption({ value }),
            Highlighted: () => undefined,
            RequestedQuery: () => undefined,
            Settled: () => undefined
          },
          view: (menu) =>
            h.div.children(
              MenuTrigger(h, menu, { variant: "default", size: "icon" })
                .attr("aria-label", "More merge options")
                .children(MenuChevron(h, { class: "m-0" })),
              MenuPositioner(h, menu).children(
                MenuPopup(h, menu).children(
                  methods.map(({ label, value }) =>
                    MenuItem(h, menu, { value, class: value === model.method ? "font-medium" : undefined }).children(label)
                  ),
                  MenuSeparator(h, menu),
                  MenuItem(h, menu, { value: "close", variant: "destructive" }).children("Close without merging")
                )
              )
            )
        })
      ),
      h.p.class("text-xs text-muted-foreground").attr("role", "status").children(model.status ?? "Pick a method from the menu")
    )
})
