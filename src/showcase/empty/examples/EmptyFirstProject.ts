import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "#ui/empty"

const EmptyFirstProjectMessage = UiSchema.TaggedEnum({
  PressedCreateProject: {},
  PressedRemoveProjects: {}
})

export const EmptyFirstProject = Html.component({
  name: "EmptyFirstProject",
  model: Schema.Struct({ projects: Schema.Array(Schema.String) }),
  message: EmptyFirstProjectMessage
}).make({
  init: () => ({ projects: [] }),
  update: {
    PressedCreateProject: ($) =>
      $.evolve({ projects: (projects) => [...projects, `Untitled project ${projects.length + 1}`] }),
    PressedRemoveProjects: ($) => $.evolve({ projects: () => [] })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-md flex-col gap-3").children(
      model.projects.length === 0
        ? Empty(h).children(
          EmptyHeader(h).children(
            EmptyMedia(h, { variant: "icon" }).children(
              h.el("svg")
                .attrs({
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                })
                .children(
                  h.el("path").attr("d", "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7zM12 11v4M10 13h4")
                )
            ),
            EmptyTitle(h).children("Create your first project"),
            EmptyDescription(h).children(
              "Projects hold your pages, files and teammates. Start from scratch or bring one in. ",
              h.a.attr("href", "#projects").children("Learn about projects")
            )
          ),
          EmptyContent(h).children(
            Button(h, { onPress: EmptyFirstProjectMessage.PressedCreateProject() }).children("New project"),
            Button(h, { variant: "outline", onPress: EmptyFirstProjectMessage.PressedCreateProject() }).children(
              "Import"
            )
          )
        )
        : h.div.class("flex flex-col gap-3").children(
          h.ul.class("divide-y divide-border rounded-lg border text-[13px]").children(
            ...model.projects.map((project) => h.li.key(project).class("px-3 py-2").children(project))
          ),
          h.div.class("flex justify-end gap-2").children(
            Button(h, { variant: "ghost", size: "sm", onPress: EmptyFirstProjectMessage.PressedRemoveProjects() })
              .children("Remove all"),
            Button(h, { variant: "outline", size: "sm", onPress: EmptyFirstProjectMessage.PressedCreateProject() })
              .children("New project")
          )
        )
    )
})
