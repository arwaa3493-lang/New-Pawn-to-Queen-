import { createClient } from "@/lib/supabase/server";
import { fmt } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function Home() {
  const supabase = await createClient();
  const { data: list, error } = await supabase
    .from("activities")
    .select("id,title,description,category,starts_at,timezone")
    .eq("published", true)
    .gte("starts_at", new Date().toISOString())
    .order("starts_at");
  return (
    <>
      <h1>Upcoming activities</h1>
      {error && <p className="err">Could not load activities.</p>}
      {!error && !list?.length && <p className="muted">No upcoming activities yet.</p>}
      <div className="grid">
        {list?.map((a) => (
          <a key={a.id} href={`/activities/${a.id}`} className="card">
            <small className="cat">{a.category.replace(/_/g, " ")}</small>
            <h2>{a.title}</h2>
            <p className="muted">{fmt(a.starts_at, a.timezone)}</p>
          </a>
        ))}
      </div>
    </>
  );
}
