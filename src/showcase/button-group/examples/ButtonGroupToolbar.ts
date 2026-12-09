import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { ButtonGroup } from "#ui/button-group"

const Mark = Schema.Literals(["bold", "italic", "underline"])
const Align = Schema.Literals(["left", "center", "right"])

const ButtonGroupToolbarMessage = UiSchema.TaggedEnum({
  ToggledMark: { mark: Mark },
  PickedAlignment: { align: Align },
  PressedUndo: {},
  PressedRedo: {}
})

const marks = [
  { mark: "bold", label: "Bold", d: "M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z" },
  { mark: "italic", label: "Italic", d: "M14 5h-4M14 19h-4M14 5l-4 14" },
  { mark: "underline", label: "Underline", d: "M7 5v6a5 5 0 0 0 10 0V5M6 20h12" }
] as const

const aligns = [
  { align: "left", label: "Align left", d: "M4 6h16M4 12h10M4 18h14" },
  { align: "center", label: "Align center", d: "M4 6h16M7 12h10M5 18h14" },
  { align: "right", label: "Align right", d: "M4 6h16M10 12h10M6 18h14" }
] as const

const alignClass = { left: "text-left", center: "text-center", right: "text-right" } as const

export const ButtonGroupToolbar = Html.component({
  name: "ButtonGroupToolbar",
  model: Schema.Struct({ marks: Schema.Array(Mark), align: Align, edits: Schema.Number }),
  message: ButtonGroupToolbarMessage
}).make({
  init: () => ({ marks: ["bold"], align: "left" as const, edits: 2 }),
  update: {
    ToggledMark: ($, { mark }) =>
      $.evolve({ marks: (marks) => marks.includes(mark) ? marks.filter((other) => other !== mark) : [...marks, mark] }),
    PickedAlignment: ($, { align }) => $.evolve({ align }),
    PressedUndo: ($) => $.evolve({ edits: (edits) => Math.max(0, edits - 1) }),
    PressedRedo: ($) => $.evolve({ edits: (edits) => edits + 1 })
  },
  view: (h, model) => {
    const icon = (d: string) =>
      h.el("svg")
        .attrs({
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2",
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          "aria-hidden": "true"
        })
        .children(h.el("path").attr("d", d))
    const pressed = "aria-pressed:bg-accent aria-pressed:text-foreground"

    return h.div.class("flex w-full max-w-md flex-col gap-3").children(
      h.div.class("flex flex-wrap items-center gap-2").children(
        ButtonGroup(h, { label: "History" }).children(
          Button(h, {
            variant: "outline",
            size: "icon-sm",
            props: { disabled: model.edits === 0 },
            onPress: ButtonGroupToolbarMessage.PressedUndo()
          }).key("undo").attr("aria-label", "Undo").children(icon("M9 14L4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3")),
          Button(h, { variant: "outline", size: "icon-sm", onPress: ButtonGroupToolbarMessage.PressedRedo() })
            .key("redo")
            .attr("aria-label", "Redo")
            .children(icon("M15 14l5-5-5-5M20 9H9a5 5 0 0 0 0 10h3"))
        ),
        ButtonGroup(h, { label: "Text style" }).children(
          marks.map(({ d, label, mark }) =>
            Button(h, {
              variant: "outline",
              size: "icon-sm",
              class: pressed,
              onPress: ButtonGroupToolbarMessage.ToggledMark({ mark })
            })
              .key(mark)
              .attrs({ "aria-label": label, "aria-pressed": model.marks.includes(mark) ? "true" : "false" })
              .children(icon(d))
          )
        ),
        ButtonGroup(h, { label: "Alignment" }).children(
          aligns.map(({ align, d, label }) =>
            Button(h, {
              variant: "outline",
              size: "icon-sm",
              class: pressed,
              onPress: ButtonGroupToolbarMessage.PickedAlignment({ align })
            })
              .key(align)
              .attrs({ "aria-label": label, "aria-pressed": model.align === align ? "true" : "false" })
              .children(icon(d))
          )
        )
      ),
      h.p
        .class(
          "m-0 rounded-md border p-3 text-[13px]",
          alignClass[model.align],
          model.marks.includes("bold") && "font-semibold",
          model.marks.includes("italic") && "italic",
          model.marks.includes("underline") && "underline underline-offset-4"
        )
        .children("The quick brown fox jumps over the lazy dog."),
      h.p.class("m-0 text-xs text-muted-foreground tabular-nums").children(`${model.edits} edits to undo`)
    )
  }
})
