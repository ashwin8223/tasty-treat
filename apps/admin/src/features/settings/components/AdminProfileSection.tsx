"use client";

import { useEffect } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { Save, UserRound } from "lucide-react";

import { Panel } from "@/components/ui/Panel";
import { useCurrentUser } from "@/features/auth/hooks/useCurrentUser";
import { useUpdateAdminProfile } from "../hooks/useUpdateAdminProfile";

type ProfileFormValues = {
  fullName: string;
};

export function AdminProfileSection() {
  const { data: user } = useCurrentUser();

  const { mutate: updateProfile, isPending } = useUpdateAdminProfile();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ProfileFormValues>({
    defaultValues: {
      fullName: "",
    },
  });

  const metadata = user?.user_metadata;

  const currentName =
    (typeof metadata?.full_name === "string" && metadata.full_name) ||
    (typeof metadata?.name === "string" && metadata.name) ||
    "";

  useEffect(() => {
    reset({ fullName: currentName });
  }, [currentName, reset]);

  const saveProfile: SubmitHandler<ProfileFormValues> = (values) => {
    updateProfile(values.fullName, {
      onSuccess: (updatedUser) => {
        reset({
          fullName:
            typeof updatedUser.user_metadata?.full_name === "string"
              ? updatedUser.user_metadata.full_name
              : values.fullName.trim(),
        });
      },
    });
  };

  return (
    <div className="mb-5">
      <Panel
        title="Administrator Profile"
        description="Manage the name displayed across your Admin workspace."
      >
        <form onSubmit={handleSubmit(saveProfile)} className="p-4">
          <div className="mb-5 flex items-start gap-3">
            <div
              className="grid h-10 w-10 flex-none place-items-center rounded-xl"
              style={{
                background: "var(--accent-soft)",
                color: "var(--accent)",
              }}
            >
              <UserRound size={20} />
            </div>

            <div>
              <p
                className="m-0 text-xs font-bold"
                style={{ color: "var(--text-primary)" }}
              >
                Personal information
              </p>

              <p
                className="mb-0 mt-1 text-[10px] leading-relaxed"
                style={{ color: "var(--text-muted)" }}
              >
                Your name appears in the Admin profile menu.
              </p>
            </div>
          </div>

          <div className="grid max-w-2xl gap-4">
            <div>
              <label
                htmlFor="admin-full-name"
                className="mb-1.5 block text-xs font-semibold"
              >
                Display name
              </label>

              <input
                id="admin-full-name"
                type="text"
                maxLength={80}
                autoComplete="name"
                {...register("fullName", {
                  required: "Please enter your name.",
                  validate: (value) =>
                    value.trim().length > 0 || "Please enter your name.",
                  maxLength: {
                    value: 80,
                    message: "Name cannot exceed 80 characters.",
                  },
                })}
                disabled={isPending}
                className="h-10 w-full rounded-lg border px-3 text-xs outline-none disabled:opacity-60"
                style={{
                  background: "var(--surface)",
                  borderColor: "var(--border)",
                  color: "var(--text-primary)",
                }}
              />

              {errors.fullName?.message && (
                <p className="mb-0 mt-1 text-[10px] text-red-500">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-xs font-semibold"
              >
                Email address
              </label>

              <input
                id="admin-email"
                type="email"
                value={user?.email ?? ""}
                disabled
                className="h-10 w-full rounded-lg border px-3 text-xs opacity-70"
                style={{
                  background: "var(--surface)",
                  borderColor: "var(--border)",
                  color: "var(--text-secondary)",
                }}
              />

              <p
                className="mb-0 mt-1 text-[10px]"
                style={{ color: "var(--text-muted)" }}
              >
                Your account email cannot be changed here.
              </p>
            </div>

            <div>
              <button
                type="submit"
                disabled={isPending || !isDirty}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-xs font-bold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-60"
                style={{ background: "var(--accent)" }}
              >
                <Save size={15} />
                {isPending ? "Saving..." : "Save profile"}
              </button>
            </div>
          </div>
        </form>
      </Panel>
    </div>
  );
}
