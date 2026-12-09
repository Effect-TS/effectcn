import { Subscription, UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Progress } from "effect/ui/kit"
import { Schema, Stream } from "effect"
import { Button } from "#ui/button"
import { ProgressLabel, ProgressRoot } from "#ui/progress"

const files = [
  { id: "brief", name: "Project brief.pdf", size: "2.4 MB", speed: 9 },
  { id: "photos", name: "Site photos.zip", size: "48 MB", speed: 3 },
  { id: "budget", name: "Budget 2027.xlsx", size: "860 KB", speed: 14 }
] as const

const ProgressCircularUploadMessage = UiSchema.TaggedEnum({ Ticked: {}, PressedRestart: {} })

export const ProgressCircularUpload = Html.component({
  name: "ProgressCircularUpload",
  model: Schema.Struct({ ticks: Schema.Number }),
  message: ProgressCircularUploadMessage
}).make({
  init: () => ({ ticks: 2 }),
  update: {
    Ticked: ($) => $.evolve({ ticks: (ticks) => ticks + 1 }),
    PressedRestart: ($) => $.evolve({ ticks: 0 })
  },
  subscriptions: ({ model }) => [
    files.some((file) => file.speed * model.ticks < 100) &&
    Subscription.make("tick", Stream.tick("250 millis").pipe(Stream.as(ProgressCircularUploadMessage.Ticked())))
  ],
  view: (h, model) =>
    h.div.class("flex w-full max-w-sm flex-col gap-3").children(
      h.ul.class("m-0 flex list-none flex-col divide-y rounded-lg border p-0").children(
        files.map((file) =>
          h.li.key(file.id).class("px-3 py-2.5").children(
            Progress(h, {
              key: file.id,
              props: { value: Math.min(100, file.speed * model.ticks) },
              view: (progress) =>
                ProgressRoot(h, progress, { class: "flex items-center gap-3" })
                  .style({ "--progress-percentage": String(progress.percentage ?? 0) })
                  .children(
                    h.div.class("min-w-0 flex-1").children(
                      ProgressLabel(h, progress, { class: "block truncate" }).children(file.name),
                      h.span.class("text-xs text-muted-foreground tabular-nums").children(
                        progress.status === "complete" ? `${file.size} · Uploaded` : `${file.size} · ${progress.valueText ?? ""}`
                      )
                    ),
                    h.div.class("relative grid size-7 shrink-0 place-items-center").children(
                      h.svg
                        .class(
                          "absolute inset-0 size-full -rotate-90 transition-opacity duration-150 " +
                            "group-data-[complete]/progress:opacity-0"
                        )
                        .attrs({ viewBox: "0 0 36 36", fill: "none", "aria-hidden": "true" })
                        .children(
                          h.circle.class("stroke-secondary").attrs({ cx: "18", cy: "18", r: "15", "stroke-width": "4" }),
                          h.circle
                            .class("stroke-brand transition-[stroke-dasharray] duration-200 [stroke-dasharray:var(--progress-percentage)_100]")
                            .attrs({
                              cx: "18",
                              cy: "18",
                              r: "15",
                              "stroke-width": "4",
                              "stroke-linecap": "round",
                              pathLength: "100"
                            })
                        ),
                      h.svg
                        .class(
                          "size-4 scale-50 text-success opacity-0 transition-[opacity,scale] duration-150 " +
                            "group-data-[complete]/progress:scale-100 group-data-[complete]/progress:opacity-100"
                        )
                        .attrs({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2.5", "aria-hidden": "true" })
                        .children(h.path.attrs({ d: "M5 12.5l4.5 4.5L19 7.5", "stroke-linecap": "round", "stroke-linejoin": "round" }))
                    )
                  )
            })
          )
        )
      ),
      h.div.class("flex justify-end").children(
        Button(h, { variant: "outline", size: "sm", onPress: ProgressCircularUploadMessage.PressedRestart() })
          .children("Upload again")
      )
    )
})
