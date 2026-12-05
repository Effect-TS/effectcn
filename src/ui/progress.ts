import { type Component, View } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Progress as KitProgress, ProgressProps as KitProgressProps } from "@effect/ui-kit"
import { Schema } from "effect"
import { styled } from "#lib/cn"

const ProgressSize = Schema.Literals(["sm", "md", "lg"])
const ProgressVariant = Schema.Literals(["default", "success", "destructive"])

export type ProgressSize = typeof ProgressSize.Type
export type ProgressVariant = typeof ProgressVariant.Type

/** The kit's Progress props, the track's `size` and the fill's `variant`. */
const ProgressProps = Schema.Struct({
  ...KitProgressProps.fields,
  size: Schema.optional(ProgressSize),
  variant: Schema.optional(ProgressVariant)
})
export type ProgressProps = typeof ProgressProps.Type

/**
 * The kit's Progress with every part styled. It takes the same props, so
 * `progress.root(h.div)` is the finished bar and a class on the element
 * overrides the default one.
 */
export const Progress = Html.component({
  name: "Progress",
  props: ProgressProps,
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  parts: (p) => {
    const { size = "md", variant = "default", ...props } = p.props
    return p.child(KitProgress, {
      props,
      parts: (progress) => ({
        ...progress,
        /**
         * The `role="progressbar"` root: a two-column grid with the label and
         * the value above the track. Without a label, chain an `aria-label`.
         */
        root: <B extends View.PartTarget<"div">>(element: B): ReturnType<B["attr"]> =>
          styled(
            progress.root,
            "group/progress grid w-full grid-cols-[1fr_auto] items-baseline gap-x-3 gap-y-2"
          )(element).attrs({ "data-size": size, "data-variant": variant }),
        label: styled(progress.label, "text-[13px] font-medium text-foreground"),
        /** The value's text. The kit fills it in when it has no children. */
        value: styled(progress.value, "text-[13px] text-muted-foreground tabular-nums"),
        track: styled(
          progress.track,
          "col-span-2 h-2 overflow-hidden rounded-full bg-secondary group-data-[size=sm]/progress:h-1 " +
            "group-data-[size=lg]/progress:h-3"
        ),
        /**
         * The fill. The kit sets its width, and none while indeterminate, when
         * a short bar slides across the track (`animate-indeterminate` is
         * defined in `styles/tailwind.css`).
         */
        indicator: styled(
          progress.indicator,
          "h-full rounded-full bg-brand transition-[width] duration-300 ease-out " +
            "data-[indeterminate]:w-2/5 data-[indeterminate]:animate-indeterminate " +
            "group-data-[variant=success]/progress:bg-success group-data-[variant=destructive]/progress:bg-destructive"
        )
      })
    })
  }
})

/** What a `Progress`'s `view` closure receives. */
export type ProgressParts = Component.Headless.Parts<typeof Progress>
