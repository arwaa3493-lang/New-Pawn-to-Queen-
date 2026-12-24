import { Cormorant_Garamond, Manrope } from "next/font/google";
import { createClient } from "@/lib/supabase/server";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], variable: "--serif" });
const sans = Manrope({ subsets: ["latin"], variable: "--sans" });

export const metadata = {
  title: "Pawn to Queen",
  description: "A free international online chess community for women.",
};

export default async function RootLayout({ children }) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  const user = data?.user;
  return (
    <html lang="en">
      <body className={`${serif.variable} ${sans.variable}`}>
        <header className="bar">
          <a href="/" className="brand">♛ Pawn to Queen</a>
          {user ? (
            <form action="/auth/signout" method="post">
              <span className="who">{user.email}</span>
              <button className="btn ghost">Sign out</button>
            </form>
          ) : (
            <a href="/login" className="btn ghost">Sign in</a>
          )}
        </header>
        <main className="wrap">{children}</main>
      </body>
    </html>
  );
}
