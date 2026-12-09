import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Combobox } from "effect/ui/kit"
import { Schema } from "effect"
import {
  ComboboxChip,
  ComboboxChipRemove,
  ComboboxChips,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxLabel,
  ComboboxList,
  ComboboxPopup,
  ComboboxPositioner
} from "#ui/combobox"

const Tag = Schema.Struct({ value: Schema.String, label: Schema.String })

const create = "create"

const ComboboxCreatableTagsMessage = UiSchema.TaggedEnum({
  RequestedOpenTags: {},
  RequestedCloseTags: {},
  PickedTags: { tags: Schema.Array(Schema.String) },
  RequestedInputValueTags: { text: Schema.String }
})

const slugOf = (label: string) => `tag-${label.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-")}`

export const ComboboxCreatableTags = Html.component({
  name: "ComboboxCreatableTags",
  model: Schema.Struct({
    open: Schema.Boolean,
    options: Schema.Array(Tag),
    tags: Schema.Array(Schema.String),
    text: Schema.String
  }),
  message: ComboboxCreatableTagsMessage
}).make({
  init: () => ({
    open: false,
    options: [
      { value: "tag-recipes", label: "recipes" },
      { value: "tag-travel", label: "travel" },
      { value: "tag-reading", label: "reading" },
      { value: "tag-ideas", label: "ideas" }
    ],
    tags: ["tag-ideas"],
    text: ""
  }),
  update: {
    RequestedOpenTags: ($) => $.evolve({ open: true }),
    RequestedCloseTags: ($) => $.evolve({ open: false }),
    PickedTags: ($, { tags }) => {
      if (!tags.includes(create)) return $.evolve({ tags })
      const label = $.model.text.trim().toLowerCase()
      const value = slugOf(label)
      return $.evolve({
        options: (options) => options.some((other) => other.value === value) ? options : [...options, { value, label }],
        tags: [...tags.filter((tag) => tag !== create && tag !== value), value],
        text: ""
      })
    },
    RequestedInputValueTags: ($, { text }) => $.evolve({ text })
  },
  view: (h, model) => {
    const typed = model.text.trim().toLowerCase()
    const exists = model.options.some(({ label }) => label === typed)
    const items = typed === "" || exists ? model.options : [...model.options, { value: create, label: typed }]
    return Combobox(h, {
      props: {
        open: model.open,
        value: model.tags,
        inputValue: model.text,
        items,
        multiple: true,
        autoHighlight: true,
        sideOffset: 6
      },
      onEmit: {
        RequestedOpen: () => ComboboxCreatableTagsMessage.RequestedOpenTags(),
        RequestedClose: () => ComboboxCreatableTagsMessage.RequestedCloseTags(),
        Picked: ({ value }) => ComboboxCreatableTagsMessage.PickedTags({ tags: Array.isArray(value) ? value : [] }),
        RequestedInputValue: ({ inputValue }) => ComboboxCreatableTagsMessage.RequestedInputValueTags({ text: inputValue }),
        Highlighted: () => undefined,
        Settled: () => undefined
      },
      view: (combobox) =>
        h.div.class("flex flex-col").children(
          ComboboxLabel(h, combobox).children("Tags"),
          ComboboxInputGroup(h, combobox, { class: "w-72" }).children(
            ComboboxChips(h, combobox).children(
              combobox.selectedItems.map(({ label, value }) =>
                ComboboxChip(h, combobox, { value }).children(
                  `#${label}`,
                  ComboboxChipRemove(h, combobox, { value, label: `Remove ${label}` })
                )
              ),
              ComboboxInput(h, combobox).attr("placeholder", model.tags.length === 0 ? "Add tags" : undefined)
            )
          ),
          ComboboxPositioner(h, combobox).children(
            ComboboxPopup(h, combobox).children(
              ComboboxList(h, combobox).children(
                combobox.items.map(({ label, value }) =>
                  value === create
                    ? ComboboxItem(h, combobox, { value, class: "justify-start gap-1.5 text-muted-foreground data-[highlighted]:text-foreground" })
                      .children(
                        h.svg
                          .class("size-3.5 shrink-0")
                          .attrs({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "aria-hidden": "true" })
                          .children(h.path.attr("d", "M12 5v14M5 12h14")),
                        "Create tag ",
                        h.span.class("font-medium text-foreground").children(`#${label}`)
                      )
                    : ComboboxItem(h, combobox, { value }).children(`#${label}`, ComboboxItemIndicator(h, combobox, { value }))
                )
              )
            )
          ),
          h.p.class("mt-2 mb-0 text-xs text-muted-foreground").children("Type a new tag and press Enter to create it.")
        )
    })
  }
})
