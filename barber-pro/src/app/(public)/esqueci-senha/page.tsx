
"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { setupAPIClient } from "@/service/api";

export default function EsqueciSenhaPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState(false);

  const api = setupAPIClient();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    setErro("");
    setSucesso(false);

    if (!email.trim()) {
      setErro("Informe seu e-mail.");
      return;
    }

    setLoading(true);

    try {
      // ADICIONADO: conexão com a rota do NestJS
      await api.post("/auth/solicitar-email", {
        email: email.trim(),
      });

      setSucesso(true);
      setEmail("");

    } catch (err: any) {
      const mensagem = err?.response?.data?.message;

      setErro(
        Array.isArray(mensagem)
          ? mensagem.join(", ")
          : mensagem || "Não foi possível enviar o link. Tente novamente."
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
            RECUPERAR SENHA
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-neutral-500">
            Informe o e-mail cadastrado em sua conta. Enviaremos um link para
            você criar uma nova senha.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">

          <div className="flex flex-col gap-2">
            <label
              htmlFor="email"
              className="text-[11px] font-bold uppercase tracking-wider text-neutral-700"
            >
              E-mail cadastrado
            </label>

            <input
              id="email"
              type="email"
              placeholder="voce@email.com"
              value={email}
              required
              disabled={loading}
              onChange={(e) => {
                setEmail(e.target.value);
                setErro("");
                setSucesso(false);
              }}
              className="h-12 w-full rounded-md border border-neutral-200 bg-neutral-50 px-4 text-sm text-black placeholder:text-neutral-400 focus:border-black focus:bg-white focus:outline-none disabled:opacity-50"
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
              Se o e-mail estiver cadastrado, você receberá um link para
              redefinir sua senha.
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 inline-flex h-12 w-full items-center justify-center rounded-full bg-black px-6 text-xs font-black uppercase tracking-wide text-white transition hover:bg-[#d4af37] hover:text-black disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Enviando..." : "Enviar link de recuperação"}
          </button>

          <Link
            href="/login"
            className="text-center text-xs font-bold text-neutral-500 transition hover:text-black"
          >
            ← Voltar para o login
          </Link>

        </form>
      </div>

      <footer className="mx-auto w-full max-w-md text-center text-xs text-neutral-400">
        © Soares Barbearia. Todos os direitos reservados.
      </footer>

    </main>
  );
}
