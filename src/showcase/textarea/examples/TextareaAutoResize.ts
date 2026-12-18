import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { Textarea } from "#ui/textarea"

const TextareaAutoResizeMessage = UiSchema.TaggedEnum({
  UpdatedReply: { value: Schema.String },
  PressedSend: {}
})

export const TextareaAutoResize = Html.component({
  name: "TextareaAutoResize",
  model: Schema.Struct({ reply: Schema.String, sent: Schema.Array(Schema.String) }),
  message: TextareaAutoResizeMessage
}).make({
  init: () => ({ reply: "", sent: [] }),
  update: {
    UpdatedReply: ($, { value }) => $.evolve({ reply: () => value }),
    PressedSend: ($) =>
      $.model.reply.trim() === "" ? $.model : $.evolve({ reply: () => "", sent: (sent) => [...sent, $.model.reply.trim()] })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-sm flex-col gap-3").children(
      model.sent.length === 0
        ? null
        : h.ul.class("flex flex-col items-end gap-1.5").children(
          ...model.sent.map((text, index) =>
            h.li.key(String(index)).class("max-w-[85%] rounded-lg bg-brand-soft px-3 py-1.5 text-[13px] whitespace-pre-wrap text-brand-soft-foreground").children(text)
          )
        ),
      h.div.class("flex items-end gap-2").children(
        Textarea(h, { autoResize: true, class: "min-h-8.5 max-h-40" })
          .attrs({ rows: "1", placeholder: "Write a reply. It grows as you type.", "aria-label": "Reply" })
          .value(model.reply)
          .on("input", ({ value }) => TextareaAutoResizeMessage.UpdatedReply({ value })),
        Button(h, {
          props: { disabled: model.reply.trim() === "" },
          onPress: TextareaAutoResizeMessage.PressedSend()
        }).children("Send")
      )
    )
})
