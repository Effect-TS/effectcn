import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { Skeleton } from "#ui/skeleton"

const SkeletonLoadedMessage = UiSchema.TaggedEnum({ ToggledLoaded: {} })

export const SkeletonLoaded = Html.component({
  name: "SkeletonLoaded",
  model: Schema.Struct({ loaded: Schema.Boolean }),
  message: SkeletonLoadedMessage
}).make({
  init: () => ({ loaded: false }),
  update: {
    ToggledLoaded: ($) => $.evolve({ loaded: (loaded) => !loaded })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-xs flex-col items-center gap-4").children(
      h.div
        .class("flex w-full items-center gap-3 rounded-lg border bg-card p-4")
        .attrs({ "aria-live": "polite", "aria-busy": model.loaded ? "false" : "true" })
        .children(
          ...(model.loaded
            ? [
              h.img.class("size-10 shrink-0 rounded-full").attrs({ src: "/avatars/mira.svg", alt: "" }),
              h.div.class("flex min-w-0 flex-col gap-0.5").children(
                h.p.class("text-[13px] font-medium").children("Mira Santos"),
                h.p.class("truncate text-xs text-muted-foreground").children("Product designer, Lisbon")
              )
            ]
            : [
              Skeleton(h, { shape: "circle", class: "size-10" }),
              h.div.class("flex flex-1 flex-col gap-1.5").children(
                Skeleton(h, { shape: "text", class: "w-24" }),
                Skeleton(h, { shape: "text", class: "h-2.5 w-36" })
              )
            ])
        ),
      Button(h, { variant: "outline", size: "sm", onPress: SkeletonLoadedMessage.ToggledLoaded() })
        .attr("aria-pressed", model.loaded ? "true" : "false")
        .children(model.loaded ? "Show the skeleton" : "Show the content")
    )
})
