import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Field } from "#ui/field"
import { Fieldset } from "#ui/fieldset"
import { Input } from "#ui/input"

const fields = [
  { name: "company", label: "Company", placeholder: "Effectful Technologies" },
  { name: "taxId", label: "Tax ID", placeholder: "IT 0123456789" }
] as const

const FieldsetBasicMessage = UiSchema.TaggedEnum({
  UpdatedField: { name: Schema.Literals(["company", "taxId"]), value: Schema.String }
})

export const FieldsetBasic = Html.component({
  name: "FieldsetBasic",
  model: Schema.Struct({ company: Schema.String, taxId: Schema.String }),
  message: FieldsetBasicMessage
}).make({
  init: () => ({ company: "", taxId: "" }),
  update: {
    UpdatedField: ($, { name, value }) => $.evolve({ [name]: value })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      Fieldset(h, {
        view: (fieldset) =>
          fieldset.root(h.fieldset).children(
            fieldset.legend(h.div).children("Billing details"),
            fields.map(({ label, name, placeholder }) =>
              Field(h, {
                key: name,
                view: (field) =>
                  field.root(h.div).children(
                    field.label(h.label).children(label),
                    Input(h, {
                      element: field.control(h.input),
                      props: { value: model[name] },
                      onUpdate: ({ value }) => FieldsetBasicMessage.UpdatedField({ name, value })
                    }).attrs({ name, placeholder })
                  )
              })
            )
          )
      })
    )
})
