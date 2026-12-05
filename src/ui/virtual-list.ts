import { type Component, View } from "@effect/ui"
import { Html } from "@effect/ui/html"
import {
  VirtualList as KitVirtualList,
  VirtualListEvents,
  VirtualListProps as KitVirtualListProps
} from "@effect/ui-kit"
import { Schema } from "effect"
import { layout, styled } from "#lib/cn"

/**
 * The kit's VirtualList with every part styled, and parts for a table whose
 * body is virtual. It takes the same props and emits the same events, so
 * `virtualList.viewport(h.div)` is the finished box and a class on the
 * element overrides the default one.
 */
export const VirtualList = Html.component({
  name: "VirtualList",
  props: KitVirtualListProps,
  model: Schema.Struct({}),
  message: VirtualListEvents,
  events: VirtualListEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) =>
    p.child(KitVirtualList, {
      props: p.props,
      onEmit: (event) => event,
      parts: (virtualList) => ({
        ...virtualList,
        /**
         * The element that scrolls. It needs a bounded height: `h-80` unless
         * its class says otherwise. Leave it out for a list that scrolls with
         * the page.
         */
        viewport: styled(
          virtualList.viewport,
          "h-80 overflow-y-auto overscroll-contain rounded-md border bg-background text-[13px]"
        ),
        /**
         * The list. The kit writes its block padding inline to stand in for
         * the rows left out, so pad an element around it, and space the rows
         * with `gap`, not margins. Grid classes make a grid: the kit reads the
         * columns itself.
         */
        list: styled(virtualList.list, "flex flex-col"),
        /** One row: `{ element: h.div.key(id), index }` for each index in `items`, in order. */
        item: styled(virtualList.item, "flex min-h-9 shrink-0 items-center gap-3 border-b border-border/60 px-3"),
        /** A table whose body is virtual: a `header` and a `body` go inside. */
        table: styled(virtualList.table, "w-full border-separate border-spacing-0 text-left"),
        /** A `<thead>` that stays at the top of the viewport. Its row is row 1 of the table. */
        header: layout("sticky top-0 z-10 bg-muted text-xs text-muted-foreground"),
        /** A column's `<th>`. */
        head: <B extends View.PartTarget<"th">>(element: B): ReturnType<B["attr"]> =>
          layout("h-9 border-b px-3 font-medium whitespace-nowrap")(element).attr("scope", "col"),
        /** The `<tbody>` list. The kit adds empty spacer rows to it instead of padding. */
        body: virtualList.list,
        /** One `<tr>`: `{ element: h.tr.key(id), index }`. */
        row: styled(virtualList.item, "transition-colors duration-150 hover:bg-accent/60"),
        cell: layout("h-9 border-b border-border/60 px-3 whitespace-nowrap")
      })
    })
})

/** What a `VirtualList`'s `view` closure receives. */
export type VirtualListParts = Component.Headless.Parts<typeof VirtualList>
