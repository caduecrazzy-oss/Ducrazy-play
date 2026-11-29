import { Link } from 'react-router-dom'
import { AlertTriangle, ArrowLeft, Mail, Scale, ShieldCheck } from 'lucide-react'

type Section = {
  id: string
  title: string
  content: React.ReactNode
}

const sections: Section[] = [
  {
    id: 'natureza',
    title: '1. Natureza do serviço',
    content: (
      <>
        <p>
          O <strong className="text-white">Du Crazy Play</strong> é um aplicativo de reprodução de mídia. Ele funciona
          como um player: recebe, organiza e exibe o conteúdo que o próprio usuário aponta, por meio de uma lista M3U ou de
          credenciais do tipo Xtream Codes.
        </p>
        <p className="mt-3">
          O aplicativo <strong className="text-white">não fornece, não hospeda, não armazena, não revende e não
          distribui</strong> qualquer conteúdo de terceiros. Não dispomos de biblioteca própria de filmes, séries ou
          canais, e não intermedeamos a contratação ou o pagamento de nenhum serviço de streaming.
        </p>
        <p className="mt-3">
          Todo o conteúdo exibido é obtido diretamente das fontes indicadas pelo usuário, que são operadas por serviços
          de terceiros, alheios ao Du Crazy Play. O aplicativo não tem conhecimento, controle ou acesso ao conteúdo
          reproduzido além do necessário para exibi-lo.
        </p>
      </>
    ),
  },
  {
    id: 'responsabilidade',
    title: '2. Responsabilidade do usuário',
    content: (
      <>
        <p>
          Ao inserir um endereço de lista M3U, um link de servidor ou credenciais de acesso, o usuário declara estar de
          posse de <strong className="text-white">acesso lícito ao conteúdo</strong> que pretende reproduzir. Isso pode
          se dar por meio de assinatura válida com um provedor de serviços, de contrato de distribuição de conteúdo, de
          rede aberta de emissão própria ou de qualquer outra forma legal.
        </p>
        <p className="mt-3">É de responsabilidade exclusiva do usuário:</p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>obter e manter válida a licença ou autorização para o conteúdo acessado;</li>
          <li>zelar pela guarda e pela segurança das credenciais inseridas no aplicativo;</li>
          <li>cumprir as leis aplicáveis ao país em que utiliza o aplicativo, inclusive a legislação brasileira;</li>
          <li>não utilizar o aplicativo para fins ilícitos ou para qualquer finalidade vedada por lei.</li>
        </ul>
        <p className="mt-3">
          O uso do Du Crazy Play implica a aceitação integral deste documento. O acesso pode ser cancelado, a qualquer
          tempo, caso sejam observadas condutas que violem a lei, os direitos de terceiros ou estes Termos.
        </p>
      </>
    ),
  },
  {
    id: 'afiliacao',
    title: '3. Não afiliamento com serviços de streaming',
    content: (
      <>
        <p>
          O Du Crazy Play <strong className="text-white">não é afiliado, representado, patrocinado, endossado ou
          oficialmente associado</strong> a nenhuma empresa, plataforma, operadora, emissora ou serviço de streaming, de
          telecomunicações ou de distribuição de conteúdo — incluindo, mas não se limitando a, serviços de TV por
          assinatura, streams de internet e provedores de vídeo sob demanda.
        </p>
        <p className="mt-3">
          Marcas, nomes, logotipos, nomes de canais e sinais visuais citados no aplicativo pertencem exclusivamente aos
          seus respectivos titulares. A mera exibição de um conteúdo gerado por terceiros, fornecido pelo próprio
          usuário, não cria qualquer relação de parceria, representação ou endosso.
        </p>
      </>
    ),
  },
  {
    id: 'conteudo-terceiros',
    title: '4. Conteúdo de terceiros e links externos',
    content: (
      <>
        <p>
          O aplicativo trabalha com <strong className="text-white">conteúdo inserido pelo usuário</strong> e com{' '}
          <strong className="text-white">links externos</strong>. Esse material é de{' '}
          <strong className="text-white">inteira responsabilidade de quem o fornece</strong>. O Du Crazy Play não revisa,
          não faz curadoria, não indexa e não intermedia esse material.
        </p>
        <p className="mt-3">
          Ao acessar conteúdo vindo de fontes desconhecidas ou de terceiros, o usuário pode encontrar material ilegal,
          ofensivo, enganoso ou nocivo. O Du Crazy Play não responde por esse conteúdo, por atos de terceiros nem por
          danos decorrentes do uso de fontes escolhidas pelo próprio usuário.
        </p>
        <p className="mt-3">
          Links externos são identificados de forma visível e, quando possível, abrem em uma nova aba — o que não
          significa supervisão ou endosso sobre o destino. A navegação para fora do aplicativo segue as regras e os
          avisos do site de destino.
        </p>
      </>
    ),
  },
  {
    id: 'direito-autoral',
    title: '5. Direitos autorais e conformidade com a legislação brasileira',
    content: (
      <>
        <p>
          O aplicativo é uma ferramenta técnica. Seu funcionamento está em conformidade com a legislação brasileira
          aplicável, em especial:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong className="text-white">Lei nº 9.610/1998</strong> — Lei de Direitos Autorais: reproduzir ou
            distribuir obra sem autorização do titular de direitos é ato clandestino e pode gerar responsabilidade civil
            e penal;
          </li>
          <li>
            <strong className="text-white">Lei nº 12.965/2014</strong> — Marco Civil da Internet: regras de
            responsabilidade na internet e de proteção da privacidade;
          </li>
          <li>
            <strong className="text-white">Lei nº 13.709/2018</strong> — LGPD: proteção de dados pessoais, observada
            na medida em que se aplica ao tratamento de dados no navegador do usuário;
          </li>
          <li>
            <strong className="text-white">Código de Defesa do Consumidor</strong> (Lei nº 8.078/1990): o Du Crazy Play
            não fornece conteúdo e não comercializa acesso a catálogo próprio, de modo que não atua como fornecedor de
            serviço de conteúdo;
          </li>
          <li>
            <strong className="text-white">Decreto-Lei nº 1.010/2019</strong> e os arts. 184 a 186-A do Código Penal:
            crimes de violação de direito autoral e de contravenção.
          </li>
        </ul>
        <p className="mt-3">
          Cumprir a lei não é responsabilidade exclusiva do usuário: o Du Crazy Play pode, e deve, remover conteúdo
          violador da lei ou de direitos de terceiros, sempre dentro dos limites legais e mediante pedido
          devidamente fundamentado.
        </p>
      </>
    ),
  },
  {
    id: 'privacidade',
    title: '6. Privacidade e dados do usuário',
    content: (
      <>
        <p>
          As credenciais e o endereço da fonte de conteúdo são gravados <strong className="text-white">exclusivamente no
          navegador do usuário</strong> (armazenamento local), para que a biblioteca seja reconstruída na próxima visita.
          O Du Crazy Play não envia esses dados para servidores próprios nem os comercializa.
        </p>
        <p className="mt-3">
          Ao limpar os dados do navegador ou usar o botão de desconectar, as informações são apagadas. O usuário pode
          solicitar a exclusão dos dados falando com o nosso canal de contato.
        </p>
      </>
    ),
  },
  {
    id: 'disponibilidade',
    title: '7. Disponibilidade, alterações e limitação de responsabilidade',
    content: (
      <>
        <p>
          O serviço é prestado “no estado em que se encontra” (as is), sem garantia de disponibilidade ininterrupta, de
          estabilidade, de desempenho ou de compatibilidade com qualquer fonte, lista ou dispositivo. Fontes de conteúdo
          podem sair do ar, mudar de endereço ou falhar sem aviso.
        </p>
        <p className="mt-3">
          Estes Termos podem ser atualizados a qualquer tempo. A versão vigente é sempre a publicada nesta página, com
          indicação da data da última atualização.
        </p>
        <p className="mt-3">
          Nada nestes Termos exclui ou limita responsabilidades que não podem ser excluídas ou limitadas pela
          legislação brasileira aplicável.
        </p>
      </>
    ),
  },
]

export default function Legal() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-white/55 transition hover:text-[#39FF14]"
      >
        <ArrowLeft className="h-4 w-4" /> Voltar ao início
      </Link>

      <div className="mt-6">
        <p className="text-[11px] font-bold tracking-[0.35em] text-[#39FF14] uppercase">Documento legal</p>
        <h1 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-5xl">Aviso Legal e Termos de Uso</h1>
        <p className="mt-4 text-base leading-relaxed text-white/60">
          Leia este documento antes de usar o Du Crazy Play. Ele explica o que o aplicativo é — e, principalmente, o que
          ele não é — além de estabelecer as responsabilidades de quem o utiliza.
        </p>
        <p className="mt-3 text-xs text-white/40">Última atualização: {new Date().toLocaleDateString('pt-BR')}</p>
      </div>

      <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#9D00FF]/30 bg-[#9D00FF]/10 p-5">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#9D00FF]" />
        <p className="text-sm leading-relaxed text-white/75">
          <strong className="text-white">Resumo:</strong> o Du Crazy Play é um reprodutor de mídia. Não fornecemos,
          hospedamos nem distribuímos conteúdo de terceiros, não somos afiliados a nenhum serviço de streaming e cada
          usuário é responsável por obter legalmente o acesso ao conteúdo que reproduz.
        </p>
      </div>

      <nav className="mt-8 grid gap-2 sm:grid-cols-2">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="rounded-xl border border-white/10 bg-[#11111c] px-4 py-3 text-sm font-semibold text-white/70 transition hover:border-[#39FF14]/50 hover:text-[#39FF14]"
          >
            {s.title}
          </a>
        ))}
      </nav>

      <div className="mt-10 space-y-10">
        {sections.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-28">
            <h2 className="text-xl font-black text-white sm:text-2xl">{s.title}</h2>
            <div className="mt-3 text-sm leading-relaxed text-white/65 sm:text-base">{s.content}</div>
          </section>
        ))}
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-[#11111c] p-6">
          <Scale className="h-6 w-6 text-[#39FF14]" />
          <h3 className="mt-3 text-base font-bold text-white">Denúncia de conteúdo</h3>
          <p className="mt-2 text-sm leading-relaxed text-white/55">
            Identifique a fonte, o endereço da obra e o fundamento legal. Pedidos fundamentados são analisados e podem
            resultar na remoção do conteúdo.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#11111c] p-6">
          <ShieldCheck className="h-6 w-6 text-[#9D00FF]" />
          <h3 className="mt-3 text-base font-bold text-white">Dúvidas</h3>
          <p className="mt-2 text-sm leading-relaxed text-white/55">
            Fale com a gente em{' '}
            <a href="mailto:contato@ducrazyplay.app" className="font-semibold text-[#00CCFF] hover:underline">
              contato@ducrazyplay.app
            </a>
            .
          </p>
        </div>
      </div>

      <p className="mt-8 text-xs leading-relaxed text-white/35">
        Ao continuar utilizando o aplicativo, você declara ter lido, compreendido e aceito este Aviso Legal e estes
        Termos de Uso. Dúvidas de natureza jurídica devem ser encaminhadas ao nosso canal de contato.{' '}
        <a href="mailto:contato@ducrazyplay.app" className="inline-flex items-center gap-1 text-[#00CCFF] hover:underline">
          <Mail className="h-3 w-3" /> contato@ducrazyplay.app
        </a>
      </p>
    </div>
  )
}
