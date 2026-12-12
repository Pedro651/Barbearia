
"use client";

import { Suspense, useState, FormEvent } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { setupAPIClient } from "@/service/api";

// ADICIONADO: formulário separado para utilizar useSearchParams
function RedefinirSenhaForm() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const token = searchParams.get("token");

  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState(false);
  const [loading, setLoading] = useState(false);

  const api = setupAPIClient();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    setErro("");

    if (!token) {
      setErro("Link inválido ou sem token.");
      return;
    }

    if (senha.length < 8) {
      setErro("A senha deve ter pelo menos 8 caracteres.");
      return;
    }

    if (senha !== confirmarSenha) {
      setErro("As senhas não coincidem.");
      return;
    }

    setLoading(true);

    try {
      await api.post("/auth/redefinir-senha", {
        token,
        senha,
      });

      setSucesso(true);
      setSenha("");
      setConfirmarSenha("");

    } catch (err: any) {
      const mensagem = err?.response?.data?.message;

      setErro(
        Array.isArray(mensagem)
          ? mensagem.join(", ")
          : mensagem || "Não foi possível redefinir sua senha."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen flex-col justify-between bg-white px-5 py-10 text-black sm:px-10 lg:px-12">

      <div className="mx-auto flex w-full max-w-md items-center justify-between">
        <Link
          href="/"
          className="text-xs font-bold uppercase tracking-wider text-neutral-500 transition hover:text-black"
        >
          ← Voltar para a home
        </Link>

        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#d4af37]">
          SOARES BARBEARIA
        </span>
      </div>

      <div className="mx-auto my-auto w-full max-w-md py-8">

        <div className="mb-8">
          <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#d4af37]">
            SUA CONTA SOARES
          </span>

          <h1 className="text-4xl font-black uppercase tracking-[-0.050em] sm:text-5xl">
            NOVA SENHA
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-neutral-500">
            Cadastre uma nova senha para recuperar o acesso à sua conta.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">

          <div className="flex flex-col gap-2">
            <label
              htmlFor="senha"
              className="text-[11px] font-bold uppercase tracking-wider text-neutral-700"
            >
              Nova senha
            </label>

            <input
              id="senha"
              type="password"
              placeholder="Digite sua nova senha"
              value={senha}
              required
              minLength={8}
              disabled={loading || sucesso}
              onChange={(e) => setSenha(e.target.value)}
              className="h-12 w-full rounded-md border border-neutral-200 bg-neutral-50 px-4 text-sm text-black placeholder:text-neutral-400 focus:border-black focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="confirmarSenha"
              className="text-[11px] font-bold uppercase tracking-wider text-neutral-700"
            >
              Confirmar nova senha
            </label>

            <input
              id="confirmarSenha"
              type="password"
              placeholder="Digite novamente sua senha"
              value={confirmarSenha}
              required
              minLength={8}
              disabled={loading || sucesso}
              onChange={(e) => setConfirmarSenha(e.target.value)}
              className="h-12 w-full rounded-md border border-neutral-200 bg-neutral-50 px-4 text-sm text-black placeholder:text-neutral-400 focus:border-black focus:bg-white focus:outline-none"
            />
          </div>

          {erro && (
            <div
              role="alert"
              className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              ⚠ {erro}
            </div>
          )}

          {sucesso && (
            <div
              role="status"
              className="rounded-md border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700"
            >
              Senha alterada com sucesso! Agora você pode acessar sua conta.
            </div>
          )}

          {!token && (
            <div
              role="alert"
              className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              Link inválido ou sem token de recuperação.
            </div>
          )}

          {!sucesso ? (
            <button
              type="submit"
              disabled={loading || !token}
              className="mt-2 inline-flex h-12 w-full items-center justify-center rounded-full bg-black px-6 text-xs font-black uppercase tracking-wide text-white transition hover:bg-[#d4af37] hover:text-black disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Salvando..." : "Redefinir senha"}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => router.push("/login")}
              className="mt-2 inline-flex h-12 w-full items-center justify-center rounded-full bg-black px-6 text-xs font-black uppercase tracking-wide text-white transition hover:bg-[#d4af37] hover:text-black"
            >
              Ir para o login
            </button>
          )}

          {!sucesso && (
            <Link
              href="/login"
              className="text-center text-xs font-bold text-neutral-500 transition hover:text-black"
            >
              ← Voltar para o login
            </Link>
          )}

        </form>
      </div>

      <footer className="mx-auto w-full max-w-md text-center text-xs text-neutral-400">
        © Soares Barbearia. Todos os direitos reservados.
      </footer>

    </main>
  );
}

// ADICIONADO: Suspense necessário para o useSearchParams
export default function RedefinirSenhaPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-white text-black">
          <p className="text-sm text-neutral-500">
            Carregando...
          </p>
        </main>
      }
    >
      <RedefinirSenhaForm />
    </Suspense>
  );
}
