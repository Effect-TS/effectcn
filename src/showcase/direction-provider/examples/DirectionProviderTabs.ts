import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { DirectionProviderDirection } from "@effect/ui-kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { DirectionProvider } from "#ui/direction-provider"
import { Tabs } from "#ui/tabs"

const DirectionProviderTabsMessage = UiSchema.TaggedEnum({
  PressedDirection: { direction: DirectionProviderDirection },
  SelectedTab: { value: Schema.String }
})

const labels = {
  ltr: { account: "Account", password: "Password", billing: "Billing" },
  rtl: { account: "الحساب", password: "كلمة المرور", billing: "الفوترة" }
} as const

const sections = ["account", "password", "billing"] as const

const panel = "px-1 text-muted-foreground"

export const DirectionProviderTabs = Html.component({
  name: "DirectionProviderTabs",
  model: Schema.Struct({ direction: DirectionProviderDirection, tab: Schema.String }),
  message: DirectionProviderTabsMessage
}).make({
  init: () => ({ direction: "rtl", tab: "account" }),
  update: {
    PressedDirection: ($, { direction }) => $.evolve({ direction }),
    SelectedTab: ($, { value }) => $.evolve({ tab: value })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-sm flex-col gap-4").children(
      h.div.class("flex items-center gap-1").attrs({ role: "group", "aria-label": "Direction" }).children(
        DirectionProviderDirection.literals.map((direction) =>
          Button(h, {
            variant: direction === model.direction ? "secondary" : "ghost",
            size: "sm",
            onPress: DirectionProviderTabsMessage.PressedDirection({ direction })
          })
            .attr("aria-pressed", direction === model.direction ? "true" : "false")
            .children(direction === "ltr" ? "Left to right" : "Right to left")
        )
      ),
      // The provider writes no attribute. The region sets `dir` for the
      // layout, and the provider tells the tabs which way the arrow keys go.
      DirectionProvider(h, {
        props: { direction: model.direction },
        view: (directionProvider) =>
          directionProvider.region(h.div.class("rounded-lg border p-3")).children(
            Tabs(h, {
              props: { value: model.tab, tabs: sections.map((value) => ({ value })), variant: "segmented", fill: true },
              onEmit: { Selected: ({ value }) => DirectionProviderTabsMessage.SelectedTab({ value }) },
              view: (tabs) =>
                tabs.root(h.div).children(
                  tabs.list(h.div).children(
                    tabs.indicator(h.span),
                    sections.map((value) =>
                      tabs
                        .tab({ element: h.button, value })
                        .children(labels[directionProvider.direction][value])
                    )
                  ),
                  sections.map((value) =>
                    tabs
                      .panel({ element: h.div.class(panel), value })
                      ?.children(
                        directionProvider.direction === "rtl"
                          ? "السهم الأيسر ينتقل إلى التبويب التالي."
                          : "Arrow Right moves to the next tab."
                      )
                  )
                )
            })
          )
      }),
      h.p.class("text-xs text-muted-foreground").children("Focus a tab and press the arrow keys: Left and Right swap with the direction.")
    )
})
