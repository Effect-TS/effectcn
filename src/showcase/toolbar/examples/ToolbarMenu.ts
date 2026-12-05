import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Button } from "@effect/ui-kit"
import { Schema } from "effect"
import { Menu } from "#ui/menu"
import { Toolbar } from "#ui/toolbar"

const ToolbarMenuMessage = UiSchema.TaggedEnum({
  RequestedOpenMenu: {},
  RequestedCloseMenu: {},
  PickedStyle: { value: Schema.String },
  PressedSmaller: {},
  PressedLarger: {}
})

const styles = [
  { value: "paragraph", label: "Paragraph" },
  { value: "heading-1", label: "Heading 1" },
  { value: "heading-2", label: "Heading 2" },
  { value: "quote", label: "Quote" },
  { value: "code", label: "Code block" }
]

export const ToolbarMenu = Html.component({
  name: "ToolbarMenu",
  model: Schema.Struct({ open: Schema.Boolean, style: Schema.String, size: Schema.Number }),
  message: ToolbarMenuMessage
}).make({
  init: () => ({ open: false, style: "paragraph", size: 14 }),
  update: {
    RequestedOpenMenu: ($) => $.evolve({ open: true }),
    RequestedCloseMenu: ($) => $.evolve({ open: false }),
    PickedStyle: ($, { value }) => $.evolve({ style: value }),
    PressedSmaller: ($) => $.evolve({ size: (size) => Math.max(10, size - 1) }),
    PressedLarger: ($) => $.evolve({ size: (size) => Math.min(24, size + 1) })
  },
  view: (h, model) =>
    Toolbar(h, {
      props: {
        items: [
          { value: "style" },
          { value: "smaller", disabled: model.size === 10 },
          { value: "larger", disabled: model.size === 24 }
        ]
      },
      view: (toolbar) =>
        toolbar.root(h.div).attr("aria-label", "Text").children(
          Menu(h, {
            props: {
              open: model.open,
              items: styles.map((style) => ({ ...style, checked: style.value === model.style })),
              // A trigger handles clicks on its own layer, so it takes the item's disabled state too.
              disabled: toolbar.isDisabled("style"),
              align: "start",
              sideOffset: 8,
              // The toolbar's button draws the trigger: ghost leaves it no border or shadow of its own.
              variant: "ghost"
            },
            onEmit: {
              RequestedOpen: () => ToolbarMenuMessage.RequestedOpenMenu(),
              RequestedClose: () => ToolbarMenuMessage.RequestedCloseMenu(),
              Picked: ({ value }) => ToolbarMenuMessage.PickedStyle({ value }),
              Highlighted: () => undefined,
              RequestedQuery: () => undefined,
              Settled: () => undefined
            },
            view: (menu) =>
              h.div.children(
                toolbar.textButton({ element: menu.trigger({ element: h.button }), value: "style" })
                  .children(styles.find((style) => style.value === model.style)?.label, menu.chevron(h.span)),
                menu.positioner(h.div).children(
                  menu.popup(h.div).children(
                    menu.radioGroup(h.div.attr("aria-label", "Text style")).children(
                      styles.map(({ label, value }) =>
                        menu.radioItem({ element: h.div, value, closeOnClick: true }).children(label)
                      )
                    )
                  )
                )
              )
          }),
          toolbar.separator(h.div),
          Button(h, {
            element: toolbar.button({ element: h.button.attr("aria-label", "Smaller text"), value: "smaller" }),
            onPress: ToolbarMenuMessage.PressedSmaller()
          }).children("A−"),
          h.span.class("w-10 text-center text-xs text-muted-foreground tabular-nums").children(`${model.size}px`),
          Button(h, {
            element: toolbar.button({ element: h.button.attr("aria-label", "Larger text"), value: "larger" }),
            onPress: ToolbarMenuMessage.PressedLarger()
          }).children("A+")
        )
    })
})
