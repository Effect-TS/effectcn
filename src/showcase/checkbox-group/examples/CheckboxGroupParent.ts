import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Checkbox } from "#ui/checkbox"
import { CheckboxGroup } from "#ui/checkbox-group"

const CheckboxGroupParentMessage = UiSchema.TaggedEnum({
  UpdatedPermissions: { value: Schema.Array(Schema.String) }
})

const permissions = [
  { value: "read", label: "Read" },
  { value: "write", label: "Write" },
  { value: "deploy", label: "Deploy" },
  { value: "billing", label: "Manage billing" }
]

export const CheckboxGroupParent = Html.component({
  name: "CheckboxGroupParent",
  model: Schema.Struct({ permissions: Schema.Array(Schema.String) }),
  message: CheckboxGroupParentMessage
}).make({
  init: () => ({ permissions: ["read", "write"] }),
  update: {
    UpdatedPermissions: ($, { value }) => $.evolve({ permissions: value })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-start gap-3.5").children(
      CheckboxGroup(h, {
        props: { value: model.permissions, allValues: permissions.map(({ value }) => value) },
        onEmit: { Updated: ({ value }) => CheckboxGroupParentMessage.UpdatedPermissions({ value }) },
        view: (checkboxGroup) =>
          checkboxGroup.root(h.div).attr("aria-label", "Permissions").children(
            // The parent is mixed while some are ticked. A click ticks all, then none, then brings the mix back.
            checkboxGroup.item(h.label).children(
              Checkbox(h, {
                key: "all",
                props: { parent: true },
                view: (checkbox) =>
                  checkbox.root(h.button).children(checkbox.indicator(h.span))
              }),
              "All permissions"
            ),
            checkboxGroup.members(h.div).children(
              permissions.map(({ label, value }) =>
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
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(`${model.permissions.length} of ${permissions.length} granted`)
    )
})
