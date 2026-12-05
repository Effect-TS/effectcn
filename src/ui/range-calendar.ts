import type { Component } from "@effect/ui"
import { Html } from "@effect/ui/html"
import {
  RangeCalendar as KitRangeCalendar,
  RangeCalendarEvents,
  RangeCalendarProps as KitRangeCalendarProps
} from "@effect/ui-kit"
import { Schema } from "effect"
import { styleCalendarParts } from "#ui/calendar"

/** The kit's RangeCalendar props, and the root's `variant`. */
const RangeCalendarProps = Schema.Struct({
  ...KitRangeCalendarProps.fields,
  variant: Schema.optional(Schema.Literals(["card", "ghost"]))
})
export type RangeCalendarProps = typeof RangeCalendarProps.Type

// The cell paints the band of the range, so it has no gaps between days and
// rounds off at each end of a week. The day keeps its own corners.
const cellClass = "p-0 text-center has-data-[in-range]:bg-brand-wash first:rounded-s-sm last:rounded-e-sm " +
  "has-data-[range-start]:rounded-s-sm has-data-[range-end]:rounded-e-sm"

const dayClass = "inline-grid size-8 place-items-center rounded-sm p-0 text-[13px] text-foreground tabular-nums " +
  "transition-colors duration-150 hover:bg-accent focus-visible:relative focus-visible:outline-offset-1 " +
  "not-data-[in-range]:data-[today]:bg-accent data-[today]:font-semibold " +
  "not-data-[in-range]:data-[outside-month]:text-muted-foreground not-data-[in-range]:data-[outside-month]:opacity-55 " +
  "data-[range-start]:bg-brand data-[range-start]:text-brand-foreground data-[range-start]:hover:bg-brand " +
  "data-[range-end]:bg-brand data-[range-end]:text-brand-foreground data-[range-end]:hover:bg-brand " +
  "data-[unavailable]:cursor-not-allowed data-[unavailable]:text-muted-foreground data-[unavailable]:line-through " +
  "data-[unavailable]:hover:bg-transparent " +
  "data-[disabled]:cursor-not-allowed data-[disabled]:text-muted-foreground data-[disabled]:opacity-35! " +
  "data-[disabled]:hover:bg-transparent"

/**
 * The kit's RangeCalendar with every part styled as `Calendar`'s, except the
 * days: the ends of the range are filled with the brand colour and the days
 * between them washed, for the preview as for the committed range. Draw it
 * with `CalendarHeader` and `CalendarGrid` from `#ui/calendar`.
 */
export const RangeCalendar = Html.component({
  name: "RangeCalendar",
  props: RangeCalendarProps,
  model: Schema.Struct({}),
  message: RangeCalendarEvents,
  events: RangeCalendarEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) => {
    const { variant = "card", ...props } = p.props
    return p.child(KitRangeCalendar, {
      props,
      onEmit: (event) => event,
      parts: (rangeCalendar) => styleCalendarParts(rangeCalendar, { variant, cell: cellClass, day: dayClass })
    })
  }
})

/** What a `RangeCalendar`'s `view` closure receives. */
export type RangeCalendarParts = Component.Headless.Parts<typeof RangeCalendar>
