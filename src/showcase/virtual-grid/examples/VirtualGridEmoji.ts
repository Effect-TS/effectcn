import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { VirtualGrid } from "effect/ui/kit"
import { Schema } from "effect"
import { VirtualGridBody, VirtualGridCell, VirtualGridRow, VirtualGridTable, VirtualGridViewport } from "#ui/virtual-grid"

const symbols = Array.from({ length: 0x1f650 - 0x1f300 }, (_, index) => String.fromCodePoint(0x1f300 + index))
const columns = 10

const VirtualGridEmojiMessage = UiSchema.TaggedEnum({
  PickedSymbol: { symbol: Schema.String }
})

export const VirtualGridEmoji = Html.component({
  name: "VirtualGridEmoji",
  model: Schema.Struct({ picked: Schema.String }),
  message: VirtualGridEmojiMessage
}).make({
  init: () => ({ picked: symbols[0]! }),
  update: {
    PickedSymbol: (_, { symbol }) => ({ picked: symbol })
  },
  view: (h, model) =>
    h.div.class("flex flex-col gap-3").children(
      h.p.class("m-0 flex items-center gap-2 text-[13px]").children(
        h.span.class("text-muted-foreground").children("Picked"),
        h.span.class("text-2xl leading-none").children(model.picked),
        h.span.class("font-mono text-xs text-muted-foreground").children(
          `U+${model.picked.codePointAt(0)!.toString(16).toUpperCase()}`
        )
      ),
      VirtualGrid(h, {
        props: {
          rows: { count: Math.ceil(symbols.length / columns), size: 44, initialCount: 7 },
          columns: { count: columns, size: 44, initialCount: columns }
        },
        view: (virtualGrid) =>
          VirtualGridViewport(h, virtualGrid, { class: "h-72 w-fit max-w-full overflow-x-hidden p-1" }).children(
            VirtualGridTable(h, virtualGrid).attr("aria-label", "Symbols").children(
              VirtualGridBody(h, virtualGrid).children(
                virtualGrid.rows.map((row) =>
                  VirtualGridRow(h, virtualGrid, { index: row, class: "border-0 hover:bg-transparent" }).children(
                    virtualGrid.columns.flatMap((column) => {
                      const symbol = symbols[row * columns + column]
                      return symbol === undefined ? [] : [
                        VirtualGridCell(h, virtualGrid, { index: column, class: "border-0 p-0.5" }).children(
                          h.button
                            .class(
                              symbol === model.picked
                                ? "flex size-full items-center justify-center rounded-md border-0 bg-brand-soft text-xl"
                                : "flex size-full items-center justify-center rounded-md border-0 bg-transparent text-xl transition-colors duration-150 hover:bg-accent"
                            )
                            .attrs({ type: "button", "aria-pressed": symbol === model.picked ? "true" : "false" })
                            .on("click", VirtualGridEmojiMessage.PickedSymbol({ symbol }))
                            .children(symbol)
                        )
                      ]
                    })
                  )
                )
              )
            )
          )
      })
    )
})
