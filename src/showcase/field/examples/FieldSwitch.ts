import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Field } from "#ui/field"
import { Switch } from "#ui/switch"

const settings = [
  { name: "mentions", label: "Mentions", description: "Email me when someone mentions me." },
  { name: "digest", label: "Weekly digest", description: "A summary of activity every Monday." }
] as const

const FieldSwitchMessage = UiSchema.TaggedEnum({
  ToggledSwitch: { name: Schema.Literals(["mentions", "digest"]), checked: Schema.Boolean }
})

export const FieldSwitch = Html.component({
  name: "FieldSwitch",
  model: Schema.Struct({ mentions: Schema.Boolean, digest: Schema.Boolean }),
  message: FieldSwitchMessage
}).make({
  init: () => ({ mentions: true, digest: false }),
  update: {
    ToggledSwitch: ($, { checked, name }) => $.evolve({ [name]: checked })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      settings.map(({ description, label, name }) =>
        Field(h, {
          key: name,
          props: { described: true, orientation: "horizontal" },
          view: (field) =>
            field.root(h.div).children(
              field.content(h.div).children(
                field.label(h.label).children(label),
                field.description(h.p).children(description)
              ),
              field.control(Switch(h, {
                props: { checked: model[name], name, disabled: field.disabled },
                onToggle: ({ checked }) => FieldSwitchMessage.ToggledSwitch({ name, checked })
              }))
            )
        })
      )
    )
})
