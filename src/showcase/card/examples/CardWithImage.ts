import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardMedia, CardTitle } from "#ui/card"

const CardWithImageMessage = UiSchema.TaggedEnum({ ToggledRegistration: {} })

export const CardWithImage = Html.component({
  name: "CardWithImage",
  model: Schema.Struct({ registered: Schema.Boolean }),
  message: CardWithImageMessage
}).make({
  init: () => ({ registered: false }),
  update: {
    ToggledRegistration: ($) => $.evolve({ registered: (registered) => !registered })
  },
  view: (h, model) =>
    Card(h, { class: "w-full max-w-xs pt-0" }).children(
      CardMedia(h, { class: "aspect-video bg-brand-wash text-brand" }).children(
        h.el("svg")
          .attrs({ viewBox: "0 0 320 180", preserveAspectRatio: "xMidYMid slice", class: "size-full", "aria-hidden": "true" })
          .children(
            h.el("circle").attrs({ cx: "240", cy: "52", r: "22", fill: "currentColor", opacity: "0.35" }),
            h.el("path").attrs({ d: "M0 150 L90 70 L150 120 L210 60 L320 150 V180 H0 Z", fill: "currentColor", opacity: "0.5" }),
            h.el("path").attrs({ d: "M0 180 L70 125 L140 160 L230 105 L320 170 V180 Z", fill: "currentColor" })
          )
      ),
      CardHeader(h).children(
        CardDescription(h, { class: "text-xs font-medium uppercase tracking-wide" }).children("Sat 14 June · Lisbon"),
        CardTitle(h).children("Weekend design retreat"),
        CardDescription(h).children("Two days of talks, walks and workshops for product teams.")
      ),
      CardContent(h).children(
        h.div.class("flex items-center gap-2 text-xs text-muted-foreground").children(
          h.img.class("size-6 rounded-full").attrs({ src: "/avatars/noor.svg", alt: "" }),
          "Hosted by Noor Haddad"
        )
      ),
      CardFooter(h, { border: true, class: "justify-between" }).children(
        h.span.class("text-xs text-muted-foreground tabular-nums").children(model.registered ? "You're going" : "24 seats left"),
        Button(h, {
          variant: model.registered ? "outline" : "default",
          size: "sm",
          onPress: CardWithImageMessage.ToggledRegistration()
        }).children(model.registered ? "Cancel" : "Register")
      )
    )
})
