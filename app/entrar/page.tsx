"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import "../auth.css";

const errors: Record<string, string> = {
  invalid_credentials: "E-mail ou senha incorretos.",
  email_not_confirmed: "Confirme seu e-mail pelo link que enviamos antes de entrar.",
  over_email_send_rate_limit: "Limite de envio de e-mails atingido. Tente mais tarde.",
  email_address_not_authorized: "O envio de e-mail ainda não está liberado para este endereço.",
  weak_password: "Escolha uma senha mais forte.",
};

export default function Entrar() {
  const router = useRouter();
  const [signup, setSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [logged, setLogged] = useState(false);

  useEffect(() => {
    if (window.location.hash.includes("error=")) {
      setMessage("O link é inválido ou expirou. Tente entrar ou cadastre-se novamente.");
    }
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setLogged(!!session));
    return () => data.subscription.unsubscribe();
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    const credentials = { email: email.trim(), password };
    const { data, error } = signup
      ? await supabase.auth.signUp({
          ...credentials,
          options: { emailRedirectTo: `${window.location.origin}/entrar` },
        })
      : await supabase.auth.signInWithPassword(credentials);
    setBusy(false);

    if (error) {
      setMessage(errors[error.code ?? ""] ?? "Não foi possível concluir. Tente novamente.");
    } else if (data.session) {
      router.push("/");
    } else {
      setPassword("");
      setSignup(false);
      setMessage("Se este e-mail ainda não tiver conta, você receberá um link de confirmação. Verifique também o spam.");
    }
  }

  return (
    <main className="auth">
      <Link className="logo" href="/">Play<b>World</b></Link>
      {logged ? (
        <div className="auth-card">
          <h1>Você está conectado</h1>
          <Link className="auth-link" href="/">Ir para a página inicial</Link>
        </div>
      ) : (
        <form className="auth-card" onSubmit={submit}>
          <h1>{signup ? "Criar conta" : "Entrar"}</h1>
          <label>
            E-mail
            <input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label>
            Senha
            <input type="password" autoComplete={signup ? "new-password" : "current-password"} required minLength={signup ? 8 : undefined} value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>
          {signup && <small>Use pelo menos 8 caracteres.</small>}
          {!signup && <Link className="auth-link" href="/recuperar-senha">Esqueci minha senha?</Link>}
          {message && <p className="auth-msg" role="status">{message}</p>}
          <button className="primary" disabled={busy}>
            {busy ? "Aguarde..." : signup ? "Cadastrar" : "Entrar"}
          </button>
          <button type="button" className="auth-link" onClick={() => { setSignup(!signup); setMessage(""); }}>
            {signup ? "Já tenho conta" : "Criar uma conta"}
          </button>
        </form>
      )}
    </main>
  );
}
