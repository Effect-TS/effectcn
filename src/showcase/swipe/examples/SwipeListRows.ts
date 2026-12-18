import { Command, Mount, UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Swipe } from "effect/ui/kit"
import { Effect, Schema } from "effect"
import { Button } from "#ui/button"
import {
  swipeActionVariants,
  swipeCollapseVariants,
  swipeTrackVariants,
  swipeUnderlayVariants,
  swipeVariants
} from "#ui/swipe"

const messages = [
  { id: "invoice", from: "Ada Brennan", subject: "Invoice #1042 for November" },
  { id: "offsite", from: "Linus Ferreira", subject: "Offsite agenda, draft two" },
  { id: "access", from: "Grace Mbeki", subject: "Can I get access to the staging board?" },
  { id: "lunch", from: "Theo Lindqvist", subject: "Lunch on Friday?" }
]

const Row = Schema.Struct({
  id: Schema.String,
  key: Schema.String,
  swiping: Schema.Boolean,
  leaving: Schema.NullOr(Swipe.Direction)
})

const Last = Schema.Struct({ id: Schema.String, index: Schema.Number, action: Schema.Literals(["Archived", "Deleted"]) })

const SwipeListRowsMessage = UiSchema.TaggedEnum({
  SwipedRow: { id: Schema.String, event: Swipe.Event },
  ClickedArchive: { id: Schema.String },
  ClickedDelete: { id: Schema.String },
  FinishedRowExit: { id: Schema.String },
  ClickedUndo: {}
})

const WaitForRowExit = Command.make("WaitForRowExit", { args: { id: Schema.String } }, ({ id }) =>
  Effect.sleep("340 millis").pipe(Effect.as(SwipeListRowsMessage.FinishedRowExit({ id }))))

const icon = <Msg>(h: Html.H<Msg>, d: string) =>
  h.el("svg")
    .attrs({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2" })
    .children(h.el("path").attr("d", d))

const archiveIcon = "M21 8v13H3V8M1 3h22v5H1zM10 12h4"
const deleteIcon = "M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"

export const SwipeListRows = Html.component({
  name: "SwipeListRows",
  model: Schema.Struct({ rows: Schema.Array(Row), last: Schema.NullOr(Last), undos: Schema.Number }),
  message: SwipeListRowsMessage
}).make({
  init: () => ({
    rows: messages.map(({ id }) => ({ id, key: id, swiping: false, leaving: null })),
    last: null,
    undos: 0
  }),
  update: {
    SwipedRow: ($, { event, id }) => {
      const next = $.evolve({
        rows: (rows) =>
          rows.map((row) =>
            row.id !== id ? row : {
              ...row,
              swiping: event._tag === "Started",
              leaving: event._tag === "Dismissed" ? event.direction : row.leaving
            }
          )
      })
      return event._tag === "Dismissed" ? next.run(WaitForRowExit.make({ id })) : next
    },
    ClickedArchive: ($, { id }) =>
      $.evolve({ rows: (rows) => rows.map((row) => row.id === id ? { ...row, leaving: "right" as const } : row) })
        .run(WaitForRowExit.make({ id })),
    ClickedDelete: ($, { id }) =>
      $.evolve({ rows: (rows) => rows.map((row) => row.id === id ? { ...row, leaving: "left" as const } : row) })
        .run(WaitForRowExit.make({ id })),
    FinishedRowExit: ($, { id }) => {
      const index = $.model.rows.findIndex((row) => row.id === id)
      const row = $.model.rows[index]
      if (row === undefined || row.leaving === null) return $.model
      return $.evolve({
        rows: (rows) => rows.filter((other) => other.id !== id),
        last: { id, index, action: row.leaving === "right" ? "Archived" as const : "Deleted" as const }
      })
    },
    ClickedUndo: ($) => {
      const last = $.model.last
      if (last === null) return $.model
      const row = { id: last.id, key: `${last.id}-${$.model.undos + 1}`, swiping: false, leaving: null }
      return $.evolve({
        rows: (rows) => [...rows.slice(0, last.index), row, ...rows.slice(last.index)],
        last: null,
        undos: (undos) => undos + 1
      })
    }
  },
  view: (h, model) => {
    const last = model.last === null ? undefined : messages.find(({ id }) => id === model.last?.id)
    return h.div.class("flex w-full max-w-md flex-col").children(
      model.rows.map((row) => {
        const message = messages.find(({ id }) => id === row.id)!
        return h.div.key(row.key).class(swipeCollapseVariants({ class: "pb-1.5" })).children(
          h.div.class(swipeTrackVariants()).children(
            h.div.class(swipeUnderlayVariants()).attr("aria-hidden", "true").children(
              h.span.class(swipeActionVariants({ tone: "brand" })).children(icon(h, archiveIcon), "Archive"),
              h.span.class(swipeActionVariants({ tone: "destructive" })).children("Delete", icon(h, deleteIcon))
            ),
            h.div
              .class(swipeVariants({ variant: "row", class: "rounded-md border" }))
              .attr("data-swiping", row.swiping ? "" : undefined)
              .attr("data-swipe-direction", row.leaving ?? undefined)
              .onMount(
                Swipe.TrackSwipe({ directions: row.leaving === null ? ["left", "right"] : [] }).pipe(
                  Mount.map((event) => SwipeListRowsMessage.SwipedRow({ id: row.id, event }))
                )
              )
              .children(
                h.div.class("flex min-w-0 flex-1 flex-col").children(
                  h.span.class("font-medium").children(message.from),
                  h.span.class("truncate text-muted-foreground").children(message.subject)
                ),
                Button(h, { variant: "ghost", size: "icon-sm", onPress: SwipeListRowsMessage.ClickedArchive({ id: row.id }) })
                  .attr("aria-label", `Archive "${message.subject}"`)
                  .children(icon(h, archiveIcon)),
                Button(h, { variant: "ghost", size: "icon-sm", onPress: SwipeListRowsMessage.ClickedDelete({ id: row.id }) })
                  .attr("aria-label", `Delete "${message.subject}"`)
                  .children(icon(h, deleteIcon))
              )
          )
        )
      }),
      h.div.class("flex h-8 items-center justify-between gap-3 text-xs text-muted-foreground").attr("aria-live", "polite")
        .children(
          model.last === null || last === undefined
            ? model.rows.length === 0 ? "Inbox zero." : "Swipe right to archive, left to delete."
            : `${model.last.action} "${last.subject}".`,
          model.last === null
            ? null
            : Button(h, { variant: "link", size: "sm", onPress: SwipeListRowsMessage.ClickedUndo() }).children("Undo")
        )
    )
  }
})
