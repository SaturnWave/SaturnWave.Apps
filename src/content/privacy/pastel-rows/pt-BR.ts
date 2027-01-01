import type { PrivacyPolicy } from "../../policy";

export const ptBR: PrivacyPolicy = {
  title: "Política de privacidade",
  updated: "31 de dezembro de 2026",
  intro:
    "Esta política explica o que o jogo Pastel Rows, criado pela SaturnWave, faz com os seus dados. Ela vale para o jogo no Android. As compras e os anúncios chegam com a versão 1.3; as versões anteriores não têm nenhum dos dois.",
  sections: [
    {
      heading: "Em resumo",
      paragraphs: [
        "Clássico e Aventura são jogados no seu celular, sem conta. Na primeira vez que você abre o Desafio diário ou a Liga, resgata um prêmio guardado no servidor ou compra algo, o jogo cria uma conta de jogador anônima nos servidores da Unity Gaming Services, para que pontuações e compras possam ser verificadas. O jogo nunca pede seu nome, seu e-mail nem uma senha. As compras são feitas pelo Google Play. Os anúncios vêm do Google, que recebe para isso o ID de publicidade do seu celular; você escolhe se eles podem ser personalizados. Não usamos nenhuma ferramenta de análise própria.",
      ],
    },
    {
      heading: "Quem é responsável",
      paragraphs: [
        "A SaturnWave (Arcan Caglayan), Edmonton, Alberta, Canadá, é responsável pelos dados descritos aqui. Você pode falar conosco em saturnwave.apps@gmail.com.",
      ],
    },
    {
      heading: "O que fica no seu celular",
      paragraphs: [
        "O jogo guarda no seu celular seu progresso, seus recordes, sua carteira (ouro, vidas e reforços), suas configurações, sua escolha sobre anúncios e suas tentativas não terminadas do Desafio diário e da Liga.",
        "Ele também pergunta ao Google Play a qual país pertence a sua conta do Google Play, porque as regras do baú diário e dos anúncios mudam de país para país. A resposta fica no seu celular.",
        "Os lembretes que você pode ativar (vidas recarregadas, novo Desafio diário) são programados no próprio celular; nada é enviado para eles.",
      ],
    },
    {
      heading: "Sua conta de jogador",
      paragraphs: [
        "A conta tem um ID de jogador aleatório e um nome de exibição que o jogo forma com duas palavras e um número, por exemplo “Raposa âmbar 4821”. Você não pode digitar um nome, e nenhum texto que você escreve é enviado.",
        "A conta guarda seu saldo de ouro, os prêmios que você resgatou, suas compras e suas tentativas do Desafio diário, do Torneio e da Liga: as jogadas que você fez e sua pontuação. Nosso código de servidor na Unity refaz cada tentativa para conferir a pontuação, então um jogo modificado não consegue enviar uma falsa. A conta é mantida até você excluí-la.",
      ],
    },
    {
      heading: "O que os outros jogadores veem",
      paragraphs: [
        "Seu nome de exibição e suas pontuações aparecem nas classificações do Desafio diário e do Torneio e no seu grupo da Liga. Os grupos da Liga podem incluir jogadores controlados pelo computador; eles são sempre identificados como bots. As classificações são apagadas após 35 dias e os grupos da Liga após 5 semanas.",
      ],
    },
    {
      heading: "Compras",
      paragraphs: [
        "As compras são feitas pelo Google Play; os dados do seu cartão e do pagamento nunca chegam ao jogo nem a nós. Em cada compra, o jogo passa ao Google Play uma marca da sua conta de jogador, um código que não mostra seu ID de jogador, para que ninguém mais possa usar a compra.",
        "Para saber se uma compra é real, o jogo envia o produto e o comprovante dado pelo Google Play ao nosso código de servidor na Unity. O servidor consulta o Google Play e guarda o resultado na sua conta: o produto, a data, o número da transação e se houve reembolso. O ouro de uma compra reembolsada é retirado. O Google Play também nos mostra sua lista de pedidos (por exemplo, o número do pedido, o produto, o preço e o país) para a contabilidade. Os reembolsos são pedidos ao Google Play.",
      ],
    },
    {
      heading: "Anúncios",
      paragraphs: [
        "O jogo mostra anúncios do Google AdMob: de vez em quando entre duas partidas e quando você escolhe assistir a um para continuar uma partida. Não há nenhum durante o Desafio diário, o torneio e a Liga. A compra “Sem anúncios” desliga os anúncios entre partidas.",
        "Quem escolhe os anúncios é o Google, não nós. A biblioteca de anúncios do Google no jogo coleta o ID de publicidade do seu celular e o ID do conjunto de apps (app set ID), o endereço IP da sua conexão (que mostra aproximadamente onde você está), como você usa o jogo e seus anúncios (por exemplo, aberturas, toques e vídeos assistidos) e dados técnicos sobre o funcionamento do jogo, inclusive relatórios de erro com o modelo e a versão do sistema do seu celular. O Google usa esses dados para mostrar e medir anúncios, limitar quantas vezes você vê o mesmo, para análises e contra fraudes. Não damos ao Google seu ID de jogador, suas pontuações nem suas compras para os anúncios, e o Google nos mostra apenas totais.",
        "O próprio Google é responsável pelo que faz com esses dados. Ele explica isso aqui: https://policies.google.com/technologies/partner-sites?hl=pt-BR",
      ],
    },
    {
      heading: "Anúncios personalizados: a escolha é sua",
      paragraphs: [
        "Os anúncios personalizados são escolhidos pelos interesses que o Google vê no seu uso de apps e sites. O jogo funciona do mesmo jeito com eles ligados ou desligados.",
        "No Espaço Econômico Europeu, no Reino Unido e na Suíça, o formulário do Google pede sua escolha antes de o primeiro anúncio ser carregado. Nos Estados Unidos, o formulário do Google permite recusar quando a lei do seu estado lhe dá esse direito. Você pode mudar sua escolha a qualquer momento em Configurações > Gerenciar anúncios.",
        "Na Turquia, e enquanto o jogo não souber o seu país, os anúncios personalizados ficam desligados. Eles só são usados se você ligar Configurações > Anúncios personalizados, e você pode desligá-los de novo a qualquer momento.",
        "Em todos os outros países, os anúncios personalizados começam ligados, e você pode desligá-los a qualquer momento em Configurações > Anúncios personalizados.",
        "Anúncios não personalizados também podem usar o ID de publicidade para limitar quantas vezes você vê um anúncio, medir anúncios e evitar fraudes. Você pode redefinir ou excluir o ID de publicidade nas configurações do celular, em Google > Anúncios ou Privacidade > Anúncios, dependendo do aparelho.",
      ],
    },
    {
      heading: "O que a Unity recebe",
      paragraphs: [
        "A Unity Technologies opera para nós a conta de jogador, seu armazenamento, nosso código de servidor e as classificações (Unity Gaming Services). Quando o jogo se conecta, as bibliotecas da Unity também enviam a ela os dados técnicos de que esses serviços precisam, como um ID que a Unity dá a esta instalação, o modelo e a versão do sistema do seu celular, a versão do jogo e o endereço IP da sua conexão. A Unity não recebe seu ID de publicidade. A Unity guarda os registros do nosso código de servidor por 7 dias; eles nunca contêm seu ID de jogador. A política de privacidade da própria Unity vale para o que ela faz com esses dados: https://unity.com/legal/privacy-policy",
      ],
    },
    {
      heading: "Backups, reinstalação e celulares novos",
      paragraphs: [
        "O jogo desliga o backup automático do Android. Se você mudar para um celular novo com a transferência de celular para celular do Android, os arquivos do jogo e seu login podem ir junto, e com eles a sua conta.",
        "Se você desinstalar o jogo ou trocar de celular sem essa transferência, o jogo recomeça com uma conta nova. A conta antiga fica no servidor até você nos pedir para excluí-la.",
      ],
    },
    {
      heading: "Como excluir seus dados",
      paragraphs: [
        "No jogo: Configurações > Conta > Excluir conta apaga do servidor sua conta com o ouro, os prêmios, as compras, as tentativas e as pontuações; você escolhe se o progresso salvo no celular também é apagado. Desinstalar o jogo apaga todos os dados dele do celular.",
        "Se você não tem mais o jogo, escreva para saturnwave.apps@gmail.com com seu código do jogador (mostrado em Configurações > Conta) e excluiremos sua conta em poucos dias.",
        "Depois de uma exclusão, as pontuações já contadas em um grupo da Liga ficam lá sem seu nome nem seu ID até o grupo ser apagado (no máximo 5 semanas), a verificação contra trapaças guarda uma marca anônima por 3 dias, e os registros do servidor somem em até 7 dias. Guardamos um pedido por e-mail, com o código do jogador, por 30 dias como registro da nossa resposta. Para evitar fraudes, um registro de cada compra (a loja, o produto, a data, o número da transação e se houve reembolso) é guardado por 36 meses, sem seu ID de jogador nem seu nome. Nada mais fica conosco.",
        "O que o Google coletou para anúncios está com o Google; não pode ser apagado pelo jogo. Excluir o ID de publicidade nas configurações do celular encerra o uso dele para você.",
      ],
    },
    {
      heading: "Serviços que usamos",
      paragraphs: [
        "Unity Technologies (Unity Gaming Services: a conta de jogador, seu armazenamento, nosso código de servidor e as classificações) e Google (Google Play, que instala e atualiza o jogo e cuida das compras; Google AdMob e o formulário de consentimento do Google para os anúncios). A Unity e o Google podem tratar dados fora do seu país, inclusive nos Estados Unidos. Não vendemos seus dados por dinheiro e não os compartilhamos com mais ninguém. Algumas leis consideram os anúncios personalizados uma venda ou um compartilhamento de dados; você pode recusar isso em Configurações > Gerenciar anúncios.",
      ],
    },
    {
      heading: "Base legal e seus direitos",
      paragraphs: [
        "Onde se aplica o GDPR ou uma lei semelhante: a conta de jogador e seus dados são necessários para oferecer o Desafio diário, o Torneio e a Liga que você abre; a verificação das compras é necessária para entregar o que você comprou; a verificação contra trapaças e os registros de compra mantidos após uma exclusão servem ao jogo justo e à prevenção de fraudes; os anúncios pagam um jogo gratuito. Onde a lei exige consentimento para anúncios personalizados ou para o uso do ID de publicidade, isso só acontece com o seu consentimento, que você pode retirar a qualquer momento.",
        "Você pode nos perguntar se e como usamos seus dados e quem os recebeu, pedir uma cópia, pedir que sejam corrigidos ou excluídos, ou se opor ao uso deles, escrevendo para saturnwave.apps@gmail.com. Você também pode reclamar à autoridade de proteção de dados do seu país.",
      ],
    },
    {
      heading: "Crianças",
      paragraphs: [
        "O jogo não é direcionado a crianças menores de 13 anos, e não coletamos conscientemente dados pessoais delas. Se você acredita que uma criança menor de 13 anos nos deu dados, escreva para nós e os excluiremos. O jogo pede ao Google apenas anúncios classificados para o público geral ou PG (com orientação dos pais).",
      ],
    },
    {
      heading: "Mudanças",
      paragraphs: [
        "Se outros serviços forem adicionados ao jogo, esta política será atualizada antes de eles chegarem, e o jogo pedirá o consentimento necessário. A data no topo mostra a última mudança.",
      ],
    },
  ],
};
