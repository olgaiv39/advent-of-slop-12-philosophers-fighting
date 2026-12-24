import type { Debate } from '../debates.js';
import type { ExtensionSourceId, Tr } from './sources.js';

type ExtensionDebate = {
  id: string;
  title: Tr;
  question: Tr;
  dilemma: Tr;
  positions: readonly [Tr,Tr];
  rounds: readonly [readonly [Tr,Tr,Tr],readonly [Tr,Tr,Tr],readonly [Tr,Tr,Tr]];
  lens: Tr;
  sisterhood: Tr;
  link: Tr;
  reading: readonly (ExtensionSourceId | 'arendt' | 'consequences' | 'two')[];
};
export const newDebates = [
  {
    id:'burden-of-foresight',
    title:['The Burden of Foresight','Ciężar przewidywania','Бремя предвидения'],
    question:['Does greater predictive knowledge create greater moral responsibility?','Czy większa zdolność przewidywania zwiększa odpowiedzialność moralną?','Увеличивает ли лучшее знание будущего моральную ответственность?'],
    dilemma:[
      'Imagine an emperor who foresees danger to a distant settlement. A costly evacuation could save it, but a rival reading suggests the order itself may set the danger in motion. Those at risk cannot see either forecast.',
      'Wyobraź sobie cesarza, który przewiduje zagrożenie dla odległej osady. Kosztowna ewakuacja mogłaby ją ocalić, ale inna interpretacja wizji sugeruje, że to rozkaz wywoła niebezpieczeństwo. Zagrożeni nie mają dostępu do żadnej z prognoz.',
      'Представьте императора, предвидящего угрозу далёкому поселению. Дорогая эвакуация может спасти жителей, но другое прочтение видения предполагает, что сам приказ запустит бедствие. Людям в опасности недоступен ни один прогноз.',
    ],
    positions:[
      ['Stronger evidence brings greater duty','Mocniejsze przesłanki zwiększają obowiązek','Более сильные доказательства усиливают долг'],
      ['Control sets the limit of responsibility','Zakres wpływu wyznacza granice odpowiedzialności','Ответственность ограничена возможностью влиять'],
    ],
    rounds:[
      [
        ['When does a warning become an obligation?','Kiedy ostrzeżenie staje się obowiązkiem?','Когда предупреждение становится обязанностью?'],
        ['A reliable warning changes what counts as reasonable care. A leader who can warn the settlement or prepare transport has a reason to do so even if evacuation remains optional.','Wiarygodne ostrzeżenie zmienia to, czego wymaga należyta staranność. Przywódca, który może ostrzec osadę lub przygotować transport, ma powód, by to zrobić, nawet jeśli ewakuacja pozostanie dobrowolna.','Надёжное предупреждение меняет меру разумной осмотрительности. Если правитель может предупредить поселение или подготовить транспорт, у него есть основание это сделать, даже если эвакуация останется добровольной.'],
        ['A leader can be answerable for failing to warn without being answerable for the disaster itself. Information does not confer the power to avert everything it reveals.','Przywódca może odpowiadać za zaniechanie ostrzeżenia, ale nie za samą katastrofę. Wiedza nie daje automatycznie możliwości odwrócenia każdej ujawnionej szkody.','Правитель может отвечать за то, что не предупредил людей, но не за само бедствие. Знание не даёт власти предотвратить всё, что оно обнаруживает.'],
      ],
      [
        ['What if the forecast changes behaviour?','Co, jeśli prognoza zmienia zachowanie?','Что, если прогноз меняет поведение?'],
        ['Model more than one response. A voluntary alert, a temporary measure and compulsory evacuation may yield different outcomes. The obligation is to keep options open while testing them.','Rozważ różne reakcje. Dobrowolne ostrzeżenie, środek tymczasowy i przymusowa ewakuacja mogą mieć inne skutki. Obowiązek polega na sprawdzaniu możliwości bez przedwczesnego zamykania drogi odwrotu.','Рассмотрите несколько ответов. Добровольное предупреждение, временная мера и принудительная эвакуация могут дать разные результаты. Долг состоит в том, чтобы проверять варианты, оставляя пути отступления.'],
        ['Public trust is part of the situation being forecast. When a ruler can neither share the evidence nor learn from dissent, issuing an order may hide weak knowledge behind coercion.','Zaufanie publiczne jest częścią prognozowanej sytuacji. Gdy władca nie potrafi ujawnić przesłanek ani uczyć się ze sprzeciwu, rozkaz może zakryć niepewną wiedzę przymusem.','Общественное доверие входит в саму прогнозируемую ситуацию. Если правитель не может раскрыть основания и учиться у несогласных, приказ рискует прикрыть недостаток знания принуждением.'],
      ],
      [
        ['Every visible future carries a loss. Who chooses?','Każda widoczna przyszłość niesie stratę. Kto decyduje?','Каждое видимое будущее несёт потерю. Кто решает?'],
        ['If delay would predictably make serious harm worse, passivity is itself a choice. Act on the best available evidence, record the alternatives and accept an inquiry afterward.','Jeśli zwłoka przewidywalnie pogłębi poważną szkodę, bierność również jest wyborem. Działaj zgodnie z najlepszymi przesłankami, zapisz alternatywy i poddaj decyzję późniejszej kontroli.','Если промедление предсказуемо увеличивает серьёзный вред, бездействие само становится выбором. Действуйте по лучшим данным, зафиксируйте альтернативы и согласитесь на последующую проверку.'],
        ['A choice among predicted losses is still made by someone with a standpoint. Give the threatened people power to refuse risks that the ruler would never have accepted for their own household.','Wyboru między przewidywanymi stratami dokonuje ktoś z określonej perspektywy. Daj zagrożonym prawo odmowy ryzyka, którego władca nigdy nie podjąłby w imieniu własnego domu.','Выбор между предвидимыми потерями делает человек со своей точки зрения. Дайте тем, кто под угрозой, право отвергнуть риск, на который правитель не согласился бы для собственной семьи.'],
      ],
    ],
    lens:[
      'Accounts of moral responsibility distinguish what someone could reasonably know from what they could control. A consequentialist can weigh expected effects while still asking who gets to challenge the evidence. Neither idea requires settling determinism in advance.',
      'Teorie odpowiedzialności moralnej odróżniają to, czego można się było rozsądnie dowiedzieć, od tego, na co miało się wpływ. Konsekwencjalista może brać pod uwagę oczekiwane skutki, a jednocześnie pytać, kto ma prawo zakwestionować dane. Żadne z tych podejść nie wymaga wcześniejszego rozstrzygnięcia sporu o determinizm.',
      'Теории моральной ответственности различают то, что человек мог разумно знать, и то, что он мог изменить. Консеквенциалист может оценивать ожидаемые последствия и всё же спрашивать, кто вправе оспаривать данные. Ни одна из идей не требует заранее решить спор о детерминизме.',
    ],
    sisterhood:['Knowledge confined to an order gives outsiders little means to contest its decisions.','Wiedza zastrzeżona dla zakonu daje osobom spoza niego niewiele możliwości podważania jego decyzji.','Знание, замкнутое внутри ордена, оставляет посторонним мало возможностей оспаривать его решения.'],
    link:['Part Three frames Paul’s reign through visions of danger and choices with terrible consequences. The evacuation is an invented dilemma.','Trzecia część pokazuje rządy Paula przez wizje zagrożenia i wybory o strasznych konsekwencjach. Ewakuacja to dylemat wymyślony na potrzeby atlasu.','Третья часть показывает правление Пола через видения угроз и решения с тяжёлыми последствиями. Эвакуация — придуманная для атласа дилемма.'],
    reading:['three-official','three-production','responsibility','consequences'],
  },
  {
    id:'breaking-monopoly',
    title:['The Right to Break a Monopoly','Prawo do przełamania monopolu','Право разрушить монополию'],
    question:['Can disrupting a system on which others depend be ethically justified?','Czy wolno zakłócić działanie systemu, od którego zależą inni?','Можно ли нарушить работу системы, от которой зависят другие?'],
    dilemma:[
      'A resistance group could help create an alternative to an imperial supply network. Its prospective ally wants exclusive distribution rights. Small settlements already depend on goods moved through that network.',
      'Ruch oporu może pomóc zbudować alternatywę dla imperialnej sieci dostaw. Potencjalny sojusznik żąda wyłączności na dystrybucję. Małe osady są już zależne od towarów przewożonych przez tę sieć.',
      'Сопротивление может помочь создать альтернативу имперской сети поставок. Потенциальный союзник требует исключительных прав на распределение. Небольшие поселения уже зависят от товаров, которые идут по этой сети.',
    ],
    positions:[
      ['Create an alternative now','Stwórz alternatywę teraz','Создать альтернативу сейчас'],
      ['Secure public safeguards first','Najpierw zapewnij publiczne zabezpieczenia','Сначала обеспечить публичные гарантии'],
    ],
    rounds:[
      [
        ['Is dependence already a harm?','Czy zależność sama w sobie szkodzi?','Причиняет ли зависимость вред сама по себе?'],
        ['A ruler can dominate a population without interrupting a single shipment. The unchecked ability to close the route lets the ruler dictate terms. A second route can change the negotiation before it moves any goods.','Władca może podporządkować sobie ludność, nie zatrzymując ani jednej dostawy. Niekontrolowana możliwość zamknięcia szlaku pozwala mu dyktować warunki. Drugi szlak może zmienić negocjacje, zanim przewiezie pierwszy towar.','Правитель может господствовать, не прервав ни одной поставки. Неконтролируемая возможность закрыть маршрут позволяет ему диктовать условия. Второй маршрут меняет переговоры ещё до перевозки первого груза.'],
        ['Reliability is a genuine social good. Settlements with no reserves are likely to pay first if a contest over ownership interrupts the trade they depend on.','Niezawodność jest rzeczywistym dobrem społecznym. Osady bez zapasów zapewne zapłacą jako pierwsze, jeśli spór o własność przerwie handel, od którego zależą.','Надёжность — реальное общественное благо. Поселения без запасов, вероятно, заплатят первыми, если спор о собственности прервёт нужную им торговлю.'],
      ],
      [
        ['The ally wants exclusive rights. Do you agree?','Sojusznik żąda wyłączności. Zgadasz się?','Союзник требует исключительных прав. Согласитесь?'],
        ['Accept a time-limited agreement with transparent exit terms. The alternative route needs someone with the means to build it, and immediate bargaining power can buy time to organise shared ownership.','Przyjmij umowę ograniczoną w czasie, z przejrzystymi warunkami wyjścia. Alternatywny szlak wymaga partnera, który potrafi go zbudować, a większa siła przetargowa może dać czas na zorganizowanie wspólnej własności.','Согласитесь на ограниченный срок и прозрачные условия выхода. Альтернативный путь должен кто-то построить, а новые рычаги переговоров могут дать время для организации общей собственности.'],
        ['An exit clause matters only if someone can enforce it. A new distributor can turn a temporary advantage into lasting power, especially once traders and settlements organise around its contracts.','Klauzula wyjścia ma znaczenie tylko wtedy, gdy można ją wyegzekwować. Nowy dystrybutor może zamienić chwilową przewagę w trwałą władzę, szczególnie gdy kupcy i osady oprą na jego umowach swoje działanie.','Условие выхода имеет смысл, только если его можно обеспечить. Новый распределитель может превратить временное преимущество в постоянную власть, особенно когда торговцы и поселения привыкают к его договорам.'],
      ],
      [
        ['What would justify risking a transition?','Co uzasadniałoby ryzyko zmiany?','Чем можно оправдать риск перехода?'],
        ['If the ruler uses dependence to deny meaningful political voice, waiting for unanimity entrenches that power. Protect essential shipments, then give communities a credible option to leave.','Jeśli władca wykorzystuje zależność, by odbierać wspólnotom głos, oczekiwanie na jednomyślność utrwala ten stan. Zabezpiecz podstawowe dostawy, a potem daj wspólnotom realną możliwość odejścia.','Если правитель использует зависимость, чтобы лишить общины голоса, ожидание единогласия закрепляет его власть. Обеспечьте необходимые поставки, а затем дайте общинам реальную возможность уйти.'],
        ['Let those who face shortages co-design emergency reserves and access rules. The transition begins when they can contest both the old monopoly and its alternative, rather than when a new owner appears.','Pozwól zagrożonym niedoborem współtworzyć zapasy awaryjne i zasady dostępu. Zmiana zaczyna się, gdy mogą zakwestionować zarówno stary monopol, jak i jego alternatywę, a nie wtedy, gdy pojawia się nowy właściciel.','Пусть те, кому грозит нехватка, участвуют в создании резервов и правил доступа. Переход начинается, когда они могут оспаривать и старую монополию, и её замену, а не когда появляется новый хозяин.'],
      ],
    ],
    lens:['Republican freedom concerns vulnerability to uncontrolled power, including power that has not yet been used. Consequentialist reasoning adds a question about who bears the disruptions of a transition.','Republikańska wolność dotyczy narażenia na niekontrolowaną władzę, także niewykorzystaną. Konsekwencjalizm dodaje pytanie o to, kto ponosi koszty zakłóceń w czasie zmiany.','Республиканская свобода касается уязвимости перед неконтролируемой властью, даже если ею ещё не воспользовались. Консеквенциализм добавляет вопрос о том, кто платит за перебои во время перехода.'],
    sisterhood:['A change of supplier could leave power over routes, credits and succession in familiar hands.','Zmiana dostawcy może pozostawić kontrolę nad szlakami, kredytem i sukcesją w dotychczasowych rękach.','Смена поставщика может оставить власть над маршрутами, кредитами и наследованием в прежних руках.'],
    link:['Chani joins the attempt to remove a sandworm from Arrakis. Independent spice production is a hoped-for political outcome, beyond what a transport alone establishes.','Chani przyłącza się do próby wywiezienia czerwia z Arrakis. Niezależna produkcja przyprawy to oczekiwany skutek polityczny, którego sam transport nie zapewnia.','Чани участвует в попытке вывезти червя с Арракиса. Независимая добыча спайса — желанная политическая цель, которая не достигается одной перевозкой.'],
    reading:['three-bfi','three-wbur','republicanism','consequences'],
  },
  {
    id:'designing-humanity',
    title:['The Right to Design Humanity','Prawo do projektowania ludzkości','Право проектировать человечество'],
    question:['Can a collective claim authority over individual reproductive choices?','Czy wspólnota może rościć sobie władzę nad indywidualnymi decyzjami rozrodczymi?','Может ли коллектив претендовать на власть над репродуктивным выбором человека?'],
    dilemma:[
      'Imagine a society facing a long-term hereditary health crisis. Its council can provide screening and care, or prescribe who may have children. People disagree about which traits are harms, which are differences and who should decide.',
      'Wyobraź sobie społeczeństwo zmagające się z długotrwałym kryzysem zdrowotnym o podłożu dziedzicznym. Rada może zapewnić badania i opiekę albo wskazywać, komu wolno mieć dzieci. Ludzie nie zgadzają się co do tego, które cechy oznaczają krzywdę, które są przejawem różnorodności i kto ma rozstrzygać.',
      'Представьте общество перед долговременным кризисом наследственного здоровья. Совет может предоставить обследования и помощь либо предписывать, кому разрешено иметь детей. Люди спорят о том, какие черты причиняют вред, какие выражают разнообразие и кто должен решать.',
    ],
    positions:[
      ['A collective duty warrants safeguards','Wspólny obowiązek uzasadnia zabezpieczenia','Общий долг оправдывает меры защиты'],
      ['Reproductive decisions belong to individuals','Decyzje rozrodcze należą do jednostek','Репродуктивный выбор принадлежит человеку'],
    ],
    rounds:[
      [
        ['What can be owed to people not yet born?','Co jesteśmy winni ludziom, którzy jeszcze się nie urodzili?','Что мы должны тем, кто ещё не родился?'],
        ['A public institution can owe future people research, good information and equitable care. Treating every decision as purely private could leave avoidable burdens with families who have the least support.','Instytucja publiczna może mieć wobec przyszłych ludzi obowiązek badań, rzetelnej informacji i równego dostępu do opieki. Traktowanie każdej decyzji jako czysto prywatnej może zostawić możliwe do uniknięcia ciężary rodzinom o najsłabszym wsparciu.','Публичное учреждение может быть обязано будущим людям исследованиями, достоверной информацией и равным доступом к помощи. Если считать любое решение сугубо личным, предотвратимые трудности могут остаться семьям с наименьшей поддержкой.'],
        ['A duty to provide care says nothing about a right to decide who may be born. The council cannot use the future as a proxy to overrule people whose bodies and lives are at stake.','Obowiązek zapewnienia opieki nie daje prawa rozstrzygania, kto może się urodzić. Rada nie może powoływać się na przyszłość, by unieważniać decyzje ludzi, o których ciało i życie chodzi.','Обязанность обеспечить помощь не даёт права решать, кому можно родиться. Совет не может ссылаться на будущее, чтобы отменять решения людей, чьи тела и жизни затронуты.'],
      ],
      [
        ['When does advice become pressure?','Kiedy porada zmienia się w nacisk?','Когда совет превращается в давление?'],
        ['Universal access and protections against pressure can make advice valuable. Independent counselling and material support for any decision give people more real choices than a ban on public involvement.','Powszechny dostęp i ochrona przed naciskiem mogą uczynić poradę wartościową. Niezależne doradztwo i wsparcie materialne przy każdej decyzji dają ludziom więcej realnych możliwości niż zakaz udziału instytucji publicznych.','Всеобщий доступ и защита от давления могут сделать консультацию полезной. Независимая помощь и материальная поддержка при любом решении дают больше реального выбора, чем запрет на участие публичных учреждений.'],
        ['A nominal choice is hollow when refusing a test costs housing, care or social standing. Who sets the target traits and who experiences the resulting stigma are part of the ethical question.','Formalny wybór jest pusty, jeśli odmowa badania oznacza utratę mieszkania, opieki lub pozycji społecznej. Pytanie etyczne obejmuje to, kto ustala pożądane cechy i kto doświadcza wynikającego z tego piętna.','Формальный выбор пуст, если отказ от теста стоит жилья, помощи или общественного положения. В этический вопрос входит то, кто задаёт желаемые признаки и кого стигматизирует эта система.'],
      ],
      [
        ['The council asks for an emergency power. Where is the boundary?','Rada prosi o nadzwyczajne uprawnienia. Gdzie jest granica?','Совет просит чрезвычайных полномочий. Где граница?'],
        ['Make institutions responsible for offering help, funding care and preventing discrimination. Grant oversight over the system of support, with no authority to allocate partners or births.','Obciąż instytucje obowiązkiem pomocy, finansowania opieki i zapobiegania dyskryminacji. Daj im nadzór nad systemem wsparcia, bez uprawnień do przydzielania partnerów ani decydowania o narodzinach.','Возложите на учреждения обязанность предлагать помощь, финансировать уход и предотвращать дискриминацию. Дайте им надзор за системой поддержки без права назначать партнёров или решать, кому рожать.'],
        ['Require an independent right of refusal even when aggregate benefits seem high. A right that evaporates in an emergency invites institutions to keep declaring emergencies.','Zapewnij niezależne prawo odmowy, nawet gdy łączne korzyści wydają się duże. Prawo, które znika w kryzysie, zachęca instytucje do ogłaszania kolejnych sytuacji wyjątkowych.','Сохраните независимое право отказа, даже если общая польза кажется большой. Право, исчезающее при чрезвычайной ситуации, побуждает институты объявлять новые чрезвычайные ситуации.'],
      ],
    ],
    lens:['Kant’s humanity formulation asks whether a policy respects people as agents with ends of their own. The history of eugenics gives concrete reasons to scrutinise coercion, discrimination and whose preferences get counted.','Kantowska formuła człowieczeństwa pyta, czy polityka szanuje ludzi jako osoby z własnymi celami. Historia eugeniki daje konkretne powody, by badać przymus, dyskryminację i to, czyje preferencje są uwzględniane.','Кантовская формула человечности спрашивает, уважает ли политика людей как субъектов с собственными целями. История евгеники даёт конкретные причины проверять принуждение, дискриминацию и то, чьи предпочтения учитываются.'],
    sisterhood:['The Sisterhood’s long horizon does not settle who can consent on behalf of people living now.','Długi horyzont zakonu nie rozstrzyga, kto może wyrazić zgodę w imieniu żyjących dziś ludzi.','Дальний горизонт ордена не решает, кто вправе давать согласие от имени живущих сегодня.'],
    link:['Part Two depicts Margot’s assignment involving Feyd. Her mission shows how the order treats a prospective birth as institutional leverage. The public-health case is a separate thought experiment.','Druga część pokazuje zadanie Margot związane z Feydem. Jej misja ujawnia, jak zakon wykorzystuje przyszłe narodziny jako narzędzie wpływu. Przypadek zdrowia publicznego to oddzielny eksperyment myślowy.','Во второй части показано поручение Марго, связанное с Фейдом. Оно показывает, как орден превращает перспективу рождения в рычаг. Случай со здоровьем общества — отдельный мысленный эксперимент.'],
    reading:['two','two-margot','two-fenring','kant','eugenics'],
  },
  {
    id:'liberation-becomes-empire',
    title:['When Liberation Becomes Empire','Gdy wyzwolenie staje się imperium','Когда освобождение становится империей'],
    question:['When does a movement for liberation become another structure of domination?','Kiedy ruch wyzwoleńczy staje się kolejną strukturą dominacji?','Когда освободительное движение превращается в новую структуру господства?'],
    dilemma:[
      'A liberation coalition has won control of the capital. The old regime’s administrators offer to keep water and trade moving. Their tools include emergency powers and an army the coalition can now send beyond its borders.',
      'Koalicja wyzwoleńcza przejęła stolicę. Urzędnicy starego ustroju proponują utrzymanie dostaw wody i handlu. Dysponują jednak nadzwyczajnymi uprawnieniami i armią, którą koalicja może wysłać poza granice.',
      'Коалиция освобождения взяла столицу. Администраторы старого режима предлагают поддерживать водоснабжение и торговлю. Их инструменты включают чрезвычайные полномочия и армию, которую коалиция теперь может послать за границы.',
    ],
    positions:[
      ['Use the institutions under a mandate','Użyj instytucji w ramach mandatu','Использовать институты в рамках мандата'],
      ['Distribute power before using it','Rozprosz władzę przed jej użyciem','Распределить власть прежде, чем применять её'],
    ],
    rounds:[
      [
        ['What does victory authorise?','Do czego uprawnia zwycięstwo?','На что даёт право победа?'],
        ['The victors inherit duties to people who need services tomorrow. Keeping competent staff under a new public mandate can protect those people while the constitution is debated.','Zwycięzcy przejmują obowiązki wobec ludzi, którzy jutro będą potrzebowali usług. Pozostawienie kompetentnych urzędników pod nowym publicznym mandatem może tych ludzi chronić, gdy toczy się debata o konstytucji.','Победители наследуют обязанности перед людьми, которым завтра понадобятся услуги. Компетентные сотрудники под новым публичным мандатом могут защитить их, пока обсуждается конституция.'],
        ['The authority to defeat an oppressor is narrower than the authority to rule strangers. Keeping the same means of compulsion gives yesterday’s emergency leadership an incentive to find new threats.','Prawo do pokonania ucisku jest węższe niż prawo do rządzenia obcymi. Zachowanie tych samych środków przymusu daje wczorajszemu kierownictwu kryzysowemu powód, by znajdować nowe zagrożenia.','Право победить угнетателя уже права управлять посторонними. Сохранение прежних средств принуждения даёт вчерашнему чрезвычайному руководству стимул искать новые угрозы.'],
      ],
      [
        ['What happens when followers act in the leader’s name?','Co, gdy zwolennicy działają w imieniu wodza?','Что происходит, когда сторонники действуют от имени вождя?'],
        ['Leaders can be responsible for foreseeable misuse of doctrines and powers they promote. Publish command limits and enforce them against allies as well as rivals.','Przywódcy mogą odpowiadać za przewidywalne nadużycia doktryn i uprawnień, które propagują. Ujawnij granice dowodzenia i egzekwuj je wobec sojuszników tak samo jak przeciwników.','Лидеры могут отвечать за предсказуемое злоупотребление доктринами и полномочиями, которые продвигают. Сделайте пределы командования публичными и применяйте их как к союзникам, так и к противникам.'],
        ['A leader cannot disclaim every act carried out under their banner while continuing to profit from the obedience it commands. Followers also need institutions that can question orders and refuse them.','Przywódca nie może odcinać się od każdego czynu dokonanego pod jego sztandarem, a zarazem korzystać z posłuszeństwa, jakie budzi. Zwolennicy również potrzebują instytucji, które umożliwią kwestionowanie rozkazów i odmowę.','Вождь не может отречься от каждого поступка под своим знаменем, продолжая пользоваться послушанием, которое оно вызывает. Сторонникам также нужны институты, позволяющие оспаривать приказы и отказываться от них.'],
      ],
      [
        ['What would show that liberation survived victory?','Co dowodziłoby, że wyzwolenie przetrwało zwycięstwo?','Что показало бы, что освобождение пережило победу?'],
        ['A government that can be removed, audited and prevented from extending emergency powers still has a case for using inherited institutions to govern. Make the test practical and time-bound.','Rząd, który można odwołać, skontrolować i powstrzymać przed przedłużaniem stanu wyjątkowego, może zasadnie korzystać z odziedziczonych instytucji. Niech ten sprawdzian będzie praktyczny i ograniczony w czasie.','Правительство, которое можно отстранить, проверить и лишить продлеваемых чрезвычайных полномочий, ещё может оправдать использование унаследованных институтов. Пусть проверка будет практической и ограниченной по времени.'],
        ['Ask whether the people most affected can act together without the movement’s permission. If organising an opposition risks losing food or protection, the old pattern survives in new colours.','Zapytaj, czy najbardziej dotknięci mogą działać wspólnie bez zgody ruchu. Jeśli organizowanie opozycji grozi utratą żywności lub ochrony, dawny wzorzec trwa pod nowymi barwami.','Спросите, могут ли самые затронутые люди действовать сообща без разрешения движения. Если создание оппозиции грозит потерей еды или защиты, старый порядок сохранился под новыми знамёнами.'],
      ],
    ],
    lens:['Arendt separates power generated by people acting together from violence as an instrument. The distinction lets us ask whether a successful movement still has public support that can be withdrawn after it acquires force.','Arendt odróżnia władzę wyrastającą ze wspólnego działania od przemocy jako narzędzia. To rozróżnienie pozwala zapytać, czy zwycięski ruch po zdobyciu siły nadal zależy od publicznego poparcia, które można mu odebrać.','Арендт различает власть, возникающую из совместного действия, и насилие как инструмент. Это позволяет спросить, остаётся ли победившее движение зависимым от общественной поддержки, которую можно отозвать, когда у него появилась сила.'],
    sisterhood:['A prophecy can coordinate resistance and then become a public reason why resistance to the new ruler is forbidden.','Proroctwo może skoordynować opór, a później stać się publicznym uzasadnieniem zakazu oporu wobec nowego władcy.','Пророчество может объединить сопротивление, а затем стать публичным оправданием запрета сопротивляться новому правителю.'],
    link:['Part Three depicts one front of a war waged in Paul’s name after his rise. The invented coalition lets readers consider who may authorise force after a victory.','Trzecia część pokazuje jeden front wojny prowadzonej w imieniu Paula po jego dojściu do władzy. Wymyślona koalicja pozwala zapytać, kto po zwycięstwie może upoważnić do użycia siły.','Третья часть показывает один фронт войны, которую ведут от имени Пола после его восхождения. Придуманная коалиция позволяет спросить, кто после победы вправе разрешить применение силы.'],
    reading:['three-director','three-production','arendt','republicanism'],
  },
] as const satisfies readonly ExtensionDebate[];

export const newDebateIds = newDebates.map(item => item.id);
export const isNewDebate = (id: string) => newDebateIds.some(candidate => candidate === id);
export function extensionDebates(translate: (text: Tr) => string): Debate[] {
  return newDebates.map(item => ({
    id: item.id, title: translate(item.title), question: translate(item.question), dilemma: translate(item.dilemma),
    positions: [translate(item.positions[0]), translate(item.positions[1])],
    rounds: item.rounds.map(([context, a, b]) => [translate(context), translate(a), translate(b)] as const),
    lens: translate(item.lens), sisterhood: translate(item.sisterhood), reading: item.reading,
    facts: [[0, 'Part Three · Narrative connection', translate(item.link)]],
  }));
}
