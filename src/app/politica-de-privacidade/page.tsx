import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { H2, H3, P, UL, LI, Strong, Table, Box } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Política de Privacidade — Participa Cidade",
  description:
    "Como o Participa Cidade coleta, usa e protege os dados pessoais de cidadãos e gestores públicos, em conformidade com a LGPD.",
};

export default function PoliticaDePrivacidade() {
  return (
    <LegalPage eyebrow="LGPD · Lei nº 13.709/2018" title="Política de Privacidade" updated="30 de dezembro de 2026">
      <H2>1. Quem cuida dos seus dados</H2>
      <P>
        O Participa Cidade é um aplicativo e um painel web que ligam o cidadão à prefeitura (ou à câmara municipal) da
        sua cidade. Esta política vale para o aplicativo (Android e iOS), para o painel usado pelas equipes públicas e
        para este site.
      </P>
      <UL>
        <LI>
          <Strong>Controladora:</Strong> a prefeitura ou câmara municipal da sua cidade que contratou o Participa
          Cidade. É ela quem decide como as suas solicitações são atendidas e responde pelos seus dados, nos termos da
          Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD).
        </LI>
        <LI>
          <Strong>Operadora:</Strong> a <Strong>Vetech Systems</Strong>, empresa que desenvolve e mantém o Participa
          Cidade e trata os dados em nome da prefeitura, seguindo as instruções dela.
        </LI>
      </UL>

      <H2>2. Quais dados coletamos e para quê</H2>
      <H3>2.1 Sua conta</H3>
      <UL>
        <LI>
          <Strong>Nome completo, CPF, telefone, e-mail e cidade</Strong>, informados no cadastro. Servem para criar a
          sua conta, evitar cadastros falsos ou repetidos e permitir que a prefeitura fale com você sobre as suas
          solicitações.
        </LI>
        <LI>
          <Strong>Senha</Strong>, guardada só de forma criptografada (nunca em texto). Ninguém, nem a nossa equipe,
          consegue ver a sua senha.
        </LI>
        <LI>
          <Strong>Código de verificação do telefone</Strong>, quando a verificação por SMS estiver ativa.
        </LI>
      </UL>

      <H3>2.2 Suas solicitações</H3>
      <UL>
        <LI>
          <Strong>Título, descrição, fotos, endereço, bairro e a localização no mapa</Strong> (latitude e longitude)
          do problema relatado. A localização é pedida ao celular só quando você toca para marcar o local, com a sua
          permissão; o app não acompanha a sua localização em segundo plano. Ao receber as fotos, o sistema remove os
          metadados gravados pela câmera (como a localização do GPS, o modelo do aparelho e a data).
        </LI>
        <LI>
          <Strong>Mensagens</Strong> trocadas na conversa da solicitação entre você e a prefeitura. A conversa é
          privada: só você e a equipe da prefeitura responsável pelo atendimento a veem, e ela nunca aparece no mural.
        </LI>
        <LI>
          <Strong>Avaliação do atendimento</Strong> (nota de 1 a 5 e comentário opcional), depois que a solicitação é
          resolvida.
        </LI>
        <LI>
          <Strong>Confirmação ou contestação</Strong> da resolução, quando você confirma que o problema foi resolvido
          ou diz que não foi.
        </LI>
      </UL>

      <P>
        <Strong>Denúncias de conteúdo:</Strong> se você denunciar uma solicitação do mural, guardamos o motivo, o
        comentário opcional e a ligação com a sua conta, só para evitar denúncias repetidas e abusos. A equipe que analisa
        vê o motivo e o comentário, mas não quem denunciou, e quem enviou a solicitação também não fica sabendo. Se você
        excluir a conta, fica só o motivo, sem ligação com você e sem o comentário.
      </P>

      <H3>2.3 Avisos da prefeitura</H3>
      <P>
        Quando a prefeitura publica avisos (Defesa Civil, saúde, obras e outros), registramos se você viu, abriu ou
        confirmou (&ldquo;Entendi&rdquo;) cada aviso. A prefeitura recebe esses números só somados, para saber quantas
        pessoas o aviso alcançou.
      </P>

      <H3>2.4 Notificações</H3>
      <P>
        Um <Strong>identificador de notificação</Strong> do seu celular (token de push), usado só para avisar sobre o
        andamento das suas solicitações, novas mensagens e, nas cidades com Câmara Municipal no app, avisos e lembretes de
        sessões.
      </P>
      <P>
        <Strong>Avisos e lembretes da Câmara:</Strong> o app envia essas notificações quando você pede (por exemplo, o
        lembrete de uma sessão) ou quando a Câmara publica um aviso. Guardamos quais lembretes você pediu, só para poder
        enviá-los. Você pode desativar as notificações a qualquer momento nas configurações do seu aparelho.
      </P>

      <H3>2.5 Código Rural e vitrine da agricultura familiar (quando a prefeitura adota)</H3>
      <UL>
        <LI>
          <Strong>Código Rural:</Strong> dados da propriedade rural (localização, tipo, produtos, área, como chegar e
          foto da entrada), para que serviços de emergência, saúde e manutenção de estradas encontrem a propriedade.
          Cada informação só é compartilhada com a prefeitura se o responsável autorizar, item por item
          (consentimento separado por campo), e a autorização pode ser retirada a qualquer momento.
        </LI>
        <LI>
          <Strong>Vitrine da agricultura familiar:</Strong> com uma autorização própria e separada, a propriedade pode
          aparecer para os moradores da cidade no app, com os produtos, as formas de venda e onde comprar. O nome de
          exibição e o WhatsApp do produtor só aparecem se ele autorizar cada um.
        </LI>
      </UL>

      <H3>2.6 Dados técnicos</H3>
      <P>Data e hora do último acesso e informações técnicas necessárias para o app funcionar.</P>
      <P>
        <Strong>Registro de acessos para segurança:</Strong> para detectar uso indevido, o sistema registra cada acesso
        com data e hora, a tela ou função usada, o resultado, o tipo de perfil, um código que não revela quem você é,
        o tipo de aplicativo e o endereço IP mascarado (só o começo, por exemplo 177.223.x.x). O registro não guarda
        nome, CPF, telefone, e-mail, senha nem o conteúdo do que você envia, e é apagado automaticamente depois de
        90 dias.
      </P>

      <H2>3. Quem vê os seus dados</H2>
      <Table
        head={["Quem", "O que vê"]}
        rows={[
          [
            <Strong key="m">Moradores da cidade (mural do app)</Strong>,
            "Depois que a solicitação é validada: título, descrição, fotos, endereço do problema e andamento. Seu nome, CPF, telefone e e-mail não aparecem no mural, e a conversa com a prefeitura também não.",
          ],
          [
            <Strong key="p">Prefeitura ou câmara</Strong>,
            "Validador, secretaria responsável (ou vereador, no modelo câmara) e prefeito veem a solicitação completa e os seus dados de contato, para atender o pedido.",
          ],
          [
            <Strong key="r">Prefeitura (Código Rural)</Strong>,
            "Só os campos da propriedade que o responsável autorizou.",
          ],
          [
            <Strong key="v">Vetech Systems</Strong>,
            "A equipe técnica acessa os dados só para manter o sistema funcionando, corrigir problemas e validar solicitações a pedido da prefeitura.",
          ],
        ]}
      />
      <P>
        O cadastro de cidadão é feito para pessoas maiores de 18 anos. Não vendemos nem alugamos dados pessoais e não
        usamos os seus dados para publicidade.
      </P>

      <H2>4. Serviços de terceiros que usamos</H2>
      <P>Para funcionar, o Participa Cidade usa fornecedores que tratam dados em nosso nome, com obrigação de sigilo:</P>
      <Table
        head={["Serviço", "Para quê", "Dados envolvidos"]}
        rows={[
          ["Railway", "Servidor e banco de dados do sistema", "Todos os dados descritos nesta política"],
          ["Vercel", "Hospedagem do painel web e deste site", "Dados exibidos no painel durante o uso"],
          ["Cloudinary", "Armazenamento das fotos", "Fotos das solicitações e das propriedades"],
          [
            "Expo, Google Firebase e Apple",
            "Entrega das notificações no celular",
            "Token de push e o texto da notificação",
          ],
          [
            "Anthropic",
            "Assistente de IA que ajuda vereadores a redigir indicações e requerimentos (só no modelo câmara)",
            "Texto do problema e local (rua e bairro), sem dados pessoais do morador",
          ],
          ["Twilio", "Envio do SMS de verificação, quando ativo", "Número de telefone e código"],
          [
            "OpenStreetMap e apps de mapa",
            "Exibição de mapas e rotas (só quando você toca em \"Ver no mapa\" ou \"Como chegar\")",
            "Local do aviso ou da solicitação",
          ],
        ]}
      />
      <P>
        Alguns desses fornecedores guardam dados em servidores fora do Brasil. Nesses casos a transferência segue o que
        a LGPD permite (art. 33), com contratos que exigem proteção equivalente.
      </P>

      <P>
        <Strong>Assistente de inteligência artificial:</Strong> nas cidades com Câmara Municipal no app, os vereadores
        podem usar um assistente de IA para redigir documentos, como indicações e requerimentos. Para isso, o texto do
        problema é enviado ao fornecedor sem os dados pessoais do morador: nome, telefone, e-mail, CPF e endereço
        residencial não são enviados, e um filtro automático retira do texto os que forem encontrados. Por contrato, o
        fornecedor não usa esses dados para treinar modelos de IA. O vereador sempre revisa o texto antes de gerar o
        documento.
      </P>
      <UL>
        <LI>
          <Strong>Autorização:</Strong> antes do primeiro uso, o vereador vê o que será enviado e a quem, e precisa
          autorizar. Sem a autorização, nada é enviado, e ele pode escrever o documento manualmente.
        </LI>
        <LI>
          <Strong>Revogação:</Strong> o vereador pode retirar a autorização a qualquer momento no Perfil, no app ou no
          painel. A partir daí, nada mais é enviado até que ele autorize de novo.
        </LI>
        <LI>
          <Strong>Prazo de guarda:</Strong> a Anthropic apaga os dados recebidos em até 30 dias. A exceção é o conteúdo
          que viole as regras de uso dela, que pode ser guardado por mais tempo.
        </LI>
      </UL>

      <H2>5. Vídeos e transmissões do YouTube</H2>
      <P>
        O app exibe vídeos e transmissões ao vivo do canal oficial da Câmara Municipal usando os Serviços de API do
        YouTube.
      </P>
      <UL>
        <LI>
          Ao assistir, você concorda com os{" "}
          <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer" className="underline font-semibold">Termos de Serviço do YouTube</a>. O
          tratamento de dados feito pelo YouTube segue a{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="underline font-semibold">Política de Privacidade do Google</a>.
        </LI>
        <LI>
          O Participa Cidade <Strong>não acessa a sua conta do YouTube</Strong> nem coleta dados seus no YouTube. O nosso
          servidor consulta apenas informações públicas do canal da Câmara: títulos, datas, duração e miniaturas dos
          vídeos, e se há transmissão ao vivo.
        </LI>
        <LI>
          Você pode gerenciar as permissões de dados da sua conta Google em{" "}
          <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer" className="underline font-semibold">myaccount.google.com/permissions</a>.
        </LI>
      </UL>

      <H2>6. Por quanto tempo guardamos</H2>
      <UL>
        <LI>Os dados da conta ficam guardados enquanto a conta estiver ativa.</LI>
        <LI>
          Se você excluir a conta, apagamos seus dados pessoais e as mensagens que você escreveu. As solicitações já
          feitas continuam registradas como histórico da gestão pública, sem ligação com você; das avaliações fica só
          a nota. Guardamos apenas um registro técnico de que uma conta foi excluída (data e cidade), sem nenhum dado
          seu.
        </LI>
        <LI>O registro de acessos para segurança é apagado depois de 90 dias.</LI>
        <LI>
          Alguns registros podem ser mantidos pelo tempo exigido por lei ou para defesa em processos (LGPD, art. 16).
        </LI>
      </UL>

      <H2>7. Como protegemos</H2>
      <UL>
        <LI>Senhas guardadas com criptografia (bcrypt), nunca em texto.</LI>
        <LI>Conexões criptografadas (HTTPS) em toda comunicação entre o app, o painel e o servidor.</LI>
        <LI>Acesso por perfil: cada pessoa da prefeitura vê só o que o seu papel permite.</LI>
        <LI>Limite de tentativas de login e encerramento das sessões antigas ao trocar a senha.</LI>
        <LI>Registro de acessos sem dados pessoais, com IP mascarado, guardado por 90 dias.</LI>
      </UL>

      <H2>8. Seus direitos</H2>
      <P>Pela LGPD (art. 18), você pode pedir a qualquer momento:</P>
      <UL>
        <LI>confirmação de que tratamos seus dados e acesso a eles;</LI>
        <LI>correção de dados incompletos, errados ou desatualizados;</LI>
        <LI>anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desacordo com a lei;</LI>
        <LI>portabilidade dos seus dados;</LI>
        <LI>informação sobre com quem compartilhamos seus dados;</LI>
        <LI>revogação de um consentimento (por exemplo, no Código Rural ou na vitrine);</LI>
        <LI>
          exclusão da sua conta e dos seus dados, pelo app (Perfil &gt; Excluir minha conta) ou
          pelo passo a passo da página{" "}
          <Link href="/excluir-conta" className="underline font-semibold">
            Excluir conta
          </Link>
          .
        </LI>
      </UL>
      <P>Respondemos em até 15 dias. Se preferir, você também pode procurar a Autoridade Nacional de Proteção de Dados (ANPD).</P>

      <H2>9. Contato</H2>
      <Box>
        <P>
          Para dúvidas e pedidos sobre os seus dados pessoais, escreva para <a href="mailto:contato2@vetechsystems.com.br" className="underline font-semibold">contato2@vetechsystems.com.br</a>,
          informando seu nome, a cidade e o e-mail ou telefone da conta. Encaminhamos o pedido à prefeitura da sua
          cidade quando for ela quem precisa decidir.
        </P>
      </Box>

      <H2>10. Mudanças nesta política</H2>
      <P>
        Esta política pode ser atualizada para acompanhar mudanças no sistema ou na lei. A data da última atualização
        fica sempre no topo da página.
      </P>
    </LegalPage>
  );
}
