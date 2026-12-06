// Semanas 1-6. Vocabulário: "palavra=tradução|palavra=tradução". Dias: [tarefa, recurso, busca, tipo(yt|web|tool)]
window.WEEKS = window.WEEKS || [];
window.WEEKS.push(
{
  n: 1, emoji: "👋", theme: "Apresentação e rotina diária",
  goal: "Falar sobre você, seus hábitos e seu dia sem travar por 2 minutos.",
  grammar: {
    title: "Present Simple vs Present Continuous",
    explain: "Present Simple = hábitos, fatos e rotinas (I work from home). Present Continuous = ação acontecendo agora ou algo temporário (I'm working from home this week). Verbos de estado (know, like, want, need) quase nunca vão no continuous.",
    examples: ["I usually cook at night, but tonight I'm ordering pizza.", "She doesn't work here; she's just visiting.", "What are you listening to right now?"]
  },
  vocab: {
    "Apresentação": "introduce myself=me apresentar|hometown=cidade natal|background=formação / histórico|occupation=ocupação|nice to meet you=prazer em conhecê-lo|I'm into...=eu curto...|work as=trabalhar como|be originally from=ser originalmente de|get to know=conhecer melhor|catch up=pôr a conversa em dia|keep in touch=manter contato|by the way=a propósito",
    "Rotina": "wake up=acordar|get up=levantar da cama|commute=trajeto diário|run errands=resolver pendências|do the dishes=lavar a louça|do the laundry=lavar roupa|take out the trash=tirar o lixo|get ready=se arrumar|head home=ir para casa|wind down=relaxar|take a break=fazer uma pausa|go to bed=ir dormir",
    "Frequência e tempo": "always=sempre|usually=geralmente|often=frequentemente|sometimes=às vezes|rarely=raramente|never=nunca|once a week=uma vez por semana|every other day=dia sim, dia não|on weekdays=em dias úteis|at the weekend=no fim de semana|these days=hoje em dia|in the meantime=enquanto isso",
    "Casa": "bedroom=quarto|living room=sala|bathroom=banheiro|wardrobe=guarda-roupa|shelf=prateleira|fridge=geladeira|ceiling=teto|floor=chão / andar|stairs=escada|doorbell=campainha|neighborhood=bairro|rent=aluguel",
    "Sentimentos e estados": "tired=cansado|exhausted=exausto|stressed out=estressado|relaxed=relaxado|busy=ocupado|bored=entediado|excited=animado|pleased=satisfeito|nervous=nervoso|annoyed=irritado|in a good mood=de bom humor|worn out=acabado",
    "Expressões de conversa": "How's it going?=como vai?|Not much.=nada de mais.|I'm good, thanks.=estou bem, obrigado.|Could you repeat that?=pode repetir?|What do you mean?=o que você quer dizer?|I see.=entendi.|Sounds good.=parece bom.|No worries.=sem problemas.|Take your time.=sem pressa.|Let me think.=deixa eu pensar.|To be honest,=para ser honesto,|How about you?=e você?"
  },
  resources: [
    {name: "Easy English (Easy Languages)", type: "Vídeo", note: "Entrevistas de rua com legendas duplas. Ótimo para B1.", q: "Easy English street interviews daily routine", kind: "yt"},
    {name: "BBC Learning English – 6 Minute English", type: "Podcast", note: "Diálogos curtos com transcrição.", q: "BBC 6 Minute English", kind: "web"},
    {name: "Rachel's English", type: "Vídeo", note: "Pronúncia e ritmo do inglês americano.", q: "Rachel's English", kind: "yt"},
    {name: "Language Reactor", type: "Ferramenta", note: "Legendas duplas no YouTube/Netflix.", q: "Language Reactor extension", kind: "web"},
    {name: "Anki", type: "Ferramenta", note: "Cartões de revisão espaçada.", q: "Anki download", kind: "web"}
  ],
  days: [
    ["Minere 3-5 frases de um vídeo de entrevista sobre apresentação pessoal.", "Easy English", "Easy English street interviews introduce yourself", "yt"],
    ["Shadowing de 45 s de alguém se apresentando e falando da rotina.", "Easy English", "Easy English what do you do in your free time", "yt"],
    ["Leia 'a day in the life' de um profissional de tecnologia ou materiais e sublinhe 3 frases.", "Blog / Medium", "a day in the life of a materials engineer", "web"],
    ["Roleplay: você conhece alguém numa festa. Apresente-se, fale de rotina e interesses.", "IA por voz", "", "tool"],
    ["Reassista um vlog 'day in my life', pause e responda 'What do you do every morning?'.", "YouTube vlog", "day in my life vlog English subtitles", "yt"],
    ["Escreva 120 palavras sobre sua rotina usando Simple e Continuous. Peça correção à IA.", "IA (correção)", "", "tool"],
    ["Grave 2 min 'My week so far'. Reabasteça o barril com 10 itens (tech, música, materiais, culinária).", "Gravador do celular", "", "tool"]
  ]
},
{
  n: 2, emoji: "🍳", theme: "Cozinha e receitas",
  goal: "Entender e explicar uma receita em inglês, passo a passo, com quantidades.",
  grammar: {
    title: "Imperativos e quantificadores (countable / uncountable)",
    explain: "Receitas usam o imperativo: verbo no infinitivo sem 'to' (Chop the onions). Com contáveis use many/few/a number of; com incontáveis use much/little/a bit of. 'Some' e 'a lot of' servem para os dois.",
    examples: ["Add a pinch of salt and stir well.", "How much oil do I need? How many eggs?", "There isn't much flour left, only a little."]
  },
  vocab: {
    "Utensílios": "pan=panela / frigideira|pot=panela funda|whisk=batedor de ovos|ladle=concha|spatula=espátula|grater=ralador|cutting board=tábua de corte|oven=forno|stove=fogão|blender=liquidificador|strainer=peneira / coador|tongs=pinça",
    "Ingredientes": "flour=farinha|yeast=fermento|butter=manteiga|garlic=alho|onion=cebola|pepper=pimenta / pimentão|herbs=ervas|dough=massa (de pão)|batter=massa líquida|broth=caldo|sauce=molho|dairy=laticínios",
    "Verbos de cozinha": "chop=picar|slice=fatiar|dice=cortar em cubos|mince=picar fino|stir=mexer|whisk=bater|knead=sovar|boil=ferver|simmer=cozinhar em fogo baixo|fry=fritar|roast=assar (carne / legumes)|bake=assar (pães / bolos)",
    "Medidas": "a pinch of=uma pitada de|a cup of=uma xícara de|a tablespoon=uma colher de sopa|a teaspoon=uma colher de chá|a slice of=uma fatia de|a clove of garlic=um dente de alho|a handful of=um punhado de|a drop of=uma gota de|half=metade|double=dobro|to taste=a gosto|a dash of=um toque de",
    "Sabores e texturas": "sweet=doce|sour=azedo|bitter=amargo|salty=salgado|spicy=picante|savory=saboroso (salgado)|crispy=crocante|tender=macio|juicy=suculento|creamy=cremoso|bland=sem graça|rich=encorpado / rico",
    "Frases úteis": "preheat the oven=pré-aquecer o forno|let it rest=deixe descansar|set aside=reserve|season with=tempere com|bring to a boil=leve à fervura|until golden brown=até dourar|serves four=serve quatro pessoas|prep time=tempo de preparo|leftovers=sobras|from scratch=do zero|ready in=pronto em|step by step=passo a passo"
  },
  resources: [
    {name: "Adam Ragusea", type: "Vídeo", note: "Culinária com explicação e falas claras.", q: "Adam Ragusea", kind: "yt"},
    {name: "Binging with Babish", type: "Vídeo", note: "Receitas com narração bem articulada.", q: "Binging with Babish", kind: "yt"},
    {name: "Food Wishes (Chef John)", type: "Vídeo", note: "Receitas passo a passo, vocabulário claro.", q: "Food Wishes Chef John", kind: "yt"},
    {name: "Serious Eats", type: "Texto", note: "Receitas e ciência da cozinha.", q: "Serious Eats recipes", kind: "web"},
    {name: "YouGlish", type: "Ferramenta", note: "Ouça a palavra em contextos reais.", q: "YouGlish", kind: "web"}
  ],
  days: [
    ["Minere frases de comandos de receita (chop, stir, simmer) de um vídeo do Food Wishes.", "Food Wishes", "Food Wishes Chef John easy recipe", "yt"],
    ["Shadowing de 45 s de um chef narrando um passo da receita. Foque no ritmo.", "Adam Ragusea", "Adam Ragusea how to cook", "yt"],
    ["Leia uma receita completa no Serious Eats e sublinhe 5 verbos e medidas.", "Serious Eats", "Serious Eats basic recipe", "web"],
    ["Roleplay: você explica uma receita sua para um amigo que nunca cozinhou.", "IA por voz", "", "tool"],
    ["Reassista uma receita, pause antes de cada passo e diga em voz alta o que vem a seguir.", "Binging with Babish", "Binging with Babish basics", "yt"],
    ["Escreva sua receita favorita em inglês (ingredientes + passos). A IA corrige.", "IA (correção)", "", "tool"],
    ["Grave 2 min descrevendo seu prato favorito. Compare com a gravação da semana 1.", "Gravador do celular", "", "tool"]
  ]
},
{
  n: 3, emoji: "📱", theme: "Tecnologia no dia a dia",
  goal: "Falar sobre apps, dispositivos e problemas técnicos com naturalidade.",
  grammar: {
    title: "Present Perfect (ever, never, already, yet, for, since)",
    explain: "have/has + particípio. Liga o passado ao presente: experiências (Have you ever used...?), resultados (I've just updated it) e duração (I've used it for two years / since 2022). Não use com 'yesterday' ou 'last week'.",
    examples: ["Have you ever tried a mechanical keyboard?", "I've already updated the app, but it hasn't worked yet.", "She's used Linux since 2019."]
  },
  vocab: {
    "Dispositivos": "device=dispositivo|laptop=notebook|charger=carregador|cable=cabo|screen=tela|keyboard=teclado|battery=bateria|headphones=fones de ouvido|router=roteador|storage=armazenamento|speaker=caixa de som|wearable=dispositivo vestível",
    "Internet e apps": "download=baixar|upload=enviar / subir|install=instalar|update=atualizar|log in=entrar (login)|sign up=cadastrar-se|password=senha|notification=notificação|bookmark=favorito (marcador)|browser=navegador|link=link|attachment=anexo",
    "Problemas técnicos": "crash=travar / fechar sozinho|freeze=congelar|glitch=falha pequena|bug=erro de software|slow=lento|run out of battery=ficar sem bateria|not working=não funciona|restart=reiniciar|reset=redefinir|fix=consertar|troubleshoot=diagnosticar o problema|workaround=solução alternativa",
    "Ações e configurações": "turn on=ligar|turn off=desligar|plug in=conectar na tomada|connect to=conectar a|settings=configurações|enable=ativar|disable=desativar|back up=fazer backup|sync=sincronizar|scroll=rolar a tela|swipe=deslizar|tap=tocar",
    "Redes e mídia": "post=postar|share=compartilhar|follow=seguir|stream=transmitir|subscribe=inscrever-se|feed=feed|trending=em alta|viral=viral|content creator=criador de conteúdo|comment=comentário|screenshot=captura de tela|livestream=transmissão ao vivo",
    "Expressões úteis": "It keeps crashing.=fica travando.|It won't turn on.=não liga.|I'm having trouble with...=estou com problema com...|Have you tried restarting it?=já tentou reiniciar?|It's out of date.=está desatualizado.|It works like a charm.=funciona perfeitamente.|cutting-edge=de ponta|user-friendly=fácil de usar|It's a game changer.=muda tudo.|I can't keep up.=não consigo acompanhar.|worth it=vale a pena|in the long run=a longo prazo"
  },
  resources: [
    {name: "Marques Brownlee (MKBHD)", type: "Vídeo", note: "Reviews de tech, fala clara.", q: "MKBHD", kind: "yt"},
    {name: "The Verge", type: "Texto/Vídeo", note: "Notícias e análises de tecnologia.", q: "The Verge", kind: "web"},
    {name: "Ars Technica", type: "Texto", note: "Leitura técnica de nível intermediário/alto.", q: "Ars Technica", kind: "web"},
    {name: "Hard Fork", type: "Podcast", note: "Tecnologia e cultura, linguagem natural.", q: "Hard Fork podcast", kind: "web"},
    {name: "Hacker News", type: "Texto", note: "Treine a leitura de títulos técnicos.", q: "Hacker News", kind: "web"}
  ],
  days: [
    ["Minere frases de um review de smartphone ou notebook (pros, cons, specs).", "MKBHD", "MKBHD review", "yt"],
    ["Shadowing de 45 s de um review: foque na entonação ao dar opinião.", "MKBHD", "MKBHD smartphone review", "yt"],
    ["Leia um artigo curto do The Verge ou Ars Technica e sublinhe 5 frases de opinião.", "The Verge", "The Verge review", "web"],
    ["Roleplay: você liga para o suporte técnico porque seu notebook trava.", "IA por voz", "", "tool"],
    ["Reassista um review já visto, pause e dê sua própria opinião: 'Would I buy this?'.", "YouTube", "tech review short", "yt"],
    ["Escreva um mini review (120 palavras) de um dispositivo que você usa. A IA corrige.", "IA (correção)", "", "tool"],
    ["Grave 2 min: 'The best and worst tech I've ever used'. Compare com a semana anterior.", "Gravador do celular", "", "tool"]
  ]
},
{
  n: 4, emoji: "🎵", theme: "Música e gostos pessoais",
  goal: "Dar opinião e comparar artistas, estilos e músicas com fluidez.",
  grammar: {
    title: "Comparativos e superlativos; expressar gostos",
    explain: "Adjetivos curtos: -er / -est (louder, the loudest). Longos: more / the most (more complex, the most original). Gostos: I'm into, I can't stand, I'm a big fan of, It's not my thing. Use 'as ... as' para igualdade.",
    examples: ["This album is more experimental than their first one.", "She's the best singer I've ever heard live.", "I'm not into jazz, but this track is as catchy as pop."]
  },
  vocab: {
    "Gêneros e instrumentos": "genre=gênero|rock=rock|jazz=jazz|hip-hop=hip-hop|classical=música clássica|electronic=eletrônica|guitar=guitarra / violão|bass=baixo|drums=bateria|keyboard=teclado|piano=piano|vocals=vocais",
    "Estrutura da música": "lyrics=letra|melody=melodia|chorus=refrão|verse=verso / estrofe|bridge=ponte|beat=batida|rhythm=ritmo|tempo=andamento|chord=acorde|riff=riff|hook=gancho|solo=solo",
    "Estúdio e produção": "record=gravar|mix=mixar|master=masterizar|track=faixa|album=álbum|single=single|producer=produtor|studio=estúdio|sample=sample|loop=loop|volume=volume|mic=microfone",
    "Shows e eventos": "gig=show (pequeno)|concert=show / concerto|festival=festival|venue=local do show|ticket=ingresso|encore=bis|crowd=público|lineup=lineup|opening act=banda de abertura|on tour=em turnê|sold out=esgotado|backstage=bastidores",
    "Opiniões e gostos": "I'm into...=eu curto...|I can't stand...=não suporto...|I'm a big fan of=sou muito fã de|It's not my thing.=não é minha praia.|It grew on me.=fui gostando aos poucos.|It's overrated.=é superestimado.|underrated=subestimado|catchy=grudento|on repeat=em loop|guilty pleasure=prazer culposo|my go-to=minha opção de sempre|it hits different=bate diferente",
    "Descrever o som": "smooth=suave|heavy=pesado|energetic=energético|mellow=tranquilo|raw=cru / bruto|polished=bem produzido|moving=emocionante|upbeat=animado|dark=sombrio|atmospheric=atmosférico|groovy=com groove|powerful=poderoso"
  },
  resources: [
    {name: "Rick Beato", type: "Vídeo", note: "Análise de músicas, fala bem clara.", q: "Rick Beato what makes this song great", kind: "yt"},
    {name: "Adam Neely", type: "Vídeo", note: "Teoria e cultura musical, nível mais alto.", q: "Adam Neely", kind: "yt"},
    {name: "Andrew Huang", type: "Vídeo", note: "Criação e produção com humor.", q: "Andrew Huang", kind: "yt"},
    {name: "Song Exploder", type: "Podcast", note: "Artistas explicam como fizeram uma música.", q: "Song Exploder", kind: "web"},
    {name: "Switched On Pop", type: "Podcast", note: "Análise musical em linguagem natural.", q: "Switched On Pop podcast", kind: "web"}
  ],
  days: [
    ["Minere frases em que o apresentador compara músicas ou dá opinião.", "Rick Beato", "Rick Beato what makes this song great", "yt"],
    ["Shadowing de 45 s de um artista explicando uma música (Song Exploder).", "Song Exploder", "Song Exploder", "web"],
    ["Leia uma entrevista ou resenha de álbum (Pitchfork ou Rolling Stone) e sublinhe adjetivos.", "Pitchfork", "Pitchfork album review", "web"],
    ["Roleplay: você debate com um amigo qual é o melhor álbum de um gênero.", "IA por voz", "", "tool"],
    ["Reassista um vídeo de análise já visto, pause e diga 'I agree / I disagree because...'.", "Andrew Huang", "Andrew Huang", "yt"],
    ["Escreva uma resenha (120 palavras) do seu álbum favorito com comparativos. A IA corrige.", "IA (correção)", "", "tool"],
    ["Grave 2 min: 'My top 3 songs and why'. Compare com as gravações anteriores.", "Gravador do celular", "", "tool"]
  ]
},
{
  n: 5, emoji: "🛍️", theme: "Compras, restaurantes e serviços",
  goal: "Resolver situações do dia a dia: pedir, perguntar, pagar e reclamar com educação.",
  grammar: {
    title: "Modais para pedidos e polidez (could, would, may, should)",
    explain: "Could / Would / May deixam o pedido mais educado: Could I have...? Would you mind...-ing? May I...? 'Should' dá conselho e 'would like' é mais polido que 'want'. Evite 'Give me...' em contextos de serviço.",
    examples: ["Could I have the check, please?", "Would you mind turning the music down?", "I'd like to return this, if that's possible."]
  },
  vocab: {
    "Restaurante": "menu=cardápio|appetizer=entrada|main course=prato principal|dessert=sobremesa|waiter=garçom|reservation=reserva|table for two=mesa para dois|order=pedir|check / bill=conta|tip=gorjeta|takeout=para viagem|special=prato do dia",
    "Compras": "size=tamanho|fit=servir (caber)|try on=experimentar|sale=promoção|discount=desconto|receipt=recibo|refund=reembolso|exchange=trocar|in stock=em estoque|out of stock=esgotado|cashier=caixa|shopping cart=carrinho",
    "Pagamento": "cash=dinheiro|credit card=cartão de crédito|debit card=cartão de débito|pay in full=pagar à vista|installments=parcelas|change=troco|price=preço|total=total|cost=custar|afford=ter condições de pagar|expensive=caro|cheap=barato",
    "Serviços": "appointment=consulta / horário marcado|book=reservar|cancel=cancelar|reschedule=remarcar|deliver=entregar|delivery=entrega|pick up=retirar|fill out a form=preencher um formulário|ID=documento|queue=fila|opening hours=horário de funcionamento|customer service=atendimento ao cliente",
    "Problemas e reclamações": "wrong order=pedido errado|missing=faltando|damaged=danificado|cold=frio|overcharged=cobrado a mais|delay=atraso|complaint=reclamação|speak to the manager=falar com o gerente|make it right=resolver / compensar|I'm afraid there's a problem=receio que haja um problema|apologize=pedir desculpas|compensate=compensar",
    "Frases educadas": "Could I...?=eu poderia...?|Would you mind...?=você se importaria de...?|I'd like...=eu gostaria...|Excuse me,=com licença,|Is there anything else?=algo mais?|That'll be all.=só isso.|Just looking, thanks.=só olhando, obrigado.|Do you accept cards?=aceitam cartão?|Keep the change.=pode ficar com o troco.|Could you recommend...?=você poderia recomendar...?|It's on me.=é por minha conta.|My pleasure.=com prazer."
  },
  resources: [
    {name: "Easy English – street interviews", type: "Vídeo", note: "Linguagem do cotidiano.", q: "Easy English shopping restaurant", kind: "yt"},
    {name: "English with Lucy", type: "Vídeo", note: "Frases educadas e situações reais.", q: "English with Lucy polite requests", kind: "yt"},
    {name: "Diálogos de restaurante (busca no YouTube)", type: "Vídeo", note: "Diálogos com legenda para mining.", q: "ordering at a restaurant English conversation", kind: "yt"},
    {name: "99% Invisible", type: "Podcast", note: "Design e cotidiano, linguagem rica.", q: "99% Invisible", kind: "web"},
    {name: "Planet Money", type: "Podcast", note: "Dinheiro e consumo em linguagem natural.", q: "Planet Money", kind: "web"}
  ],
  days: [
    ["Minere 3-5 frases educadas de diálogos em restaurante ou loja.", "YouTube (diálogos)", "ordering at a restaurant English conversation", "yt"],
    ["Shadowing de 45 s de um diálogo de compras. Foque na entonação educada.", "English with Lucy", "English with Lucy polite requests", "yt"],
    ["Leia um cardápio ou página de produto em inglês e sublinhe 5 termos novos.", "Site de restaurante / loja", "restaurant menu English", "web"],
    ["Roleplay: você está em um restaurante e o pedido veio errado. Reclame com educação.", "IA por voz", "", "tool"],
    ["Reassista um vídeo de situação cotidiana, pause e responda como se fosse você.", "Easy English", "Easy English street interviews", "yt"],
    ["Escreva um e-mail de reclamação ou pedido de reembolso (120 palavras). A IA corrige.", "IA (correção)", "", "tool"],
    ["Grave 2 min narrando uma ida ao mercado ou restaurante. Compare com a semana 1.", "Gravador do celular", "", "tool"]
  ]
},
{
  n: 6, emoji: "🔩", theme: "Materiais ao nosso redor",
  goal: "Descrever objetos e suas propriedades e começar a ler textos técnicos de materiais.",
  grammar: {
    title: "Ordem dos adjetivos e voz passiva (presente)",
    explain: "Ordem: opinião → tamanho → idade → forma → cor → origem → material (a beautiful small old round blue Italian ceramic bowl). Passiva: is/are + particípio, usada quando o processo importa mais que quem faz: Steel is made from iron and carbon.",
    examples: ["Glass is produced by melting sand at high temperature.", "This is a light, strong aluminum frame.", "Plastics are widely used because they are cheap and flexible."]
  },
  vocab: {
    "Metais e ligas": "metal=metal|alloy=liga|steel=aço|stainless steel=aço inoxidável|aluminum=alumínio|copper=cobre|iron=ferro|titanium=titânio|brass=latão|bronze=bronze|gold=ouro|zinc=zinco",
    "Polímeros, cerâmicas e vidro": "polymer=polímero|plastic=plástico|rubber=borracha|ceramic=cerâmica|glass=vidro|concrete=concreto|fiber=fibra|resin=resina|foam=espuma|wood=madeira|composite=compósito|coating=revestimento",
    "Propriedades mecânicas": "strong=resistente|weak=fraco|hard=duro|soft=macio|brittle=quebradiço|ductile=dúctil|flexible=flexível|stiff=rígido|tough=tenaz|durable=durável|lightweight=leve|heavy=pesado",
    "Térmica e elétrica": "conductor=condutor|insulator=isolante|melt=derreter|melting point=ponto de fusão|heat-resistant=resistente ao calor|expand=expandir|shrink=encolher|electrical current=corrente elétrica|thermal=térmico|temperature=temperatura|freeze=congelar|resist=resistir",
    "Processos": "melt=fundir|cast=fundir em molde|mold=molde|cut=cortar|weld=soldar|bend=dobrar|stretch=esticar|heat-treat=tratar termicamente|polish=polir|machine=usinar|3D print=imprimir em 3D|manufacture=fabricar",
    "Descrever objetos": "shiny=brilhante|rough=áspero|smooth=liso|transparent=transparente|opaque=opaco|thin=fino|thick=grosso|sturdy=robusto|fragile=frágil|rust=ferrugem|scratch=arranhão|made of=feito de"
  },
  resources: [
    {name: "Real Engineering", type: "Vídeo", note: "Engenharia e materiais, linguagem acessível.", q: "Real Engineering materials", kind: "yt"},
    {name: "Steve Mould", type: "Vídeo", note: "Ciência intuitiva, explicações claras.", q: "Steve Mould", kind: "yt"},
    {name: "Applied Science", type: "Vídeo", note: "Materiais e experimentos, nível mais alto.", q: "Applied Science Ben Krasnow", kind: "yt"},
    {name: "Wikipedia (EN) – Materials science", type: "Texto", note: "Leitura técnica inicial.", q: "Materials science Wikipedia", kind: "web"},
    {name: "Materials Today", type: "Texto", note: "Notícias e artigos de materiais.", q: "Materials Today news", kind: "web"}
  ],
  days: [
    ["Minere frases que descrevem propriedades de materiais em um vídeo da Real Engineering.", "Real Engineering", "Real Engineering materials", "yt"],
    ["Shadowing de 45 s de uma explicação sobre por que um material é forte ou leve.", "Steve Mould", "Steve Mould materials", "yt"],
    ["Leia o início de 'Materials science' na Wikipedia (EN) e sublinhe 5 frases técnicas.", "Wikipedia", "Materials science Wikipedia", "web"],
    ["Roleplay: você explica a um amigo por que o aço inox é melhor que o plástico para uma panela.", "IA por voz", "", "tool"],
    ["Reassista um vídeo de materiais já visto, pause e explique com suas palavras a propriedade citada.", "Real Engineering", "Real Engineering", "yt"],
    ["Escreva 120 palavras descrevendo 3 objetos da sua casa e seus materiais (use passiva). A IA corrige.", "IA (correção)", "", "tool"],
    ["Grave 2 min descrevendo um objeto sem dizer o nome. Compare com a semana 3 e revise o barril.", "Gravador do celular", "", "tool"]
  ]
}
);
