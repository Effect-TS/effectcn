import { type Component, View } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Menu as KitMenu, MenuEvents, MenuProps as KitMenuProps } from "@effect/ui-kit"
import { Schema } from "effect"
import { cn, layout, styled } from "#lib/cn"
import { buttonVariants } from "#ui/button"

const MenuVariant = Schema.Literals(["default", "outline", "secondary", "ghost", "destructive", "link", "menubar"])
const MenuSize = Schema.Literals(["sm", "default", "lg", "icon", "icon-sm"])

/** The kit's Menu props, and the trigger's `variant` and `size`. */
const MenuProps = Schema.Struct({
  ...KitMenuProps.fields,
  variant: Schema.optional(MenuVariant),
  size: Schema.optional(MenuSize)
})
export type MenuProps = typeof MenuProps.Type

const popup =
  "max-h-[var(--available-height)] max-w-[min(320px,var(--available-width))] min-w-[200px] origin-[var(--transform-origin)] " +
  "overflow-y-auto rounded-lg border bg-popover p-1 text-[13px] leading-snug text-foreground shadow-float outline-none " +
  "transition-[opacity,scale] duration-150 ease-out data-[nested]:min-w-[150px] " +
  "data-[starting-style]:scale-95 data-[starting-style]:opacity-0 " +
  "data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:duration-100 " +
  "data-[instant]:transition-none"

const item =
  "relative flex min-h-[30px] cursor-default items-center gap-2 rounded-sm px-2 whitespace-nowrap text-foreground " +
  "no-underline outline-none select-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground " +
  "data-[popup-open]:bg-accent data-[disabled]:opacity-45 " +
  "[&_svg]:size-[15px] [&_svg]:shrink-0 [&_svg]:text-muted-foreground"

// An item with `data-variant="destructive"` or `data-inset`.
const destructive =
  "data-[variant=destructive]:text-destructive data-[variant=destructive]:data-[highlighted]:bg-destructive/10 " +
  "data-[variant=destructive]:data-[highlighted]:text-destructive data-[variant=destructive]:[&_svg]:text-destructive"

const inset = "pl-[30px]"

const tick =
  "before:absolute before:top-1/2 before:left-[10px] before:h-[5px] before:w-[9px] before:-translate-y-[70%] " +
  "before:-rotate-45 before:border-b-2 before:border-l-2 before:border-brand before:opacity-0 before:content-[''] " +
  "data-[checked]:before:opacity-100"

const dot =
  "before:absolute before:top-1/2 before:left-[12px] before:size-1.5 before:-translate-y-1/2 before:rounded-full " +
  "before:bg-brand before:opacity-0 before:content-[''] data-[checked]:before:opacity-100"

const submenuArrow =
  "after:ml-auto after:size-1.5 after:-translate-x-0.5 after:rotate-45 after:border-t-[1.5px] after:border-r-[1.5px] " +
  "after:border-muted-foreground after:content-['']"

const menubarTrigger = cn(
  "flex h-7 cursor-default items-center gap-2 rounded-sm px-2.5 text-[13px] font-medium text-foreground select-none",
  "transition-colors duration-150 hover:bg-accent hover:text-accent-foreground focus-visible:outline-offset-0",
  "data-[popup-open]:bg-accent data-[popup-open]:text-accent-foreground",
  "data-[disabled]:pointer-events-none data-[disabled]:opacity-45",
  "group-data-[orientation=vertical]/menubar:w-full",
  "group-data-[orientation=vertical]/menubar:after:ml-auto group-data-[orientation=vertical]/menubar:after:size-1.5",
  "group-data-[orientation=vertical]/menubar:after:rotate-45 group-data-[orientation=vertical]/menubar:after:border-t-[1.5px]",
  "group-data-[orientation=vertical]/menubar:after:border-r-[1.5px] group-data-[orientation=vertical]/menubar:after:border-muted-foreground",
  "group-data-[orientation=vertical]/menubar:after:content-['']"
)

/**
 * The kit's Menu with every part styled. It takes the same props and emits
 * the same events, so `menu.item({ element: h.div, value })` is the finished
 * item and a class on the element overrides the default one. A submenu is
 * another `Menu` with `parentItem`, drawn inside the popup.
 */
export const Menu = Html.component({
  name: "Menu",
  props: MenuProps,
  model: Schema.Struct({}),
  message: MenuEvents,
  events: MenuEvents
}).make({
  init: () => ({}),
  update: ($, event) => $.emit(event),
  parts: (p) => {
    const { size, variant = "outline", ...props } = p.props
    return p.child(KitMenu, {
      props,
      onEmit: (event) => event,
      parts: (menu) => ({
        ...menu,
        /**
         * The button that opens the menu, an outline `Button` unless `variant` says otherwise.
         * `variant: "menubar"` draws it as a trigger of a `Menubar`.
         */
        trigger: styled(
          menu.trigger,
          variant === "menubar" ? menubarTrigger : buttonVariants({ variant, size, class: "group" })
        ),
        /** A chevron for inside the trigger. It turns while the popup is open. */
        chevron: <B extends View.PartTarget<"span">>(element: B): ReturnType<B["attr"]> =>
          layout(
            "mr-0.5 ml-1 size-1.5 -translate-y-px rotate-45 border-r-[1.5px] border-b-[1.5px] border-current opacity-60",
            "transition-[rotate,translate] duration-150 group-data-[popup-open]:translate-y-0.5 group-data-[popup-open]:rotate-[225deg]"
          )(element).attr("aria-hidden", "true"),
        positioner: styled(menu.positioner, "outline-none"),
        popup: styled(menu.popup, popup),
        /** An action. `data-variant="destructive"` colours it, `data-inset` lines it up with checkbox items. */
        item: styled(menu.item, item, destructive, "data-[inset]:pl-[30px]"),
        /** An item that is a real link. Chain `href`, `target` and `rel` on the element. */
        linkItem: styled(menu.linkItem, item),
        /** An item with a tick while its entry in `items` has `checked: true`. */
        checkboxItem: styled(menu.checkboxItem, item, inset, tick),
        /** An item with a dot while it is the checked one of its `radioGroup`. */
        radioItem: styled(menu.radioItem, item, inset, dot),
        /** Applied to the parent's item that opens this submenu: `menu.item({ element: submenu.submenuTrigger(h.div), value })`. */
        submenuTrigger: styled(menu.submenuTrigger, submenuArrow),
        groupLabel: styled(menu.groupLabel, "px-2 pt-1.5 pb-1 text-xs font-medium text-muted-foreground"),
        separator: styled(menu.separator, "-mx-1 my-1 h-px bg-border"),
        /** A keyboard hint at the end of an item. */
        shortcut: layout("ml-auto pl-5 text-xs tracking-wider text-muted-foreground"),
        /** The filter's input, at the top of the popup. The menu needs a `query` prop to filter. */
        input: styled(
          menu.input,
          "-mx-1 -mt-1 mb-1 block h-[34px] w-[calc(100%+0.5rem)] border-b bg-transparent px-3 outline-none",
          "placeholder:text-muted-foreground"
        ),
        list: styled(menu.list, "outline-none"),
        empty: styled(menu.empty, "px-2 py-3.5 text-center text-muted-foreground")
      })
    })
  }
})

/** What a `Menu`'s `view` closure receives. */
export type MenuParts = Component.Headless.Parts<typeof Menu>
