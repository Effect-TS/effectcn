# effectcn

A component registry for `@effect/ui-kit`: every kit component gets a
**Tailwind CSS code component** (`src/ui/<slug>.ts`) that people install with
the shadcn CLI and then own, and a page with live examples in several
variants, the code each example runs (Preview / Code tabs with copy), and
CLI and manual installation steps. No backend.

Words (see `GLOSSARY.md`): a component's page is its **Showcase**
(`src/showcase/<slug>/`); the **Registry** is the install index the shadcn CLI
reads, never a gallery page.

Read `node_modules/@effect/ui/AGENTS.md` for the framework, and the JSDoc at the
top of `node_modules/@effect/ui-kit/src/<Name>.ts` for each kit component. Those
two are the only trustworthy documentation: Effect UI is new, so don't rely on
memory or on the web.

## Layout

```text
src/
  App.ts                    root: header, sidebar, routing, theme switcher
  routes.ts                 AppRoute
  ui/<slug>.ts              THE PRODUCT: one Tailwind component file per kit component
  lib/cn.ts                 cn(): joins classes, tailwind-merge resolves conflicts
  lib/showcase.ts           Showcase / ShowcaseExample types; globs showcase/*/index.ts
  lib/code.ts               Code: source highlighted at build time by the `?code` import
  lib/site.ts               per-route title, description, canonical, social tags, JSON-LD
  lib/markdown.ts           the Markdown twins, llms.txt and llms-full.txt, from the Showcases
  lib/registry.ts           origin, @effectcn namespace, pinned CLI, addCommand, Kit snapshot, componentDependencies
  lib/manual.ts             the manual install steps the Manual tab and the Markdown twin share
  prerender.ts              server entry of the build: renders every route to HTML
  components/               Example (Preview/Code frame), CodeBlock (copy), Icon
  components/Install.ts     a Showcase's CLI / Manual installation tabs
  pages/                    Home, ComponentPage, DocsPage
  styles/tokens.css         theme tokens (4 themes x light/dark)
  styles/themes.css         12 more themes
  styles/tailwind.css       imports Tailwind v4, maps tokens to colours, base layer
  styles/site.css           gallery chrome only (not for examples)
  showcase/<slug>/          the Showcase: a component's page on the site
    index.ts                exports `showcase: Showcase`
    examples/<Name>.ts      one Html.component per example, shown verbatim under Code
prerender/plugin.ts         after `vite build`: static HTML per route, sitemap, robots, llms files, /r
prerender/registry.ts       the Registry items (base + one per Component file) and /r/registry.json
scripts/test-registry.ts    `pnpm test:registry`: installs the built Registry into a fresh app with the CLI
.github/workflows/ci.yml    CI: tsc, tests, build and test:registry
test/smoke.test.ts          server-renders every example
test/seo.test.ts            every route's head, structured data and <h1>
```

Import aliases (package.json `imports`): `#ui/<slug>` and `#lib/<name>`, without
the `.ts`. `src/ui/button.ts` + `src/showcase/button/` are the reference. Copy
their shape.

## The ui file: `src/ui/<slug>.ts`

This is what a user copies into their project. It imports only `@effect/ui-kit`, `effect`,
`@effect/ui` / `@effect/ui/html` types, `#lib/cn`, and other `#ui/*` files when
it truly builds on them. It holds every Tailwind class of the component, so
examples and consumers write almost none.

Pick the shape by what the kit gives you:

- **Kit view function** (Button, Input, Switch, Separator...): export a wrapper
  with the same name and call shape that adds the classes and `variant` /
  `size` / `class` options, as `Button` in `src/ui/button.ts`, plus a
  `<name>Variants()` recipe when other elements should be able to take the look.
- **Kit headless component with parts** (Dialog, Select, Tabs...): export a
  headless component **with the kit's name** that builds on the kit's with
  `p.child` and hands the consumer the kit's parts already styled, so an
  example imports only `Dialog` from `#ui/dialog` and writes
  `dialog.popup(h.div).children(dialog.title(h.h2).children("Settings"))`.
  `src/ui/dialog.ts` is the reference; copy its shape:
  - `props`: the kit's props schema, plus the look's options (`size`,
    `variant`) as optional literals. `parts` takes them off `p.props` and
    passes the rest to the kit.
  - `model: Schema.Struct({})`, `message` and `events` both the kit's events
    schema, `update: ($, event) => $.emit(event)`, and
    `onEmit: (event) => event`: the consumer hears the kit's events unchanged.
  - Wrap each of the kit's parts with `styled(kit.part, "classes", ...)` from
    `#lib/cn`. It keeps the part's exact type (tag, arguments, requirements,
    `undefined` from an optional part), and the consumer's own classes win
    over its defaults through `cn`, wherever they chain them. Never restate a
    part's signature by hand (`<B extends View.PartTarget<"div">>(element: B) => ...`)
    just to add classes.
  - Default attributes go in the same call as objects:
    `styled(dialog.close, "classes", { "aria-label": "Close" })`,
    `layout("classes", { role: "status" })`, values from props or the kit's
    parts (`{ "data-size": size, "data-disabled": slider.disabled ? "" : undefined }`).
    `undefined` sets nothing, and an attribute the consumer or the kit sets
    on the element wins. Write a part by hand only when it needs more (an
    event handler, two kit parts on one element, a second argument, default
    options): annotate it `ReturnType<B["attr"]>` and say in a comment why it
    isn't `styled`.
  - A kit component with no events (Field, Toolbar): `message: Schema.Never`,
    `update: ($) => $.model`, and no `events` or `onEmit`.
  - Name parts by the kit: when a kit part and an older helper had different
    names for the same thing, the kit's name wins.
  - Layout with no behaviour of its own (a dialog's header and footer) is a
    part too: `header: layout("flex flex-col gap-1.5")`, applied as
    `dialog.header(h.div)`.
  - Spread the kit's parts first (`...dialog`) so states such as `open` and
    parts you don't restyle pass through.
  - A part that adds markup can't create elements (there is no `h` in
    `parts`): draw icons with CSS, as `before:` / `after:` shapes or a mask
    of the SVG path
    (`before:[mask:url(data:image/svg+xml,...)_center/contain_no-repeat] before:bg-current`),
    or keep a plain function that takes `h` for that one piece.
  - Helpers that examples shouldn't import (a class recipe used inside the
    file) are `export function`, not `export const`, so the page's Usage
    line, which lists the `export const`s, shows only what to import.
  - Careful wrapping a component that goes inside a kit root: a root that
    recognises its children by identity (Accordion numbering its
    `AccordionItem`s) silently stops recognising a wrapped child. Before
    wrapping one, look in the kit source for `component ===`-style checks
    and redo that work in the styled root (as `src/ui/accordion.ts` does).
  - Export `<Name>Parts = Component.Headless.Parts<typeof <Name>>` for
    functions that take the parts.
  Examples import the component from `#ui/<slug>`, not `@effect/ui-kit`;
  import the kit only for what the file doesn't wrap (schemas, other
  components).
- Every helper accepts an optional `class` (merged with `cn`) where overriding
  makes sense, and `variant` / `size` options where the component has them.

Tailwind rules:

- Tailwind v4. Colours come from the theme tokens only: `bg-background`,
  `text-foreground`, `bg-muted`, `text-muted-foreground`, `bg-accent`,
  `border-border` (default), `border-input`, `ring-ring`, `bg-primary`,
  `text-primary-foreground`, `bg-secondary`, `bg-brand`,
  `text-brand-foreground`, `bg-brand-soft`, `bg-brand-wash`, `bg-destructive`,
  `bg-popover`, `bg-card`, `text-success`, `text-warning`; radius `rounded-xs`
  / `rounded-sm` / `rounded-md` (8px, the default control) / `rounded-lg`;
  `shadow-sm`, `shadow-float` (popups); `font-mono`. No hex colours, no
  Tailwind palette colours (`bg-zinc-100`), no `dark:` needed (tokens flip).
  Selected / checked / filled states use `brand`.
- State comes from the data attributes the kit sets, with Tailwind's data
  variants: `data-[checked]:bg-brand`, `data-[disabled]:opacity-50`,
  `data-[highlighted]:bg-accent`, `data-[starting-style]:opacity-0`,
  `data-[ending-style]:scale-95`, `group-data-[open]:rotate-180`. Never toggle
  classes from the Model for something the kit already exposes.
- Class strings must be complete literals in the file (Tailwind scans the
  source): no `"bg-" + color`. Use lookup objects of full strings for variants.
- Arbitrary values are fine for the kit's CSS variables:
  `w-[var(--anchor-width)]`, `h-[var(--collapsible-panel-height)]`,
  `translate-x-[var(--active-tab-left)]`.
- If something truly can't be said in utilities (a keyframe), say so in your
  report; don't add CSS files.
- Look: minimal, 13-14px text (`text-[13px]`, `text-sm`), 1px
  borders, `rounded-md`, 150ms transitions, popups `rounded-lg border
  bg-popover shadow-float` with a short fade + scale enter/exit.

## Examples: `src/showcase/<slug>/examples/<Name>.ts`

One file per example, each exporting one `Html.component` with no props, whose
name is unique in the whole app and starts with the kit component's name
(`SwitchSizes`, `DialogNested`). The file is displayed as the example's code,
so it must be complete and idiomatic: imports from `@effect/ui`,
`@effect/ui/html`, `@effect/ui-kit`, `effect`, `#ui/<slug>` and other `#ui/*`
files that exist (`#ui/button` always does; prefer the component's own file and `#ui/button`).
Layout around the component is plain Tailwind utilities
(`flex items-center gap-2`). No `ui-*` or `demo-*` class names anywhere. No
comments that narrate.

Each page needs **at least 4 examples, usually 5-7**: the first is the hero
(the most representative use), then real variants that expand on what the kit
offers: sizes, visual variants, disabled / read-only /
invalid states, with icons or descriptions, orientation, controlled patterns,
composition with another component, a realistic "in a form / in a card" use.
Every example must actually work when clicked and with the keyboard.

## The Showcase: `src/showcase/<slug>/index.ts`

Export `showcase: Showcase` (see `src/lib/showcase.ts` and the button
Showcase): `source` from `../../ui/<slug>.ts?code`, each example's `code` from
`./examples/<Name>.ts?code`, `description` (one sentence), `kind`, and the
`parts`, `props`, `events` and `dataAttributes` tables from the kit's JSDoc
(the ones a user needs, not every one). There is no `css` or `imports` field
any more, and no `.css` file in the folder: delete any you wrote.

## Rules that bite

- effectcn is its own product: name no other component library in anything a
  visitor can see (page text, descriptions, example code and data, comments in
  `src/ui`). The one exception: docs may say effectcn is a registry for the
  shadcn CLI and name that CLI (`shadcn add @effectcn/<name>`, see
  `docs/adr/0001-shadcn-registry-no-own-cli.md`). People in examples are made
  up, with images from `/avatars/*.svg`.

- No accent side borders: never mark a selected, active or highlighted item
  with a coloured bar on one edge (`border-left`, `box-shadow: inset 2px 0 ...`,
  a `::before` stripe). Use a background fill, or a weight or colour change.

- `tsconfig` has `strict`, `exactOptionalPropertyTypes`, `noUnusedLocals`.
- Messages are past-tense facts (`ToggledNotifications`, `RequestedOpenDialog`),
  never `Set*`. A parent's message for a kit event names the control.
- The kit holds no value state: `checked`, `open`, `value` live in the
  example's Model, passed as props, changed in `update` from `onEmit`.
- Two children of one kit component in one view each need a `key`.
- Name the `view` closure's argument after the component in full
  (`view: (dialog) => ...`; `parts` when the name is reserved, as `switch`).
- Icons: there is no icon package. Draw small inline SVGs with
  `h.el("svg").attrs({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2" }).children(h.el("path").attr("d", "..."))`,
  or use CSS (borders, masks, `::before`) for chevrons, ticks and dots.
- `.class("a b")` takes tokens; `.attr(name, value | undefined)`;
  `.attrs({...})`; `.style({...})`; `.on("click", Message())`;
  `.on("input", ({ value }) => Message({ value }))`; `.value(model.text)`.
- Only edit your own `src/ui/<slug>.ts` files and `src/showcase/<slug>/`
  folders. If the shell (`src/lib`, `src/components`, `src/pages`,
  `src/styles`, `src/App.ts`) or `src/ui/button.ts`'s existing API needs a
  change, say so in your report instead.

## Pages are prerendered

The build renders every route on the server, so a page must render without a
browser: `document`, `window` and `localStorage` only inside Commands, mounts
and Subscriptions, never in `init`, `view` or at module top level. A new
component gets its title, description, sitemap entry, Markdown twin and
`llms.txt` line from its Showcase, so write `description` as one plain
sentence that says what the component does.

## Checking

```sh
pnpm exec tsc                          # whole project; fix only your own files' errors
pnpm exec vitest run -t "<slug>/"      # server-renders the page's examples
```

Run `pnpm dev`, then open `/components/<slug>` in the browser to click
through each example in light and dark and in the Cornflower theme.

Example component names must not collide with helper names exported from
`src/ui` (`SliderWithValue`, not `SliderValue`).
