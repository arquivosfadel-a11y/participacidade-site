import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { H2, H3, P, UL, LI, Strong, Box, Table } from "@/components/legal/LegalPage";

// Página pública exigida pela Google Play e pela Apple: como pedir a exclusão da
// conta e dos dados, inclusive sem abrir o app.

export const metadata: Metadata = {
  title: "Excluir conta — Participa Cidade",
  description: "Como pedir a exclusão da sua conta do Participa Cidade e dos seus dados pessoais.",
};

const MAIL = "contato2@vetechsystems.com.br";

export default function ExcluirConta() {
  return (
    <LegalPage eyebrow="Seus dados · LGPD" title="Excluir conta e dados" updated="30 de novembro de 2026">
      <P>
        Esta página explica como pedir a exclusão da sua conta do aplicativo <Strong>Participa Cidade</Strong>{" "}
        (desenvolvido pela Vetech Systems) e dos seus dados pessoais. Há duas formas, e a segunda funciona sem abrir o
        app.
      </P>

      <H2>Como pedir</H2>
      <H3>1. Pelo aplicativo</H3>
      <P>
        Abra o app, entre na sua conta e vá em <Strong>Perfil &gt; Excluir minha conta</Strong>. Digite sua senha e
        confirme. A exclusão é feita na hora e você sai do app. Se a opção ainda não aparecer, atualize o aplicativo
        na loja ou use o e-mail abaixo.
      </P>

      <H3>2. Por e-mail</H3>
      <Box>
        <P>
          Envie um e-mail para{" "}
          <a href={`mailto:${MAIL}?subject=Excluir%20minha%20conta`} className="underline font-semibold">
            {MAIL}
          </a>{" "}
          com o assunto <Strong>&ldquo;Excluir minha conta&rdquo;</Strong>, informando:
        </P>
        <UL>
          <LI>o <Strong>telefone cadastrado</Strong> na conta;</LI>
          <LI>a cidade da conta;</LI>
          <LI>seu nome.</LI>
        </UL>
        <P>
          Para proteger você, podemos confirmar o pedido pelo telefone cadastrado antes de excluir. Nunca pedimos a
          sua senha.
        </P>
      </Box>

      <H2>Prazo</H2>
      <P>
        Pelo aplicativo, a exclusão é imediata. Por e-mail, respondemos confirmando o recebimento em até 2 dias úteis
        e concluímos a exclusão em até <Strong>15 dias</Strong> a partir do pedido. Avisamos por e-mail quando
        terminar.
      </P>

      <H2>O que é apagado e o que fica</H2>
      <Table
        head={["Dado", "O que acontece"]}
        rows={[
          ["Nome, CPF, telefone, e-mail e senha", "Apagados"],
          ["Identificador de notificações do celular", "Apagado (você deixa de receber notificações)"],
          ["Registros de leitura dos avisos", "Apagados"],
          ["Mensagens que você escreveu nas conversas com a prefeitura", "Apagadas"],
          [
            "Solicitações que você fez, com fotos e endereço do problema",
            "Continuam como histórico da gestão pública da cidade, sem ligação com o seu nome ou contato",
          ],
          ["Comentários das suas avaliações", "Apagados"],
          ["Nota das avaliações", "Continua só como número nas estatísticas da prefeitura, sem identificação"],
          ["Respostas da prefeitura nas conversas", "Continuam no histórico da solicitação, sem identificar você"],
          ["Dados exigidos por lei", "Podem ser guardados pelo prazo legal e depois apagados (LGPD, art. 16)"],
        ]}
      />
      <P>
        Fica só um registro técnico de que uma conta foi excluída (data, cidade e um código que não identifica você),
        para controle da segurança.
      </P>
      <P>
        Se você também quer que uma solicitação específica seja retirada do mural (por exemplo, por ter uma foto
        sensível), diga isso no e-mail.
      </P>

      <H2>Código Rural e vitrine da agricultura familiar</H2>
      <P>
        Para retirar a autorização de compartilhamento da sua propriedade com a prefeitura ou tirá-la da vitrine,
        escreva para o mesmo e-mail. A retirada vale a partir do pedido.
      </P>

      <H2>Mais informações</H2>
      <P>
        Veja a{" "}
        <Link href="/politica-de-privacidade" className="underline font-semibold">
          Política de Privacidade
        </Link>{" "}
        para saber quais dados tratamos e quais são os seus direitos pela LGPD (Lei nº 13.709/2018).
      </P>
    </LegalPage>
  );
}
