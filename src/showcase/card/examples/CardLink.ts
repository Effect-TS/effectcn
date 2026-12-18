import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { CardDescription, CardHeader, CardTitle, cardVariants } from "#ui/card"

const CardLinkMessage = UiSchema.TaggedEnum({ ClickedGuide: { path: Schema.String } })

const guides = [
  { path: "#installation", title: "Installation", text: "Add the package and run your first app." },
  { path: "#theming", title: "Theming", text: "Pick colours, radius and fonts for your brand." },
  { path: "#deployment", title: "Deployment", text: "Build static pages and ship them anywhere." }
]

export const CardLink = Html.component({
  name: "CardLink",
  model: Schema.Struct({ opened: Schema.NullOr(Schema.String) }),
  message: CardLinkMessage
}).make({
  init: () => ({ opened: null }),
  update: {
    ClickedGuide: ($, { path }) => $.evolve({ opened: path })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-2xl flex-col gap-3").children(
      h.div.class("grid gap-3 sm:grid-cols-3").children(
        guides.map((guide) =>
          h.a
            .key(guide.path)
            .class(cardVariants({
              size: "sm",
              class:
                "no-underline outline-none transition-colors duration-150 hover:bg-accent " +
                "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20"
            }))
            .attrs({ href: guide.path, "data-size": "sm" })
            .on("click", CardLinkMessage.ClickedGuide({ path: guide.path }), { preventDefault: "always" })
            .children(
              CardHeader(h).children(
                CardTitle(h, { class: "flex items-center justify-between text-[13px]" }).children(
                  guide.title,
                  h.span.attr("aria-hidden", "true").class("text-muted-foreground").children("→")
                ),
                CardDescription(h).children(guide.text)
              )
            )
        )
      ),
      h.p.class("text-xs text-muted-foreground").children(model.opened === null ? "Open a guide" : `Opened ${model.opened}`)
    )
})
