
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { supabase } from "../../lib/supabase";
import "../auth.css";

// Lido assim que a página carrega, antes de o Supabase limpar o endereço.
const linkParams = new URLSearchParams(
  typeof window === "undefined" ? "" : window.location.hash.slice(1)
);

// Mesmo mínimo usado no cadastro.
const MIN_PASSWORD = 8;

const errors: Record<string, string> = {
  same_password: "A nova senha deve ser diferente da atual.",
  weak_password: "Essa senha é fraca. Use uma senha mais longa, com letras e números.",
  over_request_rate_limit: "Muitas tentativas. Aguarde alguns minutos.",
  session_not_found: "Sua sessão expirou. Peça um novo link.",
  session_expired: "Sua sessão expirou. Peça um novo link.",
};

type Status = "checking" | "failed" | "invalid" | "ready" | "done";

export default function NovaSenha() {
  const [status, setStatus] = useState<Status>("checking");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [account, setAccount] = useState("");
  const [attempt, setAttempt] = useState(0);
  const recoveryUser = useRef<string | null>(null);

  useEffect(() => {
    let active = true;
    // Outro link colado na mesma aba só muda o "#": recarrega para processá-lo.
    // O "#" vazio é ignorado, pois o próprio Supabase o limpa após ler o link.
    const reload = () => {
      if (/access_token=|error=/.test(window.location.hash)) window.location.reload();
    };
    window.addEventListener("hashchange", reload);
    // getSession espera o Supabase terminar de processar o link.
    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error) return setStatus("failed");
      const fromRecoveryLink =
        linkParams.get("type") === "recovery" &&
        data.session?.access_token === linkParams.get("access_token");
      recoveryUser.current = fromRecoveryLink ? data.session?.user.id ?? null : null;
      setAccount(data.session?.user.email ?? "");
      setStatus(recoveryUser.current ? "ready" : "invalid");
    }).catch(() => {
      if (active) setStatus("failed");
    });
    return () => {
      active = false;
      window.removeEventListener("hashchange", reload);
    };
  }, [attempt]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    if (password.length < MIN_PASSWORD) return setMessage("Use pelo menos 8 caracteres.");
    if (password !== confirmation) return setMessage("As senhas não são iguais.");

    setBusy(true);
    try {
      // Confirma que a sessão ainda existe e é da mesma conta do link
      // (outra aba pode ter saído ou entrado com outra conta).
      const { data, error: sessionError } = await supabase.auth.getSession();
      if (sessionError) {
        return setMessage("Não foi possível confirmar sua sessão. Verifique sua conexão e tente novamente.");
      }
      if (!data.session || data.session.user.id !== recoveryUser.current) {
        return setStatus("invalid");
      }

      const { error } = await supabase.auth.updateUser({ password });
      if (error) {
        return setMessage(errors[error.code ?? ""] ?? "Não foi possível alterar a senha. Tente novamente.");
      }
    } catch {
      return setMessage("Ocorreu uma falha inesperada. Verifique sua conexão e tente novamente.");
    } finally {
      setBusy(false);
    }

    // A senha já foi salva: uma falha ao sair não pode virar mensagem de erro.
    recoveryUser.current = null;
    try {
      const { error } = await supabase.auth.signOut();
      if (error) await supabase.auth.signOut({ scope: "local" });
    } catch {}
    // Garante que o token do link não continue no endereço.
    window.history.replaceState(null, "", window.location.pathname);
    setStatus("done");
  }

  return (
    <main className="auth">
      <Link className="logo" href="/">Play<b>World</b></Link>

      {status === "checking" && (
        <div className="auth-card">
          <p role="status">Verificando o link...</p>
        </div>
      )}

      {status === "failed" && (
        <div className="auth-card">
          <h1>Não foi possível verificar o link</h1>
          <p role="alert">Verifique sua conexão e tente novamente.</p>
          <button className="primary" onClick={() => { setStatus("checking"); setAttempt(attempt + 1); }}>
            Tentar novamente
          </button>
        </div>
      )}

      {status === "invalid" && (
        <div className="auth-card">
          <h1>Link inválido ou expirado</h1>
          <p>Verifique sua conexão ou peça um novo e-mail e abra o link mais recente.</p>
          <Link className="auth-link" href="/recuperar-senha">Pedir novo link</Link>
          <Link className="auth-link" href="/entrar">Voltar para o login</Link>
        </div>
      )}

      {status === "ready" && (
        <form className="auth-card" onSubmit={submit}>
          <h1>Criar nova senha</h1>
          <p>Conta: {account}</p>
          <label>
            Nova senha
            <input type="password" autoComplete="new-password" required minLength={MIN_PASSWORD} value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>
          <small>Use pelo menos 8 caracteres.</small>
          <label>
            Confirmar nova senha
            <input type="password" autoComplete="new-password" required minLength={MIN_PASSWORD} value={confirmation} onChange={(e) => setConfirmation(e.target.value)} />
          </label>
          {message && <p className="auth-msg" role="alert">{message}</p>}
          <button className="primary" disabled={busy}>
            {busy ? "Salvando..." : "Salvar nova senha"}
          </button>
        </form>
      )}

      {status === "done" && (
        <div className="auth-card">
          <h1>Senha alterada</h1>
          <p role="status">Agora entre com a sua nova senha.</p>
          <Link className="auth-link" href="/entrar">Ir para o login</Link>
        </div>
      )}
    </main>
  );
}
