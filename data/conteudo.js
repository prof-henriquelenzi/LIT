/*
 * CONTEÚDO DO PROTÓTIPO — LIT · Learn Invest Token (Hacklab Glina 2026)
 *
 * Todo o texto da experiência mora aqui. O objeto é JSON puro atribuído a
 * window.CONTEUDO para o app funcionar abrindo o index.html direto (sem servidor).
 *
 * Marcações nos textos:  {nome}  {perfil}  **negrito**
 *
 * Trilha completa: Etapa 1 Token → Etapa 2 Cotas e Registros → Etapa 3 Carteira e Riscos.
 *
 * MÍDIAS (opcionais — sem elas o app usa os placeholders deste arquivo):
 *   videosJason/1.mp4  2.mp4  3.mp4      → vídeo do Jason da etapa 1, 2 e 3
 *   videosJason/1.jpg  (ou .png)         → capa do vídeo (opcional)
 *   videosJason/1.vtt                    → legenda (opcional; ligue "legendas": true no vídeo)
 *   storiesLina/1.mp4  (ou .jpg / .png)  → Story da Lina da pergunta 1 … até 9
 */
window.CONTEUDO = {
  "app": {
    "nome": "LIT - Learn Invest Token",
    "sigla": "L.I.T.",
    "slogan": "Learn Invest Token",
    "aviso": "Experiência educativa. Não é corretora, não executa investimentos e não recomenda ativos.",
    "metaMinutos": 15
  },

  /* COLETA DE DADOS — ao terminar o desafio final, o app envia uma linha para a Planilha Google
     da equipe (nome, idade, gênero, perfil, tempos e desempenho). "url" é o endereço do
     App da Web do Google Apps Script (veja publicacao/PASSO-A-PASSO.md). Vazio = não envia nada. */
  "coleta": {
    "url": "https://script.google.com/macros/s/AKfycbzOq4a2OlOtimmHu-TWhNWoJhEbH_4vigav3ku61N5tyTvV15ooB9ooiLrsOcn8-dykdg/exec",
    "aviso": "Ao criar a conta, você concorda em enviar seu nome, idade, gênero, tempo e desempenho na trilha para a equipe do Hacklab Glina, só para avaliar este protótipo."
  },

  "midia": {
    "pastaVideos": "videosJason",
    "pastaStories": "storiesLina"
  },

  "produtoFicticio": {
    "nome": "Fundo Horizonte Global",
    "observacao": "Produto PROVISÓRIO — a definição do produto fictício ainda é um ponto em aberto no Documento-Mestre."
  },

  /* POSTS ADICIONAIS DO FEED — pasta postsAdicionais/<uma subpasta por post> (veja postsAdicionais/LEIA-ME.txt).
     Recomendação: quanto mais baixa a nota do usuário numa competência, mais para cima no feed
     (e mais posts) com as tags dela. "tags" liga cada hashtag (sem # e sem acento) a uma competência.
     Posts sem tag de competência valem "pesoGeral" (0 a 100). */
  "postsAdicionais": {
    "pasta": "postsAdicionais",
    "maximoNoFeed": 15,
    "pesoGeral": 35,
    "tags": {
      "token": "tokens", "tokens": "tokens", "tokenizacao": "tokens", "tokenizado": "tokens", "blockchain": "tokens", "cripto": "tokens",
      "cota": "cotas", "cotas": "cotas", "fundo": "cotas", "fundos": "cotas", "registro": "cotas", "registros": "cotas",
      "carteira": "carteira", "carteiradigital": "carteira", "risco": "carteira", "riscos": "carteira",
      "cambio": "carteira", "dolar": "carteira", "diversificacao": "carteira", "diversificar": "carteira"
    }
  },

  /* MEMES — imagens/vídeos soltos na pasta memes/ (1.png, 2.png…). Entram no feed a cada
     "aCada" posts, numa ordem embaralhada por pessoa, sem critério de recomendação.
     Legenda opcional: um .txt com o mesmo nome do meme (ex.: 3.txt), no formato do info.txt. */
  "memes": {
    "pasta": "memes",
    "aCada": 3,
    "perfil": { "nome": "Memes do Investidor", "usuario": "@memes.investidor", "foto": "postsAdicionais/_perfis/memes.svg" },
    "quando": ["agora", "12 min", "40 min", "1 h", "2 h", "4 h", "ontem", "2 d"]
  },

  /* DESTAQUE DO DIRECT — se a pessoa ainda não abriu a mensagem da Lina e já viu "aposPosts"
     posts do feed, a tela escurece e só o ícone de mensagens fica aceso. */
  "alertaDirect": {
    "aposPosts": 5,
    "texto": "Você tem nova notificação, é melhor conferir o que é"
  },

  "personagens": {
    "lina": { "nome": "Lina", "handle": "@lina.aprendendo", "status": "aprendendo junto com você" },
    "jason": { "nome": "Jason", "handle": "@jason.financas" }
  },

  "perfisInvestidor": [
    {
      "id": "conservador", "nome": "Conservador", "nomeFeminino": "Conservadora", "icone": "🛡️",
      "resumo": "Estilo mais cauteloso: prefere ganhar menos em troca de menos sobe e desce.",
      "ressalva": "Ainda assim, pode ter perdas."
    },
    {
      "id": "moderado", "nome": "Moderado", "nomeFeminino": "Moderada", "icone": "⚖️",
      "resumo": "Mantém parte do dinheiro em opções mais estáveis e outra parte em opções mais arriscadas. Aceita oscilações intermediárias.",
      "ressalva": "Pode ter ganhos e perdas — nenhum resultado é garantido."
    },
    {
      "id": "arrojado", "nome": "Arrojado", "nomeFeminino": "Arrojada", "icone": "🚀",
      "resumo": "Estilo mais arriscado: aceita oscilações e perdas maiores em busca de ganhos maiores.",
      "ressalva": "Os ganhos maiores não são garantidos."
    }
  ],

  "conceitos": [
    { "id": "cota", "nome": "Cota", "icone": "🧩" },
    { "id": "registro", "nome": "Registro", "icone": "📒" },
    { "id": "tokenizacao", "nome": "Tokenização", "icone": "🔗" },
    { "id": "carteira", "nome": "Carteira", "icone": "🔑" },
    { "id": "risco", "nome": "Risco e diversificação", "icone": "📊" }
  ],

  "pesos": { "sondagem": 0.5, "video": 1 },

  /* Rótulo mostrado ao usuário depois da resposta (no lugar do percentual).
     No banco atual só a alternativa de 100% está certa; as outras são equívocos
     mais ou menos próximos da ideia certa — por isso os rótulos não elogiam o erro. */
  "niveis": {
    "25": "Vale revisar",
    "50": "Tá no caminho",
    "75": "Quase lá",
    "100": "Excelente"
  },

  /* Regras de fim de etapa (M = média das 3 perguntas da etapa)
     M >= liberaSe            -> libera a próxima etapa
     qualquer nota <= storySe -> Story da Lina sobre aquela pergunta
     M <= reverSe             -> Lina pede, de forma amigável, para rever o vídeo
     reverSe < M < liberaSe   -> não libera; Lina sugere os Stories e tentar de novo */
  "avaliacao": { "liberaSe": 50, "storySe": 75, "reverSe": 25 },

  "entrada": {
    "notificacao": "Lina te mandou uma mensagem",
    "mensagem": "Oieee! Tudo bem? Vi que você acabou de chegar por aqui. Seja muito {bem-vindo|bem-vinda}! 😄",
    "resposta": "Olá, muito {obrigado|obrigada}!",
    /* a Lina pergunta o perfil de investidor no Direct; o usuário responde com Conservador / Moderado / Arrojado */
    "perguntaPerfil": [
      "Aaa, imagina!",
      "Dei uma olhadinha no seu perfil e vi que você é {interessado|interessada} em investimentos! Por acaso, você já sabe o seu perfil de investidor?\nÉ simples olha:\nConservador é quem prefere segurança, abrindo mão de uma parte dos lucros com investimentos\nModerado é quem já é meio termo, tem investimentos arriscados, mas também tem boa parte em investimentos seguros\nArrojado já é quem tem foco no lucro, mesmo que possa perder um pouco no meio do caminho",
      "E você, qual tipo é o seu?"
    ],
    "perfilEscolhido": [
      "Uuuh, {perfil}! Que legal! 👀",
      "Eu ainda sou meio iniciante nisso, to aprendendo!",
      "Aproveitando que puxei esse assunto, queria descobrir uma coisa: vou te fazer umas perguntinhas rápidas pra entender o que você já conhece. Não precisa ficar {nervoso|nervosa}, viu? É só pra gente ter uma ideia de por onde começar! 😄"
    ]
  },

  /* ==========================================================
     COMPETÊNCIAS acompanhadas na métrica de evolução
     (diagnóstico inicial → etapas → desafio final)
     ========================================================== */
  "competencias": [
    { "id": "tokens", "nome": "Tokens", "etapa": 0 },
    { "id": "cotas", "nome": "Cotas e registros", "etapa": 1 },
    { "id": "carteira", "nome": "Carteira e riscos", "etapa": 2 }
  ],

  /* DIAGNÓSTICO INICIAL — 3 perguntas que a Lina faz no Direct, logo depois de
     "Aaa, imagina! … Que legal!" e antes de "Mas me conta uma coisa: …".
     O usuário responde tocando numa das respostas (como as respostas rápidas do Sim/Não).
     Cada alternativa vale 0, 1 ou 2 pontos (0% / 50% / 100%); "Nunca ouvi falar nisso" vale 0.
     Nenhuma nota aparece. */
  "diagnostico": {
    "perguntas": [
      {
        "id": "D1", "competencia": "tokens",
        "texto": "Pra começar: se alguém te conta que a participação em um investimento foi tokenizada, o que você entende que aconteceu? Tipo, o que mudou nesse investimento? 👀",
        "opcoes": [
          { "id": "a", "pontos": 1, "texto": "Que o investimento virou algo digital, mas não sei bem o que o token garante a quem tem." },
          { "id": "b", "pontos": 2, "texto": "Que a participação passou a ser representada por um token, com direitos definidos pelas regras do investimento." },
          { "id": "c", "pontos": 0, "texto": "Que o investimento virou uma criptomoeda e, por ser tecnologia, só tende a valorizar." }
,
          { "id": "nunca", "pontos": 0, "texto": "Nunca ouvi falar nisso" }
        ]
      },
      {
        "id": "D2", "competencia": "cotas",
        "texto": "Agora pensa comigo: quando um fundo é dividido em cotas e essas informações ficam registradas, o que você acha que a cota representa e o que esse registro mostra? 🤔",
        "opcoes": [
          { "id": "a", "pontos": 0, "texto": "A cota é um empréstimo com lucro garantido, e o registro é onde o dinheiro fica guardado." },
          { "id": "b", "pontos": 1, "texto": "A cota é uma parte do fundo, e o registro garante que essa parte não perde valor." },
          { "id": "c", "pontos": 2, "texto": "A cota é a sua fatia do fundo, e o registro anota quem tem o quê e as movimentações." }
,
          { "id": "nunca", "pontos": 0, "texto": "Nunca ouvi falar nisso" }
        ]
      },
      {
        "id": "D3", "competencia": "carteira",
        "texto": "Última, prometo! Hahaha. Pra que você acha que serve uma carteira digital? E, mesmo quando um investimento é tokenizado, ainda existe a possibilidade de ele perder valor? 💭",
        "opcoes": [
          { "id": "a", "pontos": 2, "texto": "Ela gerencia as chaves pra acessar e autorizar operações, e o investimento pode, sim, perder valor." },
          { "id": "b", "pontos": 0, "texto": "Ela guarda os tokens no celular e, por ser tecnologia, protege o investimento de perdas." },
          { "id": "c", "pontos": 1, "texto": "Ela guarda os tokens dentro do celular, e o investimento pode perder valor como qualquer outro." }
,
          { "id": "nunca", "pontos": 0, "texto": "Nunca ouvi falar nisso" }
        ]
      }
    ]
  },

  /* Conversa de entrada (só antes da Etapa 1) */
  "sondagem": {
    "token": {
      "mensagem": "Mas me conta uma coisa: você já ouviu falar em cotas tokenizadas no exterior? Sabe mais ou menos como funciona?",
      "sim": "Sim",
      "nao": "Não"
    },
    "naoSabe": [
      "Ahh, tranquilo! Eu também não entendia muito disso até começar a acompanhar os vídeos do Jason. Você conhece ele? Eu adoro os vídeos dele! Hahaha.",
      "Inclusive, ele acabou de postar um explicando justamente sobre esse assunto. Vou te mostrar! 👀"
    ],
    "risco": {
      "conceito": "risco",
      "mensagem": [
        "Opa, então você já teve algum contato com esse assunto!",
        "Eu ainda tô aprendendo bastante sobre isso. Esses dias mesmo fiquei com uma dúvida: se um investimento tem suas cotas registradas em blockchain, isso significa que ele não tem risco de mercado?",
        "Você sabe dizer se isso é verdade?"
      ],
      /* nos dois casos o roteiro segue o fluxo normal: vídeo 1 do Jason → perguntas 1 a 3 */
      "opcoes": [
        { "id": "certo", "texto": "Sim", "nota": 25,
          "reacao": [
            "Então, eu também já pensei assim! Mas descobri que não é bem desse jeito, viu? Hahaha.",
            "O Jason postou um vídeo explicando melhor como funcionam os tokens e os registros. Olha só!"
          ],
          "destino": "video" },
        { "id": "errado", "texto": "Não", "nota": 100,
          "reacao": [
            "Aí simmm! Você já tá sabendo mais do que eu quando comecei! Hahaha.",
            "Mas sabe o que eu ainda fico meio confusa? Como funcionam esses riscos na prática. Depois quero trocar uma ideia com você sobre isso!"
          ],
          "destino": "video" }
      ]
    }
  },

  /* ==========================================================
     ETAPAS
     Cada etapa tem: vídeo do Jason (numero = nome do arquivo em videosJason/),
     3 perguntas e as falas da Lina no começo e no fim.

     Perguntas: a fala da Lina é o "texto", igual ao roteiro. Cada \n vira um balão.
       As alternativas aparecem como respostas rápidas embaixo do chat; a escolhida vira
       a mensagem do usuário e a Lina responde com o "feedback" daquela alternativa.
     "numero" é o número da pergunta na trilha (1 a 9) e também o nome do
     arquivo do Story em storiesLina/ (ex.: storiesLina/4.mp4).
     A ordem das alternativas é a ordem exibida (A, B, C, D).
     ========================================================== */
  "etapas": [
    {
      "id": "token",
      "nome": "Token",
      "intro": [],
      "video": {
        "numero": 1,
        "titulo": "Tokenização: o que um token representa de verdade?",
        "descricao": "O que é tokenizar, onde o token fica registrado, quem define quais direitos ele dá — e por que tokenizar não elimina riscos.",
        "duracaoPrevista": "~1min40",
        "recomendacaoLina": "",
        "legendas": false,
        "capa": "",
        "capaSegundo": 1,
        "capaComTexto": true,
        "cenas": [
          { "titulo": "O que é tokenizar", "visual": "tokenizar",
            "legenda": "Tokenizar é representar digitalmente um ativo, um direito ou uma participação por meio de um token. Exemplo: uma participação no Fundo Horizonte Global (fictício) pode ser representada por tokens." },
          { "titulo": "Onde o token fica registrado", "visual": "blockchain",
            "legenda": "Os tokens ficam registrados em uma rede, como uma blockchain. Esse registro permite consultar quem tem cada token e acompanhar as transferências." },
          { "titulo": "Mesma tecnologia, significados diferentes", "visual": "significados",
            "legenda": "A mesma tecnologia pode criar tokens com significados bem diferentes: um pode representar uma participação num fundo; outro, só o acesso a um serviço." },
          { "titulo": "Quem define os direitos", "visual": "direitos",
            "legenda": "O que o token representa e quais direitos ele dá é definido pela estrutura do produto: documentos de emissão, contratos e regras jurídicas — não pela blockchain sozinha." },
          { "titulo": "Cuidado: token não é garantia", "visual": "riscos",
            "legenda": "Tokenizar não elimina riscos. O investimento continua exposto a riscos de mercado, de câmbio, de liquidez, operacionais e jurídicos. A tecnologia ajuda a registrar e transferir — não garante valorização." }
        ]
      },
      "perguntas": [
        {
          "id": "P1", "numero": 1,
          "conceitos": { "tokenizacao": 1 },
          "texto": "E aí, fez sentido essa ideia de tokenização? Confesso que no começo eu confundia bastante as coisas! Hahaha.\nMas deixa eu ver se entendi direitinho: quando alguém transforma digitalmente um direito ou uma participação em um investimento usando um token, o que isso significa na prática?",
          "opcoes": [
            { "id": "n50", "nivel": 50,
              "texto": "Transformar automaticamente qualquer participação em uma criptomoeda livre, com o mesmo funcionamento do dinheiro digital solto no mercado.",
              "feedback": "Ahh, entendi de onde veio sua ideia! Mas tokenizar uma participação não significa criar uma criptomoeda que funciona livremente como dinheiro. O token representa algo dentro de uma estrutura específica." },
            { "id": "n100", "nivel": 100,
              "texto": "Representar digitalmente um ativo, direito ou participação por meio de um token, de acordo com as regras e documentos que definem o que ele dá direito e como funciona.",
              "feedback": "Acertou! O mais importante é entender que o token representa alguma coisa, mas o que ele realmente dá direito depende das regras e dos documentos do projeto. Tô começando a pegar o jeito também! 😄" },
            { "id": "n25", "nivel": 25,
              "texto": "Apagar o investimento antigo e criar um arquivo digital novo que passa a valer sozinho, sem depender de emissor ou regras.",
              "feedback": "Eita, não é bem assim! Hahaha. O token não passa a ter valor e direitos sozinho. Ele precisa estar ligado a alguma coisa e às regras que explicam o que representa." },
            { "id": "n75", "nivel": 75,
              "texto": "Representar digitalmente uma participação por meio de um token, assumindo que a própria blockchain já define e garante todos os direitos do investidor.",
              "feedback": "Quase! Só cuidado com uma coisinha: a blockchain registra as informações, mas não é ela que decide sozinha quais direitos você tem. Isso depende das regras da emissão." }
          ]
        },
        {
          "id": "P2", "numero": 2,
          "conceitos": { "tokenizacao": 1 },
          "texto": "Olha só uma coisa que achei interessante! Vi dois projetos usando a mesma tecnologia de blockchain, mas um tinha tokens ligados a um investimento e o outro usava tokens para liberar acesso a um serviço.\nFiquei pensando: se os dois usam a mesma tecnologia, como podem ter funções tão diferentes?",
          "opcoes": [
            { "id": "n75", "nivel": 75,
              "texto": "Porque a blockchain escolhe sozinha o significado de cada token com base no preço que ele atinge depois de lançado.",
              "feedback": "Não é bem por aí! O preço que um token alcança não define o que ele representa. Isso já precisa estar estabelecido na estrutura do projeto." },
            { "id": "n25", "nivel": 25,
              "texto": "Porque dois tokens na mesma rede precisam ter exatamente a mesma função para não dar conflito na tecnologia.",
              "feedback": "Na verdade, a blockchain permite que diferentes tokens tenham diferentes funções. Eles não precisam representar a mesma coisa só porque estão na mesma rede!" },
            { "id": "n50", "nivel": 50,
              "texto": "Porque cada empresa pode criar tokens diferentes, mas todos os tokens representam exatamente os mesmos direitos financeiros no fundo.",
              "feedback": "Ahh, mas tem um detalhe importante! Nem todo token representa uma participação financeira ou uma parte de um fundo. Alguns podem ter funções completamente diferentes." },
            { "id": "n100", "nivel": 100,
              "texto": "Porque a tecnologia apenas permite criar e movimentar tokens, enquanto o que cada um representa e quais direitos entrega depende da estrutura do projeto e das regras aplicáveis.",
              "feedback": "Issooo! A tecnologia é a mesma, mas o que cada token representa depende de como o projeto foi criado e das regras dele. É tipo usar a mesma ferramenta pra fazer coisas completamente diferentes! ✨" }
          ]
        },
        {
          "id": "P3", "numero": 3,
          "conceitos": { "tokenizacao": 1, "registro": 0.5 },
          "texto": "Achei um investimento na internet que usa tokens pra representar uma participação em um fundo. Até consegui encontrar o token na rede!\nMas será que só encontrar esse registro já é suficiente pra confiar no investimento? O que você acha que eu deveria conferir antes de entrar nessa?",
          "opcoes": [
            { "id": "n100", "nivel": 100,
              "texto": "Conferir o registro e o histórico do token, mas também ler os documentos da oferta e entender as regras e riscos da estrutura antes de decidir.",
              "feedback": "Boa! Eu também ficaria de olho nisso. Encontrar o token na rede é só uma parte da história. Precisamos entender os documentos, os direitos envolvidos e os riscos antes de decidir qualquer coisa. 👀" },
            { "id": "n50", "nivel": 50,
              "texto": "Olhar só o visual da plataforma e assumir que, se o token tá lá, o investimento não tem risco de perda.",
              "feedback": "Olha, a aparência da plataforma pode até passar confiança, mas não é isso que garante que o investimento seja seguro. É importante entender o que existe por trás dela!" },
            { "id": "n75", "nivel": 75,
              "texto": "Checar apenas se o token aparece na rede, já que aparecer lá prova automaticamente a qualidade do fundo e o direito ao resgate.",
              "feedback": "Então, encontrar o token na rede é importante, mas isso não prova que o fundo é bom ou que você vai conseguir resgatar seu dinheiro quando quiser. Tem que conferir os documentos e as condições também!" },
            { "id": "n25", "nivel": 25,
              "texto": "Ignorar qualquer documento e entrar logo, porque todo token em rede pública é fiscalizado e garantido contra prejuízo.",
              "feedback": "Calma lá! Hahaha. Só porque um token aparece numa rede pública, não significa que ele seja garantido ou livre de prejuízos. Os documentos e as regras continuam sendo essenciais." }
          ]
        }
      ],
      "fim": {
        "abertura": "",
        "stories": "Ahh, postei uns stories sobre essa parte também. Tem umas coisas que eu precisei revisar pra entender melhor, então deixei resumidinhas por lá. Dá uma olhadinha! 👇",
        "liberado": ""
      }
    },

    {
      "id": "cotas",
      "nome": "Cotas e Registros",
      "intro": [
        "Agora que a gente já começou a entender os tokens, tem outra coisa que eu demorei um pouquinho pra entender: as cotas!",
        "O Jason tem um vídeo explicando essa relação. Vou assistir de novo porque sempre descubro algum detalhe que tinha passado batido. Vem ver! 🎬"
      ],
      "video": {
        "numero": 2,
        "titulo": "Cotas e registros: sua fatia e o histórico",
        "descricao": "O que uma cota representa, por que o valor dela muda, para que serve o registro — e por que ele não substitui os documentos.",
        "duracaoPrevista": "~1min40",
        "recomendacaoLina": "",
        "legendas": false,
        "capa": "",
        "capaSegundo": 1,
        "capaComTexto": true,
        "cenas": [
          { "titulo": "O que é uma cota", "visual": "cota",
            "legenda": "Um fundo junta o dinheiro de várias pessoas. Cada cota é uma fração da participação no patrimônio desse fundo — no exemplo, o Fundo Horizonte Global (fictício)." },
          { "titulo": "O valor da cota muda", "visual": "cotaValor",
            "legenda": "O valor da cota não é fixo: ele muda conforme os ativos do fundo, os custos e as regras da estrutura. Cota não é empréstimo nem promessa de lucro." },
          { "titulo": "Pra que serve o registro", "visual": "registro",
            "legenda": "O registro anota quem tem o quê e cada movimentação. Assim dá pra consultar e conferir o histórico, conforme as regras do sistema." },
          { "titulo": "Registro não é cofre", "visual": "registroNao",
            "legenda": "O registro documenta informações. Ele não guarda o dinheiro, não impede que o valor caia e não cria direitos que não estão nas regras." },
          { "titulo": "Onde estão os seus direitos", "visual": "documentos",
            "legenda": "Direitos, taxas, prazos e restrições estão nos documentos e nas regras do investimento. O registro ajuda a conferir, mas não substitui essa leitura." }
        ]
      },
      "perguntas": [
        {
          "id": "P4", "numero": 4,
          "conceitos": { "cota": 1 },
          "texto": "Agora entra uma palavra que eu sempre confundia: cota! Hahaha.\nQuando um fundo é dividido em várias partes, o que significa ter uma cota dele? É tipo ter um pedacinho de cada investimento?",
          "opcoes": [
            { "id": "n75", "nivel": 75,
              "texto": "Uma parte do fundo que mantém um valor fixo para sempre, igual ao valor exato que você colocou no primeiro dia.",
              "feedback": "Quase! Só não pode esquecer que o valor da cota não fica parado no mesmo valor pra sempre. Ele pode variar conforme o que acontece com os ativos do fundo." },
            { "id": "n25", "nivel": 25,
              "texto": "A posse direta de um pedaço físico de cada ativo dentro do fundo, podendo pegar qualquer um deles quando quiser.",
              "feedback": "Não exatamente! Ter uma cota não significa que você pode pegar um pedacinho físico de cada ativo do fundo. Sua participação é na estrutura do fundo como um todo." },
            { "id": "n100", "nivel": 100,
              "texto": "Uma fração da participação no patrimônio do fundo, cujo valor pode mudar conforme os ativos, custos e regras da estrutura.",
              "feedback": "Isso mesmo! A cota representa uma parte proporcional do patrimônio do fundo. E o valor dela pode mudar conforme o desempenho dos ativos e as regras do próprio fundo." },
            { "id": "n50", "nivel": 50,
              "texto": "Um recibo de empréstimo que obriga o fundo a devolver o seu dinheiro com lucro garantido em qualquer cenário.",
              "feedback": "Ahh, acho que você misturou duas coisas! Cota não é um empréstimo com lucro garantido. Ela representa uma participação proporcional no patrimônio do fundo." }
          ]
        },
        {
          "id": "P5", "numero": 5,
          "conceitos": { "cota": 1 },
          "texto": "Imagina que eu e uma amiga resolvemos investir no mesmo fundo internacional, no mesmo dia. Só que eu coloquei o dobro do dinheiro que ela colocou.\nConsiderando que o preço das cotas e as condições sejam iguais, como você acha que fica nossa participação nesse fundo?",
          "opcoes": [
            { "id": "n25", "nivel": 25,
              "texto": "Ter mais cotas significa que a pessoa é dona da empresa que administra o fundo e manda nas decisões do dia a dia.",
              "feedback": "Calma! Ter mais cotas significa ter uma participação maior no fundo, mas não quer dizer que você vira {dono|dona} da empresa que administra tudo ou que passa a controlar o dia a dia dela." },
            { "id": "n100", "nivel": 100,
              "texto": "Considerando o mesmo preço da cota e as mesmas condições, quem aplicou o dobro recebe cerca do dobro de cotas e tem o dobro da participação proporcional no fundo.",
              "feedback": "Mandou bem! Se o preço da cota e as condições forem iguais, quem investe o dobro recebe aproximadamente o dobro de cotas e, consequentemente, tem uma participação proporcional maior no fundo. 😄" },
            { "id": "n50", "nivel": 50,
              "texto": "Quem colocou menos dinheiro passa a ter mais cotas porque o fundo divide as partes ao contrário.",
              "feedback": "Na verdade, é o contrário! Quem investe mais, considerando o mesmo preço por cota, consegue adquirir uma quantidade maior de cotas." },
            { "id": "n75", "nivel": 75,
              "texto": "Quem colocou o dobro recebe a mesma quantidade exata de cotas, mas ganha um bônus automático de rendimento garantido.",
              "feedback": "Queria que existisse esse bônus automático de rendimento, né? Hahaha. Mas não funciona assim! A quantidade de cotas depende do valor investido e do preço de cada cota." }
          ]
        },
        {
          "id": "P6", "numero": 6,
          "conceitos": { "registro": 1 },
          "texto": "Imagina que você comprou uma participação por token e achou um registro mostrando que tá no seu nome, mas ainda não leu os documentos. Dá pra dizer que você já sabe todos os seus direitos?",
          "opcoes": [
            { "id": "n50", "nivel": 50,
              "texto": "Sim, porque se o seu nome aparece no registro, o investimento passa a ser livre de qualquer regra ou restrição.",
              "feedback": "Opa, não é bem assim! Estar no registro não deixa o ativo livre de regras; restrições e condições continuam valendo conforme a estrutura." },
            { "id": "n75", "nivel": 75,
              "texto": "Sim, porque o registro por si só já resume todas as regras, taxas, prazos e riscos do investimento.",
              "feedback": "Aí tem um erro! O registro não resume sozinho todas as cláusulas, taxas ou condições — você precisa olhar os documentos do investimento." },
            { "id": "n25", "nivel": 25,
              "texto": "Não precisa ler nada, porque o registro garante que o ativo nunca vai perder valor nem ter dificuldade pra sair.",
              "feedback": "Cuidado! Registro não é blindagem contra perda de valor nem garantia de saída fácil — ler os documentos continua essencial." },
            { "id": "n100", "nivel": 100,
              "texto": "Não; o registro ajuda a conferir titularidade e movimentações, mas os direitos e condições estão nos documentos e regras da estrutura.",
              "feedback": "Mandou bem! O registro mostra a ligação e a movimentação, mas só os documentos e regras mostram os direitos e limites de verdade." }
          ]
        }
      ],
      "fim": {
        "abertura": "Ufa, acho que agora estamos pegando o jeito de cotas e registros! Hahaha.",
        "stories": "Ahh, postei uns stories sobre essa parte também. Tem umas coisas que eu precisei revisar pra entender melhor, então deixei resumidinhas por lá. Dá uma olhadinha! 👇",
        "liberado": "E pronto! Agora falta só mais uma etapa: carteira e riscos. Essa parte também tem umas coisinhas que merecem atenção. Bora? 👀"
      }
    },

    {
      "id": "carteira",
      "nome": "Carteira e Riscos",
      "intro": [
        "A gente já entendeu o que são tokens, como funcionam as cotas e onde essas informações ficam registradas.",
        "Mas fiquei com outra dúvida: como a gente acessa tudo isso e, principalmente, quais riscos precisa ficar de olho?",
        "O Jason explica isso nesse vídeo. Vem comigo! 🎬"
      ],
      "video": {
        "numero": 3,
        "titulo": "Carteira e riscos: câmbio, valor do bem e diversificação",
        "descricao": "Para que serve a carteira, como o câmbio e o valor do próprio bem mexem no seu saldo — e por que diversificar ajuda a compensar as variações.",
        "duracaoPrevista": "~1min32",
        "recomendacaoLina": "",
        "legendas": false,
        "capa": "",
        "capaSegundo": 1,
        "capaComTexto": true,
        "cenas": [
          { "titulo": "O que a carteira faz", "visual": "carteira",
            "legenda": "A carteira digital gerencia as suas chaves. Com elas, você consulta e autoriza operações com os ativos — os registros ficam na rede, não guardados dentro do app." },
          { "titulo": "Atenção ao autorizar", "visual": "autorizar",
            "legenda": "A carteira não faz o dinheiro render nem aprova nada por você. Antes de autorizar uma operação, confira com calma o que está sendo assinado." },
          { "titulo": "Tecnologia funcionando ≠ lucro", "visual": "semGarantia",
            "legenda": "Tokenização e registro servem pra representar e controlar. Mesmo com tudo funcionando direitinho, o valor pode cair por causa do mercado, do câmbio ou da liquidez." },
          { "titulo": "Ativo + câmbio", "visual": "cambio",
            "legenda": "Num investimento no exterior, o resultado em reais junta o desempenho do ativo e a variação do câmbio. Os dois podem puxar pra lados diferentes." },
          { "titulo": "Diversificar ajuda, mas não zera", "visual": "diversificar",
            "legenda": "Diversificar entre ativos e fatores de risco diferentes reduz a concentração. Comprar vários ativos parecidos não diversifica — e nenhuma diversificação elimina perdas." }
        ]
      },
      "perguntas": [
        {
          "id": "P7", "numero": 7,
          "conceitos": { "carteira": 1 },
          "texto": "Quando comecei a pesquisar sobre carteiras digitais, eu imaginava que era tipo uma pastinha no celular, onde os tokens ficavam guardados igual fotos. Hahaha!\nMas pelo visto não é bem assim, né? Qual é a verdadeira função de uma carteira digital?",
          "opcoes": [
            { "id": "n50", "nivel": 50,
              "texto": "Fazer o dinheiro render sozinho todo mês só por deixar a carteira aberta no celular.",
              "feedback": "HAHAHA, imagina se fosse só deixar a carteira aberta pra ganhar dinheiro! Mas não é assim. Ela serve pra gerenciar as chaves e interagir com os ativos, não pra gerar rendimento sozinha." },
            { "id": "n75", "nivel": 75,
              "texto": "Guardar fisicamente os arquivos dos tokens dentro do celular, de um jeito que se o app fechar o token some.",
              "feedback": "Quase! Os tokens não ficam guardados como arquivos soltos dentro do celular. A carteira funciona principalmente gerenciando as chaves e permitindo o acesso aos ativos." },
            { "id": "n100", "nivel": 100,
              "texto": "Gerenciar as chaves digitais e permitir consultar e autorizar operações com os ativos vinculados àquela estrutura.",
              "feedback": "Acertou! A carteira gerencia as chaves digitais que permitem acessar e autorizar operações. Os registros dos tokens ficam na blockchain, não guardadinhos dentro do aplicativo! 😄" },
            { "id": "n25", "nivel": 25,
              "texto": "Substituir a necessidade de conferir o que você está autorizando, já que a carteira aprova tudo sem risco.",
              "feedback": "Tem um detalhe importante aí! A carteira não elimina a necessidade de prestar atenção no que você está autorizando. É preciso conferir cada operação com cuidado." }
          ]
        },
        {
          "id": "P8", "numero": 8,
          "conceitos": { "risco": 1, "tokenizacao": 0.5 },
          "texto": "Vou confessar uma coisa: antes eu achava que, se um investimento estivesse tokenizado e registrado direitinho, não teria como perder dinheiro.\nSó que descobri que o valor pode cair mesmo quando a tecnologia está funcionando perfeitamente. Como isso é possível?",
          "opcoes": [
            { "id": "n100", "nivel": 100,
              "texto": "Porque a tokenização e o registro são mecanismos de representação e controle, não garantia de lucro; o investimento continua sujeito a riscos de mercado, câmbio, liquidez e da estrutura.",
              "feedback": "Exatamente! A tecnologia pode estar funcionando perfeitamente e, mesmo assim, o investimento perder valor. Isso pode acontecer por causa do próprio ativo, do câmbio, do mercado e de outros riscos envolvidos." },
            { "id": "n25", "nivel": 25,
              "texto": "Porque investimento tokenizado não tem risco nenhum quando o emissor é conhecido.",
              "feedback": "Olha, mesmo quando o emissor é conhecido, ainda existem riscos! O mercado pode mudar, o câmbio pode oscilar e o investimento pode perder valor." },
            { "id": "n75", "nivel": 75,
              "texto": "Porque o investimento só cai se a rede travar ou se houver algum bug na hora de mostrar o saldo.",
              "feedback": "Ahh, mas não precisa acontecer nenhum erro na blockchain pra perder dinheiro! O valor do investimento também depende de fatores econômicos, do mercado e do câmbio." },
            { "id": "n50", "nivel": 50,
              "texto": "Porque a tokenização aumenta o risco de perder dinheiro de propósito em todo investimento.",
              "feedback": "Não é bem assim! A tokenização, por si só, não significa que o investimento vai perder mais dinheiro. O importante é entender os riscos do ativo e da estrutura em que você está investindo." }
          ]
        },
        {
          "id": "P9", "numero": 9,
          "conceitos": { "risco": 1 },
          "texto": "Última dessa etapa! Imagina que você investiu num fundo internacional tokenizado. O preço dos ativos caiu, mas o dólar subiu em relação ao Real. Além disso, você percebeu que colocou quase todo seu dinheiro nesse mesmo tipo de investimento.\nComo você interpretaria essa situação? O que poderia ajudar a lidar melhor com esses riscos?",
          "opcoes": [
            { "id": "n75", "nivel": 75,
              "texto": "Se o dólar subir, o lucro do câmbio sempre supera qualquer queda do ativo e garante resultado positivo.",
              "feedback": "É, a alta do dólar pode ajudar a compensar parte da queda do ativo, mas não existe garantia de que isso vai acontecer. Se o ativo cair muito, o câmbio pode não ser suficiente pra compensar!" },
            { "id": "n100", "nivel": 100,
              "texto": "O resultado em reais junta o desempenho do ativo e o câmbio; diversificar entre diferentes ativos e fatores de risco reduz a concentração, mas não elimina perdas.",
              "feedback": "Mandou muito bem! O resultado em Reais depende tanto da variação do ativo quanto do câmbio. E diversificar entre diferentes investimentos ajuda a não concentrar tudo em um lugar só. Só não pode esquecer que isso reduz riscos, mas não elimina todos eles! 😄" },
            { "id": "n25", "nivel": 25,
              "texto": "Se o ativo caiu, não adianta olhar câmbio nem diversificação porque o dinheiro perde o valor pra sempre.",
              "feedback": "Calma! Uma queda no valor do ativo não significa que você perdeu tudo ou que o dinheiro nunca vai se recuperar. É justamente por isso que vale entender o câmbio, os ativos e a diversificação antes de investir." },
            { "id": "n50", "nivel": 50,
              "texto": "Basta comprar vários ativos iguais ou do mesmo setor para zerar completamente qualquer chance de perda.",
              "feedback": "Tem duas coisinhas aí! Comprar vários investimentos muito parecidos não significa diversificar de verdade. E mesmo quando a diversificação é bem feita, ainda existe a possibilidade de perder dinheiro." }
          ]
        }
      ],
      "fim": {
        "abertura": "Caraca, chegamos até aqui! Hahaha. Essa última parte tem bastante coisa pra lembrar, principalmente quando o assunto é câmbio e diversificação.",
        "stories": "Deixei uns stories com os pontos que achei mais importantes. Dá uma olhada antes de seguir! 👇",
        "liberado": "Prontinho! Acho que agora já temos bastante coisa pra conversar. Mas quero te propor uma situação... 👀"
      }
    }
  ],

  "botoes": {
    "assistir": "▶ Assistir ao vídeo do Jason",
    "rever": "▶ Rever o vídeo do Jason",
    "tentar": "Tentar de novo 💪",
    "reverAntes": "Rever o vídeo antes",
    "proximaEtapa": "Bora pra próxima! 🚀",
    "verPerfil": "Ver meu perfil",
    "desafio": "Bora! 👀",
    "verResultados": "Ver meus resultados 📊"
  },

  /* Respostas rápidas do usuário depois do feedback da Lina (no lugar de "próxima pergunta").
     Aparecem 2 por vez, variando de pergunta pra pergunta. Tocar numa delas leva à próxima fala da Lina.
     "acertou" = resposta de 100%; "revisar" = as outras. */
  "quebraGelo": {
    "acertou": [
      "Boa, acertei! 😄",
      "Aeee, tô pegando o jeito! 🙌",
      "Fez total sentido!",
      "Show, agora ficou claro ✨",
      "Haha, essa eu sabia! 😎",
      "Massa! Manda a próxima 👀",
      "Isso aí, faz sentido demais!",
      "Tô curtindo aprender isso!",
      "Boa! Bora seguir 🚀",
      "Uhuul! Que bom que a gente tá junto nessa",
      "Arrasei nessa, hein? Hahaha"
    ],
    "revisar": [
      "Ata, agora entendi!",
      "Ahh, faz sentido! 🤔",
      "Hmm, não tinha pensado por esse lado",
      "Eita, confundi! Agora ficou claro 😅",
      "Saquei! Valeu por explicar",
      "Ahhh, entendi a diferença agora",
      "Anotado! Vou lembrar disso 📝",
      "Nossa, faz sentido mesmo",
      "Ok, aprendi mais uma! 😄",
      "Caramba, que detalhe importante!",
      "Entendi! Bora pra próxima"
    ]
  },

  /* ==========================================================
     DESAFIO FINAL (depois da Etapa 3)
     1) resposta aberta — NÃO recebe nota automática; volta na tela de resultados.
     2) 5 decisões estruturadas, uma por vez no Direct (a Lina pergunta, o usuário toca numa resposta).
        Certa = 2 pontos, errada = 0 (total 10). Nenhuma nota aparece antes da tela de resultados.
     Eixos do gráfico de evolução:
       Tokens = decisão 3 · Cotas e registros = decisão 4 · Carteira e riscos = média das decisões 1, 2 e 5
     ========================================================== */
  "desafioFinal": {
    "situacao": [
      "{Amigooo|Amigaaa}, preciso da sua opinião sobre uma coisa!",
      "Imagina que um grande amigo seu te conta que vai colocar 100% da reserva dele em uma única aplicação aqui no Brasil, em Reais.",
      "Eu fiquei pensando nisso... Será que concentrar tudo em um lugar só é uma boa ideia?",
      "Com tudo que a gente viu sobre investimentos internacionais, cotas, tokens, carteiras e riscos, o que você falaria pra ele?",
      "Quero saber como você explicaria os possíveis riscos e o que sugeriria que ele analisasse antes de tomar essa decisão. Pode falar com suas próprias palavras, tá? Não precisa ter uma resposta perfeita! 😄"
    ],
    "placeholder": "Escreva sua resposta para esse amigo...",
    "minimoCaracteres": 10,
    "ponte": [
      "Gostei de saber como você pensou nessa situação! Mas fiquei com vontade de conferir mais alguns detalhes com você.",
      "Separei umas perguntinhas rápidas sobre o que a gente aprendeu. Vamos ver se conseguimos resolver {juntos|juntas}? 👇"
    ],
    /* encerramento depois das 5 decisões; em seguida aparecem o resultado, a pontuação e o gráfico de evolução */
    "encerramento": [
      "E chegamos ao fimmm! 🥹",
      "Caraca, quanta coisa a gente viu desde o começo, né? Hahaha.",
      "Espero que agora você consiga olhar pra um investimento com mais atenção, entender o que está comprando e, principalmente, reconhecer os riscos envolvidos.",
      "E ó: não precisa sair investindo em tudo que é novidade, viu? O importante é saber fazer perguntas, pesquisar e entender onde está colocando seu dinheiro.",
      "Adorei aprender tudo isso com você! Até a próximaaa! 💜"
    ],
    "divisor": "Trilha concluída 🎉",
    "decisoes": [
      {
        "id": "F1", "criterio": "Diversificação", "eixo": "carteira", "correta": "B",
        "texto": "Lembra do nosso amigo que queria colocar tudo numa aplicação só? Qual seria uma das principais preocupações com essa decisão?",
        "opcoes": {
          "A": "Ele estará protegido de todos os riscos, pois está investindo em Reais.",
          "B": "Ele ficará exposto aos riscos específicos daquela aplicação e do mercado em que ela está inserida.",
          "C": "Ele necessariamente perderá dinheiro por não investir no exterior.",
          "D": "Ele terá menos cotas do que teria em um investimento internacional."
        },
        "acerto": "conseguiu identificar por que concentrar toda a reserva em uma única aplicação pode ser arriscado",
        "erro": "concentrar tudo numa aplicação só deixa o dinheiro exposto aos riscos daquela aplicação e do mercado dela. Investir em Reais não protege de tudo, e não investir no exterior também não significa perder com certeza",
        "revisar": "Etapa 3 · Carteira e Riscos — diversificação"
      },
      {
        "id": "F2", "criterio": "Diversificação cambial", "eixo": "carteira", "correta": "C",
        "texto": "E se ele decidisse conhecer investimentos internacionais, qual poderia ser uma vantagem de ter parte da carteira exposta a outras moedas?",
        "opcoes": {
          "A": "Garantir que seu dinheiro nunca perca valor.",
          "B": "Eliminar todos os riscos do investimento brasileiro.",
          "C": "Reduzir a concentração em uma única moeda e distribuir a exposição cambial, embora o câmbio também possa gerar perdas.",
          "D": "Garantir que o dólar sempre valorize em relação ao Real."
        },
        "acerto": "percebeu que investir em outras moedas pode diversificar a exposição, mas não garante lucro",
        "erro": "ter ativos em outras moedas reduz a concentração numa moeda só, mas o câmbio também pode gerar perdas. Nada garante que o dólar sempre suba nem elimina os riscos",
        "revisar": "Etapa 3 · Carteira e Riscos — câmbio"
      },
      {
        "id": "F3", "criterio": "Tokens", "eixo": "tokens", "correta": "B",
        "texto": "Agora imagina que eu mostrei pra ele um investimento tokenizado em que cada token representa direitos sobre parte dos recebíveis de aluguel de imóveis. O que ele estaria adquirindo?",
        "opcoes": {
          "A": "A propriedade direta de um imóvel específico.",
          "B": "Direitos relacionados aos recebíveis de aluguel, conforme as condições e os documentos da estrutura do investimento.",
          "C": "Uma garantia de valorização dos imóveis.",
          "D": "O direito de administrar diretamente todos os imóveis."
        },
        "acerto": "entendeu que o token dá os direitos descritos nos documentos da estrutura — aqui, sobre os recebíveis de aluguel",
        "erro": "ter um token não significa ser dono direto do imóvel, viu? É importante entender quais direitos estão associados a ele e conferir os documentos",
        "revisar": "Etapa 1 · Token"
      },
      {
        "id": "F4", "criterio": "Cotas e registros", "eixo": "cotas", "correta": "C",
        "texto": "Esse investimento também tem cotas e registros em blockchain. O que você acha que ele deveria conferir antes de investir?",
        "opcoes": {
          "A": "Apenas a quantidade de tokens disponíveis.",
          "B": "Somente o preço atual do token.",
          "C": "Os documentos da oferta, os direitos associados às cotas ou tokens, a estrutura jurídica e os registros do investimento.",
          "D": "Apenas se a blockchain utilizada é conhecida."
        },
        "acerto": "sabe que antes de investir é preciso olhar documentos, direitos, estrutura jurídica e registros",
        "erro": "olhar só o preço, a quantidade de tokens ou a fama da blockchain não basta. O que mostra o que você está comprando são os documentos da oferta, os direitos, a estrutura jurídica e os registros",
        "revisar": "Etapa 2 · Cotas e Registros"
      },
      {
        "id": "F5", "criterio": "Carteira digital e riscos", "eixo": "carteira", "correta": "B",
        "texto": "E depois de investir, ele usa uma carteira digital pra acessar os tokens. Qual dessas afirmações sobre a carteira está correta?",
        "opcoes": {
          "A": "A carteira guarda fisicamente os imóveis e os tokens.",
          "B": "A carteira gerencia as chaves digitais usadas para acessar e autorizar operações, mas isso não elimina os riscos de mercado, segurança ou perda de acesso.",
          "C": "A carteira garante que os investimentos não perderão valor.",
          "D": "A carteira impede que qualquer pessoa perca dinheiro com investimentos tokenizados."
        },
        "acerto": "sacou que a carteira gerencia as chaves, mas não tira os riscos de mercado, de segurança ou de perder o acesso",
        "erro": "a carteira gerencia as chaves pra acessar e autorizar operações. Ela não guarda os imóveis nem impede perdas de mercado, de segurança ou de acesso",
        "revisar": "Etapa 3 · Carteira e Riscos — carteira digital"
      }
    ]
  },

  /* Falas de fim de etapa que valem para todas as etapas */
  "fimEtapa": {
    /* O roteiro não traz fala para estes dois casos; são as únicas falas da Lina fora dele,
       porque a regra "M <= 25% -> pede pra rever o vídeo, de forma amigável" precisa de uma. */
    "rever": "Hmm, acho que essa parte ainda tá meio embolada pra gente, né? 😅 Bora rever o vídeo do Jason com calma? Eu mesma precisei assistir duas vezes! Depois a gente tenta de novo, sem pressão.",
    "tentar": "Foi quase! Ainda não deu pra gente seguir pra próxima parte, mas tá pertinho. Bora tentar de novo? 💪"
  },

  /* Stories da Lina — a chave é o número da pergunta (1 a 9).
     Se existir storiesLina/<número>.mp4 (ou .jpg/.png), o arquivo substitui os slides abaixo;
     o título continua vindo daqui. */
  "stories": {
    "1": {
      "titulo": "Token não é só cripto",
      "conceito": "tokenizacao",
      "cor": ["#7C6CFF", "#3B82F6"],
      "slides": [
        { "emoji": "🙈", "texto": "Confissão: eu achava que tokenizar era transformar tudo em criptomoeda." },
        { "emoji": "🔗", "texto": "Na real, um token é uma **representação digital** de algo: um ativo, um direito ou uma participação." },
        { "emoji": "📜", "texto": "E **o que** ele representa — e quais direitos dá — quem define é a estrutura do produto: documentos e regras." }
      ]
    },
    "2": {
      "titulo": "Mesma tecnologia, outro significado",
      "conceito": "tokenizacao",
      "cor": ["#14B8A6", "#2563EB"],
      "slides": [
        { "emoji": "🤯", "texto": "Dois tokens na mesma blockchain podem ser coisas totalmente diferentes!" },
        { "emoji": "🧩", "texto": "Um pode ser uma **participação num fundo**. Outro, só o **acesso a um serviço**." },
        { "emoji": "⚖️", "texto": "Quem define isso não é a blockchain nem o preço: são a **finalidade e as regras** do projeto." }
      ]
    },
    "3": {
      "titulo": "Achei o token. E agora?",
      "conceito": "tokenizacao",
      "cor": ["#FF8A5B", "#F0468A"],
      "slides": [
        { "emoji": "👀", "texto": "Ver o token na rede é legal, mas não conta a história toda." },
        { "emoji": "📒", "texto": "O registro mostra **quem tem** e **as movimentações**. Ele não explica **o que** você comprou." },
        { "emoji": "🔍", "texto": "Pra isso: **documentos da oferta, regras e riscos** da estrutura. E nada disso elimina o risco de perda." }
      ]
    },
    "4": {
      "titulo": "Cota = sua fatia do fundo",
      "conceito": "cota",
      "cor": ["#8B5CF6", "#EC4899"],
      "slides": [
        { "emoji": "🙈", "texto": "Eu achava que a cota ficava valendo sempre o que eu coloquei no primeiro dia." },
        { "emoji": "🧩", "texto": "Na real, a cota é uma **fração da participação** no patrimônio do fundo." },
        { "emoji": "↕️", "texto": "E o valor dela **muda** com os ativos, os custos e as regras. Cota não é empréstimo nem lucro garantido." }
      ]
    },
    "5": {
      "titulo": "Mais dinheiro, mais cotas?",
      "conceito": "cota",
      "cor": ["#0EA5E9", "#6366F1"],
      "slides": [
        { "emoji": "🙈", "texto": "Eu achava que quem coloca mais dinheiro ganhava um bônus de rendimento. Não é assim, viu? Hahaha." },
        { "emoji": "🧮", "texto": "Com o **mesmo preço de cota** e as mesmas condições, quem aplica o dobro recebe **cerca do dobro de cotas**." },
        { "emoji": "🧩", "texto": "Mais cotas = **fatia maior** do fundo. Mas isso não faz de ninguém dono da empresa que administra o fundo — nem garante lucro." }
      ]
    },
    "6": {
      "titulo": "Tá no registro. Já sei tudo?",
      "conceito": "registro",
      "cor": ["#F59E0B", "#EF4444"],
      "slides": [
        { "emoji": "👀", "texto": "Achei meu nome no registro! Pronto, já sei todos os meus direitos? Ainda não 😅" },
        { "emoji": "📒", "texto": "O registro ajuda a conferir **titularidade e movimentações**." },
        { "emoji": "📄", "texto": "**Direitos, taxas, prazos e restrições** estão nos documentos e nas regras. E registro não é blindagem contra perda." }
      ]
    },
    "7": {
      "titulo": "O que uma carteira digital faz?",
      "conceito": "carteira",
      "cor": ["#10B981", "#0EA5E9"],
      "slides": [
        { "emoji": "📁", "texto": "Eu jurava que a carteira guardava os tokens igual foto no celular. Hahaha." },
        { "emoji": "🔑", "texto": "Na real, ela **gerencia as chaves** e deixa você consultar e autorizar operações. Os registros ficam na rede." },
        { "emoji": "✍️", "texto": "E ela não rende sozinha nem aprova nada por você: **confere sempre** o que tá autorizando." }
      ]
    },
    "8": {
      "titulo": "Tokenizado também tem risco!",
      "conceito": "risco",
      "cor": ["#6366F1", "#F0468A"],
      "slides": [
        { "emoji": "🤔", "texto": "Tudo tokenizado e registrado direitinho… e o valor caiu?! Pois é." },
        { "emoji": "⚙️", "texto": "Tokenização e registro servem pra **representar e controlar**. Não garantem lucro." },
        { "emoji": "📊", "texto": "O valor continua dependendo de **mercado, câmbio e liquidez** — mesmo sem nenhum bug." }
      ]
    },
    "9": {
      "titulo": "Câmbio e diversificação: qual é a relação?",
      "conceito": "risco",
      "cor": ["#14B8A6", "#8B5CF6"],
      "slides": [
        { "emoji": "💵", "texto": "No exterior, o resultado em reais junta **o desempenho do ativo** e **o câmbio**." },
        { "emoji": "↕️", "texto": "O dólar subir pode compensar parte de uma queda — mas **não garante** lucro." },
        { "emoji": "🧺", "texto": "Diversificar entre **ativos e riscos diferentes** reduz a concentração, mas não zera o risco de perda." }
      ]
    }
  }
};
