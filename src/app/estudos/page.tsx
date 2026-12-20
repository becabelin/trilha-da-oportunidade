import type { Metadata } from "next";
import Link from "next/link";

import { SiteContainer } from "@/components/editorial";
import { pageSocial } from "@/lib/site";

const title = "Estudos e formação";
const description = "Encontre cursos online gratuitos, plataformas para aprender e fontes oficiais para acompanhar bolsas e intercâmbios.";
export const metadata: Metadata = pageSocial("/estudos", title, description);

const secoes = [
  {
    "id": "oportunidades",
    "title": "Oportunidades de formação",
    "description": "Acompanhe chamadas de formação e confira a etapa de inscrição em cada anúncio.",
    "items": [
      [
        "Voluntariado online da ONU na Bolívia: produção de conteúdo",
        "Voluntários ONU · Remoto e não remunerado · Prazo: 23/12/2026",
        "Uma vaga para entrevistar voluntários e transformar seus relatos em histórias e conteúdo digital. São 12 semanas, com dedicação de 16 a 20 horas por semana. Exige espanhol fluente e formação ou experiência em comunicação, design, produção de conteúdo ou áreas afins. Há certificado após a conclusão. Não é vaga de emprego.",
        "https://app.unv.org/opportunities/1784888021274697",
        "Ver a oportunidade no portal da ONU"
      ],
      [
        "Bolsa para a conferência Open Repositories 2027",
        "Ibict, UFBA e parceiros · Presencial em Salvador · Inscrições até 17/01/2027",
        "Conferência sobre repositórios digitais, bibliotecas digitais e ciência aberta, de 6 a 10 de junho de 2027. A bolsa cobre a inscrição e a hospedagem de 5 a 10 de junho. Para selecionados da América do Sul e Central, oferece US$ 1.000 para viagem e despesas relacionadas. Estudantes, pesquisadores e profissionais de áreas relacionadas podem se candidatar. Propor um pôster ou uma apresentação dá prioridade, mas não é obrigatório.",
        "https://or2027.openrepositories.org/open-repositories-2027-scholarship-program/",
        "Ver critérios e inscrição oficial"
      ],
      [
        "IT For Girls 2027",
        "NTT DATA e WoMakersCode · Pré-inscrição",
        "Programa para mulheres interessadas em tecnologia. Para receber o link da pré-inscrição, comente EU QUERO na publicação da WoMakersCode. Pré-inscrição não garante vaga.",
        "https://www.instagram.com/p/DhBRn_MjTku/",
        "Ver anúncio da pré-inscrição"
      ]
    ]
  },
  {
    "id": "fellowships",
    "title": "Fellowships profissionais",
    "description": "Programas com atuação profissional e mentoria. Confira as condições de contratação na fonte oficial.",
    "items": [
      [
        "OpenAI Foundation Fellowship 2027",
        "Engenharia de software e IA · Trabalho remunerado em tempo integral",
        "Trabalhe por dois anos na equipe técnica de uma organização sem fins lucrativos, com mentoria técnica da OpenAI. O programa exige pelo menos dois anos de experiência técnica relevante e prática em software e IA aplicada. O Brasil é um dos países com possíveis vagas, sem patrocínio de visto; local, modalidade e salário dependem da organização contratante. Prazo: 7 de janeiro de 2027, às 4h59 no horário de Brasília (6 de janeiro, às 23h59 no horário do Pacífico).",
        "https://fellowship.sites.openaifoundation.org/apply",
        "Ver requisitos e inscrição oficial"
      ]
    ]
  },
  {
    "id": "cursos",
    "title": "Cursos online",
    "description": "Compare o que é gratuito, o que dá direito a certificado e o que exige pagamento.",
    "items": [
      [
        "Stack: resgate um curso de IA gratuitamente",
        "Stack (Alura e PM3) · Gratuito com certificado",
        "Escolha um curso online: Lovable, Claude Code ou Cursor AI. São 30 dias de acesso a partir do cadastro, com certificado se você concluir nesse prazo. Resgate até 28 de fevereiro de 2027, às 23h59 (horário de Brasília). O formulário pede nome, e-mail e WhatsApp, sem cartão nem renovação automática.",
        "https://stack.com.br/resgate-curso-stack/",
        "Resgatar curso no site da Stack"
      ],
      [
        "Introdução à Experiência do Usuário (UX)",
        "FGV · Gratuito",
        "Fundamentos de UX e sua aplicação em produtos digitais. A FGV oferece declaração de participação com a nota exigida no pós-teste, não certificado.",
        "https://cursosgratuitos.fgv.br/curso/introducao-a-experiencia-do-usuario-ux",
        "Ver curso na FGV"
      ],
      [
        "UX: Como Melhorar a Experiência do Usuário no Serviço Público Digital",
        "Enap / EV.G · Gratuito",
        "Curso de UX aplicado a serviços públicos digitais. Confira a disponibilidade e as condições para certificação na página do curso.",
        "https://www.escolavirtual.gov.br/curso/537",
        "Ver curso na EV.G"
      ],
      [
        "Certificado Profissional de UX Design do Google",
        "Google / Coursera · Pago",
        "Formação para iniciantes em pesquisa, prototipagem e testes de usabilidade. O certificado é pago; consulte o preço local ou a opção de auxílio financeiro no Coursera.",
        "https://grow.google/intl/pt/google-career-certificates/ux-design/",
        "Ver formação do Google"
      ]
    ]
  },
  {
    "id": "plataformas",
    "title": "Plataformas de cursos gratuitos",
    "description": "Catálogos para encontrar mais cursos. Confira as condições de cada formação antes de começar.",
    "items": [
      [
        "Escola Virtual de Governo",
        "Enap · Gratuito",
        "Catálogo de cursos abertos sobre gestão, inovação e serviços públicos. A plataforma emite certificado conforme os critérios de cada curso.",
        "https://www.escolavirtual.gov.br/catalogo",
        "Explorar catálogo da EV.G"
      ],
      [
        "Aprenda Mais",
        "MEC · Gratuito com certificado",
        "Cursos online da Rede Federal em áreas como idiomas, tecnologia e gestão. O certificado é gratuito após cumprir os critérios do curso.",
        "https://aprendamais.mec.gov.br/",
        "Explorar cursos do MEC"
      ],
      [
        "Escola Virtual",
        "Fundação Bradesco · Gratuito com certificado",
        "Cursos livres online de tecnologia, negócios e desenvolvimento profissional. O certificado é gratuito para quem atende aos critérios de aprovação.",
        "https://www.ev.org.br/cursos",
        "Explorar cursos da Fundação Bradesco"
      ]
    ]
  },
  {
    "id": "fontes",
    "title": "Onde acompanhar bolsas e intercâmbios",
    "description": "Estes são links de referência, não inscrições abertas. Confirme datas e requisitos no edital de cada programa.",
    "items": [
      [
        "Horiza Global",
        "Curadoria independente · Oferece serviços pagos",
        "Divulga oportunidades de estudo no exterior e oferece consultoria. Para se candidatar a uma bolsa, confira o edital da instituição responsável.",
        "https://horizaglobal.my.canva.site/",
        "Conhecer a Horiza Global"
      ],
      [
        "ELAP: bolsas de mobilidade no Canadá",
        "EduCanada · Edição 2026–2027 encerrada",
        "Programa do governo canadense para mobilidade de estudantes da América Latina e do Caribe. A instituição canadense seleciona as pessoas candidatas. Consulte o próximo ciclo na fonte oficial.",
        "https://www.educanada.ca/scholarships-bourses/can/institutions/elap-pfla.aspx?lang=eng",
        "Acompanhar o ELAP"
      ],
      [
        "CNPq: chamadas para bolsas e auxílios",
        "CNPq · Editais oficiais",
        "Consulte as chamadas abertas, os públicos elegíveis e os prazos para bolsas e auxílios à pesquisa no Brasil ou no exterior.",
        "https://www.gov.br/cnpq/pt-br/chamadas/abertas-para-submissao",
        "Ver editais do CNPq"
      ],
      [
        "Chevening: bolsas de mestrado no Reino Unido",
        "Chevening · Edição 2027–2028 encerrada",
        "Acompanhe a página para candidaturas do Brasil e consulte os requisitos da próxima edição quando forem publicados.",
        "https://www.chevening.org/scholarship/brazil/",
        "Acompanhar a Chevening"
      ]
    ]
  }
] as const;

export default function EstudosPage() {
  return (
    <SiteContainer className="space-y-12 py-12 sm:space-y-16 sm:py-16">
      <div className="max-w-3xl space-y-4">
        <Link href="/" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">
          Voltar ao mural
        </Link>
        <h1 className="font-heading text-4xl tracking-tight sm:text-5xl">{title}</h1>
        <p className="text-lg leading-relaxed text-muted-foreground">{description}</p>
        <nav aria-label="Seções de estudos" className="flex flex-wrap gap-x-5">
          {secoes.map(({ id, title }) => (
            <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">
              {title}
            </a>
          ))}
        </nav>
      </div>

      {secoes.map(({ id, title, description, items }) => (
        <section key={id} id={id} aria-labelledby={`${id}-titulo`} className="scroll-mt-24 border-t border-border pt-8">
          <h2 id={`${id}-titulo`} className="font-heading text-2xl tracking-tight sm:text-3xl">{title}</h2>
          <p className="mt-2 text-muted-foreground">{description}</p>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map(([nome, selo, resumo, url, cta]) => (
              <li key={url} className="flex flex-col rounded-2xl border border-border bg-card p-5">
                <p className="text-sm font-semibold text-muted-foreground">{selo}</p>
                <h3 className="mt-2 font-heading text-xl leading-snug">{nome}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{resumo}</p>
                <a href={url} className="mt-2 inline-flex min-h-11 self-start items-center text-sm font-semibold underline underline-offset-4">
                  {cta}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section aria-labelledby="editais-titulo" className="border-t border-border pt-8">
        <h2 id="editais-titulo" className="font-heading text-2xl tracking-tight">Quer se candidatar agora?</h2>
        <p className="mt-2 text-muted-foreground">Veja as fichas de bolsas e intercâmbios no mural e confirme o prazo no edital oficial.</p>
        <div className="mt-2 flex flex-wrap gap-x-5">
          <Link href="/?tipo=bolsa#mural" className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">Ver bolsas no mural</Link>
          <Link href="/?tipo=intercambio#mural" className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">Ver intercâmbios no mural</Link>
        </div>
      </section>
    </SiteContainer>
  );
}
