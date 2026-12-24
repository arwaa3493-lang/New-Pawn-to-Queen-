import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { fmt } from "@/lib/format";
import RegisterButton from "./RegisterButton";

export const dynamic = "force-dynamic";

export default async function Activity({ params }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: a } = await supabase.from("activities").select("*").eq("id", id).eq("published", true).maybeSingle();
  if (!a) notFound();

  const { data: userData } = await supabase.auth.getUser();
  const user = userData?.user;
  const { data: taken } = await supabase.rpc("activity_spots", { p_activity: id });
  let registered = false;
  if (user) {
    const { data: mine } = await supabase.from("activity_registrations").select("activity_id").eq("activity_id", id).eq("member_id", user.id).maybeSingle();
    registered = !!mine;
  }

  const closed = a.reg_deadline && new Date(a.reg_deadline) < new Date();
  const full = a.capacity != null && (taken ?? 0) >= a.capacity;
  const left = a.capacity != null ? Math.max(a.capacity - (taken ?? 0), 0) : null;

  return (
    <article className="card">
      <small className="cat">{a.category.replace(/_/g, " ")}</small>
      <h1>{a.title}</h1>
      <p className="muted">{a.description}</p>
      <dl>
        <dt>Date and time</dt><dd>{fmt(a.starts_at, a.timezone)}</dd>
        <dt>Duration</dt><dd>{a.duration_min} minutes</dd>
        {a.reg_deadline && <><dt>Register by</dt><dd>{fmt(a.reg_deadline, a.timezone)}</dd></>}
        {left !== null && <><dt>Places left</dt><dd>{left}</dd></>}
      </dl>
      <div className="act">
        {!user ? (
          <a className="btn" href="/login">Sign in to register</a>
        ) : (
          <RegisterButton activityId={id} registered={registered} closed={!!closed} full={full} />
        )}
      </div>
    </article>
  );
}
