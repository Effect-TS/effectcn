import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Checkbox } from "#ui/checkbox"
import { CheckboxGroup } from "#ui/checkbox-group"

const CheckboxGroupBasicMessage = UiSchema.TaggedEnum({
  UpdatedChannels: { value: Schema.Array(Schema.String) }
})

const channels = [
  { value: "email", label: "Email" },
  { value: "sms", label: "Text message" },
  { value: "push", label: "Push notification" }
]

export const CheckboxGroupBasic = Html.component({
  name: "CheckboxGroupBasic",
  model: Schema.Struct({ channels: Schema.Array(Schema.String) }),
  message: CheckboxGroupBasicMessage
}).make({
  init: () => ({ channels: ["email"] }),
  update: {
    UpdatedChannels: ($, { value }) => $.evolve({ channels: value })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-start gap-3.5").children(
      CheckboxGroup(h, {
        props: { value: model.channels },
        onEmit: { Updated: ({ value }) => CheckboxGroupBasicMessage.UpdatedChannels({ value }) },
        view: (checkboxGroup) =>
          checkboxGroup.root(h.div).attr("aria-labelledby", "checkbox-group-channels")
            .children(
              checkboxGroup.legend(h.div).attr("id", "checkbox-group-channels").children(
                "Notify me by"
              ),
              // A checkbox with a `value` is a member: the group ticks it, so it takes no `checked`.
              channels.map(({ label, value }) =>
                checkboxGroup.item(h.label).children(
                  Checkbox(h, {
                    key: value,
                    props: { value },
                    view: (checkbox) =>
                      checkbox.root(h.button).children(checkbox.indicator(h.span))
                  }),
                  label
                )
              )
            )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(
        model.channels.length === 0 ? "No channel picked" : `Picked ${model.channels.join(", ")}`
      )
    )
})
