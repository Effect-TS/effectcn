import type { View } from "effect/ui"
import type { Html } from "effect/ui/html"
import type { Code } from "./code.ts"

/** One live example of a component: a title, its source, and how to render it. */
export interface ShowcaseExample {
  /** Unique within the page. Used as the anchor and the child key. */
  readonly id: string
  readonly title: string
  readonly description?: string
  /** `import code from "./examples/Name.ts?code"` */
  readonly code: Code
  /** `(h) => Name(h, {})`. The example is a component of its own. */
  readonly render: <M>(h: Html.H<M>) => View.Input<M>
  /** Stretch the preview instead of centring it. */
  readonly layout?: "center" | "stretch"
}

/** A Showcase: the page of one component, an `effect/ui/kit` component or a styled element. */
export interface Showcase {
  /** The URL segment, kebab-case: `alert-dialog`. */
  readonly slug: string
  /** The export's name in `effect/ui/kit`, `AlertDialog`, or for an element the name of its main helper, `Badge`. */
  readonly name: string
  /** One sentence shown under the title. */
  readonly description: string
  /**
   * `view-function` keeps no state and takes no key. `component` is headless with parts. `module` is a helper module.
   * `element` has no kit component of its own: plain elements, or kit components it builds on, styled with Tailwind CSS.
   */
  readonly kind: "component" | "view-function" | "module" | "element"
  /** `import source from "../../ui/<slug>.ts?code"`: the Tailwind component file a user copies. */
  readonly source: Code
  /** The first example is the hero at the top of the page. */
  readonly examples: ReadonlyArray<ShowcaseExample>
  /** The parts the `view` closure receives, for the anatomy table. */
  readonly parts?: ReadonlyArray<{ readonly name: string; readonly description: string }>
  /** The props worth knowing, for the API table. */
  readonly props?: ReadonlyArray<{ readonly name: string; readonly type: string; readonly description: string }>
  /** The events mapped in `onEmit` (or `on<Event>` options). */
  readonly events?: ReadonlyArray<{ readonly name: string; readonly description: string }>
  /** The data attributes to style against. */
  readonly dataAttributes?: ReadonlyArray<{ readonly name: string; readonly description: string }>
}

const modules = import.meta.glob<{ readonly showcase: Showcase }>("../showcase/*/index.ts")

/** Every component page, sorted by name. Filled by `loadShowcases` before the app mounts. */
export let showcases: ReadonlyArray<Showcase> = []

/**
 * Loads every Showcase. One that fails to load is left out and reported
 * in the console, so a broken page never takes the whole site down.
 */
export const loadShowcases = async (): Promise<void> => {
  const results = await Promise.allSettled(Object.values(modules).map((load) => load()))
  const failed = results.filter((result) => result.status === "rejected")
  for (const failure of failed) console.warn("A component page failed to load", failure.reason)
  showcases = results
    .flatMap((result) => (result.status === "fulfilled" ? [result.value.showcase] : []))
    .sort((a, b) => a.name.localeCompare(b.name))
}

export const findShowcase = (slug: string): Showcase | undefined =>
  showcases.find((showcase) => showcase.slug === slug)

/** The kit component's source, or for an element its Component file in this repository. */
export const sourceUrl = (showcase: Showcase): string =>
  showcase.kind === "element"
    ? `https://github.com/Effect-TS/effectcn/blob/main/src/ui/${showcase.slug}.ts`
    : `https://github.com/Effect-TS/effect/blob/main/packages/effect/src/ui/kit/${showcase.name}.ts`
