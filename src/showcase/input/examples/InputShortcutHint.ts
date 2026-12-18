import { Command, UiSchema } from "effect/ui"
import { Html, HtmlCommand, HtmlSubscription } from "effect/ui/html"
import { Schema } from "effect"
import { Input, InputGroup, InputIcon } from "#ui/input"
import { Kbd } from "#ui/kbd"

const InputShortcutHintMessage = UiSchema.TaggedEnum({
  UpdatedQuery: { value: Schema.String },
  PressedSlash: {},
  FocusedSearch: {},
  BlurredSearch: {}
})

const ShortcutSearch = Html.ref("InputShortcutHintSearch", "input")

export const InputShortcutHint = Html.component({
  name: "InputShortcutHint",
  model: Schema.Struct({ query: Schema.String, focused: Schema.Boolean }),
  message: InputShortcutHintMessage
}).make({
  init: () => ({ query: "", focused: false }),
  update: {
    UpdatedQuery: ($, { value }) => $.evolve({ query: value }),
    PressedSlash: ($) => $.run(HtmlCommand.Focus.make({ ref: ShortcutSearch }).pipe(Command.asNoop)),
    FocusedSearch: ($) => $.evolve({ focused: true }),
    BlurredSearch: ($) => $.evolve({ focused: false })
  },
  subscriptions: () => [
    HtmlSubscription.keySequences([{ key: "/", message: InputShortcutHintMessage.PressedSlash() }])
  ],
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-2").children(
      InputGroup(h).children(
        InputIcon(h).children(
          h.svg
            .attrs({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2" })
            .children(
              h.circle.attrs({ cx: "11", cy: "11", r: "7" }),
              h.path.attrs({ d: "m20 20-3.5-3.5", "stroke-linecap": "round" })
            )
        ),
        Input(h, {
          props: { value: model.query },
          onUpdate: ({ value }) => InputShortcutHintMessage.UpdatedQuery({ value })
        })
          .ref(ShortcutSearch)
          .attrs({ placeholder: "Search the docs", "aria-label": "Search the docs", "aria-keyshortcuts": "/" })
          .on("focus", InputShortcutHintMessage.FocusedSearch())
          .on("blur", InputShortcutHintMessage.BlurredSearch()),
        model.focused || model.query !== ""
          ? null
          : Kbd(h, { class: "mr-2 shrink-0" }).attr("aria-hidden", "true").children("/")
      ),
      h.p.class("m-0 px-1 text-xs text-muted-foreground").children(
        model.focused ? "Esc or Tab to leave the field." : "Press / anywhere on the page to jump here."
      )
    )
})
