import type { Component } from "@effect/ui"
import { Html } from "@effect/ui/html"
import {
  DirectionProvider as KitDirectionProvider,
  DirectionProviderProps as KitDirectionProviderProps
} from "@effect/ui-kit"
import { Schema } from "effect"
import { layout } from "#lib/cn"

/**
 * The kit's DirectionProvider, with a `region` part. The kit's provider tells
 * the components inside which way the arrow keys go, but writes no
 * attribute: `directionProvider.region(h.div)` sets `dir` on the element, so
 * the browser lays the text out the same way. The components inside still
 * read the kit's provider, which this one mounts.
 */
export const DirectionProvider = Html.component({
  name: "DirectionProvider",
  props: KitDirectionProviderProps,
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  parts: (p) =>
    p.child(KitDirectionProvider, {
      props: p.props,
      parts: (directionProvider) => ({
        ...directionProvider,
        /** The element the direction applies to: any element, with `dir` set. */
        region: layout("text-start", { dir: directionProvider.direction })
      })
    })
})

/** What a `DirectionProvider`'s `view` closure receives. */
export type DirectionProviderParts = Component.Headless.Parts<typeof DirectionProvider>
