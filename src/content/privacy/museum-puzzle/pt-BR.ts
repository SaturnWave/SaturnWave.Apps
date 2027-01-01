import type { PrivacyPolicy } from "../../policy";

export const ptBR: PrivacyPolicy = {
  title: "Política de Privacidade",
  updated: "1º de janeiro de 2027",
  intro:
    "Esta política explica o que o jogo Quebra-Cabeça do Museu, feito pela SaturnWave, faz com os seus dados. Ela vale para a versão atual do jogo no Android e, quando for lançado lá, no iPhone e no iPad.",
  sections: [
    {
      heading: "Em resumo",
      paragraphs: [
        "O jogo guarda a sua partida no seu celular e, enquanto o salvamento na nuvem estiver ligado, uma cópia do seu progresso e da sua carteira em uma conta nos servidores do Unity Gaming Services. As compras são feitas pelo Google Play ou pela App Store e verificadas pelo nosso código de servidor na Unity. No Android, os anúncios vêm do AdMob, um serviço do Google, e só abrem quando você pede um; para deixar um anúncio pronto, o Google recebe, entre outras coisas, seu endereço IP e o ID de publicidade do seu celular. Se você permitir, o jogo envia à Aptabase estatísticas curtas sem nenhum identificador. O jogo nunca pede seu nome, seu e-mail nem uma senha.",
      ],
    },
    {
      heading: "Quem é o responsável",
      paragraphs: [
        "A SaturnWave (Arcan Caglayan), Edmonton, Alberta, Canadá, é responsável pelos dados descritos aqui. Você pode falar conosco pelo e-mail saturnwave.apps@gmail.com.",
      ],
    },
    {
      heading: "O que fica no seu celular",
      paragraphs: [
        "O jogo guarda no seu celular o seu progresso, a sua carteira (moedas, vidas e reforços, incluindo as moedas que você comprou), as suas configurações e os registros das tentativas de fase que você joga.",
        "O registro de uma tentativa contém o número da fase, as jogadas, o resultado e os reforços usados. Ele não contém nome nem nada sobre o seu celular, só um identificador aleatório que o jogo deu a este celular. Os registros de tentativas nunca saem do celular.",
      ],
    },
    {
      heading: "O salvamento na nuvem e a sua conta de jogador",
      paragraphs: [
        "O jogo cria para você uma conta de jogador invisível. Ele não pede nome, e-mail nem senha; um ID de jogador aleatório identifica a conta. Seu progresso, sua carteira e a lista das suas compras ficam guardados nessa conta, nos servidores do Unity Gaming Services, que a Unity Technologies opera em nosso nome.",
        "Sem internet o jogo funciona do mesmo jeito; o salvamento é sincronizado quando você volta a ficar on-line. Suas configurações, sua escolha sobre as estatísticas e os registros das suas tentativas não fazem parte do salvamento na nuvem. Você pode desligá-lo com a chave Salvamento na nuvem em Configurações > Conta e salvamento na nuvem; aí o jogo não se conecta a nenhuma conta e não sincroniza nada.",
      ],
    },
    {
      heading: "Google Play Games e Game Center",
      paragraphs: [
        "Se o Google Play Games (Game Center no iPhone e no iPad) estiver ativo no seu celular, a sua conta pode ser vinculada a ele, para que o seu salvamento volte em um celular novo. Para isso, o Google ou a Apple confirma à Unity o seu ID de jogador neste jogo; seu nome, seu e-mail e sua lista de amigos nunca chegam ao jogo.",
      ],
    },
    {
      heading: "Compras",
      paragraphs: [
        "As compras são feitas pelo Google Play ou pela App Store; os dados do seu cartão e de pagamento nunca chegam ao jogo nem a nós.",
        "Para saber se uma compra é real, o jogo envia o registro de compra que a loja de apps forneceu (o produto, o número do pedido e o registro assinado dessa loja) ao nosso código de servidor na Unity. O servidor consulta o Google Play ou a Apple e guarda o resultado na sua conta. Compras reembolsadas são marcadas nessa lista. Para evitar fraudes, um rastro anônimo das suas compras fica guardado por 36 meses, mesmo depois que você apaga os seus dados.",
      ],
    },
    {
      heading: "Anúncios",
      paragraphs: [
        "No Android, o jogo mostra anúncios do AdMob, um serviço do Google; as versões lançadas antes de 2027 não mostram nenhum. Um anúncio só abre quando você pede, para ganhar jogadas extras ou moedas, e o jogo é o mesmo se você nunca assistir a um. No iPhone e no iPad o jogo não mostra anúncios.",
        "Para que um anúncio esteja pronto quando você pedir, o jogo solicita um ao Google quando você começa uma fase e quando abre a loja do jogo. O Google recebe então o seu endereço IP (que pode indicar a sua localização aproximada), o ID de publicidade do seu celular, o ID que o Google dá aos nossos jogos neste celular, informações do seu celular e do jogo, a abertura do jogo, seus toques e os anúncios que você vê, além de dados de diagnóstico sobre o funcionamento do app. O Google usa isso para mostrar e medir anúncios, para evitar fraudes e, onde é permitido, para escolher anúncios pelos seus interesses. Como o Google usa dados de apps como este: https://policies.google.com/technologies/partner-sites",
        "Você decide se os anúncios são escolhidos pelos seus interesses. No Espaço Econômico Europeu, no Reino Unido e na Suíça, o formulário do Google pergunta a você antes de carregar qualquer anúncio; Configurações > Opções de anúncios o abre de novo. Nos estados dos EUA cuja lei dá a você o direito de recusar anúncios personalizados, Configurações > Opções de anúncios abre o formulário do Google para isso. A cada início, o jogo pergunta ao Google se o formulário é necessário onde você está; com essa pergunta, o Google recebe o seu endereço IP e informações do seu celular e do jogo, mas não o ID de publicidade. Na Turquia e no Canadá, e quando o seu país não é conhecido, os anúncios personalizados ficam desligados até você ligá-los em Configurações; nos outros países eles começam ligados, e você pode desligá-los em Configurações quando quiser. O Google Play informa ao jogo o país da sua conta; o jogo não o envia a lugar nenhum. Você pode redefinir ou excluir o ID de publicidade nas configurações do seu celular.",
      ],
    },
    {
      heading: "O que a Unity recebe",
      paragraphs: [
        "A biblioteca de compras do jogo é da Unity. A cada tentativa de compra, a Unity recebe o produto, o preço, o recibo da loja de apps, o modelo e o idioma do seu celular e, no iPhone e no iPad, o identificador de app que a Apple dá ao seu aparelho; a Unity usa isso para os registros financeiros dela, para as obrigações legais dela e para evitar fraudes.",
        "Enquanto o salvamento na nuvem estiver ligado, a mesma biblioteca pede à Unity as configurações dela quando o jogo se conecta à Unity (com o ID que a Unity dá a esta instalação e a versão do jogo) e, a cada entrada na sua conta, envia à Unity um aviso de entrada: o seu código do jogador, os IDs que a Unity dá a esta instalação, o modelo do seu celular, a versão do sistema, o idioma e as configurações regionais, o tamanho do armazenamento e a hora em que o celular foi ligado, a versão do jogo, quando foi instalado e se veio de uma loja de apps. Nenhum ID de publicidade é enviado. Esses envios não podem ser desativados; com o salvamento na nuvem desligado, só é enviado o que acompanha as tentativas de compra. A política de privacidade da Unity se aplica ao que a Unity faz com esses dados: https://unity.com/legal/privacy-policy",
      ],
    },
    {
      heading: "Estatísticas do jogo (só se você permitir)",
      paragraphs: [
        "O jogo pergunta a você uma vez se pode contar como ele é jogado. Se você permitir, ele envia à Aptabase, um serviço de análise, notas curtas: a abertura do jogo, a fase que você joga, se você ganhou e quantas jogadas sobraram, o quadro e a sala que você completou, a abertura da loja do jogo e o que você comprou nela (sem dados de pagamento). Cada nota leva o seu horário e um número aleatório só daquela sessão, com a versão do jogo e o sistema operacional e o idioma do seu celular. A Aptabase as conta na União Europeia; a partir do endereço IP da sua conexão, ela deduz a sua localização aproximada (país e região), e não guarda o seu endereço IP.",
        "As notas não têm nome, e-mail, ID de publicidade nem identificador que reconheça o seu celular, e nunca são usadas para publicidade. Se você disser não, o jogo funciona do mesmo jeito. Você pode mudar a sua escolha quando quiser com a chave Estatísticas do jogo em Configurações.",
      ],
    },
    {
      heading: "Backups, reinstalação e celulares novos",
      paragraphs: [
        "Se o backup do seu celular estiver ativado, o Android pode incluir os arquivos do jogo e a sessão da sua conta do jogo no próprio backup, na sua Conta do Google. Esse backup segue os termos do Google.",
        "Se você desinstalar e reinstalar o jogo ou trocar de celular, seu progresso e suas moedas só voltam de dois jeitos: do salvamento na nuvem se a sua conta estiver vinculada ao Google Play Games ou ao Game Center, senão do backup do celular (se o backup estiver ativado e tiver sido feito). Sem nenhum dos dois, o jogo começa do zero e o salvamento antigo não pode ser encontrado. Reembolsos são pedidos ao Google Play ou à Apple.",
      ],
    },
    {
      heading: "Apagar os seus dados",
      paragraphs: [
        "No jogo: Configurações > Conta e salvamento na nuvem > Apagar meus dados exclui na hora a sua conta e o seu salvamento na nuvem; você escolhe se apaga também o progresso do celular. Os registros de tentativas podem ser apagados em Configurações > Privacidade e dados. Desinstalar o jogo apaga do celular todos os dados dele.",
        "Se você não tem mais o jogo, escreva para saturnwave.apps@gmail.com com o seu código do jogador (ele aparece em Configurações > Conta e salvamento na nuvem) e nós apagaremos a sua conta e o seu salvamento na nuvem. Só o rastro anônimo de compras descrito acima fica guardado, por 36 meses.",
        "O que o Google recebeu para os anúncios é guardado pelo Google de acordo com a política dele. Você pode redefinir ou excluir o ID de publicidade do seu celular nas configurações do celular.",
      ],
    },
    {
      heading: "Serviços que usamos",
      paragraphs: [
        "Unity Technologies (Unity Gaming Services: a conta de jogador, o salvamento na nuvem, as configurações e o nosso código de servidor; a biblioteca de compras), Google (Google Play, Google Play Games, AdMob para anúncios no Android), Apple (App Store, Game Center) e Aptabase (estatísticas do jogo, só com a sua permissão). A Unity, o Google e as lojas de apps podem tratar dados fora do seu país, inclusive nos Estados Unidos; a Aptabase trata as estatísticas na União Europeia. Não vendemos os seus dados por dinheiro. Algumas leis, como as de alguns estados dos EUA, também consideram que repassar um ID de publicidade para anúncios personalizados é vender ou compartilhar dados; você pode desligar os anúncios personalizados como descrito na seção Anúncios. Não compartilhamos os seus dados com mais ninguém.",
      ],
    },
    {
      heading: "Base legal e os seus direitos",
      paragraphs: [
        "Onde se aplica o GDPR ou uma lei semelhante: a conta de jogador, o salvamento na nuvem e a verificação das compras são necessários para fornecer o jogo que você pediu; o rastro anônimo de compras serve para prevenir fraudes e cumprir as nossas obrigações legais; as estatísticas do jogo só são enviadas com o seu consentimento, que você pode retirar a qualquer momento.",
        "Anúncios: no Espaço Econômico Europeu, no Reino Unido e na Suíça, os anúncios só são solicitados depois da sua escolha no formulário do Google. Anúncios personalizados são mostrados lá, na Turquia e no Canadá só com o seu consentimento, que você pode retirar a qualquer momento. Os outros anúncios se baseiam no nosso legítimo interesse em manter o jogo gratuito.",
        "Você pode nos pedir uma cópia dos seus dados, pedir que os corrijamos ou apaguemos, ou se opor ao uso deles, escrevendo para saturnwave.apps@gmail.com. Você também pode reclamar à sua autoridade de proteção de dados.",
      ],
    },
    {
      heading: "Crianças",
      paragraphs: [
        "O jogo não é direcionado a crianças menores de 13 anos e não coletamos intencionalmente dados pessoais delas. Se você acredita que uma criança menor de 13 anos nos forneceu dados, escreva para nós e os apagaremos. O jogo só solicita ao Google anúncios com classificação de no máximo PG (orientação dos pais).",
      ],
    },
    {
      heading: "Mudanças",
      paragraphs: [
        "Se outros serviços forem acrescentados ao jogo, esta política será atualizada antes que eles cheguem, e o jogo pedirá os consentimentos de que eles precisem. A data no alto mostra a última mudança.",
      ],
    },
  ],
};
