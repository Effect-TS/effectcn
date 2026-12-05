import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { Field } from "#ui/field"
import { Fieldset } from "#ui/fieldset"
import { Input } from "#ui/input"

const fields = [
  { name: "name", label: "Name" },
  { name: "email", label: "Email" }
] as const

const FieldsetDisabledMessage = UiSchema.TaggedEnum({
  UpdatedField: { name: Schema.Literals(["name", "email"]), value: Schema.String },
  PressedEdit: {},
  PressedSave: {}
})

export const FieldsetDisabled = Html.component({
  name: "FieldsetDisabled",
  model: Schema.Struct({ name: Schema.String, email: Schema.String, editing: Schema.Boolean }),
  message: FieldsetDisabledMessage
}).make({
  init: () => ({ name: "Ada Lovelace", email: "ada@example.com", editing: false }),
  update: {
    UpdatedField: ($, { name, value }) => $.evolve({ [name]: value }),
    PressedEdit: ($) => $.evolve({ editing: true }),
    PressedSave: ($) => $.evolve({ editing: false })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      // Each Field inside reads the fieldset, so nothing is passed to it.
      Fieldset(h, {
        props: { disabled: !model.editing },
        view: (fieldset) =>
          fieldset.root(h.fieldset).children(
            fieldset.legend(h.div).children("Profile"),
            fields.map(({ label, name }) =>
              Field(h, {
                key: name,
                view: (field) =>
                  field.root(h.div).children(
                    field.label(h.label).children(label),
                    Input(h, {
                      element: field.control(h.input),
                      props: { value: model[name] },
                      onUpdate: ({ value }) => FieldsetDisabledMessage.UpdatedField({ name, value })
                    }).attr("name", name)
                  )
              })
            )
          )
      }),
      h.div.children(
        model.editing
          ? Button(h, { size: "sm", onPress: FieldsetDisabledMessage.PressedSave() })
            .children("Save")
          : Button(h, { variant: "outline", size: "sm", onPress: FieldsetDisabledMessage.PressedEdit() })
            .children("Edit profile")
      )
    )
})
