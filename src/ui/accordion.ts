import { type Component, View } from "@effect/ui"
import { Html } from "@effect/ui/html"
import {
  Accordion as KitAccordion,
  AccordionEvents,
  AccordionItem as KitAccordionItem,
  AccordionItemEvents,
  AccordionItemProps,
  AccordionProps as KitAccordionProps
} from "@effect/ui-kit"
import { Schema } from "effect"
import { layout, styled } from "#lib/cn"

const variants = {
  default: "",
  card: "overflow-hidden rounded-lg border bg-card shadow-sm",
  separated: "grid gap-2"
} as const

const AccordionVariant = Schema.Literals(["default", "card", "separated"])
export type AccordionVariant = typeof AccordionVariant.Type

// The kit's root numbers the kit's items it holds; these are ours, so number them the same way.
const numbered = (node: View.Node<any, any>): View.Node<any, any> => {
  let index = 0
  const visit = (child: View.Node<any, any>): View.Node<any, any> => {
    if (child._tag === "Child" && (child.component as unknown) === AccordionItem) {
      const at = index++
      const props = child.props as AccordionItemProps
      return props.index === undefined ? { ...child, props: { ...props, index: at } } : child
    }
    if (child._tag !== "Element") return child
    const children = child.children.map(visit)
    return children.every((next, i) => next === child.children[i]) ? child : { ...child, children }
  }
  return visit(node)
}

/** The kit's Accordion props, and the `variant` that restyles the items inside it. */
const AccordionProps = Schema.Struct({ ...KitAccordionProps.fields, variant: Schema.optional(AccordionVariant) })
export type AccordionProps = typeof AccordionProps.Type

/**
 * The kit's Accordion with its root styled. Draw `AccordionItem`s inside its
 * root: they read the `variant` from the root's `data-variant`.
 */
export const Accordion = Html.component({
  name: "Accordion",
  props: AccordionProps,
  model: Schema.Struct({}),
  message: AccordionEvents,
  events: AccordionEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) => {
    const { variant = "default", ...props } = p.props
    return p.child(KitAccordion, {
      props,
      onEmit: (event) => event,
      parts: (accordion) => ({
        ...accordion,
        variant,
        /** The `<div>` around the items. It numbers the `AccordionItem`s inside, as the kit's does. */
        // Not `styled`: it builds the element to number the items inside it.
        root: <B extends View.PartTarget<"div">>(element: B): ReturnType<B["attr"]> =>
          styled(accordion.root, "group/accordion w-full", variants[variant], { "data-variant": variant })(element)
            .forward((node: any) => numbered(View.build(node, [])))
      })
    })
  }
})

/** What an `Accordion`'s `view` closure receives. */
export type AccordionParts = Component.Headless.Parts<typeof Accordion>

/**
 * The kit's AccordionItem with every part styled. It takes the same props and
 * emits the same events.
 */
export const AccordionItem = Html.component({
  name: "AccordionItem",
  props: AccordionItemProps,
  model: Schema.Struct({}),
  message: AccordionItemEvents,
  events: AccordionItemEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) =>
    p.child(KitAccordionItem, {
      props: p.props,
      onEmit: (event) => event,
      parts: (item) => ({
        ...item,
        root: styled(
          item.root,
          "border-b group-data-[variant=card]/accordion:last:border-b-0 " +
            "group-data-[variant=separated]/accordion:rounded-md group-data-[variant=separated]/accordion:border " +
            "group-data-[variant=separated]/accordion:bg-card group-data-[variant=separated]/accordion:transition-colors " +
            "group-data-[variant=separated]/accordion:duration-150 " +
            "group-data-[variant=separated]/accordion:data-[open]:border-brand " +
            "group-data-[variant=separated]/accordion:data-[open]:bg-brand-wash"
        ),
        header: styled(item.header, "m-0 flex"),
        /** The button that opens and closes the item, with a chevron drawn by `::after`. */
        trigger: styled(
          item.trigger,
          "flex w-full flex-1 items-center gap-2.5 rounded-xs py-3.5 text-left text-sm font-medium text-foreground " +
            "underline-offset-4 hover:underline data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 " +
            "data-[disabled]:no-underline [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground " +
            "after:mr-1 after:mb-1 after:ml-auto after:size-[7px] after:shrink-0 after:rotate-45 after:border-r-[1.5px] " +
            "after:border-b-[1.5px] after:border-muted-foreground after:transition-transform after:duration-200 " +
            "data-[panel-open]:after:mb-0 data-[panel-open]:after:mt-1 data-[panel-open]:after:rotate-[225deg] " +
            "group-data-[variant=card]/accordion:rounded-none group-data-[variant=card]/accordion:px-4 " +
            "group-data-[variant=card]/accordion:-outline-offset-2 group-data-[variant=card]/accordion:hover:bg-muted " +
            "group-data-[variant=card]/accordion:hover:no-underline " +
            "group-data-[variant=separated]/accordion:rounded-md group-data-[variant=separated]/accordion:px-3.5 " +
            "group-data-[variant=separated]/accordion:py-3 group-data-[variant=separated]/accordion:hover:no-underline"
        ),
        /** The panel, whose height animates from the kit's `--accordion-panel-height`. */
        panel: styled(
          item.panel,
          "h-[var(--accordion-panel-height)] overflow-hidden text-[13px] leading-relaxed text-muted-foreground " +
            "transition-[height] duration-200 ease-out data-[starting-style]:h-0 data-[ending-style]:h-0"
        ),
        /** The padding inside a panel. The panel itself has none, so it can shrink to nothing. */
        content: layout(
          "pr-6 pb-3.5 [&_p]:m-0 [&_p+p]:mt-2 group-data-[variant=card]/accordion:px-4 " +
            "group-data-[variant=card]/accordion:pb-4 group-data-[variant=separated]/accordion:px-3.5"
        )
      })
    })
})

/** What an `AccordionItem`'s `view` closure receives. */
export type AccordionItemParts = Component.Headless.Parts<typeof AccordionItem>
