import { twMerge } from "tailwind-merge"
import type { View } from "@effect/ui"

type ClassValue = string | false | null | undefined

/** Joins class names, drops the falsy ones, and lets a later Tailwind class win over an earlier one. */
export const cn = (...classes: ReadonlyArray<ClassValue>): string => twMerge(classes.filter(Boolean).join(" "))

interface Classable {
  readonly forward: (place: (node: any) => any) => any
}

const isBuilder = (value: unknown): value is Classable =>
  typeof value === "function" || (typeof value === "object" && value !== null && "attr" in value)

const withClasses = (builder: Classable, classes: ReadonlyArray<ClassValue>) =>
  builder.forward((node) => node.attr("class", cn(...classes, node.elementAttrs.class)))

/**
 * A part with default classes. It keeps the part's exact type: its tag, its
 * arguments, its requirements, and whether it can return `undefined`. The
 * classes go under the ones the consumer sets on the element, before or after
 * the part, so `dialog.popup(h.div.class("max-w-lg"))` replaces the default
 * width. A part that takes an options object gets the classes on its `element`.
 */
export const styled = <F extends (target: any, ...args: Array<any>) => any>(
  part: F,
  ...classes: ReadonlyArray<ClassValue>
): F =>
  ((target: any, ...args: Array<any>) =>
    part(
      isBuilder(target) ? withClasses(target, classes) : { ...target, element: withClasses(target.element, classes) },
      ...args
    )) as F

/**
 * A part with only classes, for layout that has no behaviour of its own, as a
 * dialog's header. It takes any element.
 */
export const layout = (...classes: ReadonlyArray<ClassValue>) =>
<B extends View.PartTarget<string>>(element: B): ReturnType<B["attr"]> =>
  withClasses(element as unknown as Classable, classes)
