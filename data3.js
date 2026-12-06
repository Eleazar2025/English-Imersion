// FASE 2 · Semanas 13-18 (B2 → B2+)
window.WEEKS = window.WEEKS || [];
window.WEEKS.push(
{
  n: 13, emoji: "📰", theme: "Notícias e mídia",
  goal: "Entender notícias em inglês e relatar o que ouviu ou leu com precisão.",
  grammar: {
    title: "Discurso indireto (reported speech) e verbos de relato",
    explain: "Ao relatar, o tempo verbal costuma recuar (backshift): 'I am tired' → She said she was tired. Verbos de relato dão nuance: claim, admit, suggest, warn, deny, point out. Pronomes e expressões de tempo mudam (now → then, tomorrow → the next day).",
    examples: ["The minister claimed that the budget had been approved.", "She warned us not to share the link.", "He denied having seen the document."]
  },
  vocab: {
    "Notícias e jornalismo": "headline=manchete|breaking news=notícia de última hora|reporter=repórter|source=fonte|article=artigo|editorial=editorial|press release=comunicado de imprensa|coverage=cobertura|broadcast=transmitir|journalist=jornalista|outlet=veículo de mídia|front page=primeira página",
    "Sociedade": "community=comunidade|policy=política pública|law=lei|election=eleição|vote=votar|citizen=cidadão|protest=protesto|government=governo|public opinion=opinião pública|rights=direitos|reform=reforma|debate=debate",
    "Mídia e redes": "fake news=notícia falsa|fact-check=checar fatos|misleading=enganoso|bias=viés|clickbait=caça-clique|go viral=viralizar|trending topic=assunto em alta|subscribe=assinar|paywall=acesso pago|reliable=confiável|credible=crível|rumor=boato",
    "Verbos de relato": "claim=afirmar|admit=admitir|deny=negar|suggest=sugerir|warn=alertar|point out=ressaltar|insist=insistir|announce=anunciar|reveal=revelar|confirm=confirmar|object=objetar|promise=prometer",
    "Linguagem de notícia": "according to=de acordo com|allegedly=supostamente|reportedly=segundo relatos|it is believed that=acredita-se que|sources say=fontes dizem|on the record=oficialmente|off the record=em off|in the wake of=na sequência de|amid=em meio a|sparked=desencadeou|unveil=revelar|fall short of=ficar aquém de",
    "Dados e estatísticas": "percent=por cento|rate=taxa|increase=aumento|decrease=queda|average=média|majority=maioria|minority=minoria|survey=pesquisa|statistics=estatísticas|trend=tendência|figure=número|margin of error=margem de erro"
  },
  resources: [
    {name: "BBC News / BBC Learning English News", type: "Texto/Vídeo", note: "Notícias com vocabulário claro.", q: "BBC Learning English news review", kind: "yt"},
    {name: "NPR – Up First", type: "Podcast", note: "Resumo diário de 10 min.", q: "NPR Up First podcast", kind: "web"},
    {name: "The Daily (NYT)", type: "Podcast", note: "Histórias em profundidade, fala natural.", q: "The Daily New York Times podcast", kind: "web"},
    {name: "Vox", type: "Vídeo", note: "Explicadores de notícias com visuais.", q: "Vox explained", kind: "yt"},
    {name: "Reuters / AP News", type: "Texto", note: "Notícias diretas, bom para leitura rápida.", q: "AP News", kind: "web"}
  ],
  days: [
    ["Minere frases de relato (claimed that, pointed out that) de uma notícia em vídeo ou podcast.", "BBC / NPR", "NPR Up First podcast", "web"],
    ["Shadowing de 60 s de um âncora lendo uma notícia. Foque no ritmo e na clareza.", "BBC News", "BBC News bulletin", "yt"],
    ["Leia uma notícia de tecnologia ou ciência (AP/Reuters) e sublinhe os verbos de relato.", "AP News", "AP News technology", "web"],
    ["Roleplay: você relata a um amigo a notícia que leu hoje e ele questiona a fonte.", "IA por voz", "", "tool"],
    ["Reassista um explicador da Vox, pause e relate o que foi dito usando reported speech.", "Vox", "Vox explained", "yt"],
    ["Escreva um resumo de 150 palavras de uma notícia usando discurso indireto. A IA corrige.", "IA (correção)", "", "tool"],
    ["Grave 2 min: 'What happened in the news this week'. Compare com a semana 12.", "Gravador do celular", "", "tool"]
  ]
},
{
  n: 14, emoji: "🧘", theme: "Saúde, corpo e bem-estar",
  goal: "Falar de saúde, hábitos e conselhos, e ir a uma consulta em inglês.",
  grammar: {
    title: "Present Perfect Continuous e conselhos (should, ought to, had better)",
    explain: "Present Perfect Continuous (have been + -ing) enfatiza duração ou atividade recente: I've been sleeping badly lately. Conselhos: should / ought to (suave), had better (urgente, com consequência): You'd better see a doctor, or it'll get worse.",
    examples: ["I've been training for three months, and I feel stronger.", "You should drink more water.", "You'd better rest, otherwise you'll get sick."]
  },
  vocab: {
    "Corpo e sintomas": "headache=dor de cabeça|sore throat=dor de garganta|fever=febre|cough=tosse|nausea=náusea|dizzy=tonto|sprain=torção|bruise=hematoma|rash=erupção na pele|back pain=dor nas costas|allergic=alérgico|swollen=inchado",
    "Consulta médica": "appointment=consulta|prescription=receita médica|symptoms=sintomas|diagnosis=diagnóstico|check-up=exame de rotina|treatment=tratamento|side effects=efeitos colaterais|dosage=dose|pharmacy=farmácia|over-the-counter=sem receita|referral=encaminhamento|blood test=exame de sangue",
    "Hábitos e exercício": "workout=treino|stretch=alongar|cardio=cardio|strength training=musculação|stamina=resistência|warm up=aquecer|cool down=desaquecer|routine=rotina|reps=repetições|rest day=dia de descanso|posture=postura|recovery=recuperação",
    "Sono e nutrição": "sleep deprived=sem dormir o bastante|insomnia=insônia|nap=cochilo|balanced diet=dieta equilibrada|calories=calorias|vitamins=vitaminas|hydrated=hidratado|processed food=alimento processado|portion=porção|craving=desejo (de comer)|fasting=jejum|supplements=suplementos",
    "Saúde mental": "stress=estresse|anxiety=ansiedade|burnout=esgotamento|mindfulness=atenção plena|therapy=terapia|cope with=lidar com|overwhelmed=sobrecarregado|self-care=autocuidado|mood=humor|motivation=motivação|resilience=resiliência|balance=equilíbrio",
    "Conselhos": "you should=você deveria|you ought to=você deveria (formal)|you'd better=é melhor você|why don't you...?=por que não...?|I'd recommend=eu recomendaria|try to=tente|make sure=certifique-se|avoid=evite|cut back on=reduzir|take it easy=vá com calma|listen to your body=ouça seu corpo|it's worth trying=vale a tentativa"
  },
  resources: [
    {name: "Huberman Lab (clips)", type: "Podcast/Vídeo", note: "Ciência da saúde, nível alto; use clipes.", q: "Huberman Lab clips sleep", kind: "yt"},
    {name: "Kurzgesagt – In a Nutshell", type: "Vídeo", note: "Biologia e corpo com animação clara.", q: "Kurzgesagt human body", kind: "yt"},
    {name: "NHS Inform / Mayo Clinic", type: "Texto", note: "Linguagem de saúde clara e confiável.", q: "NHS inform sleep tips", kind: "web"},
    {name: "TED-Ed", type: "Vídeo", note: "Aulas curtas com transcrição.", q: "TED-Ed health", kind: "yt"},
    {name: "Yoga With Adriene", type: "Vídeo", note: "Siga instruções em inglês ao se exercitar.", q: "Yoga With Adriene", kind: "yt"}
  ],
  days: [
    ["Minere frases de conselho e de sintomas de um vídeo de saúde.", "TED-Ed / Kurzgesagt", "TED-Ed health", "yt"],
    ["Shadowing de 60 s de uma explicação sobre sono ou exercício.", "Kurzgesagt", "Kurzgesagt sleep", "yt"],
    ["Leia uma página do NHS ou Mayo Clinic sobre um hábito saudável e sublinhe os conselhos.", "NHS Inform", "NHS inform healthy habits", "web"],
    ["Roleplay: consulta médica. Descreva sintomas, responda perguntas e entenda a receita.", "IA por voz", "", "tool"],
    ["Siga um treino ou aula de yoga em inglês e, depois, descreva em voz alta o que fez.", "Yoga With Adriene", "Yoga With Adriene", "yt"],
    ["Escreva 150 palavras: 'What I've been doing to stay healthy'. A IA corrige.", "IA (correção)", "", "tool"],
    ["Grave 2 min dando conselhos de saúde a um amigo. Compare com a semana 11.", "Gravador do celular", "", "tool"]
  ]
},
{
  n: 15, emoji: "👨‍🍳", theme: "Gastronomia profissional e crítica culinária",
  goal: "Descrever pratos com precisão e falar da cozinha profissional.",
  grammar: {
    title: "Voz passiva em todos os tempos",
    explain: "Passiva = be (no tempo certo) + particípio. Presente: is made. Passado: was made. Perfect: has been made. Futuro: will be made. Modal: can be made. Use quando o foco está no prato ou processo, não em quem cozinha.",
    examples: ["The sauce is reduced for twenty minutes.", "The dish has been served in this restaurant since 1990.", "The meat should be rested before it's sliced."]
  },
  vocab: {
    "Cozinha profissional": "chef de cuisine=chef executivo|sous chef=subchefe|line cook=cozinheiro de linha|kitchen brigade=brigada de cozinha|mise en place=organização prévia|prep=preparo|pass=passe (saída dos pratos)|plating=empratamento|service=serviço|front of house=salão|back of house=cozinha|rush=pico de movimento",
    "Crítica gastronômica": "flavor profile=perfil de sabor|well-balanced=bem equilibrado|overcooked=cozido demais|undercooked=mal cozido|seasoned=temperado|bold=intenso|subtle=sutil|aftertaste=gosto residual|mouthfeel=sensação na boca|nuanced=com nuances|flat=sem graça|memorable=memorável",
    "Menu e harmonização": "tasting menu=menu degustação|pairing=harmonização|wine list=carta de vinhos|house special=especialidade da casa|seasonal=sazonal|locally sourced=de origem local|vegetarian=vegetariano|vegan=vegano|gluten-free=sem glúten|allergen=alérgeno|à la carte=à la carte|set menu=menu fixo",
    "Ingredientes e produtores": "organic=orgânico|fresh=fresco|free-range=de criação livre|farm-to-table=da fazenda à mesa|artisanal=artesanal|aged=maturado|cured=curado|smoked=defumado|truffle=trufa|saffron=açafrão|zest=raspas (de cítricos)|reduction=redução",
    "Técnicas avançadas": "confit=confit|deglaze=deglaçar|flambé=flambar|julienne=juliana|emulsify=emulsionar|blanch=branquear|cure=curar|ferment=fermentar|sous vide=sous vide|infuse=infundir|sear=selar|temper=temperar (chocolate)",
    "Negócio de restaurante": "owner=dono|reservation=reserva|walk-in=cliente sem reserva|turnover=rotatividade|profit margin=margem de lucro|food cost=custo de alimentos|inventory=estoque|supplier=fornecedor|review=avaliação|rating=nota|catering=bufê|pop-up=restaurante temporário"
  },
  resources: [
    {name: "Chef's Table (documentário)", type: "Vídeo", note: "Chefs falando de sua filosofia.", q: "Chef's Table chef interview", kind: "yt"},
    {name: "Bon Appétit / Test Kitchen", type: "Vídeo", note: "Cozinha profissional e técnica.", q: "Bon Appetit test kitchen", kind: "yt"},
    {name: "Eater", type: "Texto/Vídeo", note: "Cultura gastronômica e críticas.", q: "Eater restaurant review", kind: "web"},
    {name: "Gastropod", type: "Podcast", note: "História e ciência da comida.", q: "Gastropod podcast", kind: "web"},
    {name: "The Food Chain (BBC)", type: "Podcast", note: "Negócios e cultura da comida.", q: "BBC The Food Chain", kind: "web"}
  ],
  days: [
    ["Minere adjetivos e frases de crítica de pratos (well-balanced, a hint of...).", "Eater / Bon Appétit", "Eater restaurant review", "web"],
    ["Shadowing de 60 s de um chef explicando um prato ou técnica.", "Chef's Table", "Chef's Table chef interview", "yt"],
    ["Leia uma crítica gastronômica e sublinhe 5 expressões de sabor e textura.", "Eater", "Eater restaurant review", "web"],
    ["Roleplay: você é crítico de gastronomia entrevistando o chef sobre o prato assinatura.", "IA por voz", "", "tool"],
    ["Reassista um vídeo de cozinha profissional, pause e descreva o prato como em uma crítica.", "Bon Appétit", "Bon Appetit test kitchen", "yt"],
    ["Escreva uma crítica de 150 palavras de um prato que você comeu. Use passiva. A IA corrige.", "IA (correção)", "", "tool"],
    ["Grave 2 min descrevendo o melhor prato que já comeu. Compare com a semana 9.", "Gravador do celular", "", "tool"]
  ]
},
{
  n: 16, emoji: "🎚️", theme: "Produção musical e indústria da música",
  goal: "Falar de produção, carreira e negócios da música e expressar arrependimentos e desejos.",
  grammar: {
    title: "Terceiro condicional, wish e if only",
    explain: "Third conditional: situações irreais no passado — If I had practiced more, I would have passed. Wish/If only: arrependimento — I wish I had learned piano earlier. Para o presente: I wish I knew... (passado simples).",
    examples: ["If she had released the song earlier, it would have gone viral.", "I wish I had learned to mix before.", "If only I knew how to play the bass!"]
  },
  vocab: {
    "Produção e mixagem": "DAW=estação de áudio digital|plug-in=plug-in|equalizer=equalizador|compressor=compressor|reverb=reverb|panning=panorama|gain=ganho|bounce=exportar faixa|stem=stem|mastering=masterização|headroom=margem de volume|latency=latência",
    "Carreira e negócios": "record label=gravadora|manager=empresário|royalties=direitos autorais|copyright=direito autoral|contract=contrato|advance=adiantamento|publishing=editoração|booking agent=agente de shows|fan base=base de fãs|independent=independente|breakthrough=virada|signed=contratado",
    "Teoria avançada": "key signature=armadura de clave|scale=escala|mode=modo|time signature=fórmula de compasso|syncopation=síncope|harmony=harmonia|modulation=modulação|progression=progressão|inversion=inversão|dissonance=dissonância|interval=intervalo|resolve=resolver",
    "Performance": "stage presence=presença de palco|soundcheck=passagem de som|setlist=repertório|improvise=improvisar|rehearse=ensaiar|tune=afinar|crowd=plateia|acoustic=acústico|live=ao vivo|amplifier=amplificador|pedal=pedal|monitor=retorno de palco",
    "Streaming e mercado": "stream=reproduzir|playlist=playlist|algorithm=algoritmo|monthly listeners=ouvintes mensais|royalty rate=taxa de royalties|release date=data de lançamento|pre-save=pré-salvar|distribution=distribuição|chart=parada de sucessos|exposure=exposição|niche=nicho|monetize=monetizar",
    "Arrependimentos e desejos": "I wish I had...=eu queria ter...|If only I had...=se ao menos eu tivesse...|I should have...=eu deveria ter...|I regret...=eu me arrependo de...|I'd have done it differently.=eu teria feito diferente.|too late=tarde demais|missed opportunity=oportunidade perdida|hindsight=em retrospecto|if it hadn't been for=se não fosse por|I could have...=eu poderia ter...|looking back=olhando para trás|lesson learned=lição aprendida"
  },
  resources: [
    {name: "Rick Beato – interviews", type: "Vídeo", note: "Entrevistas longas com músicos.", q: "Rick Beato interview producer", kind: "yt"},
    {name: "Produce Like A Pro", type: "Vídeo", note: "Produção e mixagem em inglês claro.", q: "Produce Like A Pro mixing", kind: "yt"},
    {name: "Song Exploder", type: "Podcast", note: "Bastidores de músicas.", q: "Song Exploder", kind: "web"},
    {name: "Music Business Worldwide", type: "Texto", note: "Notícias da indústria (leitura técnica).", q: "Music Business Worldwide", kind: "web"},
    {name: "Sound On Sound", type: "Texto", note: "Artigos de gravação e mixagem.", q: "Sound On Sound recording tips", kind: "web"}
  ],
  days: [
    ["Minere frases de produtor explicando decisões de mixagem ou carreira.", "Rick Beato", "Rick Beato interview producer", "yt"],
    ["Shadowing de 60 s de um músico contando um arrependimento ou história de carreira.", "Song Exploder", "Song Exploder", "web"],
    ["Leia um artigo sobre produção ou indústria e sublinhe 5 termos técnicos.", "Sound On Sound", "Sound On Sound recording tips", "web"],
    ["Roleplay: entrevista com um produtor. Você pergunta sobre erros e lições aprendidas.", "IA por voz", "", "tool"],
    ["Reassista um tutorial de mixagem, pause e explique cada decisão como se ensinasse.", "Produce Like A Pro", "Produce Like A Pro mixing", "yt"],
    ["Escreva 150 palavras: 'If I had known then what I know now...' sobre música ou carreira. A IA corrige.", "IA (correção)", "", "tool"],
    ["Grave 2 min com 3 arrependimentos e 3 desejos. Compare com a semana 12.", "Gravador do celular", "", "tool"]
  ]
},
{
  n: 17, emoji: "💻", theme: "Programação e documentação técnica",
  goal: "Ler documentação e discutir problemas de software e deduzir causas.",
  grammar: {
    title: "Verbos modais de dedução (must, might, can't + have + particípio)",
    explain: "Dedução sobre o presente: must be (quase certeza), might be (possível), can't be (impossível). Sobre o passado: must have + particípio, might have, can't have. Muito usado em debug: The server must have crashed; it can't have been the network.",
    examples: ["It must be a memory leak. The usage keeps growing.", "The config might have changed during the update.", "It can't have been the database; the logs are clean."]
  },
  vocab: {
    "Conceitos": "function=função|variable=variável|loop=laço|array=lista / vetor|object=objeto|class=classe|method=método|parameter=parâmetro|return value=valor de retorno|library=biblioteca|dependency=dependência|syntax=sintaxe",
    "Versionamento": "commit=commit|branch=ramificação|merge=mesclar|pull request=pull request|conflict=conflito|clone=clonar|fork=fork|push=enviar|pull=puxar|revert=reverter|tag=tag|repository=repositório",
    "Debug e erros": "stack trace=rastreamento de pilha|exception=exceção|breakpoint=ponto de parada|log=registro|reproduce=reproduzir|root cause=causa raiz|regression=regressão|edge case=caso extremo|null=nulo|memory leak=vazamento de memória|timeout=tempo esgotado|crash=falha / travamento",
    "Arquitetura": "architecture=arquitetura|module=módulo|component=componente|endpoint=endpoint|request=requisição|response=resposta|backend=backend|frontend=frontend|microservice=microsserviço|scalable=escalável|stateless=sem estado|cache=cache",
    "DevOps e infraestrutura": "deploy=implantar|pipeline=pipeline|container=contêiner|server=servidor|monitoring=monitoramento|rollback=reverter versão|staging=ambiente de teste|production=produção|uptime=tempo no ar|downtime=tempo fora do ar|load balancer=balanceador de carga|incident=incidente",
    "Dedução": "must be=deve ser|must have been=deve ter sido|might be=pode ser|might have been=pode ter sido|can't be=não pode ser|can't have been=não pode ter sido|It looks like=parece que|It seems that=parece que|That would explain...=isso explicaria...|It turns out=acontece que|I suspect that=suspeito que|It's probably due to=provavelmente é por causa de"
  },
  resources: [
    {name: "MDN Web Docs", type: "Texto", note: "Documentação técnica em inglês claro.", q: "MDN Web Docs JavaScript guide", kind: "web"},
    {name: "CS50 (Harvard)", type: "Vídeo", note: "Aulas com legenda e transcrição.", q: "CS50 lecture", kind: "yt"},
    {name: "Fireship", type: "Vídeo", note: "Resumos rápidos de tecnologia.", q: "Fireship in 100 seconds", kind: "yt"},
    {name: "Stack Overflow", type: "Texto", note: "Leia perguntas e respostas reais.", q: "Stack Overflow how to", kind: "web"},
    {name: "Syntax.fm", type: "Podcast", note: "Desenvolvimento web conversado.", q: "Syntax podcast web development", kind: "web"}
  ],
  days: [
    ["Minere frases de dedução e explicação de bugs de um vídeo técnico.", "Fireship / CS50", "Fireship in 100 seconds", "yt"],
    ["Shadowing de 60 s de uma explicação de conceito de programação.", "CS50", "CS50 lecture explanation", "yt"],
    ["Leia um trecho de documentação (MDN ou README) e sublinhe 5 frases técnicas.", "MDN Web Docs", "MDN Web Docs JavaScript guide", "web"],
    ["Roleplay: stand-up de equipe. Você explica um bug e deduz a causa provável.", "IA por voz", "", "tool"],
    ["Reassista uma aula ou tutorial, pause e explique o código em voz alta como se ensinasse.", "CS50 / Fireship", "CS50 lecture", "yt"],
    ["Escreva um relatório de bug (150 palavras) com passos, esperado vs obtido e hipótese. A IA corrige.", "IA (correção)", "", "tool"],
    ["Grave 2 min explicando um conceito técnico a um iniciante. Compare com a semana 10.", "Gravador do celular", "", "tool"]
  ]
},
{
  n: 18, emoji: "🏭", theme: "Manufatura e processos industriais",
  goal: "Descrever processos de fabricação passo a passo e discutir qualidade.",
  grammar: {
    title: "Descrição de processos: sequenciadores e orações participiais",
    explain: "Sequenciadores: first, next, then, subsequently, finally, once this is done. Orações participiais abreviam: 'After being heated, the metal is cooled' / 'Having cooled, the part is inspected'. Combine com a passiva para descrever processos.",
    examples: ["First, the plastic is heated; once melted, it is injected into the mold.", "After being cooled, the part is removed and inspected.", "The sheet is cut, bent, and subsequently welded."]
  },
  vocab: {
    "Linha de produção": "assembly line=linha de montagem|batch=lote|throughput=produtividade|raw material=matéria-prima|workpiece=peça de trabalho|shift=turno|output=produção|downtime=parada|capacity=capacidade|lead time=prazo de entrega|inventory=estoque|supply chain=cadeia de suprimentos",
    "Qualidade": "quality control=controle de qualidade|inspection=inspeção|tolerance=tolerância|defect=defeito|specification=especificação|standard=norma|audit=auditoria|reject=rejeitar|rework=retrabalho|traceability=rastreabilidade|calibrate=calibrar|certification=certificação",
    "Máquinas e ferramentas": "lathe=torno|milling machine=fresadora|drill=furadeira|press=prensa|CNC=comando numérico|robotic arm=braço robótico|conveyor=esteira|die=matriz|mold=molde|jig=gabarito|cutting tool=ferramenta de corte|sensor=sensor",
    "Processos": "injection molding=moldagem por injeção|casting=fundição|forging=forjamento|extrusion=extrusão|stamping=estampagem|welding=soldagem|machining=usinagem|3D printing=impressão 3D|heat treatment=tratamento térmico|coating=revestimento|sintering=sinterização|annealing=recozimento",
    "Segurança industrial": "safety=segurança|hazard=perigo|protective gear=equipamento de proteção|helmet=capacete|goggles=óculos de proteção|gloves=luvas|emergency stop=parada de emergência|ventilation=ventilação|spill=derramamento|lockout=bloqueio|compliance=conformidade|accident=acidente",
    "Sequência e causa": "first=primeiro|next=em seguida|then=depois|subsequently=subsequentemente|meanwhile=enquanto isso|once=uma vez que|after that=depois disso|finally=finalmente|prior to=antes de|as soon as=assim que|followed by=seguido de|in turn=por sua vez"
  },
  resources: [
    {name: "How It's Made", type: "Vídeo", note: "Processos industriais narrados com passiva.", q: "How It's Made full episode", kind: "yt"},
    {name: "Practical Engineering", type: "Vídeo", note: "Engenharia civil e processos, fala clara.", q: "Practical Engineering", kind: "yt"},
    {name: "Branch Education", type: "Vídeo", note: "Como as coisas são feitas (chips, etc.).", q: "Branch Education how", kind: "yt"},
    {name: "Wendover Productions", type: "Vídeo", note: "Logística e cadeias de produção.", q: "Wendover Productions", kind: "yt"},
    {name: "Manufacturing.net", type: "Texto", note: "Notícias e artigos de manufatura.", q: "manufacturing.net articles", kind: "web"}
  ],
  days: [
    ["Minere frases de sequência e passiva de um episódio de How It's Made.", "How It's Made", "How It's Made full episode", "yt"],
    ["Shadowing de 60 s de uma narração de processo. Foque na passiva e nos sequenciadores.", "How It's Made", "How It's Made", "yt"],
    ["Leia um artigo sobre um processo de fabricação e sublinhe os passos e verbos.", "Manufacturing.net", "manufacturing process explained injection molding", "web"],
    ["Roleplay: você é engenheiro explicando o processo de fabricação de uma peça a um cliente.", "IA por voz", "", "tool"],
    ["Reassista um vídeo de processo, pause antes de cada etapa e descreva o próximo passo.", "Branch Education", "Branch Education how", "yt"],
    ["Escreva 150 palavras descrevendo um processo (de materiais ou culinária) com sequenciadores. A IA corrige.", "IA (correção)", "", "tool"],
    ["Grave 2 min descrevendo como um objeto é fabricado. Compare com a semana 6.", "Gravador do celular", "", "tool"]
  ]
}
);
