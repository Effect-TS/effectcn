import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "#ui/card"
import { Input } from "#ui/input"

const CardSignInMessage = UiSchema.TaggedEnum({
  UpdatedEmail: { value: Schema.String },
  UpdatedPassword: { value: Schema.String },
  PressedSignIn: {},
  PressedSignUp: {},
  PressedForgotPassword: {}
})

export const CardSignIn = Html.component({
  name: "CardSignIn",
  model: Schema.Struct({ email: Schema.String, password: Schema.String, status: Schema.NullOr(Schema.String) }),
  message: CardSignInMessage
}).make({
  init: () => ({ email: "", password: "", status: null }),
  update: {
    UpdatedEmail: ($, { value }) => $.evolve({ email: value }),
    UpdatedPassword: ($, { value }) => $.evolve({ password: value }),
    PressedSignIn: ($) =>
      $.evolve({
        status: () =>
          $.model.email === "" || $.model.password === ""
            ? "Enter your email and password."
            : `Signed in as ${$.model.email}.`
      }),
    PressedSignUp: ($) => $.evolve({ status: "Opened the sign-up form." }),
    PressedForgotPassword: ($) => $.evolve({ status: "Sent a reset link to your email." })
  },
  view: (h, model) =>
    Card(h, { class: "w-full max-w-sm" }).children(
      CardHeader(h).children(
        CardTitle(h).children("Sign in to your account"),
        CardDescription(h).children("Enter your email below to sign in."),
        CardAction(h).children(
          Button(h, { variant: "link", onPress: CardSignInMessage.PressedSignUp() }).children("Sign up")
        )
      ),
      CardContent(h).children(
        h.div.class("flex flex-col gap-4").children(
          h.div.class("flex flex-col gap-1.5").children(
            h.label.class("text-[13px] font-medium").attr("for", "card-sign-in-email").children("Email"),
            Input(h, {
              props: { value: model.email },
              onUpdate: ({ value }) => CardSignInMessage.UpdatedEmail({ value })
            }).attrs({ id: "card-sign-in-email", type: "email", autocomplete: "email", placeholder: "mira@example.com" })
          ),
          h.div.class("flex flex-col gap-1.5").children(
            h.div.class("flex items-center justify-between").children(
              h.label.class("text-[13px] font-medium").attr("for", "card-sign-in-password").children("Password"),
              Button(h, { variant: "link", size: "sm", class: "text-muted-foreground", onPress: CardSignInMessage.PressedForgotPassword() })
                .children("Forgot your password?")
            ),
            Input(h, {
              props: { value: model.password },
              onUpdate: ({ value }) => CardSignInMessage.UpdatedPassword({ value })
            }).attrs({ id: "card-sign-in-password", type: "password", autocomplete: "current-password" })
          )
        )
      ),
      CardFooter(h, { class: "flex-col items-stretch" }).children(
        Button(h, { onPress: CardSignInMessage.PressedSignIn() }).children("Sign in"),
        h.p.class("m-0 min-h-4 text-center text-xs text-muted-foreground").attr("role", "status").children(model.status ?? "")
      )
    )
})
