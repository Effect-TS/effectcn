import { type Component, View } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Meter as KitMeter, MeterProps as KitMeterProps } from "@effect/ui-kit"
import { Schema } from "effect"
import { styled } from "#lib/cn"

const MeterSize = Schema.Literals(["sm", "md", "lg"])
const MeterLevel = Schema.Literals(["low", "medium", "high"])

export type MeterSize = typeof MeterSize.Type
export type MeterLevel = typeof MeterLevel.Type

/**
 * The kit's Meter props, the track's `size`, and a `level` that colours the
 * fill. The kit's meter has no states, so compute the level from your value:
 * `low` is the success colour, `medium` the warning and `high` the
 * destructive one.
 */
const MeterProps = Schema.Struct({
  ...KitMeterProps.fields,
  size: Schema.optional(MeterSize),
  level: Schema.optional(MeterLevel)
})
export type MeterProps = typeof MeterProps.Type

/**
 * The kit's Meter with every part styled. It takes the same props, so
 * `meter.root(h.div)` is the finished bar and a class on the element
 * overrides the default one.
 */
export const Meter = Html.component({
  name: "Meter",
  props: MeterProps,
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  parts: (p) => {
    const { level, size = "md", ...props } = p.props
    return p.child(KitMeter, {
      props,
      parts: (meter) => ({
        ...meter,
        /** The `role="meter"` root: a two-column grid with the label and the value above the track. */
        root: styled(meter.root, "group/meter grid w-full grid-cols-[1fr_auto] items-baseline gap-x-3 gap-y-2", {
          "data-size": size,
          "data-level": level
        }),
        label: styled(meter.label, "text-[13px] font-medium text-foreground"),
        /** The value's text. The kit fills it in when it has no children. */
        value: styled(meter.value, "text-[13px] text-muted-foreground tabular-nums"),
        track: styled(
          meter.track,
          "col-span-2 h-2 overflow-hidden rounded-full bg-secondary group-data-[size=sm]/meter:h-1 " +
            "group-data-[size=lg]/meter:h-3"
        ),
        /** The fill, whose width the kit sets. */
        indicator: styled(
          meter.indicator,
          "h-full rounded-full bg-brand transition-[width] duration-300 ease-out " +
            "group-data-[level=low]/meter:bg-success group-data-[level=medium]/meter:bg-warning " +
            "group-data-[level=high]/meter:bg-destructive"
        ),
        /** The meter as a ring: a root that draws the fill from the percentage. Put the value and the label inside it. */
        // Not `styled`: it sets the `--meter-percentage` style, which a default attribute would lose to the element's own `style`.
        ring: <B extends View.PartTarget<"div">>(element: B): ReturnType<B["attr"]> =>
          styled(
            meter.root,
            "relative grid size-28 place-content-center justify-items-center gap-0.5 rounded-full " +
              "bg-[conic-gradient(var(--brand)_calc(var(--meter-percentage)*1%),var(--secondary)_0)] " +
              "before:absolute before:inset-2 before:rounded-full before:bg-background *:relative"
          )(element).style({ "--meter-percentage": String(meter.percentage) })
      })
    })
  }
})

/** What a `Meter`'s `view` closure receives. */
export type MeterParts = Component.Headless.Parts<typeof Meter>
