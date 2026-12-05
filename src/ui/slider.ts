import type { Component, View } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Slider as KitSlider, SliderEvents, SliderProps } from "@effect/ui-kit"
import { Schema } from "effect"
import { layout, styled } from "#lib/cn"

const header = layout("flex items-baseline justify-between gap-3 data-[disabled]:opacity-50")

/**
 * The kit's Slider with every part styled. It takes the same props and emits
 * the same events: `slider.control(h.div)` holds `slider.track(h.div)`, which
 * holds `slider.indicator(h.div)` and one `slider.thumb({ element: h.div, input: h.input })`
 * per value.
 */
export const Slider = Html.component({
  name: "Slider",
  props: SliderProps,
  model: Schema.Struct({}),
  message: SliderEvents,
  events: SliderEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) =>
    p.child(KitSlider, {
      props: p.props,
      onEmit: (event) => event,
      parts: (slider) => ({
        ...slider,
        /** A column for a header and the control, or a row when vertical. */
        root: styled(
          slider.root,
          "flex w-full min-w-40 flex-col gap-2",
          "data-[orientation=vertical]:h-45 data-[orientation=vertical]:w-auto data-[orientation=vertical]:min-w-0 data-[orientation=vertical]:flex-row"
        ),
        /** A row above the control for the label and the value. It dims while the slider is disabled. */
        header: <B extends View.PartTarget<string>>(element: B): ReturnType<B["attr"]> =>
          header(element).attr("data-disabled", slider.disabled ? "" : undefined),
        /** A `<label>`. Point its `for` at the id of the thumb's input. */
        label: layout("text-[13px] font-medium"),
        /** The `<output>` that shows the value. */
        value: styled(slider.value, "text-xs text-muted-foreground tabular-nums"),
        /** The area that takes presses, taller than the track it holds. */
        control: styled(
          slider.control,
          "relative flex h-5 w-full cursor-pointer touch-none items-center px-2 select-none",
          "data-[orientation=vertical]:h-full data-[orientation=vertical]:w-5 data-[orientation=vertical]:flex-col data-[orientation=vertical]:px-0 data-[orientation=vertical]:py-2",
          "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50"
        ),
        track: styled(
          slider.track,
          "relative h-1 flex-1 rounded-full bg-foreground/12",
          "data-[orientation=vertical]:h-auto data-[orientation=vertical]:w-1"
        ),
        /** The filled range, placed with the kit's `--slider-indicator-*` variables. */
        indicator: styled(
          slider.indicator,
          "absolute inset-y-0 left-[var(--slider-indicator-start)] w-[var(--slider-indicator-size)] rounded-[inherit] bg-brand",
          "data-[orientation=vertical]:inset-x-0 data-[orientation=vertical]:top-auto data-[orientation=vertical]:bottom-[var(--slider-indicator-start)]",
          "data-[orientation=vertical]:h-[var(--slider-indicator-size)] data-[orientation=vertical]:w-auto"
        ),
        /**
         * A thumb. `input` is the `<input>` that takes focus, the keys and the
         * form value: give it a `name` and an `aria-label`, or pass
         * `field.control(h.input)`. `index` is required for a range.
         */
        thumb: styled(
          slider.thumb,
          "absolute top-1/2 left-[var(--slider-thumb-position)] size-4 -translate-1/2 rounded-full border-[1.5px] border-brand bg-background shadow-sm",
          "transition-shadow duration-150 hover:ring-4 hover:ring-brand/15 data-[dragging]:ring-4 data-[dragging]:ring-brand/15",
          "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring",
          "data-[orientation=vertical]:top-auto data-[orientation=vertical]:bottom-[var(--slider-thumb-position)] data-[orientation=vertical]:left-1/2 data-[orientation=vertical]:translate-y-1/2",
          "data-[disabled]:ring-0"
        )
      })
    })
})

/** What a `Slider`'s `view` closure receives. */
export type SliderParts = Component.Headless.Parts<typeof Slider>
