"use client";

import { Turnstile } from "@marsidev/react-turnstile";
import Link from "next/link";
import { Controller } from "react-hook-form";
import {
  Field,
  FieldControl,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/shared/components/form/field";
import { Form } from "@/shared/components/form/form";
import { PasswordInput } from "@/shared/components/form/password-input";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card";
import { useMounted } from "@/shared/hooks/use-mounted";
import { useLogin } from "../hooks/use-login";
import { SocialLoginButton } from "./social-login-button";

export function LoginForm() {
  const {
    form,
    onSubmit,
    signInWithGithub,
    lastMethod,
    setCaptchaToken,
    isLoading,
    isGithubLoading,
  } = useLogin();

  const mounted = useMounted();
  const showLastUsed = mounted && lastMethod === "email";

  return (
    <Card className="mx-auto max-w-sm">
      <CardHeader>
        <CardTitle className="text-2xl">Login</CardTitle>
        <CardDescription>
          Enter your email below to login to your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-6">
          <Form form={form} onSubmit={onSubmit} className="flex flex-col gap-4">
            <FieldGroup>
              <Controller
                control={form.control}
                name="email"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="login-email">Email</FieldLabel>
                    <FieldControl>
                      <Input
                        id="login-email"
                        placeholder="name@example.com"
                        type="email"
                        className="h-11 dark:bg-background/50"
                        aria-invalid={fieldState.invalid}
                        {...field}
                      />
                    </FieldControl>
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />
              <Controller
                control={form.control}
                name="password"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <div className="flex items-center justify-between">
                      <FieldLabel htmlFor="login-password">Password</FieldLabel>
                      <Link
                        href="/forgot-password"
                        className="font-medium text-primary text-xs transition-colors hover:text-primary/80"
                      >
                        Forgot password?
                      </Link>
                    </div>
                    <FieldControl>
                      <PasswordInput
                        id="login-password"
                        placeholder="••••••••"
                        className="h-11 dark:bg-background/50"
                        aria-invalid={fieldState.invalid}
                        {...field}
                      />
                    </FieldControl>
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />
            </FieldGroup>

            {process.env.NEXT_PUBLIC_CAPTCHA_SITE_KEY && (
              <div className="flex justify-center py-2">
                <Turnstile
                  siteKey={process.env.NEXT_PUBLIC_CAPTCHA_SITE_KEY}
                  onSuccess={setCaptchaToken}
                  onExpire={() => setCaptchaToken(null)}
                  onError={() => setCaptchaToken(null)}
                />
              </div>
            )}

            <Button type="submit" className="h-11 w-full" disabled={isLoading}>
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <Spinner />
                  Processing...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Login
                  {showLastUsed && (
                    <Badge
                      variant="secondary"
                      className="h-4 px-1.5 font-bold text-[9px] uppercase tracking-wider"
                    >
                      Last used
                    </Badge>
                  )}
                </span>
              )}
            </Button>
          </Form>

          <SocialSeparator />

          <SocialLoginButton
            provider="github"
            isLoading={isGithubLoading}
            disabled={isLoading}
            onClick={signInWithGithub}
            icon={<GithubIcon />}
          >
            Login with GitHub
          </SocialLoginButton>

          <div className="text-center text-muted-foreground text-sm">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="font-medium text-primary hover:text-primary/90 hover:underline"
            >
              Sign up
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function Spinner() {
  return (
    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24">
      <title>Loading</title>
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
        fill="none"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
}

function SocialSeparator() {
  return (
    <div className="relative flex items-center">
      <div className="grow border-border border-t" />
      <span className="mx-4 shrink-0 font-medium text-muted-foreground text-xs uppercase">
        Or continue with
      </span>
      <div className="grow border-border border-t" />
    </div>
  );
}

function GithubIcon() {
  return (
    <svg
      className="h-5 w-5 fill-current"
      aria-hidden="true"
      viewBox="0 0 24 24"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.597 1.028 2.688 0 3.848-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12c0-5.523-4.477-10-10-10z"
      />
    </svg>
  );
}
