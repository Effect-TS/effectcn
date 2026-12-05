import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Select } from "#ui/select"

const channels = [
  { value: "email", label: "Email" },
  { value: "push", label: "Push" },
  { value: "sms", label: "SMS" },
  { value: "slack", label: "Slack" },
  { value: "webhook", label: "Webhook" }
]

const SelectMultipleMessage = UiSchema.TaggedEnum({
  RequestedOpenChannels: {},
  RequestedCloseChannels: {},
  PickedChannels: { channels: Schema.Array(Schema.String) }
})

export const SelectMultiple = Html.component({
  name: "SelectMultiple",
  model: Schema.Struct({ open: Schema.Boolean, channels: Schema.Array(Schema.String) }),
  message: SelectMultipleMessage
}).make({
  init: () => ({ open: false, channels: ["email", "slack"] }),
  update: {
    RequestedOpenChannels: ($) => $.evolve({ open: true }),
    RequestedCloseChannels: ($) => $.evolve({ open: false }),
    PickedChannels: ($, { channels }) => $.evolve({ channels })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-start gap-3.5").children(
      // With `multiple`, a pick toggles the item and leaves the popup open.
      Select(h, {
        props: {
          open: model.open,
          value: model.channels,
          items: channels,
          multiple: true,
          placeholder: "No channels",
          alignItemWithTrigger: false,
          align: "start",
          sideOffset: 6
        },
        onEmit: {
          RequestedOpen: () => SelectMultipleMessage.RequestedOpenChannels(),
          RequestedClose: () => SelectMultipleMessage.RequestedCloseChannels(),
          Picked: ({ value }) =>
            SelectMultipleMessage.PickedChannels({ channels: Array.isArray(value) ? value : [] }),
          Settled: () => undefined
        },
        view: (select) =>
          h.div.class("flex w-60 flex-col").children(
            select.label(h.div).children("Notify me by"),
            select.trigger(h.button.class("w-full")).children(
              select.value(h.span),
              select.icon(h.span)
            ),
            select.positioner(h.div).children(
              select.popup(h.div).children(
                channels.map(({ label, value }) =>
                  select.item({ element: h.div, value }).children(
                    select.itemCheckbox(h.span),
                    select.itemText(h.div).children(label)
                  )
                )
              )
            )
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(`${model.channels.length} of ${channels.length} channels on`)
    )
})
