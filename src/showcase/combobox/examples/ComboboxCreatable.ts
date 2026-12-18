import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Combobox } from "effect/ui/kit"
import { Schema } from "effect"
import {
  ComboboxClear,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxLabel,
  ComboboxList,
  ComboboxPopup,
  ComboboxPositioner,
  ComboboxTrigger
} from "#ui/combobox"

const Project = Schema.Struct({ value: Schema.String, label: Schema.String })

const create = "create"

const ComboboxCreatableMessage = UiSchema.TaggedEnum({
  RequestedOpenProject: {},
  RequestedCloseProject: {},
  PickedProject: { project: Schema.NullOr(Schema.String) },
  RequestedInputValueProject: { text: Schema.String }
})

const slugOf = (label: string) => `project-${label.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-")}`

export const ComboboxCreatable = Html.component({
  name: "ComboboxCreatable",
  model: Schema.Struct({
    open: Schema.Boolean,
    projects: Schema.Array(Project),
    project: Schema.NullOr(Schema.String),
    text: Schema.String
  }),
  message: ComboboxCreatableMessage
}).make({
  init: () => ({
    open: false,
    projects: [
      { value: "project-website", label: "Website" },
      { value: "project-mobile-app", label: "Mobile app" },
      { value: "project-onboarding", label: "Onboarding" }
    ],
    project: null,
    text: ""
  }),
  update: {
    RequestedOpenProject: ($) => $.evolve({ open: true }),
    RequestedCloseProject: ($) => $.evolve({ open: false }),
    PickedProject: ($, { project }) => {
      if (project !== create) return $.evolve({ project })
      const label = $.model.text.trim()
      const value = slugOf(label)
      return $.evolve({
        projects: (projects) => projects.some((other) => other.value === value) ? projects : [...projects, { value, label }],
        project: value,
        text: label
      })
    },
    RequestedInputValueProject: ($, { text }) => $.evolve({ text })
  },
  view: (h, model) => {
    const typed = model.text.trim()
    const exists = model.projects.some(({ label }) => label.toLowerCase() === typed.toLowerCase())
    // The create option's label is the typed text, so the filter always keeps it.
    const items = typed === "" || exists ? model.projects : [...model.projects, { value: create, label: typed }]
    return Combobox(h, {
      props: {
        open: model.open,
        value: model.project,
        inputValue: model.text,
        items,
        autoHighlight: true,
        sideOffset: 6
      },
      onEmit: {
        RequestedOpen: () => ComboboxCreatableMessage.RequestedOpenProject(),
        RequestedClose: () => ComboboxCreatableMessage.RequestedCloseProject(),
        Picked: ({ value }) =>
          ComboboxCreatableMessage.PickedProject({ project: typeof value === "string" ? value : null }),
        RequestedInputValue: ({ inputValue }) => ComboboxCreatableMessage.RequestedInputValueProject({ text: inputValue }),
        Highlighted: () => undefined,
        Settled: () => undefined
      },
      view: (combobox) =>
        h.div.class("flex flex-col").children(
          ComboboxLabel(h, combobox).children("Project"),
          ComboboxInputGroup(h, combobox).children(
            ComboboxInput(h, combobox).attr("placeholder", "Pick or create a project"),
            ComboboxClear(h, combobox),
            ComboboxTrigger(h, combobox)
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
                        "Create ",
                        h.span.class("font-medium text-foreground").children(`“${label}”`)
                      )
                    : ComboboxItem(h, combobox, { value }).children(label, ComboboxItemIndicator(h, combobox, { value }))
                )
              )
            )
          ),
          h.p.class("mt-2 mb-0 text-xs text-muted-foreground").children(`${model.projects.length} projects`)
        )
    })
  }
})
