import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Progress } from "effect/ui/kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { ProgressLabel, ProgressRoot, ProgressValue } from "#ui/progress"

const ProgressCircularMessage = UiSchema.TaggedEnum({ PressedAdvance: {}, PressedReset: {} })

export const ProgressCircular = Html.component({
  name: "ProgressCircular",
  model: Schema.Struct({ synced: Schema.Number }),
  message: ProgressCircularMessage
}).make({
  init: () => ({ synced: 40 }),
  update: {
    PressedAdvance: ($) => $.evolve({ synced: (synced) => Math.min(100, synced + 15) }),
    PressedReset: ($) => $.evolve({ synced: 0 })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-5").children(
      Progress(h, {
        props: { value: model.synced },
        view: (progress) =>
          ProgressRoot(h, progress, { class: "flex w-auto flex-col items-center gap-2" })
            .style({ "--progress-percentage": String(progress.percentage ?? 0) })
            .children(
              h.div.class("relative grid size-24 place-items-center").children(
                h.svg
                  .class("absolute inset-0 size-full -rotate-90")
                  .attrs({ viewBox: "0 0 36 36", fill: "none", "aria-hidden": "true" })
                  .children(
                    h.circle.class("stroke-secondary").attrs({ cx: "18", cy: "18", r: "16", "stroke-width": "3" }),
                    h.circle
                      .class(
                        "stroke-brand transition-[stroke-dasharray] duration-300 ease-out " +
                          "[stroke-dasharray:var(--progress-percentage)_100] group-data-[complete]/progress:stroke-success"
                      )
                      .attrs({
                        cx: "18",
                        cy: "18",
                        r: "16",
                        "stroke-width": "3",
                        "stroke-linecap": "round",
                        pathLength: "100"
                      })
                  ),
                ProgressValue(h, progress, { class: "relative text-lg font-semibold text-foreground" })
              ),
              ProgressLabel(h, progress, { class: "font-normal text-muted-foreground" }).children(
                progress.status === "complete" ? "Library synced" : "Syncing photos"
              )
            )
      }),
      h.div.class("flex items-center gap-2").children(
        Button(h, { variant: "outline", size: "sm", onPress: ProgressCircularMessage.PressedReset() })
          .children("Reset"),
        Button(h, {
          size: "sm",
          props: { disabled: model.synced >= 100 },
          onPress: ProgressCircularMessage.PressedAdvance()
        }).children("Sync more")
      )
    )
})
