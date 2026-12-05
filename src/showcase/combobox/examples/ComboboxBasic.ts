import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Combobox } from "#ui/combobox"

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "sveltekit", label: "SvelteKit" },
  { value: "nuxt", label: "Nuxt" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
  { value: "solidstart", label: "SolidStart" }
]

const ComboboxBasicMessage = UiSchema.TaggedEnum({
  RequestedOpenFramework: {},
  RequestedCloseFramework: {},
  PickedFramework: { framework: Schema.NullOr(Schema.String) },
  RequestedInputValueFramework: { text: Schema.String }
})

export const ComboboxBasic = Html.component({
  name: "ComboboxBasic",
  model: Schema.Struct({
    open: Schema.Boolean,
    framework: Schema.NullOr(Schema.String),
    text: Schema.String
  }),
  message: ComboboxBasicMessage
}).make({
  init: () => ({ open: false, framework: null, text: "" }),
  update: {
    RequestedOpenFramework: ($) => $.evolve({ open: true }),
    RequestedCloseFramework: ($) => $.evolve({ open: false }),
    PickedFramework: ($, { framework }) => $.evolve({ framework }),
    RequestedInputValueFramework: ($, { text }) => $.evolve({ text })
  },
  view: (h, model) =>
    Combobox(h, {
      props: {
        open: model.open,
        value: model.framework,
        inputValue: model.text,
        items: frameworks,
        autoHighlight: true,
        sideOffset: 6
      },
      onEmit: {
        RequestedOpen: () => ComboboxBasicMessage.RequestedOpenFramework(),
        RequestedClose: () => ComboboxBasicMessage.RequestedCloseFramework(),
        Picked: ({ value }) =>
          ComboboxBasicMessage.PickedFramework({ framework: typeof value === "string" ? value : null }),
        RequestedInputValue: ({ inputValue }) =>
          ComboboxBasicMessage.RequestedInputValueFramework({ text: inputValue }),
        Highlighted: () => undefined,
        Settled: () => undefined
      },
      view: (combobox) =>
        h.div.children(
          combobox.inputGroup(h.div).children(
            combobox.input(h.input).attrs({ placeholder: "Select a framework", "aria-label": "Framework" }),
            combobox.clear({ element: h.button }),
            combobox.trigger(h.button).children(combobox.icon(h.span))
          ),
          combobox.positioner(h.div).children(
            combobox.popup(h.div).children(
              combobox.empty(h.div).children("No framework found."),
              combobox.list(h.div).children(
                combobox.items.map(({ label, value }) =>
                  combobox.item({ element: h.div, value }).children(
                    label,
                    combobox.itemIndicator({ element: h.span, value })
                  )
                )
              )
            )
          )
        )
    })
})
