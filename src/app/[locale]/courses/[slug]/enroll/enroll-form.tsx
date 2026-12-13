"use client";

import { useActionState } from "react";
import { submitEnrollment, type EnrollState } from "@/app/[locale]/courses/[slug]/enroll/actions";

export interface EnrollLabels {
  name: string;
  age: string;
  level: string;
  levelOptions: string;
  contact: string;
  phone: string;
  email: string;
  session: string;
  type: string;
  note: string;
  guardian: string;
  privacy: string;
  submit: string;
  submitting: string;
  success: string;
  enroll: string;
  trial: string;
}

export function EnrollForm({
  courseSlug,
  sessions,
  labels,
  initialSession,
}: {
  courseSlug: string;
  sessions: { id: string; label: string; full: boolean }[];
  labels: EnrollLabels;
  initialSession?: string;
}) {
  const [state, formAction, pending] = useActionState<EnrollState, FormData>(
    submitEnrollment,
    { status: "idle" },
  );
  const levels = ["none", "beginner", "intermediate", "advanced"];

  if (state.status === "success") {
    return (
      <div className="border border-line bg-paper-deep/50 px-6 py-16 text-center">
        <p className="font-serif text-2xl">{labels.success}</p>
        <p className="mt-3 text-[12px] tracking-[0.06em] text-stone">{courseSlug}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="grid gap-8 sm:grid-cols-2">
      <input type="hidden" name="type" value="formal" />
      <Field label={labels.name} name="name" required />
      <Field label={labels.age} name="age" required inputMode="numeric" />
      <label className="block">
        <span className="mb-2 block text-[10px] tracking-[0.16em] text-mist">{labels.level}</span>
        <select
          name="level"
          className="w-full border-b border-line bg-transparent pb-2 text-sm text-ink outline-none focus:border-gold"
          defaultValue={levels[0]}
        >
          {labels.levelOptions.split(",").map((option, index) => (
            <option key={option} value={levels[index] ?? "none"}>
              {option}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mb-2 block text-[10px] tracking-[0.16em] text-mist">{labels.session}</span>
        <select
          name="sessionId"
          required
          defaultValue={initialSession ?? sessions[0]?.id}
          className="w-full border-b border-line bg-transparent pb-2 text-sm text-ink outline-none focus:border-gold"
        >
          {sessions.map((session) => (
            <option key={session.id} value={session.id} disabled={session.full}>
              {session.label}
              {session.full ? " · full" : ""}
            </option>
          ))}
        </select>
      </label>
      <Field label={labels.contact} name="contact" required />
      <Field label={labels.phone} name="phone" type="tel" required />
      <Field label={labels.email} name="email" type="email" className="sm:col-span-1" />
      <label className="block sm:col-span-2">
        <span className="mb-2 block text-[10px] tracking-[0.16em] text-mist">{labels.note}</span>
        <textarea
          name="note"
          rows={4}
          className="w-full resize-none border border-line bg-transparent p-3 text-sm text-ink outline-none focus:border-gold"
        />
      </label>
      <div className="space-y-3 sm:col-span-2">
        <label className="flex items-start gap-3 text-[12px] leading-6 text-stone">
          <input type="checkbox" name="guardian" className="mt-1.5 h-3.5 w-3.5 accent-[#9a7b35]" />
          {labels.guardian}
        </label>
        <label className="flex items-start gap-3 text-[12px] leading-6 text-stone">
          <input
            type="checkbox"
            name="privacy"
            required
            className="mt-1.5 h-3.5 w-3.5 accent-[#9a7b35]"
          />
          {labels.privacy}
        </label>
      </div>

      {state.status === "error" ? (
        <p className="text-[12px] text-red-800 sm:col-span-2">
          Please complete the required fields.
        </p>
      ) : null}

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className="bg-ink px-10 py-3.5 text-[11px] tracking-[0.22em] text-paper transition-colors hover:bg-ink-soft disabled:opacity-60"
        >
          {pending ? labels.submitting : labels.submit}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  inputMode,
  className,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  inputMode?: "numeric";
  className?: string;
}) {
  return (
    <label className={className ? `block ${className}` : "block"}>
      <span className="mb-2 block text-[10px] tracking-[0.16em] text-mist">{label}</span>
      <input
        type={type}
        name={name}
        required={required}
        inputMode={inputMode}
        className="w-full border-b border-line bg-transparent pb-2 text-sm text-ink outline-none focus:border-gold"
      />
    </label>
  );
}
