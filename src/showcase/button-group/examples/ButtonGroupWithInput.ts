import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { ButtonGroup, ButtonGroupText } from "#ui/button-group"
import { Input } from "#ui/input"

const ButtonGroupWithInputMessage = UiSchema.TaggedEnum({
  UpdatedInviteName: { value: Schema.String },
  PressedInvite: {}
})

export const ButtonGroupWithInput = Html.component({
  name: "ButtonGroupWithInput",
  model: Schema.Struct({ name: Schema.String, invited: Schema.Array(Schema.String) }),
  message: ButtonGroupWithInputMessage
}).make({
  init: () => ({ name: "", invited: ["mira"] }),
  update: {
    UpdatedInviteName: ($, { value }) => $.evolve({ name: value }),
    PressedInvite: ($) => {
      const name = $.model.name.trim()
      return name === "" || $.model.invited.includes(name)
        ? $.model
        : $.evolve({ name: "", invited: (invited) => [...invited, name] })
    }
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-sm flex-col gap-3").children(
      ButtonGroup(h, { label: "Invite", class: "w-full" }).children(
        ButtonGroupText(h).children("@"),
        Input(h, {
          props: { value: model.name },
          onUpdate: ({ value }) => ButtonGroupWithInputMessage.UpdatedInviteName({ value }),
          class: "flex-1"
        })
          .attrs({ "aria-label": "Username", placeholder: "username", autocomplete: "off" })
          .on("keydown", (event) => event.key === "Enter" ? ButtonGroupWithInputMessage.PressedInvite() : undefined),
        Button(h, {
          variant: "outline",
          props: { disabled: model.name.trim() === "" },
          onPress: ButtonGroupWithInputMessage.PressedInvite()
        }).children("Invite")
      ),
      h.p.class("text-xs text-muted-foreground").attr("role", "status").children(
        `Invited: ${model.invited.map((name) => `@${name}`).join(", ")}`
      )
    )
})
