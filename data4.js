// FASE 2 · Semanas 19-24 (B2 → B2+)
window.WEEKS = window.WEEKS || [];
window.WEEKS.push(
{
  n: 19, emoji: "💰", theme: "Dinheiro, economia e consumo",
  goal: "Discutir finanças pessoais, economia e escolhas de consumo com vocabulário preciso.",
  grammar: {
    title: "Gerúndio vs infinitivo (verbo + -ing / to + verbo)",
    explain: "Alguns verbos pedem -ing (enjoy, avoid, consider, keep), outros pedem infinitivo (decide, afford, plan, hope). Alguns mudam de sentido: stop doing (parar) vs stop to do (parar para fazer); remember doing vs remember to do.",
    examples: ["I can't afford to buy a new laptop right now.", "She avoids spending money on things she doesn't need.", "I remember paying the bill, but I forgot to send the receipt."]
  },
  vocab: {
    "Finanças pessoais": "income=renda|expenses=despesas|savings=economias|budget=orçamento|debt=dívida|loan=empréstimo|interest rate=taxa de juros|credit score=pontuação de crédito|rent=aluguel|mortgage=financiamento imobiliário|bill=conta|emergency fund=reserva de emergência",
    "Economia": "inflation=inflação|recession=recessão|growth=crescimento|unemployment=desemprego|GDP=PIB|tax=imposto|exchange rate=taxa de câmbio|supply and demand=oferta e demanda|market=mercado|economy=economia|wage=salário (por hora)|cost of living=custo de vida",
    "Negócios e mercado": "startup=startup|revenue=receita|profit=lucro|loss=prejuízo|customer=cliente|competitor=concorrente|market share=participação de mercado|brand=marca|price tag=etiqueta de preço|invoice=fatura|subscription=assinatura|retail=varejo",
    "Consumo consciente": "second-hand=de segunda mão|overspend=gastar demais|impulse buy=compra por impulso|minimalism=minimalismo|sustainable=sustentável|fast fashion=moda rápida|durable=durável|repair=consertar|donate=doar|waste=desperdício|bargain=pechincha|worth the money=vale o dinheiro",
    "Investimento": "invest=investir|stock=ação|bond=título|fund=fundo|dividend=dividendo|portfolio=carteira|risk=risco|return=retorno|diversify=diversificar|long-term=longo prazo|volatile=volátil|retirement=aposentadoria",
    "Verbos + -ing / to": "enjoy -ing=gostar de|avoid -ing=evitar|consider -ing=considerar|keep -ing=continuar|can't help -ing=não conseguir evitar|decide to=decidir|afford to=ter condições de|plan to=planejar|hope to=esperar|refuse to=recusar|manage to=conseguir|agree to=concordar em"
  },
  resources: [
    {name: "Planet Money / The Indicator", type: "Podcast", note: "Economia em linguagem natural.", q: "Planet Money The Indicator podcast", kind: "web"},
    {name: "Investopedia", type: "Texto", note: "Glossário e artigos de finanças.", q: "Investopedia basics", kind: "web"},
    {name: "How I Built This", type: "Podcast", note: "Histórias de fundadores.", q: "How I Built This podcast", kind: "web"},
    {name: "Wendover Productions", type: "Vídeo", note: "Economia e logística explicadas.", q: "Wendover Productions economics", kind: "yt"},
    {name: "The Economist (Espresso)", type: "Texto", note: "Resumos curtos, vocabulário de alto nível.", q: "The Economist Espresso", kind: "web"}
  ],
  days: [
    ["Minere frases sobre dinheiro e decisões (can't afford to, avoid spending) de um podcast.", "Planet Money", "Planet Money podcast", "web"],
    ["Shadowing de 60 s de um fundador contando sua história de negócio.", "How I Built This", "How I Built This podcast clip", "yt"],
    ["Leia um artigo da Investopedia ou The Economist e sublinhe 5 termos financeiros.", "Investopedia", "Investopedia basics", "web"],
    ["Roleplay: consultoria financeira. Você explica sua rotina de gastos e metas a um planejador.", "IA por voz", "", "tool"],
    ["Reassista um vídeo de economia, pause e explique o conceito com um exemplo seu.", "Wendover", "Wendover Productions", "yt"],
    ["Escreva 150 palavras sobre como você gerencia seu dinheiro (verbo + -ing/to). A IA corrige.", "IA (correção)", "", "tool"],
    ["Grave 2 min: 'My biggest money lesson'. Compare com a semana 16.", "Gravador do celular", "", "tool"]
  ]
},
{
  n: 20, emoji: "🎭", theme: "Cultura, small talk e expressões idiomáticas",
  goal: "Conversar de forma natural e entender piadas, idioms e phrasal verbs.",
  grammar: {
    title: "Phrasal verbs e idioms comuns",
    explain: "Phrasal verbs combinam verbo + partícula e mudam de sentido: pick up, look into, put up with. Alguns são separáveis (turn the light off / turn off the light) e outros não (look after the kids). Aprenda em frases completas, nunca soltos.",
    examples: ["I can't put up with this noise anymore.", "Let's catch up over coffee.", "It's not rocket science; you'll pick it up in no time."]
  },
  vocab: {
    "Small talk": "How have you been?=como você tem estado?|What do you do for fun?=o que faz por diversão?|Long time no see.=há quanto tempo.|What brings you here?=o que o traz aqui?|That's interesting.=que interessante.|Funny you should say that.=engraçado você dizer isso.|Speaking of...=falando em...|Anyway,=de qualquer forma,|I should get going.=preciso ir.|It was great seeing you.=foi ótimo te ver.|Let's do this again.=vamos repetir.|Catch you later.=até mais.",
    "Phrasal verbs": "figure out=descobrir|work out=resolver / malhar|find out=descobrir|give up=desistir|put up with=aturar|run out of=ficar sem|look forward to=aguardar ansiosamente|turn down=recusar|bring up=mencionar|call off=cancelar|show up=aparecer|end up=acabar",
    "Idioms": "piece of cake=moleza|break the ice=quebrar o gelo|hit the books=estudar|under the weather=indisposto|once in a blue moon=raramente|the ball is in your court=a decisão é sua|spill the beans=revelar o segredo|cost an arm and a leg=custar os olhos da cara|call it a day=encerrar o dia|bite the bullet=encarar o desafio|beat around the bush=enrolar|on the same page=na mesma sintonia",
    "Humor e sarcasmo": "joke=piada|pun=trocadilho|sarcastic=sarcástico|witty=espirituoso|kidding=brincando|dry humor=humor seco|punchline=final da piada|banter=brincadeira|roast=zoar|tongue-in-cheek=irônico|awkward=constrangedor|cringe=vergonha alheia",
    "Cultura e hábitos": "tradition=tradição|custom=costume|etiquette=etiqueta|stereotype=estereótipo|fit in=se encaixar|culture shock=choque cultural|homesick=com saudade de casa|expat=expatriado|local=local|heritage=herança|lifestyle=estilo de vida|small town=cidade pequena",
    "Emoções complexas": "mixed feelings=sentimentos conflitantes|bittersweet=agridoce|relieved=aliviado|embarrassed=envergonhado|disappointed=decepcionado|grateful=grato|jealous=com ciúmes|overwhelmed=sobrecarregado|nostalgic=nostálgico|thrilled=empolgado|uneasy=inquieto|fed up=de saco cheio"
  },
  resources: [
    {name: "Conan O'Brien Needs a Friend", type: "Podcast", note: "Humor e conversa informal (nível alto).", q: "Conan O'Brien Needs a Friend", kind: "web"},
    {name: "BBC – The English We Speak", type: "Podcast", note: "Expressões idiomáticas curtas.", q: "BBC The English We Speak", kind: "web"},
    {name: "The Office / Friends (com legenda em inglês)", type: "Série", note: "Diálogos informais para mining.", q: "The Office best scenes", kind: "yt"},
    {name: "Hidden Brain", type: "Podcast", note: "Psicologia e comportamento.", q: "Hidden Brain podcast", kind: "web"},
    {name: "Easy English – culture", type: "Vídeo", note: "Entrevistas sobre cultura e hábitos.", q: "Easy English culture", kind: "yt"}
  ],
  days: [
    ["Minere phrasal verbs e idioms em contexto de uma série ou podcast informal.", "The Office / Friends", "The Office best scenes", "yt"],
    ["Shadowing de 45 s de um diálogo de série. Imite a entonação e o humor.", "Série em inglês", "Friends best scenes", "yt"],
    ["Leia um artigo sobre expressões idiomáticas e sublinhe 5 que você usaria.", "Texto (busca)", "common English idioms examples", "web"],
    ["Roleplay: small talk em um evento de networking. Use 3 idioms e 3 phrasal verbs.", "IA por voz", "", "tool"],
    ["Reassista uma cena, pause e responda como você reagiria. Pratique humor e sarcasmo.", "Série em inglês", "The Office best scenes", "yt"],
    ["Escreva um diálogo de 150 palavras entre amigos usando idioms. A IA corrige.", "IA (correção)", "", "tool"],
    ["Grave 2 min contando uma história engraçada. Compare com a semana 17.", "Gravador do celular", "", "tool"]
  ]
},
{
  n: 21, emoji: "🚀", theme: "Inovação, startups e apresentações",
  goal: "Estruturar e fazer uma apresentação de 3 minutos com clareza e ênfase.",
  grammar: {
    title: "Ênfase: cleft sentences (what / it is... that) e inversão",
    explain: "Cleft sentences destacam informação: What we need is more time. It was the battery that failed. Inversão após advérbios negativos: Never have I seen such a clear result. Úteis em apresentações para marcar o ponto principal.",
    examples: ["What makes this product different is its price.", "It's the design that sets us apart.", "Not only is it cheaper, but it's also more durable."]
  },
  vocab: {
    "Startups": "founder=fundador|pitch=apresentação para investidores|seed funding=capital semente|investor=investidor|prototype=protótipo|MVP=produto mínimo viável|scale up=escalar|pivot=mudar de rumo|valuation=avaliação|traction=tração|launch=lançar|competitive edge=vantagem competitiva",
    "Estrutura da apresentação": "outline=roteiro|introduction=introdução|main point=ponto principal|transition=transição|conclusion=conclusão|take-away=lição principal|overview=visão geral|agenda=pauta|walk you through=guiar você por|move on to=passar para|to sum up=resumindo|that brings me to=isso me leva a",
    "Slides e dados": "slide=slide|chart=gráfico|graph=gráfico de linhas|bar chart=gráfico de barras|axis=eixo|trend=tendência|peak=pico|drop=queda|steady=estável|sharp rise=forte alta|highlight=destacar|visual=recurso visual",
    "Perguntas e respostas": "Any questions?=alguma pergunta?|Good question.=boa pergunta.|Let me clarify.=deixe-me esclarecer.|I'll get back to you.=retorno a você.|Could you elaborate?=poderia detalhar?|That's outside my scope.=isso foge do meu escopo.|If I understand correctly,=se entendi bem,|To be more precise,=sendo mais preciso,|Let me rephrase.=deixe-me reformular.|I take your point.=entendo seu argumento.|Fair enough.=justo.|Thanks for asking.=obrigado por perguntar.",
    "Persuasão": "convince=convencer|persuade=persuadir|benefit=benefício|value proposition=proposta de valor|solve=resolver|pain point=ponto de dor|proven=comprovado|reliable=confiável|innovative=inovador|game-changing=revolucionário|impact=impacto|compelling=convincente",
    "Ênfase": "what matters is=o que importa é|the key point is=o ponto-chave é|above all=acima de tudo|in particular=em particular|especially=especialmente|indeed=de fato|clearly=claramente|without a doubt=sem dúvida|more importantly=mais importante|not only... but also=não só... mas também|it's worth noting=vale notar|let me stress=deixe-me enfatizar"
  },
  resources: [
    {name: "TED Talks", type: "Vídeo", note: "Estruturas de apresentação para imitar.", q: "TED Talk innovation", kind: "web"},
    {name: "Y Combinator", type: "Vídeo", note: "Conselhos de startups em inglês claro.", q: "Y Combinator startup advice", kind: "yt"},
    {name: "How I Built This", type: "Podcast", note: "Histórias de fundadores.", q: "How I Built This podcast", kind: "web"},
    {name: "Harvard Business Review", type: "Texto", note: "Artigos sobre inovação e liderança.", q: "Harvard Business Review innovation", kind: "web"},
    {name: "Presentation Zen / Simon Sinek (clipes)", type: "Vídeo", note: "Comunicação e persuasão.", q: "Simon Sinek start with why TED", kind: "yt"}
  ],
  days: [
    ["Minere frases de abertura, transição e conclusão de uma apresentação.", "TED Talks", "TED Talk innovation", "web"],
    ["Shadowing de 60 s da introdução de um TED Talk. Imite pausas e ênfase.", "TED Talks", "TED Talk best opening", "yt"],
    ["Leia um artigo de inovação e identifique tese, evidências e conclusão.", "Harvard Business Review", "Harvard Business Review innovation", "web"],
    ["Roleplay: você faz um pitch de 2 min de uma ideia e a IA faz perguntas difíceis.", "IA por voz", "", "tool"],
    ["Reassista um TED Talk, pause e reformule cada ponto principal com suas palavras.", "TED Talks", "TED Talk innovation", "yt"],
    ["Escreva o roteiro de uma apresentação de 3 minutos (180 palavras). A IA corrige.", "IA (correção)", "", "tool"],
    ["Grave sua apresentação de 3 min. Compare com a semana 18 e anote 2 melhorias.", "Gravador do celular", "", "tool"]
  ]
},
{
  n: 22, emoji: "🌱", theme: "Sustentabilidade e materiais avançados",
  goal: "Ler e discutir textos sobre sustentabilidade e materiais com estilo acadêmico.",
  grammar: {
    title: "Nominalização e estilo acadêmico",
    explain: "A nominalização transforma verbos e adjetivos em substantivos: increase → an increase in; improve → an improvement in; durable → durability. Dá tom formal e é comum em artigos científicos: 'The development of recyclable polymers has reduced waste'.",
    examples: ["The reduction of emissions requires new materials.", "An increase in efficiency was observed.", "The recyclability of the material is a key factor."]
  },
  vocab: {
    "Clima e ambiente": "climate change=mudança climática|global warming=aquecimento global|greenhouse gas=gás de efeito estufa|emissions=emissões|carbon neutral=neutro em carbono|ecosystem=ecossistema|biodiversity=biodiversidade|pollution=poluição|deforestation=desmatamento|drought=seca|sea level=nível do mar|renewable=renovável",
    "Energia": "solar power=energia solar|wind turbine=turbina eólica|hydrogen=hidrogênio|fuel cell=célula a combustível|grid=rede elétrica|storage=armazenamento|fossil fuels=combustíveis fósseis|efficiency=eficiência|electric vehicle=veículo elétrico|nuclear=nuclear|battery=bateria|photovoltaic=fotovoltaico",
    "Materiais sustentáveis": "biodegradable=biodegradável|bioplastic=bioplástico|recyclable=reciclável|compostable=compostável|lightweight alloy=liga leve|bamboo=bambu|hemp=cânhamo|low-carbon cement=cimento de baixo carbono|bio-based=de base biológica|green chemistry=química verde|non-toxic=não tóxico|renewable feedstock=matéria-prima renovável",
    "Economia circular": "circular economy=economia circular|recycling=reciclagem|reuse=reuso|landfill=aterro|life cycle assessment=análise de ciclo de vida|upcycle=reaproveitar|waste stream=fluxo de resíduos|closed loop=ciclo fechado|end of life=fim de vida|repairability=reparabilidade|take-back=recolhimento|resource=recurso",
    "Escrita acadêmica": "furthermore=além disso|nevertheless=no entanto|consequently=consequentemente|thus=portanto|whereas=ao passo que|in terms of=em termos de|with regard to=com relação a|it can be argued that=pode-se argumentar que|evidence suggests=evidências sugerem|this study aims to=este estudo busca|the results indicate=os resultados indicam|a growing body of=um crescente corpo de",
    "Nominalizações": "increase → an increase in=aumento de|improve → improvement in=melhoria em|reduce → reduction of=redução de|develop → development of=desenvolvimento de|durable → durability=durabilidade|efficient → efficiency=eficiência|recycle → recyclability=reciclabilidade|resist → resistance to=resistência a|fail → failure of=falha de|degrade → degradation=degradação|apply → application of=aplicação de|measure → measurement of=medição de"
  },
  resources: [
    {name: "Our World in Data", type: "Texto", note: "Dados e gráficos sobre clima e energia.", q: "Our World in Data climate", kind: "web"},
    {name: "Kurzgesagt", type: "Vídeo", note: "Clima e ciência explicados.", q: "Kurzgesagt climate", kind: "yt"},
    {name: "Materials Today / Nature Sustainability", type: "Texto", note: "Abstracts de pesquisa em materiais.", q: "Nature Sustainability materials abstract", kind: "web"},
    {name: "Real Engineering", type: "Vídeo", note: "Engenharia e materiais.", q: "Real Engineering battery materials", kind: "yt"},
    {name: "Science Friday", type: "Podcast", note: "Ciência conversada com especialistas.", q: "Science Friday podcast", kind: "web"}
  ],
  days: [
    ["Minere frases com nominalização e linguagem acadêmica de um abstract ou vídeo.", "Nature Sustainability", "Nature Sustainability materials abstract", "web"],
    ["Shadowing de 60 s de um especialista explicando um desafio ambiental.", "Kurzgesagt", "Kurzgesagt climate", "yt"],
    ["Leia um abstract sobre materiais sustentáveis e resuma em 3 frases com nominalizações.", "Google Scholar", "Google Scholar sustainable materials abstract", "web"],
    ["Roleplay: debate sobre se bioplásticos são solução real. Defenda com dados.", "IA por voz", "", "tool"],
    ["Reassista um vídeo científico, pause e reescreva a explicação em estilo formal, falando em voz alta.", "Kurzgesagt / Real Engineering", "Real Engineering", "yt"],
    ["Escreva um parágrafo acadêmico de 150 palavras sobre um material sustentável. A IA corrige.", "IA (correção)", "", "tool"],
    ["Grave 2 min resumindo o artigo da semana. Compare com a semana 11.", "Gravador do celular", "", "tool"]
  ]
},
{
  n: 23, emoji: "🤝", theme: "Negociação e reuniões avançadas",
  goal: "Negociar, discordar com diplomacia e conduzir reuniões em inglês.",
  grammar: {
    title: "Future Continuous e Future Perfect; linguagem de negociação",
    explain: "Future Continuous (will be doing): ação em andamento num momento futuro — This time next week I'll be presenting. Future Perfect (will have done): concluída até um ponto futuro — By Friday, we'll have finished. Negociação: Would you be willing to...? If you could..., we would...",
    examples: ["By the end of the month, we will have launched the new feature.", "At 3 p.m., I'll be meeting with the client.", "If you could extend the deadline, we would deliver a better product."]
  },
  vocab: {
    "Negociação": "negotiate=negociar|offer=oferta|counteroffer=contraproposta|deal=acordo|terms=termos|compromise=concessão|bargain=barganhar|bottom line=limite mínimo|win-win=ganha-ganha|leverage=poder de barganha|concede=ceder|settle=fechar acordo",
    "Reuniões": "chair=presidir|take notes=anotar|raise a point=levantar um ponto|table a topic=deixar um tema para depois|circle back=retomar|loop in=incluir|offline=fora da reunião|action items=itens de ação|alignment=alinhamento|buy-in=adesão|touch base=alinhar|wrap up=encerrar",
    "Conflito e diplomacia": "disagree=discordar|misunderstanding=mal-entendido|tension=tensão|resolve=resolver|mediate=mediar|common ground=ponto em comum|see eye to eye=concordar|tactful=diplomático|blunt=direto demais|push back=resistir|defuse=desarmar|clear the air=esclarecer as coisas",
    "Prazos e planejamento": "by then=até lá|by the end of=até o fim de|in the coming weeks=nas próximas semanas|ahead of schedule=adiantado|behind schedule=atrasado|extension=prorrogação|contingency=contingência|dependency=dependência|critical path=caminho crítico|buffer=folga|slip=atrasar|on the horizon=no horizonte",
    "Liderança": "delegate=delegar|empower=capacitar|motivate=motivar|mentor=mentorear|accountable=responsável|ownership=responsabilidade|vision=visão|priorities=prioridades|trust=confiança|transparent=transparente|lead by example=liderar pelo exemplo|initiative=iniciativa",
    "Frases diplomáticas": "I see where you're coming from, but...=entendo seu ponto, mas...|With all due respect,=com todo o respeito,|Would you be open to...?=você estaria aberto a...?|I was wondering if...=eu estava pensando se...|Let's find a middle ground.=vamos achar um meio-termo.|Perhaps we could...=talvez pudéssemos...|I'm afraid that won't work.=receio que não funcione.|Could we revisit this?=podemos rever isso?|That's a valid concern.=é uma preocupação válida.|Let me propose...=deixe-me propor...|We're not quite there yet.=ainda não chegamos lá.|I'd like to suggest...=gostaria de sugerir..."
  },
  resources: [
    {name: "Never Split the Difference (Chris Voss) – clipes", type: "Vídeo", note: "Táticas de negociação com falas reais.", q: "Chris Voss negotiation tactics", kind: "yt"},
    {name: "HBR – Negotiation", type: "Texto", note: "Artigos sobre negociação.", q: "Harvard Business Review negotiation", kind: "web"},
    {name: "English with Lucy – Business English", type: "Vídeo", note: "Frases de reunião e negociação.", q: "English with Lucy negotiation phrases", kind: "yt"},
    {name: "Masters of Scale", type: "Podcast", note: "Liderança e crescimento.", q: "Masters of Scale podcast", kind: "web"},
    {name: "WorkLife with Adam Grant", type: "Podcast", note: "Cultura e comportamento no trabalho.", q: "WorkLife Adam Grant", kind: "web"}
  ],
  days: [
    ["Minere frases diplomáticas e de negociação de um vídeo ou podcast.", "Chris Voss / Lucy", "Chris Voss negotiation tactics", "yt"],
    ["Shadowing de 60 s de uma negociação ou reunião simulada.", "Chris Voss", "Chris Voss negotiation", "yt"],
    ["Leia um artigo sobre negociação ou liderança e sublinhe 5 frases diplomáticas.", "HBR", "Harvard Business Review negotiation", "web"],
    ["Roleplay: você negocia prazo e escopo de um projeto com um cliente exigente.", "IA por voz", "", "tool"],
    ["Reassista um vídeo de negociação, pause e responda como você faria com tato.", "YouTube", "negotiation tips English", "yt"],
    ["Escreva um e-mail diplomático de 150 palavras recusando parte de um pedido. A IA corrige.", "IA (correção)", "", "tool"],
    ["Grave 2 min: 'How I handle disagreement'. Compare com a semana 7.", "Gravador do celular", "", "tool"]
  ]
},
{
  n: 24, emoji: "📖", theme: "Storytelling e revisão da Fase 2",
  goal: "Contar histórias envolventes e fechar a Fase 2 medindo seu progresso.",
  grammar: {
    title: "Past Perfect e tempos narrativos",
    explain: "Past Perfect (had + particípio) marca o que aconteceu antes de outro momento passado: When I arrived, the show had already started. Em histórias combine Past Simple (eventos), Past Continuous (cenário) e Past Perfect (antecedentes).",
    examples: ["By the time we got there, they had closed the doors.", "I was walking home when I realized I had left my keys inside.", "She had never seen the sea until that day."]
  },
  vocab: {
    "Narração": "once upon a time=era uma vez|it all started when=tudo começou quando|at first=no início|suddenly=de repente|out of nowhere=do nada|little did I know=eu nem imaginava|in the end=no final|the next thing I knew=quando percebi|long story short=resumindo|to make matters worse=para piorar|as it turned out=no fim das contas|that was when=foi aí que",
    "Humor e tom": "hilarious=hilário|ridiculous=ridículo|absurd=absurdo|embarrassing=constrangedor|awkward=desconfortável|unexpected=inesperado|ironic=irônico|dramatic=dramático|suspense=suspense|cliffhanger=gancho de final|punchline=desfecho|comic relief=alívio cômico",
    "Emoções na história": "terrified=aterrorizado|astonished=perplexo|furious=furioso|overjoyed=muito feliz|heartbroken=de coração partido|anxious=ansioso|relieved=aliviado|curious=curioso|stunned=atônito|ashamed=envergonhado|proud=orgulhoso|speechless=sem palavras",
    "Linguagem figurada": "metaphor=metáfora|simile=símile|as light as a feather=leve como uma pluma|a roller coaster=uma montanha-russa|a blessing in disguise=um mal que vem para o bem|the tip of the iceberg=a ponta do iceberg|a double-edged sword=faca de dois gumes|on cloud nine=nas nuvens|a blur=um borrão|a heavy heart=coração pesado|break the news=dar a notícia|against all odds=contra todas as probabilidades",
    "Colocações úteis": "make a decision=tomar uma decisão|take a chance=arriscar|reach a conclusion=chegar a uma conclusão|pay attention=prestar atenção|draw a conclusion=tirar uma conclusão|run a risk=correr risco|keep a promise=cumprir uma promessa|raise awareness=conscientizar|lose track of time=perder a noção do tempo|catch someone's eye=chamar atenção|make progress=progredir|set a goal=definir uma meta",
    "Metas e reflexão": "milestone=marco|progress=progresso|setback=revés|challenge=desafio|strength=ponto forte|weakness=ponto fraco|improve=melhorar|goal=meta|next step=próximo passo|keep going=continuar|reflect on=refletir sobre|look back on=olhar para trás"
  },
  resources: [
    {name: "The Moth", type: "Podcast", note: "Histórias reais contadas ao vivo.", q: "The Moth podcast story", kind: "web"},
    {name: "This American Life", type: "Podcast", note: "Narrativas jornalísticas.", q: "This American Life podcast", kind: "web"},
    {name: "Radiolab", type: "Podcast", note: "Ciência e histórias envolventes.", q: "Radiolab podcast", kind: "web"},
    {name: "TED – personal stories", type: "Vídeo", note: "Histórias pessoais bem estruturadas.", q: "TED Talk personal story", kind: "yt"},
    {name: "Seu caderno de gravações", type: "Revisão", note: "Compare as gravações da semana 12 e desta semana.", q: "", kind: "tool"}
  ],
  days: [
    ["Minere frases de narração e de reviravolta de uma história do The Moth.", "The Moth", "The Moth podcast story", "web"],
    ["Shadowing de 60 s de um contador de histórias. Imite pausas, ritmo e emoção.", "The Moth / TED", "The Moth storytelling video", "yt"],
    ["Leia uma narrativa curta (ou transcrição) e identifique os tempos verbais usados.", "This American Life", "This American Life transcript", "web"],
    ["Roleplay: você conta uma história pessoal a um amigo, que reage e faz perguntas.", "IA por voz", "", "tool"],
    ["Reassista uma história, pause e continue a narração com suas palavras antes de ouvir.", "TED / The Moth", "TED Talk personal story", "yt"],
    ["Escreva uma história de 200 palavras com past perfect e suspense. A IA corrige.", "IA (correção)", "", "tool"],
    ["TESTE FINAL: grave 3 min contando uma história. Compare com a semana 12 e defina metas da Fase 3.", "Gravador do celular", "", "tool"]
  ]
}
);
