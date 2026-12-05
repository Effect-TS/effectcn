import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Checkbox } from "#ui/checkbox"

const CheckboxBasicMessage = UiSchema.TaggedEnum({ ToggledTerms: { checked: Schema.Boolean } })

export const CheckboxBasic = Html.component({
  name: "CheckboxBasic",
  model: Schema.Struct({ terms: Schema.Boolean }),
  message: CheckboxBasicMessage
}).make({
  init: () => ({ terms: false }),
  update: {
    ToggledTerms: ($, { checked }) => $.evolve({ terms: checked })
  },
  view: (h, model) =>
    Checkbox(h, {
      props: { checked: model.terms },
      onEmit: { Toggled: ({ checked }) => CheckboxBasicMessage.ToggledTerms({ checked }) },
      view: (checkbox) =>
        checkbox.label(h.label).children(
          checkbox.root(h.button).children(checkbox.indicator(h.span)),
          "Accept terms and conditions"
        )
    })
})
