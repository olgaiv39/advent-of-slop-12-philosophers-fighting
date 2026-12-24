import type { Tr } from './sources.js';

export const supplyNodes = {
  arrakis: ['Arrakis','Arrakis','Арракис'],
  ecology: ['Sandworm ecology','Ekologia czerwi','Экология песчаных червей'],
  spice: ['Spice production','Produkcja przyprawy','Добыча спайса'],
  guild: ['Spacing Guild','Gildia Kosmiczna','Космическая гильдия'],
  transport: ['Interstellar transport','Transport międzygwiezdny','Межзвёздный транспорт'],
  leverage: ['Political leverage','Siła przetargowa','Политические рычаги'],
  throne: ['Imperial authority','Władza imperium','Имперская власть'],
  fremen: ['Fremen autonomy','Autonomia Fremenów','Автономия фрименов'],
  worm: ['Transported worm','Przewieziony czerw','Перевезённый червь'],
  habitat: ['Viable ecosystem','Trwały ekosystem','Жизнеспособная экосистема'],
  independent: ['Independent supply','Niezależna podaż','Независимые поставки'],
  buyers: ['Several institutions','Wiele instytucji','Несколько институтов'],
} as const satisfies Record<string, Tr>;
export type SupplyNode = keyof typeof supplyNodes;
export type Scenario = 0 | 1 | 2 | 3 | 4;
export const isScenario = (x: number): x is Scenario => x === 0 || x === 1 || x === 2 || x === 3 || x === 4;
export const primaryRoute = ['arrakis','ecology','spice','guild','transport','leverage','throne'] as const;
type Edge = { from: SupplyNode; to: SupplyNode; relation: 'supply' | 'contested' | 'conditional' };
const primaryEdges: readonly Edge[] = [
  {from:'arrakis',to:'ecology',relation:'supply'}, {from:'ecology',to:'spice',relation:'supply'},
  {from:'spice',to:'guild',relation:'supply'}, {from:'guild',to:'transport',relation:'supply'},
  {from:'transport',to:'leverage',relation:'supply'}, {from:'leverage',to:'throne',relation:'supply'},
  {from:'arrakis',to:'fremen',relation:'contested'}, {from:'throne',to:'fremen',relation:'contested'},
];

export function dependencyModel(scenario: Scenario) {
  const branch = (['worm','habitat','independent','buyers'] as const).slice(0, scenario);
  const edges = [...primaryEdges];
  if (scenario >= 1) edges.push({from:'ecology',to:'worm',relation:'conditional'});
  if (scenario >= 2) edges.push({from:'worm',to:'habitat',relation:'conditional'});
  if (scenario >= 3) edges.push({from:'habitat',to:'independent',relation:'supply'},{from:'independent',to:'guild',relation:'supply'});
  if (scenario >= 4) edges.push({from:'independent',to:'buyers',relation:'supply'},{from:'buyers',to:'leverage',relation:'contested'});
  return { branch, edges, alternativeSupply: scenario >= 3, accessDiversified: scenario === 4 };
}

type Judgment = { title:Tr; summary:Tr; concentration:Tr; bargaining:Tr; beneficiaries:Tr; vulnerability:Tr; question:Tr };
export const scenarios: readonly [Judgment,Judgment,Judgment,Judgment,Judgment] = [
  {
    title:['Arrakis alone','Tylko Arrakis','Только Арракис'],
    summary:['One viable source feeds the routes on which the Imperium depends.','Jedno działające źródło zasila szlaki, od których zależy imperium.','Один действующий источник питает пути, от которых зависит Империя.'],
    concentration:['Concentrated upstream. The Guild also controls transport.','Skupiona u źródła. Gildia kontroluje również transport.','Сосредоточена у источника. Гильдия также контролирует перевозки.'],
    bargaining:['Arrakis’s controller can threaten to withhold supply. The Guild can restrict movement.','Władca Arrakis może wstrzymać dostawy. Gildia może ograniczyć transport.','Владелец Арракиса может остановить поставки. Гильдия может ограничить перевозки.'],
    beneficiaries:['The ruler and institutions entitled to supply or transport.','Władca i instytucje mające dostęp do przyprawy lub transportu.','Правитель и учреждения с доступом к спайсу или перевозкам.'],
    vulnerability:['Worlds dependent on distant trade and communities exposed to extraction.','Światy zależne od handlu i wspólnoty dotknięte wydobyciem.','Миры, зависящие от торговли, и общины, затронутые добычей.'],
    question:['Can Fremen communities decide how the leverage is used?','Czy Fremeni mogą decydować o wykorzystaniu tej przewagi?','Могут ли фримены решать, как использовать эти рычаги?'],
  },
  {
    title:['A worm is transported','Czerw zostaje przewieziony','Червя перевозят'],
    summary:['A living organism changes hands. No new supply reaches the Guild.','Żywy organizm zmienia właściciela. Gildia nie otrzymuje nowych dostaw.','Живой организм переходит из рук в руки. Новых поставок Гильдия не получает.'],
    concentration:['Current production remains concentrated on Arrakis.','Produkcja nadal skupia się na Arrakis.','Текущая добыча по-прежнему сосредоточена на Арракисе.'],
    bargaining:['The transporter gains an option to investigate, and a threat rivals may take seriously.','Przewoźnik zyskuje możliwość dalszych prób i argument, który rywale mogą potraktować poważnie.','Перевозчик получает возможность дальнейших опытов и рычаг, который соперники могут счесть серьёзным.'],
    beneficiaries:['The institution holding the organism gains a potential advantage.','Instytucja, która przejęła organizm, uzyskuje potencjalną przewagę.','Учреждение, получившее организм, приобретает потенциальное преимущество.'],
    vulnerability:['The organism, its handlers and those still buying from a single source.','Organizm, jego opiekunowie i nabywcy nadal zależni od jednego dostawcy.','Организм, те, кто за ним ухаживает, и покупатели, всё ещё зависящие от одного источника.'],
    question:['Can the organism reproduce and complete its life cycle?','Czy organizm może się rozmnażać i zamknąć cykl życia?','Может ли организм размножаться и завершать жизненный цикл?'],
  },
  {
    title:['A viable ecosystem','Trwały ekosystem','Жизнеспособная экосистема'],
    summary:['The life cycle persists elsewhere. Harvest and distribution are unproven.','Cykl życia utrzymuje się gdzie indziej. Zbiory i dystrybucja nie są potwierdzone.','Жизненный цикл сохраняется в другом месте. Возможность добычи и сбыта ещё не подтверждена.'],
    concentration:['Production is still concentrated, with a credible ecological alternative.','Produkcja wciąż jest skupiona, lecz istnieje wiarygodna alternatywa ekologiczna.','Добыча всё ещё сосредоточена в одном месте, но появилась реальная экологическая альтернатива.'],
    bargaining:['The new habitat’s controller can negotiate access and investment.','Podmiot kontrolujący siedlisko może negocjować dostęp i inwestycje.','Тот, кто контролирует местообитание, может договариваться о доступе и инвестициях.'],
    beneficiaries:['The host could bargain with transporters and potential buyers.','Gospodarz siedliska może negocjować z przewoźnikami i potencjalnymi nabywcami.','Хозяин местообитания может вести переговоры с перевозчиками и будущими покупателями.'],
    vulnerability:['The new habitat and its inhabitants face pressure to expand extraction.','Nowe siedlisko i jego mieszkańcy stają pod presją zwiększania wydobycia.','Новое местообитание и его жители сталкиваются с давлением ради расширения добычи.'],
    question:['Can harvests be repeated without degrading the habitat?','Czy można ponawiać zbiory bez niszczenia siedliska?','Можно ли повторять сбор, не разрушая среду обитания?'],
  },
  {
    title:['Sustainable independent supply','Trwałe niezależne dostawy','Устойчивые независимые поставки'],
    summary:['Repeatable harvests and transport give the Guild a second supply route.','Powtarzalne zbiory i transport dają Gildii drugą drogę dostaw.','Повторяемая добыча и перевозки дают Гильдии второй путь поставок.'],
    concentration:['Two viable sources. The Guild’s control of transport can persist.','Dwa działające źródła. Gildia może nadal kontrolować transport.','Два действующих источника. Гильдия может сохранить контроль над перевозками.'],
    bargaining:['The Guild can switch suppliers. The throne’s threat to cut supply loses credibility.','Gildia może zmienić dostawcę. Groźba wstrzymania dostaw przez tron traci wiarygodność.','Гильдия может сменить поставщика. Угроза трона перекрыть поставки становится менее убедительной.'],
    beneficiaries:['Buyers with access to both routes and the new producer.','Nabywcy mający dostęp do obu szlaków oraz nowy producent.','Покупатели с доступом к обоим маршрутам и новый поставщик.'],
    vulnerability:['Either producer can still exclude communities from decisions about revenue and land.','Każdy producent nadal może wykluczać wspólnoty z decyzji o dochodach i ziemi.','Каждый поставщик по-прежнему может отстранять общины от решений о доходах и земле.'],
    question:['Who can trade without the producer’s or transporter’s permission?','Kto może handlować bez zgody producenta lub przewoźnika?','Кто может торговать без разрешения поставщика или перевозчика?'],
  },
  {
    title:['Several institutions gain access','Dostęp dla wielu instytucji','Несколько институтов получают доступ'],
    summary:['Several institutions gain enforceable access. The old monopoly can be replaced by other chokepoints.','Kilka instytucji uzyskuje egzekwowalny dostęp. W miejsce monopolu mogą wyrosnąć inne punkty kontroli.','Несколько институтов получают гарантированный доступ. Монополию могут сменить другие узкие места.'],
    concentration:['Production is distributed. Control of routes, contracts and reserves remains open.','Produkcja jest rozproszona. Kontrola szlaków, umów i zapasów pozostaje otwarta.','Добыча распределена. Контроль над маршрутами, договорами и резервами остаётся открытым вопросом.'],
    bargaining:['Buyers can resist a single producer. Producers may coordinate or bargain collectively.','Nabywcy mogą oprzeć się jednemu producentowi. Producenci mogą negocjować zbiorowo lub zawierać zmowy.','Покупатели могут противостоять одному поставщику. Поставщики могут выступать сообща или сговариваться.'],
    beneficiaries:['Institutions offered real terms of access, potentially including Fremen organisations.','Instytucje z rzeczywistym dostępem, potencjalnie także organizacje Fremenów.','Институты, получившие реальный доступ, возможно, включая организации фрименов.'],
    vulnerability:['Communities without contracts, transport capacity or authority to contest extraction.','Wspólnoty bez umów, możliwości transportu lub prawa do sprzeciwu wobec wydobycia.','Общины без договоров, транспорта или права оспаривать добычу.'],
    question:['Can affected communities refuse, renegotiate or keep the proceeds?','Czy zainteresowane wspólnoty mogą odmówić, negocjować lub zatrzymać dochody?','Могут ли затронутые общины отказать, пересмотреть условия или сохранить доходы?'],
  },
];
