import { twMerge } from "tailwind-merge"
import type { View } from "@effect/ui"

type ClassValue = string | false | null | undefined

/** Default attributes for a part. `undefined` sets nothing. */
type Attributes = { readonly [name: string]: string | undefined }

/** What `styled` and `layout` take: classes, and objects of default attributes. */
type Style = ClassValue | Attributes

/** Joins class names, drops the falsy ones, and lets a later Tailwind class win over an earlier one. */
export const cn = (...classes: ReadonlyArray<ClassValue>): string => twMerge(classes.filter(Boolean).join(" "))

interface Forwardable {
  readonly forward: (place: (node: any) => any) => any
}

const isBuilder = (value: unknown): value is Forwardable =>
  typeof value === "function" || (typeof value === "object" && value !== null && "attr" in value)

const withStyle = (builder: Forwardable, style: ReadonlyArray<Style>) => {
  const classes = style.filter((item): item is ClassValue => typeof item !== "object" || item === null)
  const attributes = Object.assign({}, ...style.filter((item): item is Attributes => typeof item === "object" && item !== null))
  return builder.forward((node) => {
    let out = node.attr("class", cn(...classes, node.elementAttrs.class))
    for (const [name, value] of Object.entries<string | undefined>(attributes)) {
      if (value !== undefined && node.elementAttrs[name] === undefined) out = out.attr(name, value)
    }
    return out
  })
}

/**
 * A part with default classes and attributes. It keeps the part's exact type:
 * its tag, its arguments, its requirements, and whether it can return
 * `undefined`. The classes go under the ones the consumer sets on the element,
 * before or after the part, so `dialog.popup(h.div.class("max-w-lg"))`
 * replaces the default width, and an attribute the consumer sets wins over
 * the default one. A part that takes an options object gets them on its
 * `element`.
 *
 * `styled(dialog.close, "absolute top-3 right-3", { "aria-label": "Close" })`
 */
export const styled = <F extends (target: any, ...args: Array<any>) => any>(
  part: F,
  ...style: ReadonlyArray<Style>
): F =>
  ((target: any, ...args: Array<any>) =>
    part(
      isBuilder(target) ? withStyle(target, style) : { ...target, element: withStyle(target.element, style) },
      ...args
    )) as F

/**
 * A part with only classes and attributes, for layout that has no behaviour
 * of its own, as a dialog's header. It takes any element.
 */
export const layout = (...style: ReadonlyArray<Style>) =>
<B extends View.PartTarget<string>>(element: B): ReturnType<B["attr"]> =>
  withStyle(element as unknown as Forwardable, style)
