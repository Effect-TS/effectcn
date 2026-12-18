import { Command, UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Effect, Schema } from "effect"
import { Button } from "#ui/button"
import { Spinner } from "#ui/spinner"

const SpinnerOverlayMessage = UiSchema.TaggedEnum({
  PressedRefresh: {},
  CompletedRefresh: {}
})

const Refresh = Command.make("Refresh", { args: {} }, () =>
  Effect.sleep("1500 millis").pipe(Effect.as(SpinnerOverlayMessage.CompletedRefresh())))

const stats = [
  { label: "Visitors", value: "12,480" },
  { label: "Sign-ups", value: "342" },
  { label: "Conversion", value: "2.7%" }
] as const

export const SpinnerOverlay = Html.component({
  name: "SpinnerOverlay",
  model: Schema.Struct({ refreshing: Schema.Boolean }),
  message: SpinnerOverlayMessage
}).make({
  init: () => ({ refreshing: false }),
  update: {
    PressedRefresh: ($) => $.model.refreshing ? $.model : $.evolve({ refreshing: true }).run(Refresh.make({})),
    CompletedRefresh: ($) => $.evolve({ refreshing: false })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-sm flex-col gap-3").children(
      h.section
        .class("relative rounded-lg border bg-card p-4")
        .attrs({ "aria-label": "This week", "aria-busy": model.refreshing ? "true" : "false" })
        .children(
          h.p.class("text-[13px] font-medium").children("This week"),
          h.dl.class("mt-3 grid grid-cols-3 gap-3").children(
            ...stats.map(({ label, value }) =>
              h.div.children(
                h.dt.class("text-xs text-muted-foreground").children(label),
                h.dd.class("text-lg font-semibold tabular-nums").children(value)
              )
            )
          ),
          model.refreshing
            ? h.div
              .class("absolute inset-0 flex items-center justify-center gap-2 rounded-lg bg-background/75 text-[13px] text-muted-foreground backdrop-blur-[1px]")
              .children(Spinner(h, { variant: "brand", label: "Refreshing stats" }), "Refreshing")
            : null
        ),
      Button(h, {
        variant: "outline",
        size: "sm",
        class: "self-end",
        props: { disabled: model.refreshing, focusableWhenDisabled: true },
        onPress: SpinnerOverlayMessage.PressedRefresh()
      }).children("Refresh")
    )
})
