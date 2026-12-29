import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { H2, P, UL, LI, Strong, Box } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Termos de Uso — Participa Cidade",
  description: "Regras de uso do aplicativo e do painel Participa Cidade.",
};

export default function TermosDeUso() {
  return (
    <LegalPage eyebrow="Participa Cidade" title="Termos de Uso" updated="28 de dezembro de 2026">
      <H2>1. O que é o Participa Cidade</H2>
      <P>
        O Participa Cidade é um canal entre o cidadão e a prefeitura (ou câmara municipal) da sua cidade. Pelo app você
        registra solicitações de serviço (buraco na rua, iluminação, limpeza, estradas rurais e outros), acompanha o
        atendimento, conversa com a secretaria responsável e recebe avisos da prefeitura. O serviço é oferecido pela
        prefeitura contratante e operado pela <Strong>Vetech Systems</Strong>.
      </P>
      <P>Ao criar uma conta ou usar o app, você concorda com estes termos e com a{" "}
        <Link href="/politica-de-privacidade" className="underline font-semibold">Política de Privacidade</Link>.
      </P>
      <P>
        O uso dos vídeos do YouTube no app está sujeito aos{" "}
        <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer" className="underline font-semibold">Termos de Serviço do YouTube</a>.
      </P>

      <H2>2. Sua conta</H2>
      <UL>
        <LI>O cadastro de cidadão é para pessoas maiores de 18 anos.</LI>
        <LI>Os dados do cadastro precisam ser verdadeiros e seus. A conta é pessoal e não pode ser passada a outra pessoa.</LI>
        <LI>Você é responsável por guardar a sua senha. Se suspeitar de uso indevido, troque a senha e avise o contato abaixo.</LI>
        <LI>Em algumas fases o cadastro pode ficar restrito a contas criadas pela prefeitura.</LI>
      </UL>

      <H2>3. Como usar as solicitações</H2>
      <UL>
        <LI>Descreva problemas reais, de interesse público, no lugar correto e com fotos do problema.</LI>
        <LI>
          Toda solicitação passa por validação antes de ser encaminhada. Depois de validada, fica visível para os
          moradores da cidade no mural do app (título, descrição, fotos, endereço e andamento), sem o seu nome nem os
          seus dados de contato.
        </LI>
        <LI>
          O prazo e a forma de atendimento são definidos pela prefeitura. O Participa Cidade registra e acompanha o
          pedido, mas não garante que ele será atendido nem em quanto tempo.
        </LI>
        <LI>
          <Strong>Não use o app para emergências.</Strong> Em caso de risco à vida ou ao patrimônio, ligue para 190
          (Polícia Militar), 192 (SAMU), 193 (Bombeiros) ou 199 (Defesa Civil).
        </LI>
      </UL>

      <H2>4. O que não é permitido</H2>
      <UL>
        <LI>Ofensas, ameaças, discurso de ódio ou conteúdo discriminatório, nas solicitações ou no chat.</LI>
        <LI>Fotos em que pessoas possam ser identificadas sem autorização, placas de carro ou dados pessoais de terceiros.</LI>
        <LI>Propaganda política ou eleitoral, publicidade comercial e correntes.</LI>
        <LI>Solicitações falsas, repetidas de propósito ou feitas para atrapalhar o serviço.</LI>
        <LI>Tentar acessar dados de outras pessoas ou partes do sistema a que você não tem acesso.</LI>
      </UL>
      <P>
        Solicitações que desrespeitem estas regras podem ser rejeitadas na validação. Em casos graves ou repetidos, a
        conta pode ser suspensa.
      </P>
      <P>
        <Strong>Denúncia de conteúdo:</Strong> no app, qualquer morador pode denunciar uma solicitação do mural que seja
        ofensiva, falsa ou que exponha dados pessoais de alguém. A equipe da prefeitura analisa e pode ocultar do mural o
        conteúdo denunciado; com várias denúncias, ele sai do mural até a análise. Quem enviou a solicitação não fica
        sabendo quem denunciou.
      </P>

      <H2>5. Conteúdo que você envia</H2>
      <P>
        Você continua dono das fotos e textos que envia, e autoriza a prefeitura a usá-los para atender a solicitação,
        publicá-los no mural da cidade e manter o histórico da gestão pública.
      </P>

      <H2>6. Disponibilidade</H2>
      <P>
        Trabalhamos para manter o app no ar, mas ele pode ficar fora do ar por manutenção ou falhas de terceiros
        (internet, servidores, lojas de aplicativos). Funções novas podem ser liberadas aos poucos, por cidade.
      </P>

      <H2>7. Encerrar o uso</H2>
      <P>
        Você pode parar de usar o app e pedir a exclusão da sua conta a qualquer momento, pela página{" "}
        <Link href="/excluir-conta" className="underline font-semibold">Excluir conta</Link>.
      </P>

      <H2>8. Mudanças nestes termos</H2>
      <P>
        Estes termos podem ser atualizados. A data da última atualização fica no topo da página; mudanças importantes
        são avisadas no app.
      </P>

      <H2>9. Contato e foro</H2>
      <Box>
        <P>
          Dúvidas sobre estes termos: <a href="mailto:contato2@vetechsystems.com.br" className="underline font-semibold">contato2@vetechsystems.com.br</a>. Fica eleito o foro da comarca da cidade
          contratante para resolver questões sobre estes termos, de acordo com a lei brasileira.
        </P>
      </Box>
    </LegalPage>
  );
}
