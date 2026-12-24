import type { Requirement } from '../reading.js';
import type { ExtensionSourceId, Tr } from './sources.js';

type Reference = ExtensionSourceId | 'novel' | 'arendt' | 'consequences' | 'one' | 'two';
export type Passage = {
  kind: 'film' | 'novel' | 'analysis' | 'filmmaker';
  text: Tr;
  sources?: readonly Reference[];
  access?: Requirement;
};
type Section = { id: string; title: Tr; deck: Tr; passages: readonly Passage[] };

export const prescienceSections = [
  {
    id:'war',
    title:['The Victory That Became a War','Zwycięstwo, które stało się wojną','Победа, ставшая войной'],
    deck:['A movement wins the throne. Who bears the cost of keeping it?','Ruch zdobywa tron. Kto płaci za jego utrzymanie?','Движение завоёвывает трон. Кто платит за его удержание?'],
    passages:[
      { kind:'film', sources:['two','three-official','three-director','three-production'], text:[
        'At the end of Part Two, Paul claims the throne and sends Fremen fighters against houses that reject him. Part Three stages a battle early on from the perspective of people sent to fight it. That sequence depicts one front in a wider holy war. Its scale cannot stand in for every campaign or for all the people caught up in them.',
        'Pod koniec drugiej części Paul zgłasza pretensje do tronu i wysyła fremeńskich bojowników przeciw rodom, które go odrzucają. Trzecia część pokazuje na początku bitwę oczami ludzi posłanych do walki. Widzimy jeden front znacznie szerszej świętej wojny. Skala tej sekwencji nie mówi nam, jak wyglądały wszystkie kampanie ani los wszystkich uwikłanych w nie ludzi.',
        'В финале второй части Пол заявляет права на трон и посылает фрименов против Домов, которые его не признают. В начале третьей части зритель видит сражение глазами тех, кого отправили воевать. Это один фронт большой священной войны. По масштабу эпизода нельзя судить обо всех походах и о судьбе всех, кого они затронули.',
      ]},
      { kind:'filmmaker', sources:['three-director'], text:[
        'Villeneuve explains that he wanted to show what some of the fighters endured before following veterans whose trust in their leader has eroded. The opening gives their disillusionment a history before they encounter imperial authority again.',
        'Villeneuve wyjaśnia, że chciał najpierw pokazać doświadczenia części walczących, a następnie pójść za weteranami, którzy stracili zaufanie do wodza. Dzięki otwarciu widzimy, skąd bierze się ich rozczarowanie, zanim znów zetkną się z władzą imperium.',
        'Вильнёв объясняет, что хотел показать, через что прошли некоторые бойцы, прежде чем обратиться к ветеранам, утратившим доверие к вождю. Начало придаёт их разочарованию предысторию ещё до новой встречи с имперской властью.',
      ]},
      { kind:'analysis', sources:['arendt'], text:[
        'Prophecy can turn separate grievances into a shared cause. Once the victorious movement governs, the same language can make opposition look like betrayal of the sacred. For those who issue orders, a campaign may look like a step toward stability. For civilians, it can mean the loss of home, safety and any say in the terms of peace. Winning establishes who can command. Governing asks who can question that command, and how.',
        'Proroctwo może połączyć różne krzywdy we wspólną sprawę. Kiedy zwycięski ruch zaczyna rządzić, ten sam język może zmienić sprzeciw w rzekomą zdradę świętej misji. Wydającym rozkazy kampania może się jawić jako krok ku stabilizacji. Cywile mogą stracić dom, bezpieczeństwo i głos w sprawie warunków pokoju. Zwycięstwo rozstrzyga, kto rozkazuje. Rządzenie stawia pytanie, kto i jak może te rozkazy podważyć.',
        'Пророчество может собрать разрозненные обиды в общее дело. Когда победившее движение начинает править, тот же язык способен представить несогласие как предательство святыни. Тем, кто отдаёт приказы, поход может казаться шагом к стабильности. Для мирных жителей он может означать потерю дома, безопасности и права голоса при определении условий мира. Победа решает, кто распоряжается. Управление ставит вопрос о том, кто и как может оспорить распоряжения.',
      ]},
    ],
  },
  {
    id:'foresight',
    title:['The Price of Knowing','Cena wiedzy','Цена знания'],
    deck:['Does seeing a disaster make you responsible for preventing it?','Czy dostrzeżenie katastrofy czyni cię odpowiedzialnym za jej powstrzymanie?','Обязывает ли предвидение катастрофы её предотвратить?'],
    passages:[
      { kind:'film', sources:['three-official','three-production','three-new-yorker'], text:[
        'Paul rules while anticipating dangers to his empire and to the people closest to him. The film ties that burden to his isolation. Others have to act on reasons they cannot check, while the person who claims the widest view has few peers who can challenge it.',
        'Paul sprawuje władzę, przewidując zagrożenia dla imperium i najbliższych. Film wiąże ten ciężar z jego izolacją. Inni muszą działać na podstawie racji, których nie mogą sprawdzić, a człowiek roszczący sobie prawo do najszerszego oglądu ma niewielu równych sobie rozmówców.',
        'Пол правит, предвидя угрозы империи и самым близким людям. Фильм связывает это бремя с его одиночеством. Другие вынуждены действовать по причинам, которые не могут проверить, а у человека, претендующего на самое широкое видение, почти нет равных собеседников.',
      ]},
      { kind:'analysis', sources:['responsibility','consequences'], text:[
        'The problem has two parts. Better evidence can raise a leader’s duty to act, but responsibility also depends on what that leader can control. A prediction may be conditional, with different outcomes if people act differently. Treating it as a verdict can make it self-fulfilling. Ordering repression to prevent a rebellion, for example, can give people a reason to rebel.',
        'Problem ma dwie strony. Lepsze przesłanki mogą zwiększyć obowiązek działania, ale odpowiedzialność zależy też od tego, na co przywódca ma wpływ. Prognoza może być warunkowa: jeśli ludzie postąpią inaczej, zmieni się wynik. Potraktowanie jej jak wyroku może sprawić, że sama się spełni. Zarządzenie represji w celu powstrzymania buntu może na przykład dać ludziom powód do buntu.',
        'У проблемы две стороны. Более надёжные сведения могут усилить обязанность действовать, но ответственность зависит и от того, что правитель способен изменить. Прогноз может быть условным: при иных действиях людей изменится и исход. Если принять его за приговор, прогноз может осуществиться сам. Например, репрессии, призванные предотвратить восстание, могут дать повод восстать.',
      ]},
      { kind:'analysis', text:[
        'A modern forecasting system offers a narrower analogy. A model can omit possibilities, inherit assumptions or change the behaviour it measures. Asking who can audit it, challenge it and revise a decision built on it is more useful than deciding whether a seer is a machine. In both cases the burden falls on people, especially those with the least power to dispute the forecast.',
        'Współczesny system prognostyczny daje węższą analogię. Model może pomijać możliwości, dziedziczyć założenia albo zmieniać zachowania, które mierzy. Warto zapytać, kto może skontrolować model, zakwestionować go i zmienić opartą na nim decyzję. To pytanie mówi więcej niż porównanie jasnowidza do maszyny. W obu przypadkach ciężar spada na ludzi, szczególnie na tych, którzy mają najmniej możliwości podważenia prognozy.',
        'Современная система прогнозирования даёт более узкую аналогию. Модель может упускать возможности, наследовать предпосылки или менять измеряемое поведение. Полезнее спросить, кто может проверить модель, оспорить её и пересмотреть основанное на ней решение, чем решать, похож ли провидец на машину. В обоих случаях груз ложится на людей, особенно на тех, у кого меньше всего возможностей возразить.',
      ]},
    ],
  },
  {
    id:'monopoly',
    title:['Chani and the End of a Monopoly','Chani i kres monopolu','Чани и конец монополии'],
    deck:['A disputed supply chain becomes a question of self-rule.','Spór o łańcuch dostaw staje się pytaniem o samostanowienie.','Спор о цепочке поставок становится вопросом о самоуправлении.'],
    passages:[
      { kind:'film', sources:['three-production','three-wbur','three-bfi','three-time'], text:[
        'Chani works with Scytale’s group and the Guild in an attempt to take a sandworm off Arrakis. Her objective is political. An independent source of spice could weaken the imperial grip on her people’s world. The Guild needs spice to sustain interstellar navigation, so it has its own reason to join. Its ship is brought down during the extraction. Off-world production remains a possibility.',
        'Chani współpracuje z grupą Scytale’a i Gildią przy próbie wywiezienia czerwia z Arrakis. Jej cel jest polityczny. Niezależne źródło przyprawy mogłoby osłabić kontrolę imperium nad światem jej ludu. Gildia potrzebuje przyprawy do nawigacji międzygwiezdnej, więc kieruje się własnym interesem. Jej statek zostaje zestrzelony podczas próby wywiezienia czerwia. Produkcja poza Arrakis pozostaje możliwością.',
        'Чани сотрудничает с группой Скиталя и Гильдией в попытке вывезти песчаного червя с Арракиса. Её цель политическая. Независимый источник спайса мог бы ослабить хватку империи над миром её народа. Гильдии нужен спайс для межзвёздной навигации, и у неё есть своя причина присоединиться. При попытке вывезти червя корабль Гильдии сбивают. Производство за пределами Арракиса остаётся возможностью.',
      ]},
      { kind:'novel', access:{literature:true}, sources:['dune-ecology','messiah-primary','film-book'], text:[
        'Herbert already gives the conspirators an interest in removing a worm. In Messiah the enterprise is discussed rather than staged as Chani’s resistance operation. Dune’s ecology appendix connects the worm life cycle to sandtrout, trapped water and pre-spice masses. Melange emerges from a cycle sustained by place and time, so moving an adult worm is several steps removed from reliably harvesting spice elsewhere.',
        'Herbert już w powieści pokazuje zainteresowanie spiskowców wywiezieniem czerwia. W Mesjaszu mówi się o tym przedsięwzięciu, ale nie jest ono akcją ruchu oporu Chani. Dodatek ekologiczny do Diuny łączy cykl życia czerwia z pstrągami piaskowymi, uwięzioną wodą i masą przedprzyprawową. Melanż powstaje dzięki cyklowi, który wymaga odpowiedniego miejsca i czasu. Przeniesienie dorosłego czerwia to zaledwie jeden z etapów przed regularnym zbiorem przyprawy poza Arrakis.',
        'У Герберта заговорщики уже заинтересованы в вывозе червя. В «Мессии» об этом предприятии говорят, но оно не становится операцией сопротивления Чани. Экологическое приложение к «Дюне» связывает цикл червей с песчаной форелью, изоляцией воды и предспайсовой массой. Меланж возникает в цикле, которому нужны подходящее место и время. Перемещение взрослого червя — лишь один из шагов до надёжной добычи спайса за пределами Арракиса.',
      ]},
      { kind:'analysis', sources:['dune-ecology','republicanism'], text:[
        'A transport can succeed without an ecosystem taking hold. An established colony can persist without yielding a dependable harvest. Even a dependable harvest matters politically only if someone can buy, move and use it without the old ruler’s assent. Chani’s strategy opens that possibility. Whether it opens space for self-rule depends on who controls the new source, the routes and the terms of trade.',
        'Transport może się udać, choć ekosystem się nie przyjmie. Populacja może przetrwać, choć nie zapewni regularnych zbiorów. Nawet niezawodna produkcja nabiera znaczenia politycznego dopiero wtedy, gdy ktoś może kupić, przewieźć i wykorzystać przyprawę bez zgody dotychczasowego władcy. Strategia Chani otwiera tę możliwość. To, czy będzie z niej wynikało samostanowienie, zależy od kontroli nad nowym źródłem, szlakami i warunkami handlu.',
        'Перевозка может удаться, а экосистема — не прижиться. Устойчивая популяция ещё не даёт надёжного урожая. Даже стабильный урожай приобретает политическое значение, только когда кто-то может купить, перевезти и использовать спайс без согласия прежнего правителя. Стратегия Чани открывает эту возможность. Самоуправление зависит от того, кому достанутся новый источник, пути сообщения и право определять условия торговли.',
      ]},
    ],
  },
  {
    id:'programme',
    title:['The Women Who Designed the Future','Kobiety, które zaprojektowały przyszłość','Женщины, проектировавшие будущее'],
    deck:['The Sisterhood’s long horizon reaches into intimate decisions.','Dalekosiężny plan zakonu sięga najintymniejszych decyzji.','Дальняя перспектива ордена затрагивает самые личные решения.'],
    passages:[
      { kind:'analysis', sources:['one','two','dune-programme','kant','eugenics'], text:[
        'The Bene Gesserit seek durable influence through training, marriage, ancestry and access to rulers. Their programme pairs people across generations in pursuit of a Kwisatz Haderach, a figure expected to have powers of perception beyond the Sisterhood’s own. The Missionaria Protectiva operates through belief. The order spreads protective religious traditions that its members can later recognise and use. The Fremen who live with those traditions can interpret them for purposes of their own.',
        'Bene Gesserit dążą do trwałego wpływu poprzez szkolenie, małżeństwa, kontrolę rodowodów i dostęp do władców. Przez pokolenia dobierają pary w nadziei na pojawienie się Kwisatz Haderach, postaci obdarzonej zdolnością postrzegania wykraczającą poza możliwości zakonu. Missionaria Protectiva działa na gruncie wiary. Zakon rozpowszechnia ochronne tradycje religijne, które jego członkinie będą mogły później rozpoznać i wykorzystać. Fremeni żyjący w tych tradycjach nadają im również własne znaczenia.',
        'Бене Гессерит стремятся к долговременному влиянию через обучение, браки, родословные и доступ к правителям. Из поколения в поколение они подбирают пары в надежде на появление Квисатц Хадераха, чьё восприятие должно превзойти возможности ордена. Миссионария Протектива действует через веру. Орден распространяет защитные религиозные предания, которые его сёстры смогут впоследствии узнать и использовать. Фримены, живущие с этими преданиями, могут толковать их в собственных целях.',
      ]},
      { kind:'film', sources:['one','two','one-jessica'], text:[
        'Leto and Jessica are partners and Paul’s parents. Part One presents their intimacy without a formal marriage. In Part Two, Paul’s choice of Irulan shows the separate political function of a legal dynastic match: it can bind an imperial claim to another house. Marriage and private commitment carry different kinds of authority.',
        'Leto i Jessica są partnerami i rodzicami Paula. Pierwsza część ukazuje ich bliskość bez formalnego małżeństwa. W drugiej części wybór Irulany pokazuje odrębną funkcję prawną i polityczną związku dynastycznego: może on powiązać roszczenie do cesarskiej władzy z innym rodem. Małżeństwo i prywatna więź mają różną moc.',
        'Лето и Джессика — спутники и родители Пола. Первая часть показывает их близость без официального брака. Во второй части выбор Ирулан раскрывает отдельную политическую функцию законного династического союза: он связывает притязания на имперскую власть с другим Домом. У брака и личной связи разные формы влияния.',
      ]},
      { kind:'novel', access:{literature:true}, sources:['dune-programme','novel'], text:[
        'Jessica is Leto’s companion and the mother of his heir. In the novel she is his concubine and he has no legal wife. Her closeness to him confers influence and standing without creating the formal alliance a dynastic marriage would. Mohiam wanted an Atreides daughter. The third appendix identifies Feyd-Rautha as the intended partner for that daughter. Jessica bears Paul instead, interrupting a pairing that never takes place.',
        'Jessica jest towarzyszką Leta i matką jego dziedzica. W powieści jest jego konkubiną, a książę nie ma prawowitej żony. Bliska relacja daje jej wpływy i pozycję, ale nie ustanawia formalnego sojuszu, jaki tworzy małżeństwo dynastyczne. Mohiam oczekiwała córki Atrydów. Trzeci dodatek wskazuje Feyda-Rauthę jako przewidzianego dla niej partnera. Jessica rodzi Paula, udaremniając parę, która nigdy nie powstaje.',
        'Джессика — спутница Лето и мать его наследника. В романе она его наложница, а законной жены у герцога нет. Близость даёт ей влияние и положение, но не создаёт формального союза, который обеспечил бы династический брак. Мохиам ожидала дочь Атрейдесов. Третье приложение называет Фейда-Рауту её предполагаемым партнёром. Джессика рожает Пола, и задуманная пара так и не складывается.',
      ]},
      { kind:'film', sources:['two','two-margot','two-fenring'], text:[
        'Part Two gives Margot Fenring a separate assignment involving Feyd-Rautha. She evaluates him and reports a pregnancy to the Sisterhood. It preserves a branch of the Harkonnen line, rather than recreating the union that Jessica’s choice interrupted. The programme’s interest in a surviving bloodline can coexist with its fear of the person who carries it.',
        'W drugiej części Margot Fenring dostaje osobne zadanie związane z Feydem-Rauthą. Ocenia go i informuje zakon o ciąży. Pozwala to zachować odnogę rodu Harkonnenów, lecz nie odtwarza związku udaremnionego przez decyzję Jessiki. Zakon może chcieć zachować linię, a zarazem obawiać się człowieka, który ją reprezentuje.',
        'Во второй части Марго Фенринг получает отдельное поручение, связанное с Фейдом-Раутой. Она оценивает его и сообщает ордену о беременности. Так сохраняется ветвь Харконненов, но не восстанавливается союз, сорванный выбором Джессики. Орден может стремиться сохранить родословную и одновременно бояться её носителя.',
      ]},
      { kind:'analysis', sources:['kant','eugenics'], text:[
        'Neither the order’s expertise nor its view of the future gives it ownership of anyone’s body. Calling the programme eugenic points to its ranking of inherited traits and the power to enforce that ranking. Jessica and Margot exercise judgment within the institution, even as the institution works to make consent optional. Paul’s independence is one cost of treating agency as an obstacle the plan can engineer away.',
        'Ani wiedza zakonu, ani jego wizja przyszłości nie dają mu prawa do niczyjego ciała. Określenie programu jako eugenicznego wskazuje na hierarchię cech dziedzicznych i władzę narzucania tej hierarchii. Jessica i Margot podejmują własne decyzje wewnątrz instytucji, która usiłuje uczynić zgodę zbędną. Niezależność Paula jest jedną z konsekwencji potraktowania sprawczości jako przeszkody do usunięcia.',
        'Ни знания ордена, ни его представление о будущем не дают ему права распоряжаться чужим телом. Назвать программу евгенической — значит указать на ранжирование наследственных черт и возможность навязать эту иерархию. Джессика и Марго принимают решения внутри учреждения, которое стремится обойтись без согласия. Независимость Пола — одно из последствий попытки устранить человеческую самостоятельность как помеху плану.',
      ]},
    ],
  },
  {
    id:'person',
    title:['The Emperor and the Human Being','Cesarz i człowiek','Император и человек'],
    deck:['An intimate conflict can also be a disagreement about government.','Konflikt bliskich osób może być także sporem o rządzenie.','Личный конфликт может быть и спором о том, как править.'],
    passages:[
      { kind:'film', sources:['three-production','three-adaptation','three-wbur'], text:[
        'Part Three gives Chani an opposition movement and a political objective of her own. Irulan occupies the court as empress, with connections to the Sisterhood and reasons to act against Paul’s rule. Jessica is both his mother and the agent of a tradition that helped train him. These positions give each woman access to different kinds of power and place different limits on what she can choose.',
        'Trzecia część daje Chani ruch oporu i własny cel polityczny. Irulana zajmuje na dworze pozycję cesarzowej, ma związki z zakonem i powody, by działać przeciw rządom Paula. Jessica jest jego matką, ale też przedstawicielką tradycji, która go ukształtowała. Każda z tych pozycji daje dostęp do innego rodzaju władzy i inaczej ogranicza wybór.',
        'В третьей части у Чани есть движение сопротивления и собственная политическая цель. Ирулан находится при дворе как императрица, связана с орденом и имеет причины выступить против правления Пола. Джессика — его мать и представительница традиции, которая его воспитала. Каждое положение открывает свой доступ к власти и по-своему ограничивает выбор.',
      ]},
      { kind:'analysis', text:[
        'Marriage can sustain a claim to rule and leave those bound by it isolated. Kinship can create loyalty without authorising obedience. A leader may genuinely care for someone while making decisions for them that they would refuse. The measure of political change is whether those people gain a say over what comes next, including the right to disagree with a person they love.',
        'Małżeństwo może podtrzymać roszczenie do tronu, a zarazem osamotnić osoby, które wiąże. Pokrewieństwo może rodzić lojalność, ale nie nakazuje posłuszeństwa. Przywódca może szczerze się o kogoś troszczyć, a jednocześnie podejmować za tę osobę decyzje, których ona by nie zaakceptowała. Miarą zmiany politycznej jest to, czy ci ludzie zyskują wpływ na przyszłość, wraz z prawem do sprzeciwu wobec kogoś, kogo kochają.',
        'Брак может поддерживать право на престол и оставлять связанных им людей в одиночестве. Родство может порождать преданность, не требуя послушания. Правитель способен искренне заботиться о человеке и при этом принимать за него решения, с которыми тот не согласился бы. Мера политической перемены — получат ли эти люди голос в будущем, включая право спорить с теми, кого любят.',
      ]},
    ],
  },
  {
    id:'inheritance',
    title:['Who Inherits the Consequences?','Kto dziedziczy konsekwencje?','Кто наследует последствия?'],
    deck:['The next generation inherits institutions as well as a family name.','Kolejne pokolenie dziedziczy instytucje i nazwisko.','Следующее поколение наследует и фамилию, и институты.'],
    passages:[
      { kind:'film', sources:['three-production','three-time'], text:[
        'The film introduces Chani’s teenage twins, Leto and Ghanima, into a political order their parents helped create before they were born. Its closing movement asks who will care for them and what they will inherit when Paul can no longer decide their future. The film leaves that future open.',
        'Film wprowadza nastoletnie bliźnięta Chani, Leta i Ghanimę, do porządku politycznego, który ich rodzice współtworzyli jeszcze przed ich narodzinami. Finał stawia pytanie, kto się nimi zajmie i co odziedziczą, gdy Paul nie będzie już decydował o ich przyszłości. Film pozostawia tę przyszłość otwartą.',
        'Фильм вводит детей Чани, подростков-близнецов Лето и Ганиму, в политический порядок, созданный при участии их родителей ещё до их рождения. Финал ставит вопрос, кто будет о них заботиться и что они унаследуют, когда Пол перестанет определять их будущее. Фильм оставляет его открытым.',
      ]},
      { kind:'novel', access:{literature:true}, sources:['messiah-primary','film-book','three-time','children-primary'], text:[
        'Messiah places their birth at the point where Chani dies and Paul’s position changes. The film brings their existence forward and gives Chani time to raise them. A newborn heir can only be spoken for. A teenager can already ask whose account of the past is being handed down. In Children of Dune, Alia governs in their house’s name while the twins’ abilities make them politically valuable. Their inheritance also includes an Arrakis whose ecology is changing.',
        'W Mesjaszu narodziny bliźniąt zbiegają się ze śmiercią Chani i zmianą pozycji Paula. Film wprowadza je wcześniej i daje Chani czas na ich wychowanie. Za nowo narodzonego dziedzica mogą mówić wyłącznie inni. Nastolatek może już zapytać, czyją wersję przeszłości mu przekazują. W Dzieciach Diuny Alia rządzi w imieniu ich rodu, a zdolności bliźniąt czynią je ważnymi politycznie. Dziedziczą również Arrakis, którego ekologia się zmienia.',
        'В «Мессии» рождение близнецов совпадает со смертью Чани и переменой положения Пола. Фильм вводит их раньше и даёт Чани время их вырастить. За новорождённого наследника говорят другие. Подросток уже может спросить, чей рассказ о прошлом ему передают. В «Детях Дюны» Алия правит от имени их Дома, а способности близнецов делают их политически ценными. В наследство им достаётся и Арракис с меняющейся экологией.',
      ]},
      { kind:'analysis', text:[
        'An heir can benefit from arrangements they never made and suffer from bargains they never accepted. Accountability for choosing those arrangements lies with those who chose them. The work of the next generation is different. It can ask which obligations it has inherited and what authority it has to change them.',
        'Dziedzic może korzystać z porządku, którego nie tworzył, i cierpieć z powodu umów, których nie zawierał. Za wybór tych rozwiązań odpowiadają ich autorzy. Zadanie kolejnego pokolenia jest inne: może zapytać, jakie zobowiązania odziedziczyło i jaką ma władzę, by je zmienić.',
        'Наследник может пользоваться порядком, которого не создавал, и страдать от сделок, на которые не соглашался. За выбор этих порядков отвечают те, кто их установил. У следующего поколения другая задача: спросить, какие обязательства оно унаследовало и вправе ли их изменить.',
      ]},
    ],
  },
] as const satisfies readonly Section[];

export const authorNote: Tr = [
  'I watched Dune: Part Three in a cinema in December 2026. Its opening battle made me uncomfortable and brought Elem Klimov’s Come and See (1985) to mind. That was my own association as a viewer. What stayed with me was the distance between the language that makes a war sound necessary and the experience of people who have to live through it. I wanted this chapter to hold attention on that distance.',
  'W grudniu 2026 roku obejrzałam Diunę: Część trzecią w kinie. Otwierająca film bitwa wywołała we mnie dyskomfort i przywołała na myśl Idź i patrz (1985) Elema Klimowa. To moje osobiste skojarzenie jako widzki. Został ze mną rozdźwięk między językiem, który przedstawia wojnę jako konieczność, a doświadczeniem ludzi, którzy muszą przez nią przejść. Chciałam, by ten rozdział zatrzymał się przy tym rozdźwięku.',
  'В декабре 2026 года я смотрела «Дюну: Часть третью» в кинотеатре. Начальная битва вызвала у меня чувство дискомфорта и напомнила фильм Элема Климова «Иди и смотри» (1985). Это моя личная зрительская ассоциация. Со мной остался разрыв между языком, который выставляет войну необходимостью, и опытом людей, которым приходится её переживать. Мне хотелось задержать на этом разрыве внимание читателя.',
];
