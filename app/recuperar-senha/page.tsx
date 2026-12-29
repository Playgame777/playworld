"use client";

import Link from "next/link";
import { useState } from "react";
import { supabase } from "../../lib/supabase";
import "../auth.css";

const errors: Record<string, string> = {
  over_email_send_rate_limit: "Limite de envio de e-mails atingido. Tente mais tarde.",
  over_request_rate_limit: "Muitas tentativas. Aguarde alguns minutos.",
  email_address_not_authorized: "O envio de e-mail ainda não está liberado para este endereço.",
};

export default function RecuperarSenha() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");

    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/nova-senha`,
    });

    setBusy(false);
    setMessage(
      error
        ? errors[error.code ?? ""] ?? "Não foi possível enviar o e-mail. Tente novamente."
        : "Se houver uma conta com este e-mail, você receberá um link para criar uma nova senha. Verifique também o spam."
    );
  }

  return (
    <main className="auth">
      <Link className="logo" href="/">Play<b>World</b></Link>
      <form className="auth-card" onSubmit={submit}>
        <h1>Recuperar senha</h1>
        <p>Informe o e-mail da sua conta para receber o link.</p>
        <label>
          E-mail
          <input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        {message && <p className="auth-msg" role="status">{message}</p>}
        <button className="primary" disabled={busy}>
          {busy ? "Enviando..." : "Enviar link"}
        </button>
        <Link className="auth-link" href="/entrar">Voltar para o login</Link>
      </form>
    </main>
  );
}
