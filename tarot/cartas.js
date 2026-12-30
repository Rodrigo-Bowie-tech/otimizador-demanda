// As 78 cartas: 22 Arcanos Maiores (índices 0 a 21) e 56 Menores (22 a 77), na ordem
// Paus, Copas, Espadas e Ouros, cada naipe do Ás ao Rei.
// naipe e valor: só nos Menores; valor vai de 1 (Ás) a 10, e 11 a 14 são Valete, Cavaleiro, Rainha e Rei.
// numero: em romanos, como no baralho; as figuras da corte não têm número e ficam com "".
// tom: energia da carta na posição normal (1 favorável, 0 neutra, -1 desafiadora).
// temas: leitura da carta em pé para cada assunto padrão; assuntos digitados usam "normal".
const CARTAS = [
  {
    numero: "0", nome: "O Louco", simbolo: "🎒", tom: 1,
    palavras: ["começo", "espontaneidade", "liberdade"],
    normal: "um novo começo, cheio de coragem e abertura para o desconhecido",
    invertida: "impulsividade, riscos mal calculados e medo de dar o primeiro passo",
    conselho: "confie no salto, mas olhe onde pisa",
    temas: {
      amor: "a chegada de algo novo e leve no coração, ou a chance de recomeçar sem bagagem",
      trabalho: "uma oportunidade inesperada, um projeto novo ou uma mudança de rumo",
      familia: "um período de renovação nos laços, com mais leveza e menos cobrança",
      dinheiro: "vontade de arriscar; há chance de ganho, desde que haja algum planejamento",
      saude: "disposição para começar novos hábitos com entusiasmo",
      amizades: "novas amizades e encontros inesperados que trazem leveza",
      espiritualidade: "abertura para o novo; confie no caminho mesmo sem ver o fim"
    }
  },
  {
    numero: "I", nome: "O Mago", simbolo: "🪄", tom: 1,
    palavras: ["ação", "habilidade", "manifestação"],
    normal: "iniciativa, talento e todos os recursos necessários à mão",
    invertida: "manipulação, talentos desperdiçados ou falta de foco",
    conselho: "use o que você já tem; a hora de agir é agora",
    temas: {
      amor: "poder de atração e capacidade de conduzir a relação com clareza",
      trabalho: "habilidade para realizar; é momento de apresentar ideias e tomar a frente",
      familia: "você tem as ferramentas para resolver tensões com diálogo",
      dinheiro: "criatividade para gerar renda e aproveitar recursos",
      saude: "a força de vontade está a seu favor para cuidar de si",
      amizades: "você é quem dá o primeiro passo para aproximar as pessoas",
      espiritualidade: "a capacidade de manifestar intenções; corpo, mente e espírito alinhados"
    }
  },
  {
    numero: "II", nome: "A Sacerdotisa", simbolo: "🌙", tom: 0,
    palavras: ["intuição", "mistério", "silêncio"],
    normal: "intuição aguçada, sabedoria interior e segredos a serem revelados",
    invertida: "ignorar a própria intuição, segredos guardados e desconexão interior",
    conselho: "escute mais do que fala; a resposta já está dentro de você",
    temas: {
      amor: "sentimentos não ditos; observe os sinais antes de agir",
      trabalho: "informações ainda ocultas; aguarde antes de decidir",
      familia: "algo não dito pesa no ambiente; sensibilidade ajuda a entender",
      dinheiro: "prudência; nem tudo foi revelado nas propostas",
      saude: "o corpo dá sinais sutis; preste atenção a eles",
      amizades: "uma amizade discreta e profunda; confie na sua percepção sobre as pessoas",
      espiritualidade: "meditação, sonhos e intuição como guias"
    }
  },
  {
    numero: "III", nome: "A Imperatriz", simbolo: "🌾", tom: 1,
    palavras: ["abundância", "fertilidade", "cuidado"],
    normal: "abundância, criatividade e crescimento natural",
    invertida: "dependência, estagnação criativa ou descuido consigo",
    conselho: "cultive com paciência aquilo que deseja ver florescer",
    temas: {
      amor: "afeto, sensualidade e uma relação que cresce e se nutre",
      trabalho: "projetos que prosperam e reconhecimento pela criatividade",
      familia: "acolhimento, cuidado mútuo e possível chegada de alguém",
      dinheiro: "prosperidade e colheita de esforços anteriores",
      saude: "vitalidade e boa relação com o próprio corpo",
      amizades: "amizades acolhedoras, que nutrem e fazem crescer",
      espiritualidade: "conexão com a natureza e com o próprio poder criativo"
    }
  },
  {
    numero: "IV", nome: "O Imperador", simbolo: "👑", tom: 1,
    palavras: ["estrutura", "autoridade", "estabilidade"],
    normal: "ordem, liderança e bases sólidas",
    invertida: "rigidez, autoritarismo ou falta de disciplina",
    conselho: "organize, defina limites e assuma o comando da situação",
    temas: {
      amor: "compromisso e segurança; a relação pede estrutura",
      trabalho: "liderança, promoção ou a necessidade de organizar processos",
      familia: "uma figura de autoridade e regras claras trazem estabilidade",
      dinheiro: "controle financeiro e decisões firmes trazem segurança",
      saude: "rotina e disciplina são o melhor remédio",
      amizades: "amizades estáveis e leais; às vezes você é o pilar do grupo",
      espiritualidade: "disciplina espiritual e prática constante"
    }
  },
  {
    numero: "V", nome: "O Hierofante", simbolo: "🗝️", tom: 0,
    palavras: ["tradição", "ensinamento", "valores"],
    normal: "tradição, orientação de alguém mais experiente e valores compartilhados",
    invertida: "questionar regras, rebeldia ou conselhos que não servem mais",
    conselho: "busque orientação de quem já trilhou esse caminho",
    temas: {
      amor: "compromissos formais, casamento ou valores em comum",
      trabalho: "aprendizado, mentoria e seguir os caminhos estabelecidos",
      familia: "tradições familiares e a sabedoria dos mais velhos",
      dinheiro: "investimentos conservadores e conselhos de especialistas",
      saude: "procure orientação profissional e siga as recomendações",
      amizades: "amizades baseadas em valores em comum e em grupos com propósito",
      espiritualidade: "busca de um mestre, de uma tradição ou de um ensinamento"
    }
  },
  {
    numero: "VI", nome: "Os Enamorados", simbolo: "💞", tom: 1,
    palavras: ["escolha", "união", "harmonia"],
    normal: "união, afinidade e uma escolha importante feita com o coração",
    invertida: "indecisão, desequilíbrio nas relações ou valores em conflito",
    conselho: "escolha de acordo com seus valores, não com o medo",
    temas: {
      amor: "conexão verdadeira e harmonia; um momento especial para o casal",
      trabalho: "parcerias favoráveis e uma decisão importante de carreira",
      familia: "reconciliação e harmonia entre as pessoas próximas",
      dinheiro: "uma escolha entre dois caminhos; avalie com calma",
      saude: "equilíbrio entre corpo e emoções",
      amizades: "afinidade verdadeira; alguém com quem você se sente em casa",
      espiritualidade: "escolher o caminho que está de acordo com o coração"
    }
  },
  {
    numero: "VII", nome: "O Carro", simbolo: "🛡️", tom: 1,
    palavras: ["vitória", "determinação", "movimento"],
    normal: "avanço, conquista e controle da direção",
    invertida: "falta de rumo, forças em conflito ou pressa excessiva",
    conselho: "mantenha o foco e conduza você mesmo o seu caminho",
    temas: {
      amor: "a relação avança; iniciativa traz resultados",
      trabalho: "vitória sobre obstáculos, metas alcançadas ou uma viagem a trabalho",
      familia: "você consegue conciliar interesses diferentes",
      dinheiro: "progresso financeiro com esforço direcionado",
      saude: "recuperação e energia para seguir em frente",
      amizades: "amigos que impulsionam você a avançar",
      espiritualidade: "força de vontade para seguir no caminho escolhido"
    }
  },
  {
    numero: "VIII", nome: "A Força", simbolo: "🦁", tom: 1,
    palavras: ["coragem", "paciência", "domínio interior"],
    normal: "força interior, compaixão e domínio das emoções",
    invertida: "insegurança, descontrole emocional ou autoestima abalada",
    conselho: "a gentileza vence onde a força bruta falha",
    temas: {
      amor: "paciência e ternura fortalecem o vínculo",
      trabalho: "resiliência para lidar com pressões e pessoas difíceis",
      familia: "calma e compreensão resolvem conflitos",
      dinheiro: "autocontrole nos gastos traz resultados",
      saude: "boa resistência e capacidade de recuperação",
      amizades: "apoio mútuo e paciência nos momentos difíceis",
      espiritualidade: "domar os próprios impulsos com amor"
    }
  },
  {
    numero: "IX", nome: "O Eremita", simbolo: "🏮", tom: 0,
    palavras: ["introspecção", "busca", "sabedoria"],
    normal: "recolhimento, reflexão e busca por respostas interiores",
    invertida: "isolamento excessivo, solidão ou fuga dos outros",
    conselho: "reserve um tempo a sós para ouvir a si mesmo",
    temas: {
      amor: "um tempo para entender o que você realmente busca numa relação",
      trabalho: "estudo, especialização ou reavaliação da carreira",
      familia: "necessidade de espaço próprio, sem se afastar de quem ama",
      dinheiro: "cautela e planejamento de longo prazo",
      saude: "descanso e cuidado com a saúde mental",
      amizades: "poucos amigos, mas verdadeiros; tempo para si também é necessário",
      espiritualidade: "retiro, silêncio e busca da própria luz"
    }
  },
  {
    numero: "X", nome: "A Roda da Fortuna", simbolo: "☸️", tom: 1,
    palavras: ["ciclos", "destino", "mudança"],
    normal: "mudanças de ciclo, sorte e reviravoltas favoráveis",
    invertida: "resistência à mudança, azar passageiro ou ciclos que se repetem",
    conselho: "acompanhe o movimento da vida em vez de lutar contra ele",
    temas: {
      amor: "encontros do destino e uma virada positiva",
      trabalho: "mudança de fase, novas oportunidades surgindo",
      familia: "o fim de um ciclo difícil e o início de um melhor",
      dinheiro: "sorte e oscilações; aproveite a maré boa",
      saude: "melhora gradual à medida que o ciclo muda",
      amizades: "reencontros e amizades que chegam no momento certo",
      espiritualidade: "entender os ciclos e confiar no fluxo da vida"
    }
  },
  {
    numero: "XI", nome: "A Justiça", simbolo: "⚖️", tom: 0,
    palavras: ["equilíbrio", "verdade", "consequência"],
    normal: "equilíbrio, honestidade e colheita justa das próprias ações",
    invertida: "injustiça, desonestidade ou fugir das consequências",
    conselho: "seja honesto e pese bem os dois lados",
    temas: {
      amor: "reciprocidade; a relação pede equilíbrio entre dar e receber",
      trabalho: "contratos, acordos e decisões justas",
      familia: "questões de partilha resolvidas com imparcialidade",
      dinheiro: "questões legais ou documentos; mantenha tudo em ordem",
      saude: "equilíbrio na rotina e nos hábitos",
      amizades: "relações equilibradas, com reciprocidade e franqueza",
      espiritualidade: "colher o que se planta; agir com integridade"
    }
  },
  {
    numero: "XII", nome: "O Enforcado", simbolo: "🙃", tom: 0,
    palavras: ["pausa", "entrega", "novo olhar"],
    normal: "pausa necessária, sacrifício e ver as coisas por outro ângulo",
    invertida: "estagnação, sacrifícios inúteis ou resistência a aceitar",
    conselho: "às vezes, esperar é a ação mais sábia",
    temas: {
      amor: "a relação está em suspenso; mude a forma de enxergá-la",
      trabalho: "projetos parados; use o tempo para repensar a estratégia",
      familia: "ceder um pouco pode destravar a situação",
      dinheiro: "adie decisões importantes até ter mais clareza",
      saude: "o corpo pede pausa e descanso",
      amizades: "olhar a amizade por outro ângulo antes de julgar",
      espiritualidade: "entrega e desapego; a pausa como forma de oração"
    }
  },
  {
    numero: "XIII", nome: "A Morte", simbolo: "🦋", tom: 0,
    palavras: ["transformação", "fim", "renascimento"],
    normal: "o fim de uma fase e uma transformação profunda",
    invertida: "medo de mudar, apego ao passado e transições arrastadas",
    conselho: "deixe ir o que já cumpriu seu papel",
    temas: {
      amor: "transformação na relação: algo termina para algo novo nascer",
      trabalho: "encerramento de um ciclo profissional e abertura para outro",
      familia: "mudanças na dinâmica familiar que trazem renovação",
      dinheiro: "fim de uma fonte de renda ou de um hábito de consumo",
      saude: "abandonar hábitos antigos em favor de novos",
      amizades: "amizades que se transformam; algumas se vão para outras chegarem",
      espiritualidade: "morrer para o velho e renascer mais consciente"
    }
  },
  {
    numero: "XIV", nome: "A Temperança", simbolo: "🏺", tom: 1,
    palavras: ["moderação", "paciência", "cura"],
    normal: "equilíbrio, moderação e harmonia entre opostos",
    invertida: "excessos, impaciência ou desequilíbrio",
    conselho: "encontre o meio-termo e dê tempo ao tempo",
    temas: {
      amor: "harmonia e paciência; a relação amadurece com calma",
      trabalho: "cooperação e bom equilíbrio entre trabalho e vida pessoal",
      familia: "mediação e reconciliação",
      dinheiro: "gastos equilibrados e crescimento gradual",
      saude: "cura e restauração do equilíbrio",
      amizades: "harmonia no grupo e papel de mediador",
      espiritualidade: "equilíbrio entre o mundo material e o espiritual"
    }
  },
  {
    numero: "XV", nome: "O Diabo", simbolo: "⛓️", tom: -1,
    palavras: ["apego", "tentação", "prisão"],
    normal: "apegos, vícios e situações que aprisionam",
    invertida: "libertação, quebra de correntes e retomada do controle",
    conselho: "reconheça o que te prende; a chave está com você",
    temas: {
      amor: "paixão intensa, mas também ciúme, possessividade ou dependência",
      trabalho: "um ambiente que aprisiona ou ambição em excesso",
      familia: "padrões repetidos e relações de controle",
      dinheiro: "dívidas, gastos por impulso ou apego material",
      saude: "atenção a vícios e hábitos nocivos",
      amizades: "amizades que prendem ou influenciam de forma negativa",
      espiritualidade: "encarar a própria sombra para se libertar"
    }
  },
  {
    numero: "XVI", nome: "A Torre", simbolo: "⚡", tom: -1,
    palavras: ["ruptura", "revelação", "abalo"],
    normal: "mudanças súbitas, rupturas e verdades que vêm à tona",
    invertida: "evitar um desastre, adiar o inevitável ou uma mudança interna",
    conselho: "o que cai era frágil; reconstrua em bases mais firmes",
    temas: {
      amor: "uma crise ou revelação que muda tudo na relação",
      trabalho: "mudanças inesperadas na empresa ou na carreira",
      familia: "conflitos abertos que, apesar de dolorosos, limpam o ambiente",
      dinheiro: "despesas inesperadas; tenha uma reserva",
      saude: "um alerta para não ignorar sintomas",
      amizades: "uma decepção ou revelação que mostra quem está realmente ao seu lado",
      espiritualidade: "um despertar súbito que derruba velhas crenças"
    }
  },
  {
    numero: "XVII", nome: "A Estrela", simbolo: "⭐", tom: 1,
    palavras: ["esperança", "inspiração", "renovação"],
    normal: "esperança, fé no futuro e renovação",
    invertida: "desânimo, falta de fé ou desconexão dos próprios sonhos",
    conselho: "mantenha a esperança acesa; você está no caminho certo",
    temas: {
      amor: "esperança renovada e um amor sincero",
      trabalho: "inspiração, visibilidade e reconhecimento",
      familia: "cura de mágoas e paz no lar",
      dinheiro: "perspectivas otimistas e melhora gradual",
      saude: "recuperação e renovação da energia",
      amizades: "amizades sinceras que devolvem a esperança",
      espiritualidade: "fé renovada e conexão com algo maior"
    }
  },
  {
    numero: "XVIII", nome: "A Lua", simbolo: "🌕", tom: -1,
    palavras: ["ilusão", "medo", "inconsciente"],
    normal: "incertezas, ilusões e medos que distorcem a realidade",
    invertida: "a verdade vindo à tona e a confusão se dissipando",
    conselho: "não decida no escuro; espere a névoa baixar",
    temas: {
      amor: "insegurança, fantasias ou algo não revelado",
      trabalho: "falta de clareza; cuidado com promessas vagas",
      familia: "mal-entendidos e emoções à flor da pele",
      dinheiro: "cuidado com golpes e negócios pouco claros",
      saude: "ansiedade e sono agitado; cuide da mente",
      amizades: "desconfiança e fofocas; nem tudo é o que parece",
      espiritualidade: "mergulho no inconsciente, sonhos e medos a compreender"
    }
  },
  {
    numero: "XIX", nome: "O Sol", simbolo: "☀️", tom: 1,
    palavras: ["alegria", "sucesso", "vitalidade"],
    normal: "sucesso, alegria e clareza",
    invertida: "alegria temporariamente ofuscada ou otimismo excessivo",
    conselho: "mostre-se como é; seu brilho abre portas",
    temas: {
      amor: "felicidade, sinceridade e um relacionamento luminoso",
      trabalho: "sucesso, reconhecimento e realização",
      familia: "alegria, celebrações e bons momentos juntos",
      dinheiro: "prosperidade e resultados positivos",
      saude: "vitalidade e ótima energia",
      amizades: "alegria compartilhada, festas e bons encontros",
      espiritualidade: "clareza, gratidão e alegria de viver"
    }
  },
  {
    numero: "XX", nome: "O Julgamento", simbolo: "📯", tom: 1,
    palavras: ["despertar", "chamado", "renascimento"],
    normal: "despertar, avaliação honesta e um chamado para renascer",
    invertida: "autocrítica excessiva, dúvida ou ignorar um chamado",
    conselho: "perdoe o passado e responda ao que a vida está pedindo",
    temas: {
      amor: "segunda chance ou uma reavaliação sincera da relação",
      trabalho: "uma nova vocação ou o resultado de uma avaliação",
      familia: "perdão e reaproximação",
      dinheiro: "hora de revisar as finanças e tomar decisões conscientes",
      saude: "renovação e decisão de mudar hábitos",
      amizades: "reatar amizades antigas e perdoar",
      espiritualidade: "um chamado para uma missão ou para um novo nível de consciência"
    }
  },
  {
    numero: "XXI", nome: "O Mundo", simbolo: "🌍", tom: 1,
    palavras: ["conclusão", "realização", "plenitude"],
    normal: "realização, conclusão de um ciclo e plenitude",
    invertida: "algo inacabado, atrasos ou falta de fechamento",
    conselho: "celebre o caminho percorrido e prepare o próximo",
    temas: {
      amor: "plenitude e uma relação que se completa",
      trabalho: "conclusão de projetos e conquista de objetivos",
      familia: "harmonia e senso de pertencimento",
      dinheiro: "estabilidade e metas financeiras atingidas",
      saude: "bem-estar integral",
      amizades: "sentimento de pertencer a um grupo; amizades que completam",
      espiritualidade: "integração e sensação de plenitude"
    }
  },

  // ---------- Paus ----------
  {
    numero: "I", nome: "Ás de Paus", simbolo: "🔥", tom: 1, naipe: "paus", valor: 1,
    palavras: ["inspiração", "impulso", "criação"],
    normal: "uma faísca criativa, entusiasmo e o início de algo que empolga",
    invertida: "falta de motivação, atrasos ou uma ideia que não sai do papel",
    conselho: "aproveite a faísca e comece antes que ela esfrie",
    temas: {
      amor: "paixão nova ou o reacender da chama na relação",
      trabalho: "uma ideia promissora, um convite ou o início de um projeto empolgante",
      familia: "uma novidade que anima a casa e desperta planos em conjunto",
      dinheiro: "uma oportunidade de ganho que nasce de uma ideia sua",
      saude: "energia renovada e vontade de se movimentar",
      amizades: "convites animados e pessoas que despertam o seu melhor",
      espiritualidade: "um chamado criativo; a inspiração como forma de conexão"
    }
  },
  {
    numero: "II", nome: "Dois de Paus", simbolo: "🔥", tom: 1, naipe: "paus", valor: 2,
    palavras: ["planejamento", "visão", "decisão"],
    normal: "planos de longo alcance e a escolha entre o conhecido e o novo",
    invertida: "medo do desconhecido, planos curtos demais ou indecisão",
    conselho: "olhe além do que já conhece e trace o plano",
    temas: {
      amor: "o momento de decidir para onde a relação caminha",
      trabalho: "planejamento de expansão; avalie parcerias e novos mercados",
      familia: "conversas sobre o futuro, como uma mudança ou um projeto comum",
      dinheiro: "planejar antes de investir; compare as opções com calma",
      saude: "definir metas de bem-estar e um plano realista para alcançá-las",
      amizades: "vontade de ampliar o círculo e conhecer gente diferente",
      espiritualidade: "olhar para o horizonte e perguntar qual é o seu propósito"
    }
  },
  {
    numero: "III", nome: "Três de Paus", simbolo: "🔥", tom: 1, naipe: "paus", valor: 3,
    palavras: ["expansão", "progresso", "horizonte"],
    normal: "crescimento, primeiros resultados e novos horizontes à vista",
    invertida: "atrasos, frustração com os planos ou visão limitada",
    conselho: "amplie o olhar; o que você lançou já está a caminho",
    temas: {
      amor: "a relação cresce e faz planos; pode haver um amor à distância",
      trabalho: "expansão, parcerias e resultados que começam a aparecer",
      familia: "apoio para voos maiores, mesmo com alguém longe",
      dinheiro: "retorno chegando do que foi investido com paciência",
      saude: "progresso visível para quem mantém o cuidado",
      amizades: "amizades de outros lugares que ampliam a sua visão",
      espiritualidade: "confiança no que foi semeado e abertura para novas visões"
    }
  },
  {
    numero: "IV", nome: "Quatro de Paus", simbolo: "🔥", tom: 1, naipe: "paus", valor: 4,
    palavras: ["celebração", "lar", "harmonia"],
    normal: "comemoração, estabilidade e a alegria de pertencer",
    invertida: "tensão em casa, falta de apoio ou uma comemoração adiada",
    conselho: "celebre o que já foi construído, com quem ajudou a construir",
    temas: {
      amor: "união feliz, morar junto ou uma celebração a dois",
      trabalho: "uma etapa concluída com sucesso e um bom ambiente de equipe",
      familia: "festa, reunião e um lar que acolhe",
      dinheiro: "estabilidade; bom momento para investir na casa",
      saude: "bem-estar que vem de um ambiente tranquilo",
      amizades: "encontros, festas e a sensação de estar entre os seus",
      espiritualidade: "gratidão pelo lar, dentro e fora de você"
    }
  },
  {
    numero: "V", nome: "Cinco de Paus", simbolo: "🔥", tom: -1, naipe: "paus", valor: 5,
    palavras: ["conflito", "competição", "atrito"],
    normal: "disputas, opiniões em choque e muita energia sem direção",
    invertida: "fim de uma disputa, a busca de acordo ou um conflito evitado",
    conselho: "escolha as batalhas que valem a pena e ouça antes de rebater",
    temas: {
      amor: "discussões por pequenas coisas e disputa de quem tem razão",
      trabalho: "concorrência acirrada e equipe sem alinhamento",
      familia: "bate-bocas e vontades que se chocam dentro de casa",
      dinheiro: "disputa por recursos e gastos para não ficar atrás dos outros",
      saude: "tensão acumulada e corpo agitado",
      amizades: "rivalidade e provocações que cansam o grupo",
      espiritualidade: "conflito interno entre desejos que puxam para lados diferentes"
    }
  },
  {
    numero: "VI", nome: "Seis de Paus", simbolo: "🔥", tom: 1, naipe: "paus", valor: 6,
    palavras: ["vitória", "reconhecimento", "confiança"],
    normal: "conquista, reconhecimento público e boas notícias",
    invertida: "reconhecimento que não veio, orgulho ou insegurança",
    conselho: "receba o mérito com gratidão e siga em frente",
    temas: {
      amor: "orgulho de estar junto e uma conquista no campo afetivo",
      trabalho: "promoção, elogio ou resultado que todos notam",
      familia: "a família celebra a conquista de alguém",
      dinheiro: "recompensa financeira por um esforço bem feito",
      saude: "uma meta alcançada e a autoconfiança em alta",
      amizades: "amigos que torcem de verdade pelo seu sucesso",
      espiritualidade: "reconhecer o próprio progresso com humildade"
    }
  },
  {
    numero: "VII", nome: "Sete de Paus", simbolo: "🔥", tom: 0, naipe: "paus", valor: 7,
    palavras: ["resistência", "firmeza", "defesa"],
    normal: "defesa do próprio espaço e coragem para sustentar uma posição",
    invertida: "cansaço de lutar, vontade de ceder ou postura defensiva demais",
    conselho: "defenda o que importa e não se desculpe por ter limites",
    temas: {
      amor: "proteger a relação de interferências e sustentar o que sente",
      trabalho: "manter a posição diante da concorrência ou de críticas",
      familia: "defender suas escolhas com firmeza e respeito",
      dinheiro: "proteger o que conquistou e negociar sem recuar",
      saude: "persistência para manter bons hábitos apesar das tentações",
      amizades: "coragem para discordar do grupo sem romper com ninguém",
      espiritualidade: "fidelidade às próprias crenças, mesmo quando questionadas"
    }
  },
  {
    numero: "VIII", nome: "Oito de Paus", simbolo: "🔥", tom: 1, naipe: "paus", valor: 8,
    palavras: ["rapidez", "movimento", "notícias"],
    normal: "acontecimentos acelerados, mensagens e caminho livre",
    invertida: "atrasos, pressa que atrapalha ou mensagens mal entendidas",
    conselho: "acompanhe o ritmo e responda enquanto a porta está aberta",
    temas: {
      amor: "mensagens, encontros e sentimentos que avançam depressa",
      trabalho: "respostas rápidas, viagens e projetos que destravam",
      familia: "notícias que chegam e mobilizam todos",
      dinheiro: "movimentações rápidas; decida com agilidade e atenção",
      saude: "recuperação ágil e energia em movimento",
      amizades: "conversas intensas e convites de última hora",
      espiritualidade: "sinais e intuições que chegam em sequência"
    }
  },
  {
    numero: "IX", nome: "Nove de Paus", simbolo: "🔥", tom: 0, naipe: "paus", valor: 9,
    palavras: ["perseverança", "vigilância", "resiliência"],
    normal: "resistência depois de muitas batalhas e cautela com o que vem",
    invertida: "exaustão, desconfiança excessiva ou defesas que isolam",
    conselho: "falta pouco; descanse sem baixar a guarda por completo",
    temas: {
      amor: "cautela por feridas antigas, com o coração ainda disposto a tentar",
      trabalho: "persistência na reta final, apesar do desgaste",
      familia: "proteger os seus e seguir firme depois de uma fase difícil",
      dinheiro: "prudência e reservas para se proteger de imprevistos",
      saude: "resistência que pede descanso para se manter",
      amizades: "confiança dada aos poucos, a quem prova merecer",
      espiritualidade: "fé que se manteve de pé apesar das provações"
    }
  },
  {
    numero: "X", nome: "Dez de Paus", simbolo: "🔥", tom: -1, naipe: "paus", valor: 10,
    palavras: ["sobrecarga", "responsabilidade", "esforço"],
    normal: "excesso de peso, obrigações acumuladas e esforço no limite",
    invertida: "alívio, tarefas divididas e a decisão de largar um peso",
    conselho: "solte o que não é seu e divida o resto",
    temas: {
      amor: "relação que pesa porque um carrega mais do que o outro",
      trabalho: "acúmulo de tarefas e risco de esgotamento",
      familia: "responsabilidades da casa concentradas em uma só pessoa",
      dinheiro: "contas e compromissos que apertam o orçamento",
      saude: "cansaço físico e tensão por excesso de obrigações",
      amizades: "ser sempre quem resolve os problemas de todos",
      espiritualidade: "a fé vivida como obrigação, sem espaço para leveza"
    }
  },
  {
    numero: "", nome: "Valete de Paus", simbolo: "🔥", tom: 1, naipe: "paus", valor: 11,
    palavras: ["entusiasmo", "descoberta", "novidade"],
    normal: "curiosidade, boas notícias e vontade de explorar",
    invertida: "entusiasmo que logo se apaga, imaturidade ou más notícias",
    conselho: "explore sem medo de parecer iniciante",
    temas: {
      amor: "flerte, leveza e uma novidade que mexe com o coração",
      trabalho: "uma proposta interessante ou o início de um aprendizado",
      familia: "uma pessoa jovem traz alegria e novidades",
      dinheiro: "uma ideia nova de renda, ainda em fase de teste",
      saude: "disposição para experimentar uma atividade diferente",
      amizades: "companhias divertidas e convites para aventuras",
      espiritualidade: "curiosidade por novos caminhos e práticas"
    }
  },
  {
    numero: "", nome: "Cavaleiro de Paus", simbolo: "🔥", tom: 0, naipe: "paus", valor: 12,
    palavras: ["aventura", "paixão", "ousadia"],
    normal: "ação intensa, coragem e busca por aventura",
    invertida: "impulsividade, impaciência ou projetos largados no meio",
    conselho: "vá com vontade, mas saiba para onde está indo",
    temas: {
      amor: "paixão ardente e conquista, com intensidade maior que a constância",
      trabalho: "mudança rápida, viagem ou iniciativa ousada",
      familia: "alguém inquieto movimenta a rotina da casa",
      dinheiro: "ganhos rápidos possíveis; modere os riscos",
      saude: "muita energia para gastar com esporte e movimento",
      amizades: "amigos aventureiros que tiram você da rotina",
      espiritualidade: "busca apaixonada por experiências que transformem"
    }
  },
  {
    numero: "", nome: "Rainha de Paus", simbolo: "🔥", tom: 1, naipe: "paus", valor: 13,
    palavras: ["confiança", "carisma", "vitalidade"],
    normal: "segurança em si, calor humano e magnetismo",
    invertida: "insegurança, ciúme ou energia esgotada",
    conselho: "ocupe o seu espaço com calor e sem pedir licença",
    temas: {
      amor: "atração, alegria e uma relação em que cada um brilha",
      trabalho: "liderança carismática e talento criativo reconhecido",
      familia: "uma presença calorosa que anima e une a casa",
      dinheiro: "independência financeira construída com iniciativa",
      saude: "vitalidade e boa relação com a própria imagem",
      amizades: "uma amizade generosa que contagia os outros",
      espiritualidade: "confiança na própria luz e na própria intuição"
    }
  },
  {
    numero: "", nome: "Rei de Paus", simbolo: "🔥", tom: 1, naipe: "paus", valor: 14,
    palavras: ["liderança", "visão", "iniciativa"],
    normal: "visão, liderança inspiradora e capacidade de realizar",
    invertida: "autoritarismo, arrogância ou expectativas altas demais",
    conselho: "lidere pelo exemplo e pense grande",
    temas: {
      amor: "um parceiro ou parceira de atitude, em uma relação com projetos em comum",
      trabalho: "liderança, empreendimento e decisões ousadas que funcionam",
      familia: "alguém que guia e encoraja os demais",
      dinheiro: "visão para negócios e crescimento com ousadia",
      saude: "força e disposição quando há um objetivo claro",
      amizades: "alguém que inspira o grupo e abre caminhos",
      espiritualidade: "viver de acordo com a própria visão e inspirar outros"
    }
  },

  // ---------- Copas ----------
  {
    numero: "I", nome: "Ás de Copas", simbolo: "🏆", tom: 1, naipe: "copas", valor: 1,
    palavras: ["afeto", "amor", "sensibilidade"],
    normal: "um novo sentimento, emoção que transborda e coração aberto",
    invertida: "emoções reprimidas, vazio afetivo ou dificuldade de se abrir",
    conselho: "abra o coração e deixe o sentimento chegar",
    temas: {
      amor: "o início de um amor ou uma renovação profunda do vínculo",
      trabalho: "um trabalho que toca o coração ou um ambiente acolhedor",
      familia: "carinho, reconciliação e possível chegada de alguém",
      dinheiro: "generosidade e satisfação que vão além dos números",
      saude: "bem-estar emocional que melhora também o corpo",
      amizades: "uma amizade nova com afeto verdadeiro",
      espiritualidade: "amor que transborda; conexão com o sagrado"
    }
  },
  {
    numero: "II", nome: "Dois de Copas", simbolo: "🏆", tom: 1, naipe: "copas", valor: 2,
    palavras: ["união", "parceria", "reciprocidade"],
    normal: "encontro, atração mútua e parceria equilibrada",
    invertida: "desencontro, desequilíbrio na troca ou afastamento",
    conselho: "encontre o outro no meio do caminho",
    temas: {
      amor: "atração recíproca e um vínculo de igual para igual",
      trabalho: "parceria ou sociedade que beneficia os dois lados",
      familia: "entendimento e reaproximação entre duas pessoas",
      dinheiro: "acordos justos e finanças combinadas a dois",
      saude: "apoio de alguém que faz bem ao corpo e à mente",
      amizades: "uma amizade próxima, com confiança e troca",
      espiritualidade: "união entre o que você sente e o que você pensa"
    }
  },
  {
    numero: "III", nome: "Três de Copas", simbolo: "🏆", tom: 1, naipe: "copas", valor: 3,
    palavras: ["amizade", "celebração", "alegria"],
    normal: "celebração, amizade e apoio de quem está por perto",
    invertida: "excessos, fofocas ou sensação de estar de fora",
    conselho: "junte as suas pessoas e comemore",
    temas: {
      amor: "momentos leves; o amor pode surgir entre amigos",
      trabalho: "colaboração, equipe unida e metas comemoradas",
      familia: "festas, reencontros e boas notícias",
      dinheiro: "dinheiro para comemorar; aproveite com medida",
      saude: "a alegria do convívio como remédio",
      amizades: "amizades que celebram e apoiam de verdade",
      espiritualidade: "força que nasce da comunidade e da partilha"
    }
  },
  {
    numero: "IV", nome: "Quatro de Copas", simbolo: "🏆", tom: 0, naipe: "copas", valor: 4,
    palavras: ["apatia", "contemplação", "reavaliação"],
    normal: "desinteresse, pausa emocional e reavaliação do que se deseja",
    invertida: "saída da apatia que ainda exige esforço, tédio ou oportunidade perdida",
    conselho: "levante os olhos; há uma oferta que você ainda não notou",
    temas: {
      amor: "tempo para entender o que sente antes de aceitar algo novo",
      trabalho: "reflexão sobre o que ainda faz sentido na carreira",
      familia: "necessidade de ficar um pouco na sua, com respeito",
      dinheiro: "avaliar uma proposta sem pressa e sem desprezo",
      saude: "recolhimento para recuperar o ânimo",
      amizades: "convites que merecem um segundo olhar",
      espiritualidade: "contemplação e silêncio para reencontrar o desejo"
    }
  },
  {
    numero: "V", nome: "Cinco de Copas", simbolo: "🏆", tom: -1, naipe: "copas", valor: 5,
    palavras: ["perda", "tristeza", "arrependimento"],
    normal: "luto, decepção e foco no que se perdeu",
    invertida: "aceitação, perdão e retomada depois de uma perda",
    conselho: "chore o que se foi, mas veja o que ainda está de pé",
    temas: {
      amor: "decepção ou saudade que dificulta ver novas chances",
      trabalho: "frustração com um resultado ou uma vaga perdida",
      familia: "mágoas antigas e ausência sentida em casa",
      dinheiro: "prejuízo ou arrependimento por uma decisão",
      saude: "abatimento emocional que pede acolhimento",
      amizades: "uma amizade que esfriou ou decepcionou",
      espiritualidade: "sensação de abandono e fé abalada"
    }
  },
  {
    numero: "VI", nome: "Seis de Copas", simbolo: "🏆", tom: 1, naipe: "copas", valor: 6,
    palavras: ["nostalgia", "memórias", "ternura"],
    normal: "lembranças felizes, reencontros e gestos de carinho",
    invertida: "apego ao passado, idealização ou dificuldade de crescer",
    conselho: "visite o passado com carinho, mas não more nele",
    temas: {
      amor: "reencontro com alguém do passado ou ternura de começo",
      trabalho: "contatos antigos que abrem portas",
      familia: "lembranças de infância, irmãos e aconchego",
      dinheiro: "ajuda ou presente vindo de alguém próximo",
      saude: "cuidar da criança interior faz bem",
      amizades: "amigos de longa data que reaparecem",
      espiritualidade: "retorno à simplicidade e à pureza do início"
    }
  },
  {
    numero: "VII", nome: "Sete de Copas", simbolo: "🏆", tom: 0, naipe: "copas", valor: 7,
    palavras: ["fantasia", "opções", "sonhos"],
    normal: "muitas possibilidades, imaginação fértil e desejos a separar da realidade",
    invertida: "ilusão, confusão entre opções ou fuga da realidade",
    conselho: "escolha um sonho só e coloque os pés no chão",
    temas: {
      amor: "vários interesses ou idealizações; veja a pessoa como ela é",
      trabalho: "muitas ideias na mesa; defina uma prioridade",
      familia: "sonhos diferentes para a família que pedem conversa",
      dinheiro: "propostas atraentes; confira se são reais",
      saude: "visualizar uma vida mais saudável e escolher por onde começar",
      amizades: "novas companhias; descubra com quem há afinidade real",
      espiritualidade: "visões e sonhos ricos em símbolos, que pedem discernimento"
    }
  },
  {
    numero: "VIII", nome: "Oito de Copas", simbolo: "🏆", tom: 0, naipe: "copas", valor: 8,
    palavras: ["partida", "busca", "desapego"],
    normal: "deixar para trás o que não preenche mais e buscar sentido",
    invertida: "medo de partir, indecisão ou retorno ao que já não serve",
    conselho: "siga em frente, mesmo que uma parte sua queira ficar",
    temas: {
      amor: "coragem para se afastar do que não satisfaz e buscar algo mais profundo",
      trabalho: "busca de um trabalho com mais sentido",
      familia: "distância saudável para encontrar o próprio caminho",
      dinheiro: "abrir mão de um ganho em troca de algo mais valioso",
      saude: "largar um hábito que já não faz bem",
      amizades: "afastamento natural de quem segue outro rumo",
      espiritualidade: "peregrinação interior em busca de sentido"
    }
  },
  {
    numero: "IX", nome: "Nove de Copas", simbolo: "🏆", tom: 1, naipe: "copas", valor: 9,
    palavras: ["satisfação", "desejo", "contentamento"],
    normal: "desejo realizado, prazer e contentamento",
    invertida: "insatisfação, excessos ou alegria só de fachada",
    conselho: "desfrute do que conquistou, sem culpa",
    temas: {
      amor: "um desejo do coração que se realiza",
      trabalho: "satisfação com os resultados e com o reconhecimento",
      familia: "contentamento em receber bem quem você ama",
      dinheiro: "conforto e uma vontade finalmente atendida",
      saude: "bem-estar e prazer com equilíbrio",
      amizades: "bons momentos à mesa, com hospitalidade",
      espiritualidade: "gratidão pelo que a vida oferece"
    }
  },
  {
    numero: "X", nome: "Dez de Copas", simbolo: "🏆", tom: 1, naipe: "copas", valor: 10,
    palavras: ["felicidade", "família", "realização"],
    normal: "felicidade compartilhada, harmonia e laços duradouros",
    invertida: "desarmonia em casa, expectativas frustradas ou valores diferentes",
    conselho: "cuide dos laços que fazem a sua vida valer",
    temas: {
      amor: "amor pleno, planos de vida e um futuro em comum",
      trabalho: "ambiente harmonioso e trabalho que respeita a vida pessoal",
      familia: "união, paz e alegria entre todos",
      dinheiro: "segurança para oferecer conforto a quem se ama",
      saude: "equilíbrio emocional sustentado por bons vínculos",
      amizades: "amigos que viraram família",
      espiritualidade: "sensação de bênção e de paz com a vida"
    }
  },
  {
    numero: "", nome: "Valete de Copas", simbolo: "🏆", tom: 1, naipe: "copas", valor: 11,
    palavras: ["ternura", "imaginação", "surpresa"],
    normal: "uma mensagem afetuosa, sensibilidade e imaginação",
    invertida: "imaturidade emocional, melindre ou criatividade travada",
    conselho: "leve a sua sensibilidade a sério, com um toque de brincadeira",
    temas: {
      amor: "uma declaração tímida ou um convite cheio de carinho",
      trabalho: "uma ideia criativa que merece ser ouvida",
      familia: "uma criança ou pessoa jovem traz doçura à casa",
      dinheiro: "uma surpresa agradável; ouça a intuição, mas confira os números",
      saude: "atenção ao que as emoções dizem ao corpo",
      amizades: "gestos delicados e uma amizade que começa",
      espiritualidade: "intuições, sonhos e encantamento com o simples"
    }
  },
  {
    numero: "", nome: "Cavaleiro de Copas", simbolo: "🏆", tom: 1, naipe: "copas", valor: 12,
    palavras: ["romance", "convite", "encanto"],
    normal: "uma proposta, romantismo e fidelidade ao coração",
    invertida: "promessas vazias, idealização ou mudanças de humor",
    conselho: "siga o coração, mas confirme as promessas com atos",
    temas: {
      amor: "romance, declaração ou convite especial",
      trabalho: "uma oferta atraente, ligada à criatividade ou ao cuidado",
      familia: "alguém chega propondo paz",
      dinheiro: "uma proposta agradável; leia os detalhes",
      saude: "cuidar de si com gentileza e prazer",
      amizades: "um amigo atencioso e um convite bem-vindo",
      espiritualidade: "busca do ideal e do amor como caminho"
    }
  },
  {
    numero: "", nome: "Rainha de Copas", simbolo: "🏆", tom: 1, naipe: "copas", valor: 13,
    palavras: ["empatia", "acolhimento", "sensibilidade"],
    normal: "compaixão, escuta e profundidade emocional",
    invertida: "carência, excesso de sensibilidade ou esquecer de si pelos outros",
    conselho: "acolha os outros sem se abandonar",
    temas: {
      amor: "ternura, escuta e intimidade verdadeira",
      trabalho: "talento para cuidar, aconselhar e criar",
      familia: "um colo seguro que acolhe todos",
      dinheiro: "decisões guiadas por cuidado; proteja também o que é seu",
      saude: "atenção à saúde emocional e ao descanso",
      amizades: "a pessoa a quem todos confiam segredos",
      espiritualidade: "intuição profunda e compaixão"
    }
  },
  {
    numero: "", nome: "Rei de Copas", simbolo: "🏆", tom: 1, naipe: "copas", valor: 14,
    palavras: ["maturidade", "calma", "diplomacia"],
    normal: "equilíbrio emocional, generosidade e serenidade",
    invertida: "frieza, manipulação emocional ou sentimentos engolidos",
    conselho: "sinta tudo, mas não deixe a maré decidir por você",
    temas: {
      amor: "um amor maduro, estável e compreensivo",
      trabalho: "diplomacia para liderar e resolver conflitos",
      familia: "alguém ponderado que acalma os ânimos",
      dinheiro: "decisões serenas, sem euforia nem pânico",
      saude: "equilíbrio emocional como base da saúde",
      amizades: "um conselheiro generoso em quem confiar",
      espiritualidade: "serenidade diante das ondas da vida"
    }
  },

  // ---------- Espadas ----------
  {
    numero: "I", nome: "Ás de Espadas", simbolo: "🗡️", tom: 1, naipe: "espadas", valor: 1,
    palavras: ["clareza", "verdade", "decisão"],
    normal: "clareza mental, verdade e uma decisão que corta a dúvida",
    invertida: "confusão, ideias distorcidas ou palavras que ferem",
    conselho: "diga a verdade com precisão e sem crueldade",
    temas: {
      amor: "uma conversa franca que esclarece os sentimentos",
      trabalho: "uma ideia brilhante, um contrato ou uma decisão clara",
      familia: "a verdade dita com respeito resolve um impasse",
      dinheiro: "visão nítida das contas e uma decisão racional",
      saude: "um diagnóstico claro e a mente mais leve",
      amizades: "franqueza que fortalece a confiança",
      espiritualidade: "um lampejo de compreensão que muda a visão"
    }
  },
  {
    numero: "II", nome: "Dois de Espadas", simbolo: "🗡️", tom: 0, naipe: "espadas", valor: 2,
    palavras: ["impasse", "dúvida", "trégua"],
    normal: "uma decisão adiada, equilíbrio frágil e olhos vendados",
    invertida: "impasse que se prolonga, excesso de informação ou fuga da escolha",
    conselho: "tire a venda; não escolher também é uma escolha",
    temas: {
      amor: "sentimentos em suspenso, à espera de uma conversa",
      trabalho: "duas opções equilibradas que pedem mais informação",
      familia: "neutralidade para não tomar partido em uma disputa",
      dinheiro: "pesar duas alternativas antes de comprometer o dinheiro",
      saude: "ouvir uma segunda opinião e respeitar o próprio tempo",
      amizades: "trégua entre duas pessoas queridas",
      espiritualidade: "silêncio interior antes de uma escolha"
    }
  },
  {
    numero: "III", nome: "Três de Espadas", simbolo: "🗡️", tom: -1, naipe: "espadas", valor: 3,
    palavras: ["mágoa", "dor", "separação"],
    normal: "coração ferido, palavras duras e uma verdade que dói",
    invertida: "cura de uma mágoa, perdão e dor que começa a passar",
    conselho: "deixe a dor falar; ela passa mais rápido quando tem nome",
    temas: {
      amor: "decepção, afastamento ou uma verdade difícil de ouvir",
      trabalho: "críticas duras ou um rompimento profissional",
      familia: "palavras que machucaram e ainda ecoam",
      dinheiro: "perda que mexe com as emoções; evite decidir com mágoa",
      saude: "tristeza que pesa no corpo; busque apoio",
      amizades: "traição de confiança ou um desentendimento sério",
      espiritualidade: "dor que obriga a rever aquilo em que se acredita"
    }
  },
  {
    numero: "IV", nome: "Quatro de Espadas", simbolo: "🗡️", tom: 0, naipe: "espadas", valor: 4,
    palavras: ["descanso", "recuperação", "silêncio"],
    normal: "repouso, trégua e recuperação das forças",
    invertida: "esgotamento, inquietação ou descanso adiado",
    conselho: "pare antes que o corpo pare por você",
    temas: {
      amor: "uma pausa para acalmar os ânimos e recuperar o carinho",
      trabalho: "férias, intervalo ou recuo estratégico",
      familia: "um tempo de sossego em casa",
      dinheiro: "manter tudo como está e adiar grandes movimentos",
      saude: "repouso e recuperação como prioridade",
      amizades: "tempo para si, com amigos que compreendem",
      espiritualidade: "retiro, meditação e silêncio"
    }
  },
  {
    numero: "V", nome: "Cinco de Espadas", simbolo: "🗡️", tom: -1, naipe: "espadas", valor: 5,
    palavras: ["desavença", "derrota", "orgulho"],
    normal: "vitória com gosto amargo, disputa desleal e orgulho ferido",
    invertida: "reconciliação, arrependimento e vontade de encerrar a disputa",
    conselho: "pergunte-se se ganhar a discussão vale o que ela custa",
    temas: {
      amor: "brigas em que ninguém sai ganhando",
      trabalho: "ambiente hostil, intrigas ou competição desleal",
      familia: "discussões que deixam rancor",
      dinheiro: "perda por um acordo injusto ou por teimosia",
      saude: "estresse causado por conflitos constantes",
      amizades: "deboche, humilhação ou amizade interesseira",
      espiritualidade: "ego que fala mais alto do que a consciência"
    }
  },
  {
    numero: "VI", nome: "Seis de Espadas", simbolo: "🗡️", tom: 0, naipe: "espadas", valor: 6,
    palavras: ["transição", "travessia", "alívio"],
    normal: "passagem para águas mais calmas e afastamento de um problema",
    invertida: "bagagem emocional, travessia adiada ou resistência em partir",
    conselho: "atravesse; o outro lado é mais calmo",
    temas: {
      amor: "saída de uma fase turbulenta rumo a mais serenidade",
      trabalho: "mudança de emprego, setor ou cidade",
      familia: "mudança de casa ou distância que traz paz",
      dinheiro: "saída gradual de um aperto",
      saude: "melhora progressiva depois de um período difícil",
      amizades: "amigos que ajudam na travessia",
      espiritualidade: "passagem para um novo estado de consciência"
    }
  },
  {
    numero: "VII", nome: "Sete de Espadas", simbolo: "🗡️", tom: -1, naipe: "espadas", valor: 7,
    palavras: ["estratégia", "segredo", "engano"],
    normal: "meias verdades, manobras escondidas e desconfiança",
    invertida: "confissão, verdade revelada e consciência que pesa",
    conselho: "jogue limpo e proteja as suas informações",
    temas: {
      amor: "omissões, mentiras ou alguém que evita se comprometer",
      trabalho: "bastidores, ideias copiadas ou atalhos arriscados",
      familia: "segredos que circulam sem que ninguém fale",
      dinheiro: "risco de golpe; leia tudo antes de assinar",
      saude: "esconder sintomas ou se enganar sobre hábitos",
      amizades: "alguém que diz uma coisa e faz outra",
      espiritualidade: "autoengano a ser olhado com honestidade"
    }
  },
  {
    numero: "VIII", nome: "Oito de Espadas", simbolo: "🗡️", tom: -1, naipe: "espadas", valor: 8,
    palavras: ["limitação", "bloqueio", "medo"],
    normal: "sensação de estar sem saída, criada em boa parte pela mente",
    invertida: "libertação, novas saídas e retomada do próprio poder",
    conselho: "afrouxe a primeira amarra; as outras são mais frouxas do que parecem",
    temas: {
      amor: "sentir-se sem voz ou sem saída na relação",
      trabalho: "sensação de estar em um beco e medo de se posicionar",
      familia: "expectativas dos outros que sufocam",
      dinheiro: "aperto que parece maior por falta de alternativas à vista",
      saude: "ansiedade e pensamentos que paralisam",
      amizades: "medo do julgamento que afasta das pessoas",
      espiritualidade: "crenças que limitam mais do que protegem"
    }
  },
  {
    numero: "IX", nome: "Nove de Espadas", simbolo: "🗡️", tom: -1, naipe: "espadas", valor: 9,
    palavras: ["angústia", "preocupação", "insônia"],
    normal: "preocupações que tiram o sono e pensamentos sombrios",
    invertida: "alívio, medo que diminui e pedido de ajuda",
    conselho: "acenda a luz; de madrugada tudo parece maior",
    temas: {
      amor: "medo de perder alguém e ciúme que rouba o sossego",
      trabalho: "preocupação constante com prazos e resultados",
      familia: "aflição por alguém querido",
      dinheiro: "angústia com dívidas ou com o futuro",
      saude: "insônia e ansiedade; procure ajuda se persistirem",
      amizades: "receio de incomodar que leva a sofrer em silêncio",
      espiritualidade: "noite escura da alma e culpa"
    }
  },
  {
    numero: "X", nome: "Dez de Espadas", simbolo: "🗡️", tom: -1, naipe: "espadas", valor: 10,
    palavras: ["encerramento", "esgotamento", "ruína"],
    normal: "um fim doloroso, o fundo do poço e o limite de uma situação",
    invertida: "recuperação, recomeço lento e o pior ficando para trás",
    conselho: "aceite que acabou; depois da noite mais escura vem o amanhecer",
    temas: {
      amor: "o término de uma relação ou de uma ilusão",
      trabalho: "demissão, fracasso de um projeto ou esgotamento",
      familia: "um rompimento difícil ou um peso que chegou ao limite",
      dinheiro: "perda pesada que obriga a recomeçar",
      saude: "exaustão total; o corpo pede cuidado imediato",
      amizades: "sentir-se apunhalado por alguém de confiança",
      espiritualidade: "a morte de uma crença antiga"
    }
  },
  {
    numero: "", nome: "Valete de Espadas", simbolo: "🗡️", tom: 0, naipe: "espadas", valor: 11,
    palavras: ["curiosidade", "vigilância", "ideias"],
    normal: "mente ágil, perguntas e atenção aos detalhes",
    invertida: "fofoca, palavras precipitadas ou cinismo",
    conselho: "pergunte antes de concluir",
    temas: {
      amor: "conversas estimulantes e curiosidade sobre o outro",
      trabalho: "aprendizado, pesquisa e atenção a informações novas",
      familia: "alguém jovem e questionador movimenta as conversas",
      dinheiro: "estudar o assunto antes de colocar dinheiro",
      saude: "buscar informação confiável sobre a própria saúde",
      amizades: "trocas inteligentes, com cuidado para não espalhar histórias",
      espiritualidade: "questionar crenças para compreender melhor"
    }
  },
  {
    numero: "", nome: "Cavaleiro de Espadas", simbolo: "🗡️", tom: 0, naipe: "espadas", valor: 12,
    palavras: ["pressa", "assertividade", "confronto"],
    normal: "avanço veloz, argumentos firmes e determinação",
    invertida: "agressividade, decisões atropeladas ou palavras impensadas",
    conselho: "avance com firmeza, mas meça as palavras",
    temas: {
      amor: "alguém direto, que vai atrás do que quer",
      trabalho: "iniciativa rápida e defesa vigorosa de uma ideia",
      familia: "alguém que fala sem rodeios e faz as coisas andarem",
      dinheiro: "decisões ágeis, que pedem uma segunda conferida",
      saude: "energia mental intensa; desacelere quando puder",
      amizades: "um amigo que compra a sua briga",
      espiritualidade: "busca impetuosa pela verdade"
    }
  },
  {
    numero: "", nome: "Rainha de Espadas", simbolo: "🗡️", tom: 0, naipe: "espadas", valor: 13,
    palavras: ["lucidez", "independência", "franqueza"],
    normal: "inteligência, independência e limites bem definidos",
    invertida: "frieza, amargura ou julgamento severo",
    conselho: "fale com clareza e mantenha o limite que você traçou",
    temas: {
      amor: "relação que valoriza sinceridade e espaço próprio",
      trabalho: "análise precisa, boa comunicação e autonomia",
      familia: "alguém experiente que diz o que precisa ser dito",
      dinheiro: "critério e independência nas decisões financeiras",
      saude: "olhar objetivo sobre o que faz bem ou mal",
      amizades: "poucas amizades, escolhidas com critério",
      espiritualidade: "sabedoria que nasceu da experiência"
    }
  },
  {
    numero: "", nome: "Rei de Espadas", simbolo: "🗡️", tom: 0, naipe: "espadas", valor: 14,
    palavras: ["razão", "ética", "autoridade"],
    normal: "julgamento justo, lógica e autoridade intelectual",
    invertida: "abuso de poder, rigidez ou frieza calculista",
    conselho: "decida pelos fatos e pelos princípios",
    temas: {
      amor: "diálogo racional e acordos claros a dois",
      trabalho: "liderança técnica, normas e decisões bem fundamentadas",
      familia: "uma autoridade que decide com imparcialidade",
      dinheiro: "orientação especializada e planejamento criterioso",
      saude: "disciplina e respeito às recomendações profissionais",
      amizades: "alguém que dá conselhos francos e imparciais",
      espiritualidade: "ética e coerência como prática diária"
    }
  },

  // ---------- Ouros ----------
  {
    numero: "I", nome: "Ás de Ouros", simbolo: "🪙", tom: 1, naipe: "ouros", valor: 1,
    palavras: ["oportunidade", "prosperidade", "semente"],
    normal: "uma oportunidade concreta, um começo próspero e bases firmes",
    invertida: "chance desperdiçada, planejamento fraco ou ganância",
    conselho: "plante agora e cuide todos os dias",
    temas: {
      amor: "um relacionamento com potencial para ser estável",
      trabalho: "emprego novo, promoção ou proposta concreta",
      familia: "um novo recurso ou projeto que beneficia a casa",
      dinheiro: "uma entrada de dinheiro ou um bom investimento inicial",
      saude: "bom momento para começar um hábito saudável",
      amizades: "uma amizade que traz oportunidades reais",
      espiritualidade: "perceber o sagrado nas coisas simples e materiais"
    }
  },
  {
    numero: "II", nome: "Dois de Ouros", simbolo: "🪙", tom: 0, naipe: "ouros", valor: 2,
    palavras: ["adaptação", "malabarismo", "flexibilidade"],
    normal: "equilíbrio entre várias demandas e jogo de cintura",
    invertida: "desorganização, sobrecarga ou prioridades confusas",
    conselho: "mantenha o ritmo, mas não tente segurar tudo",
    temas: {
      amor: "conciliar a relação com as outras demandas da vida",
      trabalho: "equilibrar tarefas e prazos com flexibilidade",
      familia: "dividir o tempo entre casa e compromissos",
      dinheiro: "entradas e saídas que pedem acompanhamento de perto",
      saude: "encaixar o cuidado consigo em uma rotina corrida",
      amizades: "encontrar tempo para todos, com bom humor",
      espiritualidade: "manter o centro no meio das mudanças"
    }
  },
  {
    numero: "III", nome: "Três de Ouros", simbolo: "🪙", tom: 1, naipe: "ouros", valor: 3,
    palavras: ["colaboração", "competência", "construção"],
    normal: "trabalho em equipe, habilidade reconhecida e construção sólida",
    invertida: "falta de cooperação, trabalho malfeito ou talento não valorizado",
    conselho: "junte o seu talento ao dos outros",
    temas: {
      amor: "casal que constrói junto, passo a passo",
      trabalho: "projeto em equipe e competência reconhecida",
      familia: "todos colaboram para um objetivo da casa",
      dinheiro: "ganho que vem do trabalho bem feito",
      saude: "bons resultados com apoio profissional",
      amizades: "amigos que se unem em torno de um projeto",
      espiritualidade: "servir a algo maior por meio do trabalho"
    }
  },
  {
    numero: "IV", nome: "Quatro de Ouros", simbolo: "🪙", tom: 0, naipe: "ouros", valor: 4,
    palavras: ["segurança", "controle", "conservação"],
    normal: "estabilidade, economia e cuidado com o que se tem",
    invertida: "avareza, apego ou medo de perder",
    conselho: "guarde o necessário, mas abra a mão para a vida circular",
    temas: {
      amor: "vontade de segurança; cuide sem controlar",
      trabalho: "posição estável, com pouca abertura para mudanças",
      familia: "proteção do patrimônio e das tradições da casa",
      dinheiro: "economia e reservas; guardar com propósito",
      saude: "hábitos estáveis; atenção à rigidez e à tensão",
      amizades: "lealdade a poucos e cuidado com quem entra no seu espaço",
      espiritualidade: "perceber a diferença entre ter e ser"
    }
  },
  {
    numero: "V", nome: "Cinco de Ouros", simbolo: "🪙", tom: -1, naipe: "ouros", valor: 5,
    palavras: ["escassez", "dificuldade", "desamparo"],
    normal: "aperto material, exclusão e sensação de falta",
    invertida: "recuperação, ajuda encontrada e fim de uma fase apertada",
    conselho: "peça ajuda; há uma porta iluminada bem perto",
    temas: {
      amor: "carência, distância ou dificuldades que testam o casal",
      trabalho: "desemprego, instabilidade ou falta de valorização",
      familia: "dificuldades que pesam em casa e pedem união",
      dinheiro: "aperto financeiro e contas acumuladas",
      saude: "saúde fragilizada; não deixe de buscar atendimento",
      amizades: "sentir-se de fora ou sem apoio",
      espiritualidade: "sensação de estar longe da fé"
    }
  },
  {
    numero: "VI", nome: "Seis de Ouros", simbolo: "🪙", tom: 1, naipe: "ouros", valor: 6,
    palavras: ["generosidade", "troca", "apoio"],
    normal: "dar e receber com justiça, ajuda e partilha",
    invertida: "ajuda com segundas intenções, dívidas ou troca desigual",
    conselho: "dê sem cobrar e receba sem se diminuir",
    temas: {
      amor: "generosidade e cuidado que circulam entre os dois",
      trabalho: "reconhecimento, bônus ou um mentor que ajuda",
      familia: "apoio material ou prático entre parentes",
      dinheiro: "auxílio, empréstimo justo ou pagamento devido",
      saude: "receber o cuidado certo na hora certa",
      amizades: "ajuda mútua e gestos generosos",
      espiritualidade: "caridade e gratidão como prática"
    }
  },
  {
    numero: "VII", nome: "Sete de Ouros", simbolo: "🪙", tom: 0, naipe: "ouros", valor: 7,
    palavras: ["paciência", "avaliação", "cultivo"],
    normal: "espera pela colheita e avaliação do esforço investido",
    invertida: "impaciência, esforço sem retorno ou desistência precoce",
    conselho: "dê tempo ao que plantou e ajuste o que for preciso",
    temas: {
      amor: "relação que cresce devagar e merece um balanço sincero",
      trabalho: "avaliação de resultados antes do próximo passo",
      familia: "cuidado de longo prazo que começa a dar sinais",
      dinheiro: "investimento que amadurece com o tempo",
      saude: "resultados graduais de hábitos mantidos",
      amizades: "vínculos cultivados com constância",
      espiritualidade: "confiança no tempo de cada coisa"
    }
  },
  {
    numero: "VIII", nome: "Oito de Ouros", simbolo: "🪙", tom: 1, naipe: "ouros", valor: 8,
    palavras: ["dedicação", "aprendizado", "aperfeiçoamento"],
    normal: "trabalho cuidadoso, prática e aperfeiçoamento constante",
    invertida: "perfeccionismo, tédio ou falta de capricho",
    conselho: "capriche no detalhe; a maestria vem da repetição",
    temas: {
      amor: "amor cuidado no dia a dia, com atenção aos detalhes",
      trabalho: "aprendizado, especialização e trabalho bem feito",
      familia: "dedicação às tarefas que sustentam a casa",
      dinheiro: "renda que cresce com esforço e qualificação",
      saude: "constância nos exercícios e nos cuidados",
      amizades: "amizade demonstrada em gestos práticos",
      espiritualidade: "a prática diária como caminho"
    }
  },
  {
    numero: "IX", nome: "Nove de Ouros", simbolo: "🪙", tom: 1, naipe: "ouros", valor: 9,
    palavras: ["autonomia", "conforto", "refinamento"],
    normal: "independência, conforto conquistado e prazer nas coisas boas",
    invertida: "dependência financeira, gastos por aparência ou solidão no conforto",
    conselho: "aprecie o que construiu com as próprias mãos",
    temas: {
      amor: "estar bem só e escolher alguém por vontade, não por necessidade",
      trabalho: "autonomia e frutos de um trabalho consistente",
      familia: "um lar confortável, cuidado com gosto",
      dinheiro: "segurança financeira e prazer em desfrutar dela",
      saude: "autocuidado, beleza e descanso",
      amizades: "companhias de qualidade, sem depender delas",
      espiritualidade: "contemplação da beleza e gratidão"
    }
  },
  {
    numero: "X", nome: "Dez de Ouros", simbolo: "🪙", tom: 1, naipe: "ouros", valor: 10,
    palavras: ["legado", "estabilidade", "herança"],
    normal: "riqueza duradoura, família e segurança de longo prazo",
    invertida: "conflitos por herança, instabilidade ou visão de curto prazo",
    conselho: "pense no que quer deixar, não só no que quer ter",
    temas: {
      amor: "compromisso duradouro e planos de construir patrimônio",
      trabalho: "carreira sólida ou empresa que atravessa gerações",
      familia: "tradição, apoio entre gerações e raízes firmes",
      dinheiro: "patrimônio, imóveis e estabilidade",
      saude: "bem-estar apoiado em uma vida estruturada",
      amizades: "amizades de muitos anos, que já são parte da família",
      espiritualidade: "honrar os ancestrais e aquilo que permanece"
    }
  },
  {
    numero: "", nome: "Valete de Ouros", simbolo: "🪙", tom: 1, naipe: "ouros", valor: 11,
    palavras: ["estudo", "dedicação", "oportunidade"],
    normal: "vontade de aprender, planos realistas e uma boa notícia material",
    invertida: "distração, falta de compromisso ou meta irreal",
    conselho: "trate o seu sonho como um projeto de estudo",
    temas: {
      amor: "interesse sincero, que se mostra em atitudes",
      trabalho: "estágio, curso ou uma proposta promissora",
      familia: "alguém jovem se dedica aos estudos e dá orgulho",
      dinheiro: "começo de uma poupança ou de uma fonte de renda",
      saude: "interesse em aprender a se cuidar melhor",
      amizades: "companhia para estudar e crescer",
      espiritualidade: "aprendizado paciente, um passo de cada vez"
    }
  },
  {
    numero: "", nome: "Cavaleiro de Ouros", simbolo: "🪙", tom: 0, naipe: "ouros", valor: 12,
    palavras: ["constância", "responsabilidade", "método"],
    normal: "trabalho firme, confiável e sem pressa",
    invertida: "estagnação, teimosia ou rotina que sufoca",
    conselho: "siga no seu passo; constância também é velocidade",
    temas: {
      amor: "alguém leal, que demonstra amor com presença",
      trabalho: "progresso lento e seguro, com reputação de confiança",
      familia: "alguém com quem sempre se pode contar",
      dinheiro: "crescimento conservador e metas cumpridas",
      saude: "rotina regular que traz resultado",
      amizades: "amizade fiel, discreta e duradoura",
      espiritualidade: "disciplina tranquila e respeito ao próprio ritmo"
    }
  },
  {
    numero: "", nome: "Rainha de Ouros", simbolo: "🪙", tom: 1, naipe: "ouros", valor: 13,
    palavras: ["sustento", "praticidade", "aconchego"],
    normal: "cuidado prático, abundância e pés no chão",
    invertida: "descuido consigo, preocupação excessiva ou desequilíbrio entre casa e trabalho",
    conselho: "cuide do corpo, da casa e do bolso com o mesmo carinho",
    temas: {
      amor: "carinho em forma de cuidado, comida e presença",
      trabalho: "competência prática e bom equilíbrio com a vida pessoal",
      familia: "um lar nutrido, organizado e acolhedor",
      dinheiro: "boa administração e fartura sem desperdício",
      saude: "alimentação, natureza e conforto fazem bem",
      amizades: "uma amizade maternal, que ajuda de verdade",
      espiritualidade: "conexão com a terra e com o corpo"
    }
  },
  {
    numero: "", nome: "Rei de Ouros", simbolo: "🪙", tom: 1, naipe: "ouros", valor: 14,
    palavras: ["prosperidade", "solidez", "generosidade"],
    normal: "sucesso material, segurança e boa administração",
    invertida: "materialismo, teimosia ou decisões guiadas só por dinheiro",
    conselho: "administre com firmeza e reparta com generosidade",
    temas: {
      amor: "segurança e lealdade em uma relação estável",
      trabalho: "sucesso nos negócios e liderança experiente",
      familia: "alguém que provê e protege com generosidade",
      dinheiro: "prosperidade e investimentos sólidos",
      saude: "vigor que vem de uma vida bem organizada",
      amizades: "alguém bem-sucedido, disposto a ajudar",
      espiritualidade: "gratidão pela abundância e responsabilidade ao usá-la"
    }
  }
];

const NAIPES = {
  paus: { nome: "Paus" },
  copas: { nome: "Copas" },
  espadas: { nome: "Espadas" },
  ouros: { nome: "Ouros" }
};

const ASSUNTOS = [
  { id: "amor", nome: "Amor", icone: "❤️" },
  { id: "trabalho", nome: "Trabalho", icone: "💼" },
  { id: "familia", nome: "Família", icone: "🏡" },
  { id: "dinheiro", nome: "Dinheiro", icone: "💰" },
  { id: "saude", nome: "Saúde", icone: "🌿" },
  { id: "amizades", nome: "Amizades", icone: "🤝" },
  { id: "espiritualidade", nome: "Espiritualidade", icone: "🔮" }
];

const POSICOES = [
  { nome: "Passado", descricao: "o que trouxe você até aqui" },
  { nome: "Presente", descricao: "a energia do momento" },
  { nome: "Futuro", descricao: "a tendência do que está por vir" }
];

// Imagens: baralho Rider-Waite-Smith (1909), domínio público, via Wikimedia Commons.
CARTAS.forEach((carta, i) => {
  carta.indice = i;
  carta.imagem = `imagens/${String(i).padStart(2, "0")}.jpg`;
});
