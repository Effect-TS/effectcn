import { Html } from "effect/ui/html"
import { Avatar } from "effect/ui/kit"
import { Schema } from "effect"
import { AvatarFallback, AvatarImage, AvatarRoot } from "#ui/avatar"
import {
  Timeline,
  TimelineBody,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineHeader,
  TimelineItem,
  TimelineSeparator,
  TimelineTime,
  TimelineTitle
} from "#ui/timeline"

const comments = [
  { id: "c1", name: "Ada Moreau", initials: "AM", src: "/avatars/ada.svg", action: "created the issue", time: "2h ago", body: "Exports time out for workspaces with more than 10k rows." },
  { id: "c2", name: "Theo Lindqvist", initials: "TL", src: "/avatars/theo.svg", action: "assigned Noor", time: "1h ago", body: null },
  { id: "c3", name: "Noor Haddad", initials: "NH", src: "/avatars/noor.svg", action: "commented", time: "40m ago", body: "Reproduced. We stream the rows now; a fix is up for review." },
  { id: "c4", name: "Mira Santos", initials: "MS", src: "/avatars/mira.svg", action: "closed the issue", time: "5m ago", body: null }
]

export const TimelineAvatars = Html.component({
  name: "TimelineAvatars",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    Timeline(h, { class: "w-full max-w-sm" }).attr("aria-label", "Issue history").children(
      comments.map(({ action, body, id, initials, name, src, time }) =>
        TimelineItem(h).children(
          TimelineSeparator(h).children(
            TimelineDot(h, { variant: "avatar" }).children(
              Avatar(h, {
                key: id,
                props: { src },
                view: (avatar) =>
                  AvatarRoot(h, avatar, { size: "sm" }).children(
                    AvatarImage(h, avatar, { alt: "" }),
                    AvatarFallback(h, avatar)?.children(initials)
                  )
              })
            ),
            TimelineConnector(h)
          ),
          TimelineContent(h).children(
            TimelineHeader(h).children(
              TimelineTitle(h, { class: "font-normal text-muted-foreground" }).children(
                h.span.class("font-medium text-foreground").children(name),
                ` ${action}`
              ),
              TimelineTime(h).children(time)
            ),
            body !== null &&
              TimelineBody(h, { class: "rounded-md border bg-card px-3 py-2 text-foreground" }).children(body)
          )
        )
      )
    )
})
