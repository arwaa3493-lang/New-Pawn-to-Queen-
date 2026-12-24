"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/browser";

const TEXT = {
  ok: "You are registered.",
  already: "You are already registered.",
  closed: "Registration has closed.",
  full: "This activity is full.",
  not_found: "This activity is not available.",
  not_signed_in: "Please sign in again.",
  no_profile: "Your member profile is incomplete.",
};

export default function RegisterButton({ activityId, registered, closed, full }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  async function run(fn) {
    setBusy(true);
    setMsg("");
    const { data, error } = await createClient().rpc(fn, { p_activity: activityId });
    setBusy(false);
    if (error) return setMsg("Something went wrong. Please try again.");
    setMsg(fn === "cancel_registration" ? "Your registration was cancelled." : TEXT[data] || "Done.");
    router.refresh();
  }

  if (registered)
    return (
      <>
        <p className="ok">You are registered.</p>
        <button className="btn ghost" disabled={busy} onClick={() => confirm("Cancel your registration?") && run("cancel_registration")}>
          {busy ? "Please wait…" : "Cancel registration"}
        </button>
        {msg && <p className="muted">{msg}</p>}
      </>
    );
  if (closed) return <p className="muted">Registration has closed.</p>;
  if (full) return <p className="muted">This activity is full.</p>;
  return (
    <>
      <button className="btn" disabled={busy} onClick={() => run("register_for_activity")}>
        {busy ? "Registering…" : "Register"}
      </button>
      {msg && <p className="muted">{msg}</p>}
    </>
  );
}
