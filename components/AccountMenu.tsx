"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import "../app/auth.css";

type Profile = { username: string; display_name: string };

export default function AccountMenu() {
  const [userId, setUserId] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserId(session?.user.id ?? null);
      setReady(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    setProfile(null);
    if (!userId) return;
    let active = true;
    supabase
      .from("profiles")
      .select("username, display_name")
      .eq("id", userId)
      .maybeSingle()
      .then(({ data }) => {
        if (active) setProfile(data);
      });
    return () => {
      active = false;
    };
  }, [userId]);

  async function logout() {
    setError("");
    const { error } = await supabase.auth.signOut({ scope: "local" });
    if (error) setError("Não foi possível sair. Tente novamente.");
    else setOpen(false);
  }

  if (!ready) return <div className="account" />;

  if (!userId) {
    return (
      <div className="account">
        <Link className="account-btn" href="/entrar">Entrar</Link>
      </div>
    );
  }

  return (
    <div className="account">
      <button className="account-btn" aria-label="Menu da conta" aria-expanded={open} onClick={() => setOpen(!open)}>
        {(profile?.display_name ?? "?").charAt(0).toUpperCase()}
      </button>
      {open && (
        <div className="account-panel">
          <strong>{profile?.display_name ?? "Minha conta"}</strong>
          {profile && <small>@{profile.username}</small>}
          {error && <p className="auth-msg" role="alert">{error}</p>}
          <button className="ghost" onClick={logout}>Sair</button>
        </div>
      )}
    </div>
  );
}
