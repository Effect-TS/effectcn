import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Progress } from "#ui/progress"

const jobs = [
  { id: "build", label: "Building", value: 64, variant: "default" },
  { id: "tests", label: "Tests passed", value: 100, variant: "success" },
  { id: "deploy", label: "Deploy failed", value: 38, variant: "destructive" },
  { id: "queue", label: "Waiting for a runner", value: null, variant: "default" }
] as const

export const ProgressStates = Html.component({
  name: "ProgressStates",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex w-full max-w-sm flex-col gap-6").children(
      jobs.map((job) =>
        Progress(h, {
          key: job.id,
          props: { value: job.value, variant: job.variant },
          view: (progress) =>
            progress.root(h.div).children(
              progress.label(h.span).children(job.label),
              progress.value(h.span),
              progress.track(h.div).children(
                progress.indicator(h.div)
              )
            )
        })
      )
    )
})
