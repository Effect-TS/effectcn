import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Progress } from "effect/ui/kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { ProgressLabel, ProgressRoot, ProgressValue } from "#ui/progress"

const ProgressCircularSizesMessage = UiSchema.TaggedEnum({ PressedToggleLoading: {} })

const rings = [
  { id: "sm", label: "Small", ring: "size-8", text: "hidden", stroke: "4" },
  { id: "md", label: "Medium", ring: "size-14", text: "text-xs", stroke: "3.5" },
  { id: "lg", label: "Large", ring: "size-20", text: "text-base", stroke: "3" }
] as const

export const ProgressCircularSizes = Html.component({
  name: "ProgressCircularSizes",
  model: Schema.Struct({ loading: Schema.Boolean }),
  message: ProgressCircularSizesMessage
}).make({
  init: () => ({ loading: false }),
  update: {
    PressedToggleLoading: ($) => $.evolve({ loading: (loading) => !loading })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-5").children(
      h.div.class("flex items-end gap-6").children(
        rings.map((ring) =>
          Progress(h, {
            key: ring.id,
            // A null value is unknown progress: the ring spins with a short arc.
            props: { value: model.loading ? null : 64 },
            view: (progress) =>
              ProgressRoot(h, progress, { class: "flex w-auto flex-col items-center gap-2" })
                .style({ "--progress-percentage": String(progress.percentage ?? 25) })
                .children(
                  h.div.class(`relative grid place-items-center ${ring.ring}`).children(
                    h.svg
                      .class("absolute inset-0 size-full -rotate-90 group-data-[indeterminate]/progress:animate-spin")
                      .attrs({ viewBox: "0 0 36 36", fill: "none", "aria-hidden": "true" })
                      .children(
                        h.circle.class("stroke-secondary").attrs({ cx: "18", cy: "18", r: "15", "stroke-width": ring.stroke }),
                        h.circle
                          .class("stroke-brand transition-[stroke-dasharray] duration-300 ease-out [stroke-dasharray:var(--progress-percentage)_100]")
                          .attrs({
                            cx: "18",
                            cy: "18",
                            r: "15",
                            "stroke-width": ring.stroke,
                            "stroke-linecap": "round",
                            pathLength: "100"
                          })
                      ),
                    ProgressValue(h, progress, { class: `relative font-medium text-foreground ${ring.text}` })
                  ),
                  ProgressLabel(h, progress, { class: "text-xs font-normal text-muted-foreground" }).children(ring.label)
                )
          })
        )
      ),
      Button(h, { variant: "outline", size: "sm", onPress: ProgressCircularSizesMessage.PressedToggleLoading() })
        .children(model.loading ? "Show progress" : "Show indeterminate")
    )
})
