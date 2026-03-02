"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Plus } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import {
  Field,
  FieldControl,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/shared/components/form/field";
import { PasswordInput } from "@/shared/components/form/password-input";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/shared/components/ui/sheet";
import { createUserAction } from "../api/actions";
import { type CreateUserInput, createUserSchema } from "../types/user-schemas";

interface CreateUserSheetProps {
  onSuccess?: () => void;
}

export function CreateUserSheet({ onSuccess }: CreateUserSheetProps) {
  const [isOpen, setIsOpen] = useState(false);

  const form = useForm<CreateUserInput>({
    resolver: zodResolver(createUserSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: CreateUserInput) => {
    try {
      const result = await createUserAction(data);

      if (result?.data) {
        toast.success("User created successfully");
        form.reset();
        setIsOpen(false);
        onSuccess?.();
      } else {
        toast.error("Failed to create user");
      }
    } catch (error: any) {
      toast.error(error.message || "Something went wrong");
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          <span>Add User</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Create User</SheetTitle>
          <SheetDescription>
            Add a new user to the platform. They will be able to log in with
            these credentials immediately.
          </SheetDescription>
        </SheetHeader>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 pt-6">
          <FieldGroup>
            <Controller
              control={form.control}
              name="name"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="new-user-name">Full Name</FieldLabel>
                  <FieldControl>
                    <Input
                      id="new-user-name"
                      placeholder="Jane Doe"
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
              name="email"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="new-user-email">Email</FieldLabel>
                  <FieldControl>
                    <Input
                      id="new-user-email"
                      placeholder="jane@example.com"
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
                  <FieldLabel htmlFor="new-user-password">Password</FieldLabel>
                  <FieldControl>
                    <PasswordInput
                      id="new-user-password"
                      placeholder="••••••••"
                      aria-invalid={fieldState.invalid}
                      {...field}
                    />
                  </FieldControl>
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />
          </FieldGroup>
          <Button
            type="submit"
            className="w-full"
            disabled={form.formState.isSubmitting}
          >
            {form.formState.isSubmitting ? "Creating..." : "Create User"}
          </Button>
        </form>
      </SheetContent>
    </Sheet>
  );
}
