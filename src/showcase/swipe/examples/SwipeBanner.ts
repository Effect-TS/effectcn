import { Command, Mount, UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Swipe } from "effect/ui/kit"
import { Effect, Schema } from "effect"
import { Button } from "#ui/button"
import { swipeTrackVariants, swipeVariants } from "#ui/swipe"

const Status = Schema.Literals(["shown", "leaving", "gone"])

const SwipeBannerMessage = UiSchema.TaggedEnum({
  SwipedBanner: { event: Swipe.Event },
  ClickedCloseBanner: {},
  FinishedBannerExit: {},
  ClickedShowBanner: {}
})

const WaitForBannerExit = Command.make("WaitForBannerExit", { args: {} }, () =>
  Effect.sleep("220 millis").pipe(Effect.as(SwipeBannerMessage.FinishedBannerExit())))

export const SwipeBanner = Html.component({
  name: "SwipeBanner",
  model: Schema.Struct({ status: Status, swiping: Schema.Boolean }),
  message: SwipeBannerMessage
}).make({
  init: () => ({ status: "shown" as const, swiping: false }),
  update: {
    SwipedBanner: ($, { event }) =>
      event._tag === "Dismissed"
        ? $.evolve({ status: "leaving", swiping: false }).run(WaitForBannerExit.make({}))
        : $.evolve({ swiping: event._tag === "Started" }),
    ClickedCloseBanner: ($) => $.evolve({ status: "leaving" }).run(WaitForBannerExit.make({})),
    FinishedBannerExit: ($) => $.model.status === "leaving" ? $.evolve({ status: "gone" }) : $.model,
    ClickedShowBanner: ($) => $.evolve({ status: "shown", swiping: false })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-md flex-col gap-3").children(
      model.status === "gone"
        ? h.div.class("flex h-12 items-center justify-center").children(
          Button(h, { variant: "outline", size: "sm", onPress: SwipeBannerMessage.ClickedShowBanner() })
            .children("Show banner")
        )
        : h.div.class(swipeTrackVariants({ class: "bg-transparent" })).children(
          h.div
            .class(swipeVariants({ variant: "banner" }))
            .attr("role", "status")
            .attr("data-swiping", model.swiping ? "" : undefined)
            .attr("data-swipe-direction", model.status === "leaving" ? "up" : undefined)
            .onMount(
              Swipe.TrackSwipe({ directions: model.status === "shown" ? ["up"] : [] }).pipe(
                Mount.map((event) => SwipeBannerMessage.SwipedBanner({ event }))
              )
            )
            .children(
              h.el("svg")
                .attrs({ class: "size-4 shrink-0 text-brand", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2" })
                .children(h.el("path").attr("d", "M12 16v-4M12 8h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z")),
              h.p.class("m-0 flex-1").children("Version 2.4 is out. Swipe up to hide this."),
              Button(h, { variant: "ghost", size: "icon-sm", onPress: SwipeBannerMessage.ClickedCloseBanner() })
                .attr("aria-label", "Close banner")
                .children(
                  h.el("svg")
                    .attrs({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2" })
                    .children(h.el("path").attr("d", "M18 6 6 18M6 6l12 12"))
                )
            )
        )
    )
})
