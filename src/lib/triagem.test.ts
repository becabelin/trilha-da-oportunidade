import assert from "node:assert/strict";
import test from "node:test";

import {
  ehLixoDeColeta,
  ehUrlDeMapa,
  enxugarFicha,
  pareceOportunidade,
  mesmaOportunidade,
  pareceEndereco,
  pareceNomeDeMarca,
  tituloColetavel,
  tituloForaDoEndereco,
} from "./triagem.ts";

const DESC_DEXCONF =
  "DEXCONF 2026 - Conferência de Design e UX em São Paulo 21 e 22 de Agosto de 2026 a 22 de agosto de 2026 14h às 19h";

const ENDERECO =
  "Avenida da Liberdade, 532, Liberdade, São Paulo - SP, São Paulo, SP, Brasil";

test("endereço de rua não vira título da oportunidade", () => {
  assert.equal(pareceEndereco(ENDERECO), true);
  assert.equal(
    tituloForaDoEndereco(ENDERECO, DESC_DEXCONF),
    "DEXCONF 2026 - Conferência de Design e UX em São Paulo"
  );
  assert.equal(
    tituloColetavel(ENDERECO, DESC_DEXCONF),
    "DEXCONF 2026 - Conferência de Design e UX em São Paulo"
  );
  assert.equal(tituloColetavel(ENDERECO, "Teatro no centro da cidade"), null);
});

test("nome da escola ou marca não vira título da oportunidade", () => {
  assert.equal(pareceNomeDeMarca("Mergo | Escola de Design."), true);
  assert.equal(
    tituloForaDoEndereco("Mergo | Escola de Design.", DESC_DEXCONF),
    "DEXCONF 2026 - Conferência de Design e UX em São Paulo"
  );
  assert.equal(tituloColetavel("Mergo | Escola de Design.", "Sobre a escola"), null);
  assert.equal(pareceNomeDeMarca("DEXCONF 2026: conferência de design e UX"), false);
});

test("link de mapa não entra no mural", () => {
  assert.equal(ehUrlDeMapa("https://maps.google.com/?q=Avenida+da+Liberdade"), true);
  assert.equal(
    tituloColetavel("DEXCONF 2026", DESC_DEXCONF, "https://maps.app.goo.gl/abc"),
    null
  );
  assert.equal(
    ehLixoDeColeta({
      titulo: ENDERECO,
      descricao: "Local do evento",
      url: "https://www.google.com/maps/place/Liberdade",
    }),
    true
  );
});

test("fichas da mesma conferência viram uma só, mesmo com título errado", () => {
  const endereco = { titulo: ENDERECO, descricao: DESC_DEXCONF };
  const marca = { titulo: "Mergo | Escola de Design.", descricao: DESC_DEXCONF };
  const oficial = {
    titulo: "DEXCONF 2026: conferência de design e UX",
    descricao:
      "Encontro da comunidade brasileira de UX, organizado pela Mergo. A edição 2026 acontece no Teatro FECAP.",
  };
  assert.equal(mesmaOportunidade(endereco, marca), true);
  assert.equal(mesmaOportunidade(endereco, oficial), true);
  assert.equal(mesmaOportunidade(marca, oficial), true);
});

test("enxugar ficha troca endereço pelo nome do evento", () => {
  const ficha = enxugarFicha(ENDERECO, DESC_DEXCONF);
  assert.equal(ficha.titulo, "DEXCONF 2026 - Conferência de Design e UX em São Paulo");
  assert.equal(/avenida da liberdade/i.test(ficha.titulo), false);
});

test("lista de classificados e perfil de medalhista não entram no mural", () => {
  assert.equal(
    ehLixoDeColeta({
      titulo: "OBMEP divulga classificados para a 2ª fase da 21ª edição",
      descricao: "Lista preliminar de estudantes aptos para a segunda fase da olimpíada de matemática.",
    }),
    true
  );
  assert.equal(
    pareceOportunidade({
      titulo: "OBMEP divulga classificados para a 2ª fase da 21ª edição",
      descricao: "Lista preliminar de estudantes aptos para a segunda fase da olimpíada de matemática.",
    }),
    false
  );
  assert.equal(
    ehLixoDeColeta({
      titulo: "OBMEP destaca trajetória de medalhista e o impacto da olimpíada na formação acadêmica",
      descricao: "História de Henrique Nogueira Bastos mostra como a OBMEP pode abrir caminhos.",
    }),
    true
  );
  assert.equal(
    pareceOportunidade({
      titulo: "Intercâmbio internacional OBMEP China",
      descricao: "Edital para medalhistas de ouro da 20ª edição da OBMEP.",
    }),
    true
  );
});

test("notícia de bloqueio em bets não entra no mural", () => {
  const item = {
    titulo: "Bloqueio automático de cadastro em bets para beneficiários do governo",
    descricao:
      "Medida do Ministério da Fazenda e do Serpro restringe o acesso a plataformas de apostas. O texto não informa inscrição nem benefício da oportunidade, porque se trata de uma notícia sobre regra pública.",
    url: "https://meutudo.com.br/blog/noticias/2026/08/24/quem-recebe-beneficio-do-governo-tera-cadastro-bloqueado-em-bets/",
  };
  assert.equal(ehLixoDeColeta(item), true);
  assert.equal(pareceOportunidade(item), false);
});

test("conferências diferentes no mesmo ano não se misturam", () => {
  assert.equal(
    mesmaOportunidade(
      {
        titulo: "DEXCONF 2026: conferência de design e UX",
        descricao: "Encontro de UX em São Paulo em 2026.",
      },
      {
        titulo: "UXCONF BR 2026",
        descricao: "Conferência brasileira de UX em 2026.",
      }
    ),
    false
  );
});

test("links institucionais, cronogramas e arquivos não viram vagas", () => {
  for (const url of [
    "https://www.gov.br/cnpq/pt-br/acesso-a-informacao",
    "https://chevening.org/scholarships/application-timeline/?utm_source=site",
    "https://www.dandad.org/work/d-ad-awards-archive/",
    "https://www.gov.br/capes/pt-br/assuntos/editais-e-resultados-capes",
  ]) {
    const titulo = "Bolsa integral com inscrições contínuas";
    const descricao = "Oportunidade para estudantes de mestrado e doutorado.";
    assert.equal(tituloColetavel(titulo, descricao, url), null);
    assert.equal(pareceOportunidade({ titulo, descricao, url }), false);
  }
});

test("a regra não descarta chamadas reais ou bolsas de fluxo contínuo", () => {
  for (const url of [
    "https://fapesp.br/bolsas/ic",
    "https://www.chevening.org/scholarship/brazil/",
    "https://www.gov.br/cnpq/pt-br/chamadas/todas-as-chamadas/chamadas-2026/chamada-no-30-2026/chamada-publica-cnpq-N-30-2026",
  ]) {
    const titulo = "Bolsa de estudos para mestrado";
    const descricao = "Edital da bolsa de pesquisa com informações sobre inscrição e requisitos.";
    assert.equal(tituloColetavel(titulo, descricao, url), titulo);
    assert.equal(pareceOportunidade({ titulo, descricao, url }), true);
  }
});
