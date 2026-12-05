import type { Component } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Calendar as KitCalendar, CalendarEvents, CalendarProps as KitCalendarProps } from "@effect/ui-kit"
import { DateTime, Schema } from "effect"
import { layout, styled } from "#lib/cn"

const rootVariants = {
  card: "rounded-lg border bg-card p-3 shadow-sm",
  ghost: ""
} as const

const CalendarVariant = Schema.Literals(["card", "ghost"])
export type CalendarVariant = typeof CalendarVariant.Type

/** The kit's Calendar props, and the root's `variant`. */
const CalendarProps = Schema.Struct({ ...KitCalendarProps.fields, variant: Schema.optional(CalendarVariant) })
export type CalendarProps = typeof CalendarProps.Type

// The arrow is a chevron drawn as a mask, so the button needs no children.
const navClass = "inline-grid size-7 shrink-0 place-items-center rounded-sm border border-input bg-background " +
  "text-foreground transition-colors duration-150 hover:bg-accent data-[disabled]:cursor-not-allowed " +
  "data-[disabled]:opacity-40 data-[disabled]:hover:bg-background " +
  "before:size-3.5 before:bg-current " +
  "before:[mask:url(data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2024%2024%27%20fill=%27none%27%20stroke=%27black%27%20stroke-width=%272%27%3E%3Cpath%20d=%27M15%206l-6%206%206%206%27/%3E%3C/svg%3E)_center/contain_no-repeat]"

const cellClass = "p-0 text-center"

const dayClass = "inline-grid size-8 place-items-center rounded-sm p-0 text-[13px] text-foreground tabular-nums " +
  "transition-colors duration-150 hover:bg-accent focus-visible:relative focus-visible:outline-offset-1 " +
  "not-data-[selected]:data-[today]:bg-accent data-[today]:font-semibold " +
  "not-data-[selected]:data-[outside-month]:text-muted-foreground not-data-[selected]:data-[outside-month]:opacity-55 " +
  "data-[selected]:bg-brand data-[selected]:text-brand-foreground data-[selected]:hover:bg-brand " +
  "data-[unavailable]:cursor-not-allowed data-[unavailable]:text-muted-foreground data-[unavailable]:line-through " +
  "data-[unavailable]:hover:bg-transparent " +
  "data-[disabled]:cursor-not-allowed data-[disabled]:text-muted-foreground data-[disabled]:opacity-35! " +
  "data-[disabled]:hover:bg-transparent"

type AnyPart = (target: any, ...args: Array<any>) => any

interface KitMonth {
  readonly heading: AnyPart
  readonly grid: AnyPart
  readonly cell: AnyPart
  readonly day: AnyPart
}

interface KitCalendarParts {
  readonly root: AnyPart
  readonly previous: AnyPart
  readonly next: AnyPart
  readonly weekday: AnyPart
  readonly months: readonly [KitMonth, ...Array<KitMonth>]
}

/**
 * Styles the calendar parts of the kit's `Calendar`, `RangeCalendar` or
 * `DatePicker`, and adds `header`. `cell` and `day` replace the look of every
 * cell and day, as `#ui/range-calendar` does.
 */
export function styleCalendarParts<P extends KitCalendarParts>(
  calendar: P,
  look: {
    readonly variant: CalendarVariant
    readonly cell?: string | undefined
    readonly day?: string | undefined
  }
) {
  const month = <M extends KitMonth>(shown: M): M => ({
    ...shown,
    heading: styled(shown.heading, "flex-1 text-center text-[13px] font-medium"),
    grid: styled(shown.grid, "border-separate border-spacing-x-0 border-spacing-y-0.5"),
    cell: styled(shown.cell, look.cell ?? cellClass),
    day: styled(shown.day, look.day ?? dayClass)
  })
  return {
    ...calendar,
    /** Around the header and the grid. */
    root: styled(
      calendar.root,
      "inline-flex w-fit flex-col gap-2.5 text-[13px] outline-none data-[disabled]:opacity-60",
      rootVariants[look.variant]
    ),
    /** Previous, the month and year, next. */
    header: layout("flex min-h-7 items-center gap-1"),
    previous: styled(calendar.previous, navClass, "rtl:before:rotate-180"),
    next: styled(calendar.next, navClass, "before:rotate-180 rtl:before:rotate-0"),
    weekday: styled(calendar.weekday, "h-6 w-8 p-0 text-xs font-normal text-muted-foreground"),
    months: calendar.months.map(month) as unknown as P["months"]
  }
}

/**
 * The kit's Calendar with every part styled. It takes the same props and
 * emits the same events. `CalendarHeader` and `CalendarGrid` draw the usual
 * header and table from the parts.
 */
export const Calendar = Html.component({
  name: "Calendar",
  props: CalendarProps,
  model: Schema.Struct({}),
  message: CalendarEvents,
  events: CalendarEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) => {
    const { variant = "card", ...props } = p.props
    return p.child(KitCalendar, {
      props,
      onEmit: (event) => event,
      parts: (calendar) => styleCalendarParts(calendar, { variant })
    })
  }
})

/** What a `Calendar`'s `view` closure receives. A `RangeCalendar`'s or `DatePicker`'s parts fit too. */
export type CalendarParts = Pick<
  Component.Headless.Parts<typeof Calendar>,
  "header" | "previous" | "next" | "weekday" | "weekdays" | "months"
>

/** One shown month of `calendar.months`: its `title`, `weeks`, and `heading`, `grid`, `cell` and `day` parts. */
export type CalendarMonth = CalendarParts["months"][number]

/** The usual header: previous, the title, next. `month` picks one of `calendar.months`, the first by default. */
export const CalendarHeader = <Msg>(
  h: Html.H<Msg>,
  calendar: CalendarParts,
  options: { readonly month?: CalendarMonth | undefined } = {}
) => {
  const month = options.month ?? calendar.months[0]
  return calendar.header(h.div).children(
    calendar.previous(h.button),
    month.heading(h.div).children(month.title),
    calendar.next(h.button)
  )
}

/**
 * The whole table: the weekday row and a button for every day.
 * `unavailable` strikes a day through: it stays focusable but can't be picked.
 * `month` picks one of `calendar.months`, the first by default.
 */
export const CalendarGrid = <Msg>(
  h: Html.H<Msg>,
  calendar: CalendarParts,
  options: {
    readonly month?: CalendarMonth | undefined
    readonly unavailable?: ((date: DateTime.Utc) => boolean) | undefined
  } = {}
) => {
  const month = options.month ?? calendar.months[0]
  return month.grid(h.table).children(
    h.thead(
      h.tr(
        ...calendar.weekdays.map((weekday, index) =>
          calendar.weekday({ element: h.th, index }).children(weekday.short)
        )
      )
    ),
    h.tbody(
      ...month.weeks.map((week) =>
        h.tr(
          ...week.map((date) =>
            month.cell({ element: h.td, date }).children(
              month.day({ element: h.button, date, unavailable: options.unavailable?.(date) }).children(
                String(DateTime.getPartUtc(date, "day"))
              )
            )
          )
        )
      )
    )
  )
}
