"use client";

import { useActionState } from "react";
import { ArrowRight } from "lucide-react";
import { submitContact, type ContactState } from "@/app/[locale]/contact/actions";

export interface ContactLabels {
  name: string;
  email: string;
  phone: string;
  type: string;
  types: string;
  message: string;
  submit: string;
  submitting: string;
  success: string;
  privacy: string;
}

export function ContactForm({ labels }: { labels: ContactLabels }) {
  const [state, formAction, pending] = useActionState<ContactState, FormData>(submitContact, {
    status: "idle",
  });
  const types = ["general", "collection", "partnership", "artist", "visit"];

  if (state.status === "success") {
    return (
      <div className="border border-line bg-paper-deep/40 px-6 py-20 text-center">
        <p className="font-serif text-2xl">{labels.success}</p>
        <p className="mt-4 text-[11px] tracking-[0.14em] text-mist">ccpi.com.sg</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="grid gap-8 sm:grid-cols-2">
      <label className="block">
        <span className="mb-2 block text-[10px] tracking-[0.16em] text-mist">{labels.name}</span>
        <input
          name="name"
          required
          className="w-full border-b border-line bg-transparent pb-2 text-sm outline-none focus:border-gold"
        />
      </label>
      <label className="block">
        <span className="mb-2 block text-[10px] tracking-[0.16em] text-mist">{labels.email}</span>
        <input
          name="email"
          type="email"
          required
          className="w-full border-b border-line bg-transparent pb-2 text-sm outline-none focus:border-gold"
        />
      </label>
      <label className="block">
        <span className="mb-2 block text-[10px] tracking-[0.16em] text-mist">{labels.phone}</span>
        <input
          name="phone"
          type="tel"
          className="w-full border-b border-line bg-transparent pb-2 text-sm outline-none focus:border-gold"
        />
      </label>
      <label className="block">
        <span className="mb-2 block text-[10px] tracking-[0.16em] text-mist">{labels.type}</span>
        <select
          name="type"
          className="w-full border-b border-line bg-transparent pb-2 text-sm outline-none focus:border-gold"
          defaultValue={types[0]}
        >
          {labels.types.split(",").map((option, index) => (
            <option key={option} value={types[index] ?? "general"}>
              {option}
            </option>
          ))}
        </select>
      </label>
      <label className="block sm:col-span-2">
        <span className="mb-2 block text-[10px] tracking-[0.16em] text-mist">{labels.message}</span>
        <textarea
          name="message"
          required
          rows={5}
          className="w-full resize-none border border-line bg-transparent p-3 text-sm outline-none focus:border-gold"
        />
      </label>
      <label className="flex items-start gap-3 text-[12px] leading-6 text-stone sm:col-span-2">
        <input
          type="checkbox"
          name="privacy"
          required
          className="mt-1.5 h-3.5 w-3.5 accent-[#9a7b35]"
        />
        {labels.privacy}
      </label>

      {state.status === "error" ? (
        <p className="text-[12px] text-red-800 sm:col-span-2">
          Please check the required fields.
        </p>
      ) : null}

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center gap-3 bg-ink px-9 py-3.5 text-[11px] tracking-[0.2em] text-paper transition-colors hover:bg-ink-soft disabled:opacity-60"
        >
          {pending ? labels.submitting : labels.submit}
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </form>
  );
}
