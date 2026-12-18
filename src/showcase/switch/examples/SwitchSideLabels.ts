import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Switch } from "#ui/switch"

const SwitchSideLabelsMessage = UiSchema.TaggedEnum({ ToggledYearlyBilling: { checked: Schema.Boolean } })

export const SwitchSideLabels = Html.component({
  name: "SwitchSideLabels",
  model: Schema.Struct({ yearly: Schema.Boolean }),
  message: SwitchSideLabelsMessage
}).make({
  init: () => ({ yearly: true }),
  update: {
    ToggledYearlyBilling: ($, { checked }) => $.evolve({ yearly: checked })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      h.div.class("flex items-center gap-3 text-[13px] font-medium").children(
        h.button
          .attrs({ type: "button", "aria-pressed": model.yearly ? "false" : "true" })
          .class("rounded-sm text-muted-foreground transition-colors duration-150 hover:text-foreground aria-pressed:text-foreground")
          .on("click", SwitchSideLabelsMessage.ToggledYearlyBilling({ checked: false }))
          .children("Monthly"),
        Switch(h, {
          size: "lg",
          props: { checked: model.yearly },
          onToggle: ({ checked }) => SwitchSideLabelsMessage.ToggledYearlyBilling({ checked })
        }).attr("aria-label", "Yearly billing"),
        h.button
          .attrs({ type: "button", "aria-pressed": model.yearly ? "true" : "false" })
          .class(
            "inline-flex items-center gap-1.5 rounded-sm text-muted-foreground transition-colors duration-150 " +
              "hover:text-foreground aria-pressed:text-foreground"
          )
          .on("click", SwitchSideLabelsMessage.ToggledYearlyBilling({ checked: true }))
          .children(
            "Yearly",
            h.span.class("rounded-xs bg-brand-soft px-1.5 py-px text-[11px] text-brand-soft-foreground").children("−20%")
          )
      ),
      h.p.class("m-0 text-sm tabular-nums").children(
        h.span.class("text-2xl font-semibold").children(model.yearly ? "$16" : "$20"),
        h.span.class("text-muted-foreground").children(model.yearly ? " / month, billed yearly" : " / month")
      )
    )
})
