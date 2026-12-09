import { Command, UiSchema } from "effect/ui"
import { Html, HtmlCommand } from "effect/ui/html"
import { Schema } from "effect"
import { Input, InputAction, InputGroup, InputIcon } from "#ui/input"

const InputClearableMessage = UiSchema.TaggedEnum({ UpdatedQuery: { value: Schema.String }, ClickedClear: {} })

const ClearableSearch = Html.ref("InputClearableSearch", "input")

const people = ["Ava Lindqvist", "Noah Brennan", "Mila Okafor", "Elias Novak", "Iris Takahashi", "Leo Marchetti"]

export const InputClearable = Html.component({
  name: "InputClearable",
  model: Schema.Struct({ query: Schema.String }),
  message: InputClearableMessage
}).make({
  init: () => ({ query: "no" }),
  update: {
    UpdatedQuery: ($, { value }) => $.evolve({ query: value }),
    ClickedClear: ($) => $.evolve({ query: "" }).run(HtmlCommand.Focus.make({ ref: ClearableSearch }).pipe(Command.asNoop))
  },
  view: (h, model) => {
    const matches = people.filter((name) => name.toLowerCase().includes(model.query.trim().toLowerCase()))
    return h.div.class("flex w-full max-w-90 flex-col gap-2").children(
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
          onUpdate: ({ value }) => InputClearableMessage.UpdatedQuery({ value })
        })
          .ref(ClearableSearch)
          .class("[&::-webkit-search-cancel-button]:appearance-none")
          .attrs({ type: "search", placeholder: "Search people", "aria-label": "Search people" })
          .on("keydown", ({ key }) => key === "Escape" && model.query !== "" ? InputClearableMessage.ClickedClear() : undefined),
        model.query === ""
          ? null
          : InputAction(h)
            .attr("aria-label", "Clear search")
            .on("click", InputClearableMessage.ClickedClear())
            .children(
              h.svg
                .attrs({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round" })
                .children(h.path.attr("d", "M18 6 6 18M6 6l12 12"))
            )
      ),
      h.p.class("m-0 px-1 text-xs text-muted-foreground").attr("aria-live", "polite").children(
        model.query === "" ? `${people.length} people` : matches.length === 0 ? "No one matches" : matches.join(", ")
      )
    )
  }
})
