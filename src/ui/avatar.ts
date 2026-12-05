import { type Component, View } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Avatar as KitAvatar, AvatarProps as KitAvatarProps } from "@effect/ui-kit"
import { Schema } from "effect"
import { cn, layout, styled } from "#lib/cn"

const sizes = {
  xs: "size-6 text-[10px]",
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-12 text-base",
  xl: "size-16 text-xl"
} as const

const shapes = {
  circle: "rounded-full",
  rounded: "rounded-md",
  square: "rounded-none"
} as const

const variants = {
  default: "bg-muted text-muted-foreground",
  brand: "bg-brand-soft text-brand-soft-foreground [&>[data-slot=fallback]]:border-transparent"
} as const

const statuses = {
  online: "bg-success",
  away: "bg-warning",
  offline: "bg-muted-foreground"
} as const

const AvatarSize = Schema.Literals(["xs", "sm", "md", "lg", "xl"])
const AvatarShape = Schema.Literals(["circle", "rounded", "square"])
const AvatarVariant = Schema.Literals(["default", "brand"])

export type AvatarSize = typeof AvatarSize.Type
export type AvatarShape = typeof AvatarShape.Type
export type AvatarVariant = typeof AvatarVariant.Type
export type AvatarStatusValue = keyof typeof statuses

/** The kit's Avatar props, and the root's `size`, `shape` and `variant`. */
const AvatarProps = Schema.Struct({
  ...KitAvatarProps.fields,
  size: Schema.optional(AvatarSize),
  shape: Schema.optional(AvatarShape),
  variant: Schema.optional(AvatarVariant)
})
export type AvatarProps = typeof AvatarProps.Type

interface Look {
  readonly size?: AvatarSize | undefined
  readonly shape?: AvatarShape | undefined
  readonly variant?: AvatarVariant | undefined
}

const rootClass = (look: Look) =>
  cn(
    "relative inline-flex shrink-0 align-middle leading-none font-medium select-none",
    sizes[look.size ?? "md"],
    shapes[look.shape ?? "circle"],
    variants[look.variant ?? "default"]
  )

const fallbackClass = "flex size-full items-center justify-center rounded-[inherit] border [&_svg]:size-[55%]"

/**
 * The kit's Avatar with every part styled. It takes the same props, so
 * `avatar.root(h.span)` is the finished circle and a class on the element
 * overrides the default one.
 */
export const Avatar = Html.component({
  name: "Avatar",
  props: AvatarProps,
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  parts: (p) => {
    const { shape, size, variant, ...props } = p.props
    return p.child(KitAvatar, {
      props,
      parts: (avatar) => ({
        ...avatar,
        /** The `<span>` that holds the image and the fallback. It doesn't clip, so a status dot can overhang it. */
        root: styled(avatar.root, rootClass({ size, shape, variant })),
        /** The picture. `undefined` until it has loaded. Chain `.attr("alt", ...)`. */
        image: styled(avatar.image, "block size-full rounded-[inherit] object-cover"),
        /** The initials or icon shown while the picture isn't loaded. `undefined` otherwise, so chain with `?.children(...)`. */
        fallback: styled(avatar.fallback, fallbackClass, variant === "brand" && "border-transparent"),
        /** A dot on the avatar's corner, after the image and the fallback: `avatar.status(h.span, "online")`. */
        // Not `layout`: the status is the part's second argument, so the colour and label vary per call.
        status: <B extends View.PartTarget<"span">>(element: B, status: AvatarStatusValue): ReturnType<B["attr"]> =>
          layout(
            "absolute right-0 bottom-0 size-[28%] min-h-2 min-w-2 rounded-full ring-2 ring-background",
            statuses[status],
            { role: "img", "aria-label": status }
          )(element)
      })
    })
  }
})

/** What an `Avatar`'s `view` closure receives. */
export type AvatarParts = Component.Headless.Parts<typeof Avatar>

/** A counter that sits in a group as one more avatar: `AvatarCount(h, { count: 3 })` draws "+3". */
export const AvatarCount = <Msg>(h: Html.H<Msg>, options: Look & { readonly count: number }) =>
  h.span.class(rootClass(options)).children(
    h.span.class(fallbackClass).attrs({ "data-slot": "fallback", "aria-label": `${options.count} more` })
      .children(`+${options.count}`)
  )

/** A stack in which each avatar overlaps the one before it. */
export const AvatarGroup = <Msg>(h: Html.H<Msg>, options: { readonly class?: string | undefined } = {}) =>
  h.div.class(cn("flex items-center *:ring-2 *:ring-background [&>*+*]:-ml-2.5", options.class))
