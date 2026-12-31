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
        "Conexão Pernambuco–Sichuan 2027: bolsas de estudo na China",
        "FACEPE e SECTI-PE · 30 vagas com bolsa · Abre em 15/01/2027 · Até 17/04/2027, 23h59 de Recife",
        "Graduação (4 a 5 anos), mestrado (3 anos) e doutorado (4 anos, conforme oferta) em três universidades de Sichuan, com início previsto em setembro. Para brasileiros naturais de Pernambuco ou que concluíram ensino médio, graduação ou mestrado em instituição sediada no estado. Há cursos de design industrial, computação, IA e segurança da informação; a proficiência em inglês ou chinês varia conforme a instituição. Além da bolsa acadêmica, auxílio FACEPE para passagens de ida e volta de até R$ 25 mil, seguro de saúde de R$ 600/mês e instalação de R$ 2.400 (graduação/mestrado) ou R$ 3.410 (doutorado). Confira as regras sobre trabalho remunerado, documentação e despesas não cobertas; não é mobilidade curta.",
        "https://www2.facepe.br/wp-content/uploads/2026/12/Edital_42_2026_Pernambuco-Sichuan.docx.pdf",
        "Ver edital 42/2026 e instruções de inscrição"
      ],
      [
        "CIE Global Student Challenge 2027: design, luz e inteligência artificial",
        "Comissão Internacional de Iluminação (CIE) · Gratuito · Abre em 05/01/2027 · Até 15/03/2027, 19h59 de Brasília",
        "Competição internacional para estudantes matriculados na graduação, mestrado ou doutorado, de qualquer área. Individualmente ou em equipes de até seis, crie um vídeo de 1 a 3 minutos em inglês (narração ou legendas) sobre luz e iluminação usando IA generativa, com um documento em inglês que explique o processo e declare o uso de IA. Temas incluem cor e percepção, bem-estar e iluminação na arquitetura. Limite de 300 inscrições completas; pode encerrar antes do prazo. Os premiados recebem reconhecimento e certificados; a participação presencial na China não é necessária para receber a premiação.",
        "https://nanjing2027.cie.co.at/cie-global-student-challenge-2027/",
        "Ver regras e abertura das inscrições"
      ],
      [
        "Best in Design 2027: prêmio internacional de design",
        "Zlin Design Week · Inscrição gratuita · Até 31/01/2027, 19h59 de Brasília",
        "Para designers de até 30 anos, individualmente ou em equipe conforme o regulamento. Aceita projetos de design de produto, moda, comunicação e serviços criados após 1º de janeiro de 2025 e inéditos no concurso. Envie uma apresentação do projeto e portfólio em PDF. Prêmios por categoria de € 200 a € 500, com € 1.000 adicionais para o vencedor geral. Final online; festival na República Tcheca em maio.",
        "https://zlindesignweek.com/2027/en/best-in-design-en/registration/",
        "Ver regras e inscrição"
      ],
      [
        "Cosmo Hacks 2026: hackathon de tecnologia para estudantes",
        "Cosmo Hacks · Online e gratuito · Até 18/01/2027, 19h de Brasília",
        "Estudantes a partir de 13 anos, incluindo graduação e pós-graduação, podem criar aplicativos, sites, jogos ou ferramentas para resolver problemas de estudantes e comunidades. Individual ou equipe de até quatro estudantes da mesma divisão. Exige projeto realizado durante o evento, repositório público e vídeo demonstrativo de 2 a 3 minutos. Há US$ 1.700 em prêmios totais; confira as regras e restrições de elegibilidade no site.",
        "https://cosmohacks.devpost.com/",
        "Ver regulamento e inscrição"
      ],
      [
        "FS-ISAC Future Leaders in Cyber: bolsa de US$ 10 mil",
        "FS-ISAC · Bolsa internacional · Até 08/03/2027",
        "Bolsa acadêmica de US$ 10 mil paga à instituição de ensino, mentoria e participação em evento regional de cibersegurança. Exige matrícula em curso superior de cibersegurança, segurança da informação ou área relacionada, desempenho equivalente a GPA 3,0, conclusão a partir de maio de 2028, interesse no setor financeiro e autorização para trabalhar na região sem patrocínio de visto.",
        "https://fsisac.submit.com/show/11",
        "Ver requisitos e candidatura"
      ],
      [
        "Bolsa de doutorado Iseult Honohan 2027",
        "University College Dublin · Irlanda · Até 15/01/2027, às 14h de Brasília",
        "Cobre as taxas acadêmicas e oferece € 25 mil por ano por até quatro anos. Aberta também a brasileiros. Para doutorado em Política e Relações Internacionais ou em Ciências Sociais Quantitativas e Computacionais com orientação da SPIRe. A seleção pede proposta de pesquisa e dois contatos de referência acadêmica.",
        "https://www.ucd.ie/spire/study/prospectivephdstudents/iseulthonohandoctoralscholarship/",
        "Ver edital e inscrição na UCD"
      ],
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
        "Loeb Fellowship 2027–2028",
        "Harvard Graduate School of Design · Cambridge, EUA · Até 06/01/2027, à 1h59 de Brasília",
        "Um ano acadêmico para profissionais que atuam no ambiente construído ou natural, incluindo urbanismo e liderança cívica. Exige pelo menos oito anos de experiência, três cartas de recomendação e residência em Cambridge durante o programa. O prazo oficial é 5/01 às 23h59 no horário do leste dos EUA.",
        "https://loebfellowship.gsd.harvard.edu/apply-nominate/how-to-apply/",
        "Ver requisitos e candidatura em Harvard"
      ],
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
        "IFBA Seabra: cursos de verão gratuitos 2027",
        "IFBA · Remoto e gratuito · Até 31/12/2026",
        "Onze cursos de extensão com até 40 horas e certificação, incluindo introdução a HTML/CSS, inglês e cinema. Aulas de 11 de janeiro a 5 de fevereiro de 2027, com atividades ao vivo e assíncronas. Seleção por ordem de inscrição, conforme requisitos e vagas de cada curso. É possível escolher até dois cursos com horários compatíveis.",
        "https://portal.ifba.edu.br/seabra/ifba-seabra-oferece-cursos-de-verao-gratuitos-edicao-2027/",
        "Ver edital e formulário"
      ],
      [
        "UNITAR: formação online em diplomacia para jovens lideranças",
        "UNITAR (ONU) · Online em inglês · US$ 750 · Até 24/12/2026",
        "De 4 a 29 de janeiro de 2027, com módulos sobre o sistema ONU, diplomacia, ODS e comunicação intercultural, além de encontros ao vivo. São 30 vagas por ordem de inscrição. O UNITAR informa um canal para consultar bolsas, sem garantir concessão.",
        "https://event.unitar.org/full-catalog/united-nations-young-leaders-online-training-programme-january-2027",
        "Ver curso e inscrição no UNITAR"
      ],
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
