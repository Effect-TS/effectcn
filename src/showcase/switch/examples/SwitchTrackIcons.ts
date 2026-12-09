import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Switch } from "effect/ui/kit"
import { Schema } from "effect"
import { SwitchLabel } from "#ui/switch"

const Setting = Schema.Literals(["wifi", "bluetooth", "location"])

const SwitchTrackIconsMessage = UiSchema.TaggedEnum({ ToggledSetting: { setting: Setting, checked: Schema.Boolean } })

const settings = [
  { setting: "wifi", label: "Wi-Fi" },
  { setting: "bluetooth", label: "Bluetooth" },
  { setting: "location", label: "Location services" }
] as const

export const SwitchTrackIcons = Html.component({
  name: "SwitchTrackIcons",
  model: Schema.Struct({ on: Schema.Array(Setting) }),
  message: SwitchTrackIconsMessage
}).make({
  init: () => ({ on: ["wifi"] }),
  update: {
    ToggledSetting: ($, { checked, setting }) =>
      $.evolve({ on: (on) => checked ? [...on.filter((other) => other !== setting), setting] : on.filter((other) => other !== setting) })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-64 flex-col gap-3").children(
      settings.map(({ label, setting }) =>
        SwitchLabel(h, { class: "justify-between" }).key(setting).children(
          label,
          Switch(h, {
            props: { checked: model.on.includes(setting) },
            onToggle: ({ checked }) => SwitchTrackIconsMessage.ToggledSetting({ setting, checked }),
            view: (parts) =>
              parts
                .root(
                  h.button.class(
                    "group/track relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border-0 bg-input p-0.5 " +
                      "transition-colors duration-150 data-[checked]:bg-brand data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50"
                  )
                )
                .children(
                  h.svg
                    .class(
                      "absolute left-1.5 size-3 text-brand-foreground opacity-0 transition-opacity duration-150 " +
                        "group-data-[checked]/track:opacity-100"
                    )
                    .attrs({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "3", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" })
                    .children(h.path.attr("d", "M5 12.5l4.5 4.5L19 7.5")),
                  h.svg
                    .class(
                      "absolute right-1.5 size-3 text-muted-foreground transition-opacity duration-150 " +
                        "group-data-[checked]/track:opacity-0"
                    )
                    .attrs({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "3", "stroke-linecap": "round", "aria-hidden": "true" })
                    .children(h.path.attr("d", "M18 6 6 18M6 6l12 12")),
                  parts.thumb(
                    h.span.class(
                      "relative size-5 rounded-full bg-background shadow-sm transition-[translate] duration-150 data-[checked]:translate-x-5"
                    )
                  )
                )
          })
        )
      )
    )
})
