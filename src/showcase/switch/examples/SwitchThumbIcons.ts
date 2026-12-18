import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Switch } from "effect/ui/kit"
import { Schema } from "effect"
import { SwitchLabel } from "#ui/switch"

const SwitchThumbIconsMessage = UiSchema.TaggedEnum({ ToggledDarkMode: { checked: Schema.Boolean } })

export const SwitchThumbIcons = Html.component({
  name: "SwitchThumbIcons",
  model: Schema.Struct({ darkMode: Schema.Boolean }),
  message: SwitchThumbIconsMessage
}).make({
  init: () => ({ darkMode: false }),
  update: {
    ToggledDarkMode: ($, { checked }) => $.evolve({ darkMode: checked })
  },
  view: (h, model) =>
    SwitchLabel(h).children(
      Switch(h, {
        props: { checked: model.darkMode },
        onToggle: ({ checked }) => SwitchThumbIconsMessage.ToggledDarkMode({ checked }),
        view: (parts) =>
          parts
            .root(
              h.button.class(
                "inline-flex h-6 w-11 shrink-0 items-center rounded-full border-0 bg-input p-0.5 transition-colors duration-150 " +
                  "data-[checked]:bg-brand data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50"
              )
            )
            .children(
              parts.thumb(
                h.span.class(
                  "group/thumb grid size-5 place-items-center rounded-full bg-background text-muted-foreground shadow-sm " +
                    "transition-[translate,color] duration-150 data-[checked]:translate-x-5 data-[checked]:text-brand " +
                    "[&_svg]:col-start-1 [&_svg]:row-start-1 [&_svg]:size-3 [&_svg]:transition-[opacity,rotate] [&_svg]:duration-150"
                )
              ).children(
                h.svg
                  .class("group-data-[checked]/thumb:-rotate-90 group-data-[checked]/thumb:opacity-0")
                  .attrs({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2.5", "stroke-linecap": "round", "aria-hidden": "true" })
                  .children(
                    h.circle.attrs({ cx: "12", cy: "12", r: "4" }),
                    h.path.attr("d", "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4")
                  ),
                h.svg
                  .class("rotate-90 opacity-0 group-data-[checked]/thumb:rotate-0 group-data-[checked]/thumb:opacity-100")
                  .attrs({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2.5", "stroke-linejoin": "round", "aria-hidden": "true" })
                  .children(h.path.attr("d", "M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"))
              )
            )
      }),
      "Dark mode"
    )
})
