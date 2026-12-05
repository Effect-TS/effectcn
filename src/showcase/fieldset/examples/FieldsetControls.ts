import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Fieldset } from "#ui/fieldset"
import { NumberField } from "#ui/number-field"
import { Slider } from "#ui/slider"

const FieldsetControlsMessage = UiSchema.TaggedEnum({
  ToggledOverride: { checked: Schema.Boolean },
  MovedSlider: { value: Schema.Number },
  UpdatedNumberField: { value: Schema.NullOr(Schema.Number) }
})

export const FieldsetControls = Html.component({
  name: "FieldsetControls",
  model: Schema.Struct({
    override: Schema.Boolean,
    volume: Schema.Number,
    speed: Schema.NullOr(Schema.Number)
  }),
  message: FieldsetControlsMessage
}).make({
  init: () => ({ override: false, volume: 60, speed: 1 }),
  update: {
    ToggledOverride: ($, { checked }) => $.evolve({ override: checked }),
    MovedSlider: ($, { value }) => $.evolve({ volume: value }),
    UpdatedNumberField: ($, { value }) => $.evolve({ speed: value })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      h.label.class("flex items-center gap-2 text-[13px]").children(
        h.input.class("size-3.5 accent-brand").attr("type", "checkbox").checked(model.override)
          .on("change", ({ checked }) => FieldsetControlsMessage.ToggledOverride({ checked })),
        "Override the workspace defaults"
      ),
      Fieldset(h, {
        props: { disabled: !model.override, variant: "card" },
        view: (fieldset) =>
          fieldset.root(h.fieldset).children(
            fieldset.legend(h.div).children("Playback"),
            // A control with no Field around it is disabled by the browser alone,
            // so its own parts take `disabled: fieldset.disabled`.
            Slider(h, {
              props: { value: model.volume, disabled: fieldset.disabled },
              onEmit: {
                Moved: ({ value }) =>
                  typeof value === "number" ? FieldsetControlsMessage.MovedSlider({ value }) : undefined,
                Committed: () => undefined
              },
              view: (slider) =>
                slider.root(h.div).children(
                  slider.header(h.div)
                    .children(
                      slider.label(h.label).attr("for", "fieldset-volume").children("Volume"),
                      slider.value(h.output).children(`${model.volume}%`)
                    ),
                  slider.control(h.div).children(
                    slider.track(h.div).children(
                      slider.indicator(h.div),
                      slider.thumb({
                        element: h.div,
                        input: h.input.attrs({ id: "fieldset-volume", name: "volume" })
                      })
                    )
                  )
                )
            }),
            NumberField(h, {
              props: {
                value: model.speed,
                min: 0.25,
                max: 3,
                step: 0.25,
                name: "speed",
                locale: "en-US",
                disabled: fieldset.disabled
              },
              onEmit: {
                Updated: ({ value }) => FieldsetControlsMessage.UpdatedNumberField({ value }),
                Committed: () => undefined
              },
              view: (numberField) =>
                numberField.root(h.div).children(
                  numberField.label(h.label).attr("for", "fieldset-speed").children("Speed"),
                  numberField.group(h.div).children(
                    numberField.decrement({ element: h.button }),
                    numberField.input(h.input.attr("id", "fieldset-speed")),
                    numberField.increment({ element: h.button })
                  )
                )
            })
          )
      })
    )
})
