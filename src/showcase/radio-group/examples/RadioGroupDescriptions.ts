import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { RadioGroup } from "#ui/radio-group"

const RadioGroupDescriptionsMessage = UiSchema.TaggedEnum({ PickedNotify: { value: Schema.String } })

const options = [
  { value: "all", label: "All activity", description: "Every comment, mention and status change." },
  { value: "mentions", label: "Mentions only", description: "Only when someone mentions you by name." },
  { value: "none", label: "Nothing", description: "You can still see activity in the inbox." }
]

export const RadioGroupDescriptions = Html.component({
  name: "RadioGroupDescriptions",
  model: Schema.Struct({ notify: Schema.NullOr(Schema.String) }),
  message: RadioGroupDescriptionsMessage
}).make({
  init: () => ({ notify: "mentions" }),
  update: {
    PickedNotify: ($, { value }) => $.evolve({ notify: value })
  },
  view: (h, model) =>
    RadioGroup(h, {
      props: { value: model.notify, items: options.map(({ value }) => ({ value })) },
      onEmit: { Picked: ({ value }) => RadioGroupDescriptionsMessage.PickedNotify({ value }) },
      view: (radioGroup) =>
        radioGroup.root(h.div).attr("aria-labelledby", "radio-group-notify")
          .children(
            radioGroup.legend(h.div).attr("id", "radio-group-notify").children("Notify me about"),
            options.map(({ description, label, value }) =>
              h.div.class("flex max-w-xs items-start gap-2.5").children(
                radioGroup.radio({ element: h.button, value })
                  .attrs({ id: `radio-group-notify-${value}`, "aria-describedby": `radio-group-notify-${value}-description` })
                  .children(radioGroup.indicator({ element: h.span, value })),
                h.div.class("grid gap-1").children(
                  radioGroup.label(h.label.class("font-medium")).attr("for", `radio-group-notify-${value}`).children(label),
                  h.p
                    .class("text-[13px] text-muted-foreground")
                    .attr("id", `radio-group-notify-${value}-description`)
                    .children(description)
                )
              )
            )
          )
    })
})
