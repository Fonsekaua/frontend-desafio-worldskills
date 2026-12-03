"use client";

import { useState, type FormEvent } from "react";
import CampoFormulario from "./CampoFormulario";

type DadosInscricao = {
  nomeCompleto: string;
  cpf: string;
  email: string;
  dataNasc: string;
  tel: string;
};

type ErrosInscricao = Partial<Record<keyof DadosInscricao, string>>;

type InscricaoModalProps = {
  nomeCurso: string;
  onClose: () => void;
  onSuccess: () => void;
};

const dadosVazios: DadosInscricao = {
  nomeCompleto: "",
  cpf: "",
  email: "",
  dataNasc: "",
  tel: "",
};

function validarCpf(cpf: string): boolean {
  const digitos = cpf.replace(/\D/g, "");
  if (digitos.length !== 11 || /^(\d)\1{10}$/.test(digitos)) return false;

  const calcularDigito = (base: string, pesoInicial: number) => {
    const soma = [...base].reduce(
      (total, digito, index) =>
        total + Number(digito) * (pesoInicial - index),
      0,
    );
    const resto = (soma * 10) % 11;
    return resto === 10 ? 0 : resto;
  };

  return (
    calcularDigito(digitos.slice(0, 9), 10) === Number(digitos[9]) &&
    calcularDigito(digitos.slice(0, 10), 11) === Number(digitos[10])
  );
}

function validarCampo(
  campo: keyof DadosInscricao,
  dados: DadosInscricao,
): string | undefined {
  const valor = dados[campo].trim();

  if (!valor) return "Este campo é obrigatório.";

  switch (campo) {
    case "nomeCompleto":
      if (!/^[\p{L}][\p{L}\s'-]*$/u.test(valor) || valor.split(/\s+/).length < 2) {
        return "Informe seu nome e sobrenome usando apenas letras.";
      }
      break;   
    case "cpf":
      if (!validarCpf(valor)) return "Informe um CPF válido.";
      break;
    case "email":
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor)) {
        return "Informe um e-mail válido.";
      }
      break;
    case "dataNasc": {
      const data = new Date(`${valor}T00:00:00Z`);
      const hoje = new Date();
      hoje.setUTCHours(0, 0, 0, 0);
      if (
        !/^\d{4}-\d{2}-\d{2}$/.test(valor) ||
        Number.isNaN(data.getTime()) ||
        data.toISOString().slice(0, 10) !== valor ||
        data >= hoje
      ) {
        return "Informe uma data de nascimento válida no passado.";
      }
      break;
    }
    case "tel":
      if (!/^\d{10,11}$/.test(valor.replace(/\D/g, ""))) {
        return "Informe um telefone válido com DDD.";
      }
      break;
  }

  return undefined;
}

export default function InscricaoModal({
  nomeCurso,
  onClose,
  onSuccess,
}: InscricaoModalProps) {
  const [inscricao, setInscricao] = useState<DadosInscricao>(dadosVazios);
  const [erros, setErros] = useState<ErrosInscricao>({});

  function atualizarCampo(campo: keyof DadosInscricao, valor: string) {
    setInscricao((dadosAtuais) => ({ ...dadosAtuais, [campo]: valor }));
    setErros((errosAtuais) => ({ ...errosAtuais, [campo]: undefined }));
  }

  function validarAoSair(campo: keyof DadosInscricao) {
    setErros((errosAtuais) => ({
      ...errosAtuais,
      [campo]: validarCampo(campo, inscricao),
    }));
  }

  function enviarInscricao(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const campos = Object.keys(dadosVazios) as (keyof DadosInscricao)[];
    const novosErros = Object.fromEntries(
      campos
        .map((campo) => [campo, validarCampo(campo, inscricao)])
        .filter(([, erro]) => erro),
    ) as ErrosInscricao;

    setErros(novosErros);
    if (Object.keys(novosErros).length === 0) onSuccess();
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-inscricao"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/70 p-4 motion-safe:animate-modal-backdrop-in"
    >
      <section className="my-auto w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl motion-safe:animate-modal-panel-in dark:bg-zinc-900">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2
              id="titulo-inscricao"
              className="text-2xl font-bold text-zinc-900 dark:text-zinc-100"
            >
              Inscrição no curso
            </h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
              {nomeCurso}
            </p>
          </div>
          <button
            type="button"
            aria-label="Fechar inscrição"
            onClick={onClose}
            className="rounded-lg px-2 py-1 text-2xl leading-none text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:hover:bg-zinc-800 dark:hover:text-white"
          >
            &times;
          </button>
        </div>

        <form onSubmit={enviarInscricao} noValidate>
            <div className="grid max-h-[65vh] grid-cols-1 gap-4 overflow-y-auto px-1 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <CampoFormulario
                  id="inscricao-nomeCompleto"
                  label="Nome completo"
                  value={inscricao.nomeCompleto}
                  onChange={(valor) => atualizarCampo("nomeCompleto", valor)}
                  onBlur={() => validarAoSair("nomeCompleto")}
                  error={erros.nomeCompleto}
                  autoComplete="name"
                />
              </div>
              <CampoFormulario
                id="inscricao-cpf"
                label="CPF"
                value={inscricao.cpf}
                onChange={(valor) => atualizarCampo("cpf", valor)}
                onBlur={() => validarAoSair("cpf")}
                error={erros.cpf}
                placeholder="000.000.000-00"
                autoComplete="off"
              />
              <CampoFormulario
                id="inscricao-email"
                label="E-mail"
                type="email"
                value={inscricao.email}
                onChange={(valor) => atualizarCampo("email", valor)}
                onBlur={() => validarAoSair("email")}
                error={erros.email}
                autoComplete="email"
              />
              <CampoFormulario
                id="inscricao-dataNasc"
                label="Data de nascimento"
                type="date"
                value={inscricao.dataNasc}
                onChange={(valor) => atualizarCampo("dataNasc", valor)}
                onBlur={() => validarAoSair("dataNasc")}
                error={erros.dataNasc}
                autoComplete="bday"
              />
              <CampoFormulario
                id="inscricao-tel"
                label="Telefone com DDD"
                type="tel"
                value={inscricao.tel}
                onChange={(valor) => atualizarCampo("tel", valor)}
                onBlur={() => validarAoSair("tel")}
                error={erros.tel}
                placeholder="(11) 99999-9999"
                autoComplete="tel"
              />
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="submit"
                className="rounded-lg bg-blue-700 px-5 py-2.5 font-semibold text-white transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                Enviar inscrição
              </button>
            </div>
        </form>
      </section>
    </div>
  );
}
