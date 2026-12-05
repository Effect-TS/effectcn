# A headless kit component ships as a styled component over the kit's

For every `@effect/ui-kit` component that is headless with parts (Dialog,
Select, Tabs...), `src/ui/<slug>.ts` exports a component with the kit's name
that builds on the kit's with `p.child` and hands the consumer the kit's parts
already styled. An example imports only `Dialog` from `#ui/dialog` and writes
`dialog.popup(h.div)`; the look comes with the part.

It replaces part helpers that took `h` and the kit's parts object
(`DialogPopup(h, dialog)`). Those made every consumer call read differently
from the kit's own API, and every page taught two vocabularies.

Each part is restyled with `styled(kit.part, "classes", { attr })` from
`#lib/cn`, which returns the kit's part with its exact type (tag, arguments,
requirements, `undefined` from an optional part). Restating a part's generic
signature by hand to add classes, as the kit's own Drawer and Popover do over
Dialog, is what made the first sketch of this design verbose. `styled` puts
its classes and attributes under the consumer's through `forward` and `cn`,
so `dialog.popup(h.div.class("max-w-lg"))` replaces the default width: a plain
`b.class(...)` in a part would keep both classes and let CSS order decide.

## Considered options

- **Keep the part helpers**: no wrapper component and no extra `update` per
  event, but two APIs on every page.
- **An overload of the framework's `p.part` that takes a part**
  (`p.part(dialog.popup, (b) => b.class(...))`): the same idea in
  `@effect/ui`. It needs to handle optional parts and class merging the way
  `styled` does, and a release we don't control. `styled` can move upstream
  later without changing any ui file's shape.

## Consequences

- Each styled component is one more component instance, and each kit event
  goes through one more `update` (`($, event) => $.emit(event)`).
- Look options that were helper options (`size`, `variant`) are props of the
  styled component.
- A part can't create elements (there is no `h` in `parts`): icons are CSS
  shapes or masks, and markup-heavy pieces (a calendar grid) stay functions
  that take `h` and the parts.
- Kit components that are view functions over another (AlertDialog,
  ContextMenu) can't be wrapped with `p.child`. ContextMenu stays a function
  over the styled Menu; AlertDialog wraps the kit's Dialog with the kit
  AlertDialog's settings, which we must follow by hand when the kit changes.
- A kit root that recognises its children by identity breaks silently when
  the child is wrapped. Accordion numbers its items this way, so the styled
  Accordion repeats that numbering, which we must also follow by hand.
- The kit's typed-value builders (`makeSelect`, `makeRadioGroup`...) aren't
  wrapped: the styled Select, Tabs, RadioGroup and ToggleGroup take `string`
  values.
