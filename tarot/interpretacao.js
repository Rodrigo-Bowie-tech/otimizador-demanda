// Interpretação das leituras: significado de cada carta, combinações entre as cartas
// e o texto personalizado (nome, estado de espírito, pergunta e assunto).

// ---------- Dados ----------

// Por carta (na ordem de CARTAS): pergunta de reflexão, ação prática, tema curto quando sai
// invertida (usado no resumo da tiragem), ritmo e grupo temático.
// ritmo: velocidade típica com que a carta se manifesta (rapido, medio, lento).
const APROFUNDAMENTO = [
  { reflexao: "O que você faria agora se não tivesse medo de errar?", acao: "Dê um passo pequeno e novo, algo que você nunca tentou, sem esperar ter certeza absoluta.", invertida: "impulsividade ou medo de começar", ritmo: "rapido", grupo: "acao" },
  { reflexao: "Quais recursos e talentos você já tem e ainda não está usando?", acao: "Liste três habilidades suas e escolha uma para aplicar nesta questão ainda esta semana.", invertida: "talentos desperdiçados", ritmo: "rapido", grupo: "acao" },
  { reflexao: "O que a sua intuição vem dizendo e você tem preferido ignorar?", acao: "Antes de dormir, escreva a primeira resposta que vier à mente sobre a sua pergunta.", invertida: "intuição ignorada", ritmo: "lento", grupo: "interior" },
  { reflexao: "O que você está cultivando e precisa de mais cuidado para crescer?", acao: "Dedique tempo a algo que te nutre: natureza, arte, boa comida ou pessoas queridas.", invertida: "criatividade estagnada", ritmo: "medio", grupo: "afeto" },
  { reflexao: "Onde falta estrutura ou limite na sua vida hoje?", acao: "Defina uma regra clara ou um prazo concreto para esta questão, e cumpra.", invertida: "rigidez ou falta de disciplina", ritmo: "lento", grupo: "estrutura" },
  { reflexao: "Quem, com mais experiência, poderia te orientar neste momento?", acao: "Peça conselho a alguém de confiança que já passou por algo parecido.", invertida: "regras que já não servem", ritmo: "lento", grupo: "estrutura" },
  { reflexao: "A sua escolha está alinhada com o que você valoriza de verdade?", acao: "Escreva os prós e contras de cada opção e, no fim, pergunte qual delas te deixa em paz.", invertida: "indecisão", ritmo: "rapido", grupo: "afeto" },
  { reflexao: "Para onde você quer ir, exatamente?", acao: "Defina uma meta clara e um primeiro movimento para os próximos sete dias.", invertida: "falta de rumo", ritmo: "rapido", grupo: "acao" },
  { reflexao: "Onde a gentileza funcionaria melhor do que a força?", acao: "Na próxima situação tensa, respire antes de responder e escolha a calma.", invertida: "insegurança", ritmo: "medio", grupo: "acao" },
  { reflexao: "Quando foi a última vez que você ficou em silêncio para se ouvir?", acao: "Reserve um momento a sós, sem celular, só para pensar nesta questão.", invertida: "isolamento", ritmo: "lento", grupo: "interior" },
  { reflexao: "Que ciclo está terminando na sua vida, e qual está começando?", acao: "Aproveite a mudança de maré: diga sim a uma oportunidade que aparecer.", invertida: "resistência à mudança", ritmo: "rapido", grupo: "transformacao" },
  { reflexao: "Você está agindo com justiça com os outros e consigo?", acao: "Coloque os fatos no papel e tome a decisão que você conseguiria defender com honestidade.", invertida: "desequilíbrio e injustiça", ritmo: "lento", grupo: "estrutura" },
  { reflexao: "O que muda se você olhar esta situação por outro ângulo?", acao: "Adie uma decisão por alguns dias e observe o que se revela nesse intervalo.", invertida: "estagnação", ritmo: "lento", grupo: "interior" },
  { reflexao: "O que já cumpriu seu papel e você ainda insiste em manter?", acao: "Encerre conscientemente algo que acabou: uma pendência, um hábito ou uma expectativa.", invertida: "medo de mudar", ritmo: "medio", grupo: "transformacao" },
  { reflexao: "Onde está o meio-termo que você ainda não tentou?", acao: "Troque um excesso da sua rotina por uma versão mais moderada.", invertida: "excessos", ritmo: "lento", grupo: "afeto" },
  { reflexao: "O que te prende, e o que você ganha continuando assim?", acao: "Identifique um apego ou hábito que te limita e reduza-o um pouco a cada dia.", invertida: "libertação de apegos", ritmo: "medio", grupo: "sombra" },
  { reflexao: "Que estrutura frágil precisa cair para algo mais verdadeiro nascer?", acao: "Encare de frente a verdade que você tem evitado, mesmo que seja desconfortável.", invertida: "mudança interna, sem ruptura", ritmo: "rapido", grupo: "transformacao" },
  { reflexao: "O que te dá esperança, mesmo nos dias difíceis?", acao: "Escreva um desejo para os próximos meses e um pequeno gesto que te aproxime dele.", invertida: "desânimo", ritmo: "medio", grupo: "luz" },
  { reflexao: "Quais medos estão distorcendo a forma como você vê esta situação?", acao: "Separe fatos de suposições: escreva o que você sabe e o que está apenas imaginando.", invertida: "confusão se dissipando", ritmo: "medio", grupo: "sombra" },
  { reflexao: "O que em você merece ser mostrado ao mundo?", acao: "Celebre uma conquista recente, por menor que seja, e compartilhe com alguém.", invertida: "alegria ofuscada", ritmo: "rapido", grupo: "luz" },
  { reflexao: "Que chamado interno você vem adiando?", acao: "Perdoe um erro do passado, seu ou de alguém, e siga mais leve.", invertida: "autocrítica excessiva", ritmo: "medio", grupo: "transformacao" },
  { reflexao: "O que você já conquistou e ainda não reconheceu?", acao: "Feche um ciclo com um gesto simples: agradeça, organize e planeje o próximo passo.", invertida: "ciclos inacabados", ritmo: "lento", grupo: "luz" },

  // Paus, do Ás ao Rei
  { reflexao: "O que tem despertado o seu entusiasmo ultimamente?", acao: "Pegue a ideia que mais te anima e dedique a ela uma hora ainda hoje.", invertida: "falta de motivação", ritmo: "rapido", grupo: "acao" },
  { reflexao: "Você está escolhendo pelo que deseja ou pelo que já conhece?", acao: "Escreva onde quer estar daqui a um ano e o primeiro passo para chegar lá.", invertida: "medo de sair do conhecido", ritmo: "medio", grupo: "estrutura" },
  { reflexao: "Que resultado já está a caminho e você ainda não percebeu?", acao: "Procure uma pessoa ou lugar que possa levar o seu projeto mais longe.", invertida: "planos atrasados", ritmo: "medio", grupo: "acao" },
  { reflexao: "Onde e com quem você se sente em casa?", acao: "Marque uma pequena comemoração por algo que você ou alguém próximo conquistou.", invertida: "falta de apoio em casa", ritmo: "medio", grupo: "luz" },
  { reflexao: "Esta briga é mesmo sua, ou você entrou nela por impulso?", acao: "Na próxima divergência, repita o que a outra pessoa disse antes de responder.", invertida: "conflito perdendo força", ritmo: "rapido", grupo: "sombra" },
  { reflexao: "Você consegue aceitar um elogio sem diminuir o que fez?", acao: "Conte a alguém uma vitória recente e agradeça a quem ajudou.", invertida: "reconhecimento que não veio", ritmo: "rapido", grupo: "luz" },
  { reflexao: "O que você defende por convicção e o que defende por teimosia?", acao: "Diga um “não” claro a algo que invade o seu espaço ou o seu tempo.", invertida: "cansaço de se defender", ritmo: "medio", grupo: "acao" },
  { reflexao: "O que está pronto para andar e só espera a sua resposta?", acao: "Responda hoje àquela mensagem ou pendência que está parada.", invertida: "pressa ou atraso", ritmo: "rapido", grupo: "acao" },
  { reflexao: "De que você ainda se protege, mesmo sem haver mais perigo?", acao: "Reserve uma pausa de verdade esta semana antes de retomar o esforço.", invertida: "exaustão", ritmo: "medio", grupo: "interior" },
  { reflexao: "Quais pesos você carrega que não são seus?", acao: "Escolha uma tarefa para delegar, adiar ou simplesmente abandonar esta semana.", invertida: "peso aliviado", ritmo: "medio", grupo: "sombra" },
  { reflexao: "O que você gostaria de aprender só pelo prazer de aprender?", acao: "Experimente nesta semana algo que sempre te deu curiosidade.", invertida: "entusiasmo passageiro", ritmo: "rapido", grupo: "acao" },
  { reflexao: "A sua pressa leva você para onde quer ir?", acao: "Canalize a energia em uma única prioridade e vá até o fim com ela.", invertida: "impulsividade", ritmo: "rapido", grupo: "acao" },
  { reflexao: "Em que situações você se sente mais você?", acao: "Faça algo que aumente a sua confiança antes de encarar esta questão.", invertida: "confiança abalada", ritmo: "medio", grupo: "luz" },
  { reflexao: "Se outras pessoas seguissem o seu exemplo, para onde iriam?", acao: "Assuma a frente de algo que está sem direção e proponha o próximo passo.", invertida: "arrogância ou impaciência", ritmo: "medio", grupo: "estrutura" },

  // Copas, do Ás ao Rei
  { reflexao: "O que o seu coração quer receber agora?", acao: "Diga a alguém, com palavras simples, o quanto essa pessoa importa para você.", invertida: "emoções reprimidas", ritmo: "medio", grupo: "afeto" },
  { reflexao: "A troca nesta relação está equilibrada?", acao: "Proponha uma conversa a dois em que cada um diga o que precisa.", invertida: "desencontro", ritmo: "rapido", grupo: "afeto" },
  { reflexao: "Com quem você quer dividir as suas alegrias?", acao: "Reúna, nem que seja por chamada, pessoas que te fazem rir.", invertida: "sensação de estar de fora", ritmo: "rapido", grupo: "afeto" },
  { reflexao: "Que oportunidade você está ignorando por estar olhando para outro lado?", acao: "Liste três coisas boas que já existem hoje e uma que você recusou sem pensar.", invertida: "tédio", ritmo: "lento", grupo: "interior" },
  { reflexao: "O que ainda está de pé, mesmo depois do que se perdeu?", acao: "Permita-se sentir a tristeza e procure alguém de confiança para conversar.", invertida: "aceitação da perda", ritmo: "lento", grupo: "sombra" },
  { reflexao: "Que lembrança feliz pode te ensinar algo agora?", acao: "Procure alguém querido com quem você perdeu contato.", invertida: "apego ao passado", ritmo: "lento", grupo: "afeto" },
  { reflexao: "Qual destes desejos resiste quando você olha para os fatos?", acao: "Escolha uma única opção e descubra três fatos concretos sobre ela.", invertida: "ilusão", ritmo: "medio", grupo: "interior" },
  { reflexao: "O que você já sabe que precisa deixar?", acao: "Dê o primeiro passo para se afastar de algo que já não te preenche.", invertida: "medo de partir", ritmo: "lento", grupo: "transformacao" },
  { reflexao: "Se o seu desejo se realizasse hoje, o que mudaria?", acao: "Escreva o seu desejo com clareza e agradeça por algo que já o anuncia.", invertida: "insatisfação", ritmo: "medio", grupo: "luz" },
  { reflexao: "Como é a felicidade para você, sem a imagem que os outros fazem dela?", acao: "Crie um momento de qualidade com as pessoas que você ama, sem telas.", invertida: "desarmonia", ritmo: "lento", grupo: "luz" },
  { reflexao: "Que sentimento você tem vergonha de mostrar?", acao: "Expresse algo que sente por meio de um bilhete, um desenho ou uma música.", invertida: "melindre", ritmo: "rapido", grupo: "afeto" },
  { reflexao: "O convite que você espera pode partir de você?", acao: "Faça uma proposta ou um convite sincero, sem se esconder atrás de indiretas.", invertida: "promessas vazias", ritmo: "medio", grupo: "afeto" },
  { reflexao: "Você oferece a si o mesmo cuidado que dá aos outros?", acao: "Pergunte a alguém como está e apenas escute; depois faça o mesmo consigo.", invertida: "carência", ritmo: "lento", grupo: "afeto" },
  { reflexao: "O que você sente e ainda não disse, para não causar ondas?", acao: "Diante de uma emoção forte, espere uma noite antes de decidir.", invertida: "sentimentos engolidos", ritmo: "lento", grupo: "estrutura" },

  // Espadas, do Ás ao Rei
  { reflexao: "Que verdade simplificaria tudo se fosse dita?", acao: "Escreva a questão em uma única frase e decida a partir dela.", invertida: "confusão mental", ritmo: "rapido", grupo: "acao" },
  { reflexao: "Que informação você está evitando ver?", acao: "Defina uma data para decidir e descubra o que falta saber até lá.", invertida: "impasse prolongado", ritmo: "lento", grupo: "interior" },
  { reflexao: "Que dor você ainda não admitiu para si?", acao: "Escreva uma carta sobre o que doeu; você não precisa enviá-la.", invertida: "cura da mágoa", ritmo: "medio", grupo: "sombra" },
  { reflexao: "Há quanto tempo você não descansa de verdade?", acao: "Bloqueie na agenda um período sem compromissos e cumpra.", invertida: "esgotamento", ritmo: "lento", grupo: "interior" },
  { reflexao: "Você quer ter razão ou quer ter paz?", acao: "Recue de uma discussão inútil e, se for o caso, peça desculpas.", invertida: "vontade de reconciliação", ritmo: "rapido", grupo: "sombra" },
  { reflexao: "O que você precisa deixar na outra margem?", acao: "Organize a sua mudança em etapas e conclua a primeira.", invertida: "travessia adiada", ritmo: "medio", grupo: "transformacao" },
  { reflexao: "O que você está escondendo, dos outros ou de si?", acao: "Confira por conta própria uma informação em que você está confiando.", invertida: "verdade revelada", ritmo: "medio", grupo: "sombra" },
  { reflexao: "Quem disse que você não pode?", acao: "Liste três saídas possíveis, mesmo as que parecem absurdas.", invertida: "amarras se soltando", ritmo: "medio", grupo: "sombra" },
  { reflexao: "Este medo é um fato ou uma previsão?", acao: "Conte a sua maior preocupação a alguém de confiança ainda hoje.", invertida: "medo que diminui", ritmo: "rapido", grupo: "sombra" },
  { reflexao: "O que acabou de vez e pede um ponto final?", acao: "Encerre formalmente o que terminou e cuide só do básico por alguns dias.", invertida: "recuperação", ritmo: "rapido", grupo: "transformacao" },
  { reflexao: "Que pergunta você ainda não teve coragem de fazer?", acao: "Pesquise a sua questão em uma fonte confiável antes de formar opinião.", invertida: "fofoca ou precipitação", ritmo: "rapido", grupo: "interior" },
  { reflexao: "O que você atropela quando tem pressa?", acao: "Escreva a mensagem difícil, espere uma hora, releia e só então envie.", invertida: "palavras impensadas", ritmo: "rapido", grupo: "acao" },
  { reflexao: "Que limite você precisa deixar claro?", acao: "Comunique um limite em uma frase curta, sem se justificar demais.", invertida: "frieza ou amargura", ritmo: "medio", grupo: "estrutura" },
  { reflexao: "Quais princípios você não negocia?", acao: "Reúna os fatos, consulte um especialista e registre a sua decisão.", invertida: "rigidez no julgamento", ritmo: "lento", grupo: "estrutura" },

  // Ouros, do Ás ao Rei
  { reflexao: "Que oportunidade concreta está ao alcance da sua mão?", acao: "Dê à oportunidade um primeiro passo prático: um cadastro, uma ligação, um orçamento.", invertida: "chance desperdiçada", ritmo: "medio", grupo: "acao" },
  { reflexao: "Qual das bolas que você equilibra pode cair sem quebrar?", acao: "Liste os seus compromissos e corte ou adie um deles.", invertida: "prioridades confusas", ritmo: "rapido", grupo: "estrutura" },
  { reflexao: "Com quem você construiria isto melhor do que só?", acao: "Peça a opinião de alguém competente sobre o que você está fazendo.", invertida: "falta de cooperação", ritmo: "medio", grupo: "estrutura" },
  { reflexao: "O que você segura com tanta força que já não aproveita?", acao: "Defina quanto precisa guardar para ter segurança e use uma parte do resto com prazer.", invertida: "apego", ritmo: "lento", grupo: "estrutura" },
  { reflexao: "A quem você poderia pedir ajuda e ainda não pediu?", acao: "Procure hoje um apoio concreto: uma pessoa, um serviço ou um grupo.", invertida: "ajuda encontrada", ritmo: "medio", grupo: "sombra" },
  { reflexao: "Você tem mais dificuldade em dar ou em receber?", acao: "Ofereça uma ajuda concreta a alguém, ou aceite uma que te ofereceram.", invertida: "troca desigual", ritmo: "medio", grupo: "afeto" },
  { reflexao: "O que você plantou está crescendo na direção que deseja?", acao: "Faça um balanço do que já investiu e decida o que continua valendo a pena.", invertida: "impaciência", ritmo: "lento", grupo: "interior" },
  { reflexao: "Em que habilidade vale a pena investir a sua constância?", acao: "Separe trinta minutos por dia, durante uma semana, para praticar algo importante.", invertida: "perfeccionismo", ritmo: "lento", grupo: "estrutura" },
  { reflexao: "O que você já consegue fazer por conta própria e merece orgulho?", acao: "Dê a si um presente ou um momento de prazer, dentro do que pode.", invertida: "conforto só de aparência", ritmo: "medio", grupo: "luz" },
  { reflexao: "O que você quer que permaneça depois de você?", acao: "Converse com alguém mais velho da família ou organize um documento importante.", invertida: "instabilidade", ritmo: "lento", grupo: "luz" },
  { reflexao: "O que você precisa aprender para o próximo nível?", acao: "Inscreva-se em um curso, abra o livro ou comece aquela planilha hoje.", invertida: "distração", ritmo: "medio", grupo: "acao" },
  { reflexao: "Onde a constância te levaria mais longe do que a pressa?", acao: "Crie uma rotina simples para esta questão e siga-a por vinte e um dias.", invertida: "estagnação", ritmo: "lento", grupo: "estrutura" },
  { reflexao: "O que faria a sua rotina ser mais acolhedora?", acao: "Prepare uma boa refeição ou arrume um canto da casa pensando no seu bem-estar.", invertida: "descuido consigo", ritmo: "medio", grupo: "afeto" },
  { reflexao: "Que riqueza, além do dinheiro, você já administra?", acao: "Revise as suas finanças e defina uma meta com valor e prazo.", invertida: "materialismo", ritmo: "lento", grupo: "estrutura" }
];

// Quando duas ou mais cartas da tiragem são do mesmo grupo.
const GRUPOS = {
  acao: "Há muita energia de ação nesta tiragem. As cartas pedem iniciativa: esperar demais é o maior risco agora.",
  interior: "Predominam cartas de introspecção. A resposta vem mais de dentro do que de fora; antes de agir, silencie e observe.",
  afeto: "As cartas falam de vínculos e cuidado. As pessoas ao seu redor são parte central desta questão.",
  estrutura: "Aparecem cartas de estrutura e regras. Organização, acordos e limites claros vão decidir o resultado.",
  transformacao: "Duas ou mais cartas de transformação: você está no meio de uma mudança maior do que parece. Resistir cansa mais do que acompanhar.",
  sombra: "As cartas de sombra aparecem juntas. Medos, apegos ou ilusões podem estar distorcendo sua visão; dar nome ao que assusta já tira parte do peso.",
  luz: "Cartas de luz em destaque: há esperança e clareza disponíveis. Permita-se acreditar no que está dando certo."
};

// Quando duas ou mais cartas da tiragem são do mesmo naipe.
const TEXTOS_DOS_NAIPES = {
  paus: "Paus se repete: o fogo fala de vontade, projetos e iniciativa. O que move esta questão é o entusiasmo, e o cuidado é não queimar energia à toa.",
  copas: "Copas se repete: a água fala de sentimentos e vínculos. O coração pesa mais do que a lógica nesta questão.",
  espadas: "Espadas se repete: o ar fala de pensamentos, palavras e decisões. Clareza e conversas honestas são o caminho, sem deixar a mente criar tempestades.",
  ouros: "Ouros se repete: a terra fala de dinheiro, trabalho, corpo e rotina. A resposta passa por passos concretos e constância."
};

// Quando dois ou mais Menores numerados têm o mesmo valor (1 = Ás).
const TEXTOS_DOS_NUMEROS = {
  1: "Mais de um Ás na tiragem: há um começo forte no ar, com mais de uma porta se abrindo.",
  2: "O número dois se repete: parcerias, trocas e escolhas entre dois caminhos estão no centro da questão.",
  3: "O número três se repete: algo cresce e ganha forma com a participação de outras pessoas.",
  4: "O número quatro se repete: é tempo de estabilidade e pausa, com atenção para não se acomodar.",
  5: "O número cinco se repete: a fase é de instabilidade e desafio, e pede adaptação.",
  6: "O número seis se repete: depois do atrito, vêm ajuste, apoio e retomada da harmonia.",
  7: "O número sete se repete: antes de avançar, avalie, reflita e confirme o que você realmente quer.",
  8: "O número oito se repete: há movimento e esforço em curso, e mudanças de ritmo a administrar.",
  9: "O número nove se repete: você está perto da conclusão, no trecho em que o ciclo mostra seu resultado.",
  10: "O número dez se repete: um ciclo chegou ao limite e abre passagem para outro."
};

// Índice em CARTAS de um Arcano Menor.
const menor = (naipe, valor) => CARTAS.findIndex((c) => c.naipe === naipe && c.valor === valor);

// Combinações marcantes entre duas cartas (pelos índices em CARTAS), em qualquer posição.
const COMBINACOES = [
  [16, 17, "A Torre e a Estrela contam uma história clássica: depois do abalo vem a renovação. O que desmorona abre espaço para a esperança."],
  [13, 20, "A Morte e o Julgamento: um ciclo se encerra de verdade e você renasce com mais consciência."],
  [18, 19, "A Lua e o Sol juntos: a confusão atual tende a se dissipar. Não decida no escuro; espere a luz chegar."],
  [6, 15, "Os Enamorados e o Diabo: atenção à diferença entre amor e apego. Alguma escolha pode estar sendo guiada por desejo ou dependência."],
  [3, 4, "A Imperatriz e o Imperador: o resultado vem de unir cuidado e organização, afeto e firmeza."],
  [1, 2, "O Mago e a Sacerdotisa: ação e intuição trabalhando juntas. Siga o que você sente, mas coloque em prática."],
  [0, 21, "O Louco e o Mundo, o começo e o fim da jornada lado a lado: você fecha um ciclo e, ao mesmo tempo, começa outro."],
  [10, 21, "A Roda da Fortuna e o Mundo: um ciclo se completa com a sorte a favor."],
  [2, 9, "A Sacerdotisa e o Eremita: um período de silêncio e escuta interna. As respostas não virão de fora."],
  [7, 8, "O Carro e a Força: determinação com autocontrole. Você tem força para vencer, desde que não atropele ninguém no caminho."],
  [11, 20, "A Justiça e o Julgamento: decisões importantes, avaliações e consequências. Seja honesto consigo."],
  [12, 13, "O Enforcado e a Morte: a pausa prepara uma transformação. Aceitar o fim é o que libera o movimento."],
  [17, 19, "A Estrela e o Sol, uma das combinações mais luminosas do tarot: esperança que se realiza."],
  [15, 16, "O Diabo e a Torre: correntes que se rompem de forma brusca. A libertação pode vir por meio de um choque."],
  [6, 14, "Os Enamorados e a Temperança: harmonia nas relações e escolhas feitas com equilíbrio."],
  [5, 6, "O Hierofante e os Enamorados: compromisso, união formal ou valores que finalmente se alinham."],
  [2, 18, "A Sacerdotisa e a Lua: a intuição está à flor da pele, mas cuidado para não confundir intuição com medo."],
  [4, 7, "O Imperador e o Carro: liderança e conquista. É hora de assumir o comando."],
  [0, 1, "O Louco e o Mago: um começo com ferramentas nas mãos. A ideia está pronta para sair do papel."],
  [9, 12, "O Eremita e o Enforcado: um tempo de espera e recolhimento que não é perda de tempo, é preparação."],
  [6, menor("copas", 2), "Os Enamorados e o Dois de Copas: uma ligação recíproca e escolhida de verdade. Poucas duplas falam tanto de encontro."],
  [19, menor("copas", 10), "O Sol e o Dez de Copas: alegria que se espalha pela casa e pelos laços mais próximos."],
  [16, menor("espadas", 10), "A Torre e o Dez de Espadas: um fim que não dá para adiar. Aceite a queda, cuide de si e recomece com calma."],
  [18, menor("espadas", 7), "A Lua e o Sete de Espadas: falta transparência em algum ponto. Confirme as informações antes de confiar."],
  [9, menor("espadas", 4), "O Eremita e o Quatro de Espadas: o recolhimento é o remédio. Descanse antes de procurar respostas."],
  [17, menor("copas", 9), "A Estrela e o Nove de Copas: um desejo antigo encontra terreno para se realizar."],
  [15, menor("ouros", 4), "O Diabo e o Quatro de Ouros: o apego está cobrando caro. Veja o que você segura por medo de perder."],
  [1, menor("paus", 1), "O Mago e o Ás de Paus: inspiração e habilidade no mesmo lugar. Comece."],
  [3, menor("ouros", 1), "A Imperatriz e o Ás de Ouros: uma semente em terra fértil. O que começar agora tem como prosperar."],
  [21, menor("ouros", 10), "O Mundo e o Dez de Ouros: uma conquista completa, com frutos que duram."],
  [11, menor("espadas", 1), "A Justiça e o Ás de Espadas: a verdade aparece com nitidez e permite uma decisão justa."],
  [menor("copas", 5), menor("copas", 6), "O Cinco e o Seis de Copas: da perda à ternura. Uma boa lembrança ou um reencontro ajuda a curar."],
  [menor("espadas", 3), menor("copas", 2), "O Três de Espadas e o Dois de Copas: amor e mágoa lado a lado. Curar a ferida vem antes de se entregar ao vínculo."],
  [menor("espadas", 9), menor("espadas", 8), "O Oito e o Nove de Espadas: a mente aperta o nó e tira o sono. Conversar com alguém ajuda a ver a saída."],
  [menor("paus", 10), menor("espadas", 4), "O Dez de Paus e o Quatro de Espadas: o peso passou da conta e o descanso deixou de ser opcional."],
  [menor("ouros", 3), menor("ouros", 8), "O Três e o Oito de Ouros: talento, prática e boa companhia. O trabalho bem feito será notado."],
  [menor("ouros", 5), menor("ouros", 6), "O Cinco e o Seis de Ouros: a falta encontra ajuda. Aceite o apoio que aparecer."],
  [menor("paus", 8), menor("copas", 12), "O Oito de Paus e o Cavaleiro de Copas: uma mensagem ou um convite afetuoso pode chegar depressa."],
  [menor("paus", 6), menor("copas", 3), "O Seis de Paus e o Três de Copas: uma vitória para comemorar com quem torceu por você."],
  [menor("ouros", 7), menor("paus", 3), "O Sete de Ouros e o Três de Paus: o que foi plantado já está a caminho. Paciência, sem perder o horizonte de vista."]
];

// Como a pessoa chega à leitura.
const SENTIMENTOS = [
  {
    id: "ansiedade", nome: "Ansiedade",
    abertura: "Você chega com o coração acelerado, e tudo bem. Leia com calma: as cartas não mostram um destino fixo, mostram tendências que você pode trabalhar.",
    fecho: "Antes de qualquer decisão, respire fundo e dê um passo pequeno de cada vez. A pressa é a pior conselheira agora."
  },
  {
    id: "esperanca", nome: "Esperança",
    abertura: "Você chega com esperança, e essa energia já é metade do caminho.",
    fecho: "Mantenha essa esperança, mas ancore-a em atitudes concretas: é assim que ela vira realidade."
  },
  {
    id: "duvida", nome: "Dúvida",
    abertura: "Você chega com dúvidas, buscando clareza. As cartas não decidem por você, mas iluminam as opções.",
    fecho: "Quando a dúvida voltar, lembre do conselho do Presente: ele é o seu ponto de apoio."
  },
  {
    id: "tristeza", nome: "Tristeza",
    abertura: "Você chega num momento delicado. Esta leitura é um convite ao acolhimento, não ao julgamento.",
    fecho: "Seja gentil consigo. Nenhuma carta pede que você resolva tudo hoje, e se o peso estiver grande, conversar com alguém de confiança ajuda muito."
  },
  {
    id: "determinacao", nome: "Determinação",
    abertura: "Você chega com vontade de agir, e as cartas vão ajudar a mirar essa energia no alvo certo.",
    fecho: "Canalize essa determinação no passo que as cartas apontam, sem se dispersar."
  },
  {
    id: "curiosidade", nome: "Curiosidade",
    abertura: "Você chega com curiosidade e mente aberta, o melhor estado para uma leitura.",
    fecho: "Guarde esta leitura e volte a ela daqui a algumas semanas para ver o que fez sentido."
  }
];

// Dica prática por assunto, conforme o resultado provável.
const DICAS = {
  amor: {
    favoravel: "Demonstre o que sente com gestos simples nesta semana: uma mensagem, um convite, um elogio sincero.",
    equilibrado: "Converse com franqueza sobre expectativas. Muita coisa se resolve quando os dois lados dizem o que querem.",
    desafiador: "Observe se você está dando mais do que recebe. Cuidar de si também é cuidar da relação."
  },
  trabalho: {
    favoravel: "Apresente aquela ideia ou peça aquele retorno: o momento favorece quem se mostra.",
    equilibrado: "Organize as prioridades da próxima semana e concentre-se no que depende só de você.",
    desafiador: "Evite decisões no calor do momento. Planeje, registre o que acontece e busque aliados."
  },
  familia: {
    favoravel: "Proponha um encontro ou uma refeição juntos; o clima favorece a aproximação.",
    equilibrado: "Escolha uma conversa importante e tenha-a com calma, sem tentar resolver tudo de uma vez.",
    desafiador: "Estabeleça limites com carinho. Dizer “não” também protege os laços."
  },
  dinheiro: {
    favoravel: "Aproveite a boa fase para criar ou reforçar uma reserva, em vez de gastar tudo.",
    equilibrado: "Revise os gastos do último mês e corte um item que não faz falta.",
    desafiador: "Adie compras grandes e investimentos arriscados; priorize quitar pendências."
  },
  saude: {
    favoravel: "Aproveite a disposição para começar um hábito novo, como uma caminhada diária.",
    equilibrado: "Cuide do básico: sono, água e pausas ao longo do dia fazem mais diferença do que parece.",
    desafiador: "Não ignore os sinais do corpo; se algo preocupa, procure um profissional de saúde."
  },
  amizades: {
    favoravel: "Retome o contato com alguém de quem sente falta; a conversa tende a fluir.",
    equilibrado: "Observe quais amizades te fortalecem e dedique mais tempo a elas.",
    desafiador: "Afaste-se com educação de quem drena sua energia, sem precisar de rompimentos dramáticos."
  },
  espiritualidade: {
    favoravel: "Reserve alguns minutos por dia para gratidão, meditação ou oração.",
    equilibrado: "Anote seus sonhos e intuições por uma semana e veja que padrões aparecem.",
    desafiador: "Volte ao básico: silêncio, respiração e presença. Não busque respostas grandes agora."
  },
  // Assunto digitado pelo usuário; {assunto} é trocado pelo texto dele.
  livre: {
    favoravel: "Dê um passo concreto em direção a {assunto} nos próximos dias; o momento está a seu favor.",
    equilibrado: "Liste o que depende de você em {assunto} e comece pelo menor passo possível.",
    desafiador: "Antes de avançar em {assunto}, pense no que pode dar errado e prepare um plano B."
  }
};

const RITMOS = {
  rapido: "de forma rápida, em questão de semanas",
  medio: "ao longo dos próximos meses",
  lento: "num prazo mais longo, que pede paciência"
};

// ---------- Significado de cada carta ----------

// Invertida, uma carta favorável perde força e uma neutra pesa;
// cartas desafiadoras invertidas indicam libertação do problema.
function tomEfetivo({ carta, invertida }) {
  if (!invertida) return carta.tom;
  return carta.tom === 0 ? -1 : 0;
}

// comGeral = false omite o significado geral invertido, para quem já o exibe à parte.
function textoDaCarta({ carta, invertida }, assunto, comGeral = true) {
  if (!assunto.padrao) {
    const sentido = invertida ? carta.invertida : carta.normal;
    return `Em relação a “${escaparHtml(assunto.nome)}”, a carta fala de ${sentido}.`;
  }
  const doTema = carta.temas[assunto.id];
  if (invertida) {
    let complemento = "";
    if (doTema) {
      const area = assunto.nome.toLowerCase();
      complemento = carta.tom < 0
        ? ` Em ${area}, a sombra desta carta (${doTema}) começa a perder força.`
        : ` Em ${area}, o lado luminoso desta carta (${doTema}) ainda encontra resistência.`;
    }
    return comGeral ? `Invertida, aponta ${carta.invertida}.${complemento}` : complemento.trim();
  }
  return maiuscula(doTema || carta.normal) + ".";
}

// Reflexão e ação prática de uma carta.
function praticaDaCarta({ carta }) {
  const extra = APROFUNDAMENTO[carta.indice];
  return `
    <p class="reflexao">${extra.reflexao}</p>
    <p><strong>Na prática:</strong> ${extra.acao}</p>`;
}

// Nome da carta dentro de uma frase. Os Maiores já trazem o artigo ("A Torre");
// os Menores recebem um ("o Ás de Paus", "a Rainha de Copas").
function nomeNaFrase(carta) {
  if (!carta.naipe) return carta.nome;
  return `${carta.valor === 13 ? "a" : "o"} ${carta.nome}`;
}

// ---------- Leitura personalizada ----------

function nomeDoAssunto(assunto) {
  return assunto.padrao ? assunto.nome.toLowerCase() : `“${escaparHtml(assunto.nome)}”`;
}

function nomeDaPessoa(ctx) {
  return ctx.nome ? escaparHtml(ctx.nome) : "";
}

// Linha com o assunto e a pergunta, e o parágrafo de abertura personalizado.
function aberturaDaLeitura(ctx) {
  const linha = `<p class="contexto">Assunto: <strong>${escaparHtml(ctx.assunto.nome)}</strong>` +
    (ctx.pergunta ? ` · Pergunta: <em>${escaparHtml(ctx.pergunta)}</em>` : "") + "</p>";

  const sentimento = SENTIMENTOS.find((s) => s.id === ctx.sentimento);
  const nome = nomeDaPessoa(ctx);
  let texto = sentimento
    ? sentimento.abertura
    : `Estas são as suas três cartas sobre ${nomeDoAssunto(ctx.assunto)}.`;
  if (nome) texto = `${nome}, ${texto.charAt(0).toLowerCase()}${texto.slice(1)}`;
  return `${linha}<p class="abertura">${texto}</p>`;
}

function classificar(cartas) {
  // O futuro pesa mais por ser a tendência da questão.
  const pesos = [1, 1, 1.5];
  const pontos = cartas.reduce((soma, s, i) => soma + tomEfetivo(s) * pesos[i], 0);
  if (pontos >= 1.5) return { tom: "favoravel", rotulo: "Favorável" };
  if (pontos <= -1.5) return { tom: "desafiador", rotulo: "Desafiador" };
  return { tom: "equilibrado", rotulo: "Em equilíbrio" };
}

function textoDoTom(tom, assunto) {
  const nome = nomeDoAssunto(assunto);
  return {
    favoravel: `As energias são positivas para ${nome}. O caminho tende a se abrir, e suas atitudes estão alinhadas com o que você deseja.`,
    equilibrado: `A situação em ${nome} está em aberto, com forças que se equilibram. O resultado depende muito das escolhas que você fizer a partir de agora.`,
    desafiador: `As cartas mostram obstáculos em ${nome}. Não é um “não” definitivo, mas um alerta: há padrões a rever e decisões que pedem cautela antes de avançar.`
  }[tom];
}

function narrativa(cartas) {
  const trechos = cartas.map(({ carta, invertida }) =>
    invertida ? APROFUNDAMENTO[carta.indice].invertida : carta.palavras[0]);
  return `Você vem de um período marcado por <strong>${trechos[0]}</strong>, vive agora um momento de <strong>${trechos[1]}</strong> e caminha para <strong>${trechos[2]}</strong>.`;
}

// Números das cartas na ordem da tiragem, ou null quando não dá para compará-los: Maiores e
// Menores têm numerações independentes, e as figuras da corte não têm número.
function numerosComparaveis(cartas) {
  const maiores = cartas.filter((s) => !s.carta.naipe).length;
  if (maiores === cartas.length) return cartas.map((s) => s.carta.indice);
  if (maiores > 0 || cartas.some((s) => s.carta.valor > 10)) return null;
  return cartas.map((s) => s.carta.valor);
}

// Valores que aparecem em duas ou mais cartas; `chave` devolve undefined para ignorar a carta.
function repetidos(cartas, chave) {
  const valores = cartas.map((s) => chave(s.carta)).filter((v) => v !== undefined);
  return [...new Set(valores.filter((v, i) => valores.indexOf(v) !== i))];
}

// O que a mistura de Arcanos Maiores e Menores diz sobre a tiragem.
function textoDosArcanos(cartas) {
  const maiores = cartas.filter((s) => !s.carta.naipe);
  switch (maiores.length) {
    case 0: return "Só Arcanos Menores: a questão se resolve no dia a dia, em atitudes e escolhas ao seu alcance.";
    case 1: return `${maiores[0].carta.nome} é o único Arcano Maior da tiragem e dá o tom de fundo; as outras cartas mostram como isso aparece no dia a dia.`;
    case 2: return "Dois Arcanos Maiores: esta questão faz parte de um movimento importante da sua vida, maior do que a situação imediata.";
    default: return "Só Arcanos Maiores: a questão toca um capítulo importante da sua vida, com efeitos que vão além do momento.";
  }
}

// Leituras do conjunto: trajetória, cartas invertidas, sequência numérica, arcanos, naipes,
// números repetidos, figuras da corte, grupos e combinações.
function padroes(cartas) {
  const achados = [];
  const [passado, , futuro] = cartas.map(tomEfetivo);

  if (futuro > passado) {
    achados.push("A energia melhora do Passado para o Futuro: o que foi difícil tende a ficar para trás.");
  } else if (futuro < passado) {
    achados.push("A energia cai do Passado para o Futuro. Não é uma condenação, é um aviso para não se acomodar no que já deu certo.");
  } else {
    achados.push("A energia se mantém estável ao longo da tiragem: o padrão atual tende a continuar, a menos que você mude algo.");
  }

  const invertidas = cartas.filter((s) => s.invertida).length;
  if (invertidas === 0) {
    achados.push("Todas as cartas saíram em pé: as energias fluem sem grandes bloqueios.");
  } else if (invertidas === 2) {
    achados.push("Duas cartas invertidas mostram energia travada. Parte do trabalho agora é interno.");
  } else if (invertidas === 3) {
    achados.push("As três cartas invertidas pedem uma revisão profunda: o que está travado precisa de atenção antes de novos passos.");
  }

  const numeros = numerosComparaveis(cartas);
  if (numeros && numeros[0] < numeros[1] && numeros[1] < numeros[2]) {
    achados.push("Os números das cartas crescem do Passado ao Futuro, sinal de amadurecimento e progresso natural.");
  } else if (numeros && numeros[0] > numeros[1] && numeros[1] > numeros[2]) {
    achados.push("Os números das cartas diminuem do Passado ao Futuro: você pode estar revisitando lições antigas antes de seguir.");
  }

  achados.push(textoDosArcanos(cartas));
  for (const naipe of repetidos(cartas, (c) => c.naipe)) achados.push(TEXTOS_DOS_NAIPES[naipe]);
  for (const valor of repetidos(cartas, (c) => (c.valor <= 10 ? c.valor : undefined))) {
    achados.push(TEXTOS_DOS_NUMEROS[valor]);
  }
  if (cartas.filter((s) => s.carta.valor > 10).length >= 2) {
    achados.push("Mais de uma figura da corte: outras pessoas, ou diferentes lados seus, têm papel decisivo aqui.");
  }
  for (const grupo of repetidos(cartas, (c) => APROFUNDAMENTO[c.indice].grupo)) achados.push(GRUPOS[grupo]);

  const indices = cartas.map((s) => s.carta.indice);
  for (const [a, b, texto] of COMBINACOES) {
    if (indices.includes(a) && indices.includes(b)) achados.push(texto);
  }
  return achados;
}

function tipoDePergunta(pergunta) {
  const p = " " + semAcentos(pergunta) + " ";
  if (/\bquando\b|\bquanto tempo\b|\bdemora\b/.test(p)) return "tempo";
  if (/\bpor ?que\b|\bpq\b/.test(p)) return "causa";
  if (/\bcomo\b|\bo que (devo|posso|preciso) fazer\b/.test(p)) return "caminho";
  if (/\b(devo|vale a pena|sera que|vai|vou|consigo|conseguirei|da certo|dar certo|tenho chance|e possivel|ele|ela)\b/.test(p)) return "simnao";
  return "aberta";
}

function ritmoDoFuturo(futuro) {
  const ritmo = RITMOS[APROFUNDAMENTO[futuro.carta.indice].ritmo];
  return futuro.invertida ? `${ritmo}, mas com algum atraso` : ritmo;
}

function respostaDaPergunta(cartas, pergunta, tom) {
  const [passado, presente, futuro] = cartas;
  switch (tipoDePergunta(pergunta)) {
    case "simnao":
      return {
        favoravel: `A tendência é de <strong>sim</strong>. ${maiuscula(nomeNaFrase(futuro.carta))} no Futuro sustenta esse caminho, desde que você siga o conselho: ${futuro.carta.conselho}.`,
        desafiador: `Neste momento, a tendência é de <strong>não</strong>, ou de <strong>ainda não</strong>. ${maiuscula(nomeNaFrase(presente.carta))} no Presente mostra o que precisa mudar antes: ${presente.carta.conselho}.`,
        equilibrado: `A resposta não é um sim ou não fechado: <strong>depende de você</strong>. O ponto de virada está no Presente, com ${nomeNaFrase(presente.carta)}: ${presente.carta.conselho}.`
      }[tom];
    case "tempo":
      return `O Futuro, com ${nomeNaFrase(futuro.carta)}, indica que as coisas tendem a se mover <strong>${ritmoDoFuturo(futuro)}</strong>.`;
    case "causa":
      return `A raiz está no Passado: ${nomeNaFrase(passado.carta)} aponta para ${passado.invertida ? passado.carta.invertida : passado.carta.normal}. Entender isso ajuda a não repetir o padrão.`;
    case "caminho": {
      const acao = APROFUNDAMENTO[presente.carta.indice].acao;
      return `O caminho começa no Presente: ${acao.charAt(0).toLowerCase()}${acao.slice(1)} Depois, no rumo do Futuro, ${futuro.carta.conselho}.`;
    }
    default:
      return `As cartas respondem destacando <strong>${presente.carta.palavras[0]}</strong>, a energia do Presente. É aí que está a chave agora: ${presente.carta.conselho}.`;
  }
}

function dicaDoAssunto(assunto, tom) {
  if (assunto.padrao) return DICAS[assunto.id][tom];
  return DICAS.livre[tom].replace("{assunto}", `“${escaparHtml(assunto.nome)}”`);
}

// Resultado provável e leitura combinada de três cartas, na ordem Passado, Presente, Futuro.
// ctx: { assunto, pergunta, nome, sentimento }.
function sintese(cartas, ctx) {
  const { tom, rotulo } = classificar(cartas);
  const sentimento = SENTIMENTOS.find((s) => s.id === ctx.sentimento);
  const nome = nomeDaPessoa(ctx);

  const achados = padroes(cartas).map((t) => `<li>${t}</li>`).join("");
  const tipo = ctx.pergunta ? tipoDePergunta(ctx.pergunta) : null;
  const resposta = ctx.pergunta
    ? `<h4>Resposta à sua pergunta</h4><p>${respostaDaPergunta(cartas, ctx.pergunta, tom)}</p>`
    : "";

  const conselho = [
    `${maiuscula(cartas[2].carta.conselho)}.`,
    dicaDoAssunto(ctx.assunto, tom),
    sentimento ? sentimento.fecho : ""
  ].filter(Boolean).join(" ");

  return `
    <div class="sintese">
      <h3>Resultado provável <span class="selo ${tom}">${rotulo}</span></h3>
      <p>${narrativa(cartas)} ${textoDoTom(tom, ctx.assunto)}</p>
      ${resposta}
      <h4>O que as cartas dizem juntas</h4>
      <ul class="achados">${achados}</ul>
      ${tipo === "tempo" ? "" : `<h4>Ritmo</h4>
      <p>A tendência é que esta questão se desenvolva ${ritmoDoFuturo(cartas[2])}.</p>`}
      <h4>${nome ? `Conselho para você, ${nome}` : "Conselho para você"}</h4>
      <p>${conselho}</p>
    </div>`;
}
