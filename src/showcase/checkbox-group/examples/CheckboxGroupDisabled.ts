import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Checkbox } from "#ui/checkbox"
import { CheckboxGroup } from "#ui/checkbox-group"

const CheckboxGroupDisabledMessage = UiSchema.TaggedEnum({
  UpdatedSections: { value: Schema.Array(Schema.String) },
  UpdatedExports: { value: Schema.Array(Schema.String) }
})

const sections = [
  { value: "summary", label: "Summary", locked: true },
  { value: "charts", label: "Charts", locked: false },
  { value: "appendix", label: "Appendix", locked: false }
]

const formats = ["PDF", "CSV", "JSON"]

export const CheckboxGroupDisabled = Html.component({
  name: "CheckboxGroupDisabled",
  model: Schema.Struct({ sections: Schema.Array(Schema.String), formats: Schema.Array(Schema.String) }),
  message: CheckboxGroupDisabledMessage
}).make({
  init: () => ({ sections: ["summary", "charts"], formats: ["PDF"] }),
  update: {
    UpdatedSections: ($, { value }) => $.evolve({ sections: value }),
    UpdatedExports: ($, { value }) => $.evolve({ formats: value })
  },
  view: (h, model) =>
    h.div.class("grid grid-cols-2 items-start gap-12").children(
      // A disabled member keeps its state when the parent ticks or unticks the rest.
      CheckboxGroup(h, {
        key: "sections",
        props: { value: model.sections, allValues: sections.map(({ value }) => value) },
        onEmit: { Updated: ({ value }) => CheckboxGroupDisabledMessage.UpdatedSections({ value }) },
        view: (checkboxGroup) =>
          checkboxGroup.root(h.div).attr("aria-label", "Report sections").children(
            checkboxGroup.item(h.label).children(
              Checkbox(h, {
                key: "all-sections",
                props: { parent: true },
                view: (checkbox) =>
                  checkbox.root(h.button).children(checkbox.indicator(h.span))
              }),
              "Report sections"
            ),
            checkboxGroup.members(h.div).children(
              sections.map(({ label, locked, value }) =>
                checkboxGroup.item(h.label).children(
                  Checkbox(h, {
                    key: value,
                    props: { value, disabled: locked },
                    view: (checkbox) =>
                      checkbox.root(h.button).children(checkbox.indicator(h.span))
                  }),
                  locked ? `${label} (always included)` : label
                )
              )
            )
          )
      }),
      CheckboxGroup(h, {
        key: "formats",
        props: { value: model.formats, disabled: true },
        onEmit: { Updated: ({ value }) => CheckboxGroupDisabledMessage.UpdatedExports({ value }) },
        view: (checkboxGroup) =>
          checkboxGroup.root(h.div).attr("aria-labelledby", "checkbox-group-formats")
            .children(
              checkboxGroup.legend(h.div).attr("id", "checkbox-group-formats").children(
                "Export formats (disabled group)"
              ),
              formats.map((format) =>
                checkboxGroup.item(h.label).children(
                  Checkbox(h, {
                    key: format,
                    props: { value: format },
                    view: (checkbox) =>
                      checkbox.root(h.button).children(checkbox.indicator(h.span))
                  }),
                  format
                )
              )
            )
      })
    )
})
