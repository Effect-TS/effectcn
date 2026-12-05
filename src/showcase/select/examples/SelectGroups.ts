import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Select } from "#ui/select"

const regions = [
  {
    key: "americas",
    label: "North America",
    zones: [
      { value: "est", label: "Eastern Time (EST)" },
      { value: "cst", label: "Central Time (CST)" },
      { value: "pst", label: "Pacific Time (PST)" }
    ]
  },
  {
    key: "europe",
    label: "Europe & Africa",
    zones: [
      { value: "gmt", label: "Greenwich Mean Time (GMT)" },
      { value: "cet", label: "Central European Time (CET)" },
      { value: "eet", label: "Eastern European Time (EET)" }
    ]
  },
  {
    key: "asia",
    label: "Asia",
    zones: [
      { value: "ist", label: "India Standard Time (IST)" },
      { value: "jst", label: "Japan Standard Time (JST)" }
    ]
  }
]

const zones = regions.flatMap((region) => region.zones)

const SelectGroupsMessage = UiSchema.TaggedEnum({
  RequestedOpenTimezone: {},
  RequestedCloseTimezone: {},
  PickedTimezone: { timezone: Schema.NullOr(Schema.String) }
})

export const SelectGroups = Html.component({
  name: "SelectGroups",
  model: Schema.Struct({ open: Schema.Boolean, timezone: Schema.NullOr(Schema.String) }),
  message: SelectGroupsMessage
}).make({
  init: () => ({ open: false, timezone: null }),
  update: {
    RequestedOpenTimezone: ($) => $.evolve({ open: true }),
    RequestedCloseTimezone: ($) => $.evolve({ open: false }),
    PickedTimezone: ($, { timezone }) => $.evolve({ timezone })
  },
  view: (h, model) =>
    Select(h, {
      props: {
        open: model.open,
        value: model.timezone,
        items: zones,
        placeholder: "Select a timezone",
        alignItemWithTrigger: false,
        align: "start",
        sideOffset: 6
      },
      onEmit: {
        RequestedOpen: () => SelectGroupsMessage.RequestedOpenTimezone(),
        RequestedClose: () => SelectGroupsMessage.RequestedCloseTimezone(),
        Picked: ({ value }) =>
          SelectGroupsMessage.PickedTimezone({ timezone: typeof value === "string" ? value : null }),
        Settled: () => undefined
      },
      view: (select) =>
        h.div.children(
          select.trigger(h.button.class("w-64")).attr("aria-label", "Timezone").children(
            select.value(h.span),
            select.icon(h.span)
          ),
          select.positioner(h.div).children(
            select.popup(h.div).children(
              regions.flatMap((region, index) => [
                index > 0 && select.separator(h.div.key(`separator-${region.key}`)),
                select.group({ element: h.div.key(region.key), group: region.key }).children(
                  select.groupLabel({ element: h.div, group: region.key }).children(region.label),
                  region.zones.map(({ label, value }) =>
                    select.item({ element: h.div, value }).children(
                      select.itemText(h.div).children(label),
                      select.itemIndicator({ element: h.span, value })
                    )
                  )
                )
              ])
            )
          )
        )
    })
})
