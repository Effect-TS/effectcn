import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { ButtonGroup } from "#ui/button-group"

const ButtonGroupDirectionsMessage = UiSchema.TaggedEnum({
  PressedZoomIn: {},
  PressedZoomOut: {},
  PressedResetZoom: {}
})

export const ButtonGroupDirections = Html.component({
  name: "ButtonGroupDirections",
  model: Schema.Struct({ zoom: Schema.Number }),
  message: ButtonGroupDirectionsMessage
}).make({
  init: () => ({ zoom: 100 }),
  update: {
    PressedZoomIn: ($) => $.evolve({ zoom: (zoom) => Math.min(200, zoom + 25) }),
    PressedZoomOut: ($) => $.evolve({ zoom: (zoom) => Math.max(25, zoom - 25) }),
    PressedResetZoom: ($) => $.evolve({ zoom: 100 })
  },
  view: (h, model) => {
    const icon = (d: string) =>
      h.el("svg")
        .attrs({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "aria-hidden": "true" })
        .children(h.el("path").attr("d", d))

    return h.div.class("flex items-center gap-8").children(
      ButtonGroup(h, { orientation: "vertical", label: "Zoom" }).children(
        Button(h, {
          variant: "outline",
          size: "icon",
          props: { disabled: model.zoom === 200 },
          onPress: ButtonGroupDirectionsMessage.PressedZoomIn()
        }).key("in").attr("aria-label", "Zoom in").children(icon("M12 5v14M5 12h14")),
        Button(h, {
          variant: "outline",
          size: "icon",
          props: { disabled: model.zoom === 25 },
          onPress: ButtonGroupDirectionsMessage.PressedZoomOut()
        }).key("out").attr("aria-label", "Zoom out").children(icon("M5 12h14"))
      ),
      ButtonGroup(h, { label: "Zoom level" }).children(
        Button(h, {
          variant: "outline",
          props: { disabled: model.zoom === 25 },
          onPress: ButtonGroupDirectionsMessage.PressedZoomOut()
        }).key("out").attr("aria-label", "Zoom out").children(icon("M5 12h14")),
        Button(h, { variant: "outline", class: "w-16 tabular-nums", onPress: ButtonGroupDirectionsMessage.PressedResetZoom() })
          .key("reset")
          .attr("aria-label", "Reset zoom")
          .children(`${model.zoom}%`),
        Button(h, {
          variant: "outline",
          props: { disabled: model.zoom === 200 },
          onPress: ButtonGroupDirectionsMessage.PressedZoomIn()
        }).key("in").attr("aria-label", "Zoom in").children(icon("M12 5v14M5 12h14"))
      )
    )
  }
})
