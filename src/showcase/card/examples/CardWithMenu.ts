import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Menu } from "effect/ui/kit"
import { Schema } from "effect"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "#ui/card"
import { MenuItem, MenuPopup, MenuPositioner, MenuSeparator, MenuTrigger } from "#ui/menu"

const CardWithMenuMessage = UiSchema.TaggedEnum({
  RequestedOpenProjectMenu: {},
  RequestedCloseProjectMenu: {},
  PickedProjectAction: { value: Schema.String }
})

const items = [
  { value: "rename", label: "Rename" },
  { value: "duplicate", label: "Duplicate" },
  { value: "archive", label: "Archive" }
]

const members = ["/avatars/ada.svg", "/avatars/theo.svg", "/avatars/grace.svg"]

export const CardWithMenu = Html.component({
  name: "CardWithMenu",
  model: Schema.Struct({ open: Schema.Boolean, last: Schema.NullOr(Schema.String) }),
  message: CardWithMenuMessage
}).make({
  init: () => ({ open: false, last: null }),
  update: {
    RequestedOpenProjectMenu: ($) => $.evolve({ open: true }),
    RequestedCloseProjectMenu: ($) => $.evolve({ open: false }),
    PickedProjectAction: ($, { value }) => $.evolve({ last: value })
  },
  view: (h, model) =>
    Card(h, { class: "w-full max-w-sm" }).children(
      CardHeader(h).children(
        CardTitle(h).children("Website redesign"),
        CardDescription(h).children(model.last === null ? "Updated 2 hours ago" : `Picked ${model.last}`),
        CardAction(h).children(
          Menu(h, {
            props: { open: model.open, items, align: "end", sideOffset: 4 },
            onEmit: {
              RequestedOpen: () => CardWithMenuMessage.RequestedOpenProjectMenu(),
              RequestedClose: () => CardWithMenuMessage.RequestedCloseProjectMenu(),
              Picked: ({ value }) => CardWithMenuMessage.PickedProjectAction({ value }),
              Highlighted: () => undefined,
              RequestedQuery: () => undefined,
              Settled: () => undefined
            },
            view: (menu) =>
              h.div.children(
                MenuTrigger(h, menu, { variant: "ghost", size: "icon-sm" })
                  .attr("aria-label", "Project actions")
                  .children(
                    h.el("svg")
                      .attrs({ viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true" })
                      .children(
                        h.el("circle").attrs({ cx: "5", cy: "12", r: "1.75" }),
                        h.el("circle").attrs({ cx: "12", cy: "12", r: "1.75" }),
                        h.el("circle").attrs({ cx: "19", cy: "12", r: "1.75" })
                      )
                  ),
                MenuPositioner(h, menu).children(
                  MenuPopup(h, menu, { class: "min-w-40" }).children(
                    MenuItem(h, menu, { value: "rename" }).children("Rename"),
                    MenuItem(h, menu, { value: "duplicate" }).children("Duplicate"),
                    MenuSeparator(h, menu),
                    MenuItem(h, menu, { value: "archive", variant: "destructive" }).children("Archive")
                  )
                )
              )
          })
        )
      ),
      CardContent(h).children(
        h.div.class("flex flex-col gap-3").children(
          h.div.class("flex items-center justify-between text-xs text-muted-foreground").children(
            h.span.children("Progress"),
            h.span.class("tabular-nums").children("68%")
          ),
          h.div.class("h-1.5 overflow-hidden rounded-full bg-muted").children(
            h.div.class("h-full w-[68%] rounded-full bg-brand")
          ),
          h.div.class("flex items-center *:size-6 *:rounded-full *:ring-2 *:ring-card [&>*+*]:-ml-1.5").children(
            members.map((src) => h.img.key(src).attrs({ src, alt: "" }))
          )
        )
      )
    )
})
