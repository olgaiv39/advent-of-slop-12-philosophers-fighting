import { canRead, novels } from '../reading.js';
import type { Access, Requirement } from '../reading.js';
import type { Tr } from './sources.js';

export const views = ['actual','planned','contingency'] as const;
export type LineageView = typeof views[number];
export type Kinship = 'descent' | 'marriage' | 'intended' | 'influence' | 'interrupted' | 'alternative';
export const kinshipLabels: Record<Kinship,Tr> = {
  descent:['Biological descent','Pokrewieństwo biologiczne','Биологическое родство'],
  marriage:['Political marriage','Małżeństwo polityczne','Политический брак'],
  intended:['Intended reproduction','Planowane potomstwo','Запланированное потомство'],
  influence:['Institutional influence','Wpływ instytucji','Влияние института'],
  interrupted:['Interrupted plan','Przerwany plan','Сорванный план'],
  alternative:['Alternative strategy','Strategia rezerwowa','Запасная стратегия'],
};
export const lineageNodes = {
  order: ['Bene Gesserit','Bene Gesserit','Бене Гессерит'],
  baron: ['Baron Harkonnen','Baron Harkonnen','Барон Харконнен'],
  jessica: ['Jessica','Jessica','Джессика'],
  leto: ['Duke Leto','Książę Leto','Герцог Лето'],
  paul: ['Paul Atreides','Paul Atryda','Пол Атрейдес'],
  daughter: ['Intended Atreides daughter','Planowana córka Atrydów','Предполагавшаяся дочь Атрейдесов'],
  feyd: ['Feyd-Rautha','Feyd-Rautha','Фейд-Раута'],
  future: ['Hoped-for descendant','Oczekiwany potomek','Ожидаемый потомок'],
  margot: ['Lady Margot Fenring','Lady Margot Fenring','Леди Марго Фенринг'],
  reported: ['Reported pregnancy','Zgłoszona ciąża','Сообщение о беременности'],
  irulan: ['Princess Irulan','Księżniczka Irulana','Принцесса Ирулан'],
} as const satisfies Record<string, Tr>;
export type Person = keyof typeof lineageNodes;
export type Connection = { from: Person; to: Person; kind: Kinship; text: Tr; access?: Requirement };
export type Lineage = { view: LineageView; title: Tr; summary: Tr; access?: Requirement; edges: readonly Connection[] };

export const lineages: readonly Lineage[] = [
  {
    view:'actual',title:['Actual descent','Rzeczywiste pokrewieństwo','Фактическое родство'],
    summary:['Jessica’s decision brings forward a son whom the order cannot simply direct.','Decyzja Jessiki sprawia, że rodzi się syn, którym zakon nie może swobodnie kierować.','Решение Джессики приводит к рождению сына, которым орден не может просто управлять.'],
    edges:[
      {from:'order',to:'jessica',kind:'influence',text:['The Sisterhood trained Jessica and asked her to bear a daughter.','Zakon wyszkolił Jessikę i oczekiwał od niej urodzenia córki.','Орден обучил Джессику и поручил ей родить дочь.'],access:{film:1}},
      {from:'jessica',to:'paul',kind:'descent',text:['Jessica chose to bear Paul.','Jessica zdecydowała się urodzić Paula.','Джессика решила родить Пола.']},
      {from:'leto',to:'paul',kind:'descent',text:['Leto is Paul’s father and Jessica’s partner.','Leto jest ojcem Paula i partnerem Jessiki.','Лето — отец Пола и спутник Джессики.']},
      {from:'baron',to:'jessica',kind:'descent',text:['Jessica’s biological father.','Biologiczny ojciec Jessiki.','Биологический отец Джессики.'],access:{film:2}},
      {from:'paul',to:'irulan',kind:'marriage',text:['Paul announces a dynastic marriage at the end of Part Two. It links rival houses through the throne.','Pod koniec drugiej części Paul zapowiada małżeństwo dynastyczne. Łączy ono rywalizujące rody poprzez tron.','В финале второй части Пол объявляет о династическом браке, связывающем соперничающие Дома через престол.'],access:{film:2}},
      {from:'jessica',to:'daughter',kind:'interrupted',text:['The Atreides daughter envisaged by the programme was never born.','Przewidziana w planie córka Atrydów nigdy się nie urodziła.','Предусмотренная планом дочь Атрейдесов так и не родилась.'],access:novels},
    ],
  },
  {
    view:'planned',title:['Intended programme','Plan zakonu','Задуманная программа'],access:novels,
    summary:['A plan documented in Dune’s third appendix. The projected descendants are hypothetical.','Plan opisany w trzecim dodatku do Diuny. Przewidziani potomkowie są hipotetyczni.','План описан в третьем приложении к «Дюне». Предполагавшиеся потомки гипотетичны.'],
    edges:[
      {from:'order',to:'jessica',kind:'influence',text:['The Sisterhood places a reproductive demand on Jessica.','Zakon stawia Jessice wymaganie dotyczące potomstwa.','Орден предъявляет Джессике требование о потомстве.']},
      {from:'jessica',to:'daughter',kind:'intended',text:['Jessica was expected to bear an Atreides daughter by Leto.','Od Jessiki oczekiwano urodzenia Letu córki.','От Джессики ожидали рождения дочери от Лето.']},
      {from:'leto',to:'daughter',kind:'intended',text:['Leto would have been the intended daughter’s father.','Leto miał być ojcem planowanej córki.','Лето должен был стать отцом задуманной дочери.']},
      {from:'daughter',to:'feyd',kind:'intended',text:['The proposed pairing would bring the Atreides and Harkonnen lines together. It never occurred.','Zamierzona para miała połączyć linie Atrydów i Harkonnenów. Do związku nie doszło.','Предполагавшаяся пара должна была соединить ветви Атрейдесов и Харконненов. Союз не состоялся.']},
      {from:'daughter',to:'future',kind:'intended',text:['The never-born daughter would have been the planned descendant’s mother.','Nienarodzona córka miała być matką planowanego potomka.','Нерождённая дочь должна была стать матерью задуманного потомка.']},
      {from:'feyd',to:'future',kind:'intended',text:['The order hoped this union would produce its next-generation candidate.','Zakon liczył, że ten związek da kandydata w następnym pokoleniu.','Орден надеялся получить от этого союза кандидата в следующем поколении.']},
    ],
  },
  {
    view:'contingency',title:['Contingency','Plan rezerwowy','Запасной ход'],access:{film:2},
    summary:['Part Two depicts a separate effort to preserve a Harkonnen branch. Its result has a different status from the unfulfilled pairing.','Druga część pokazuje odrębną próbę zabezpieczenia linii Harkonnenów. Jej wynik ma inny status niż niezrealizowany związek.','Вторая часть показывает отдельную попытку сохранить ветвь Харконненов. Её результат имеет иной статус, чем несостоявшийся союз.'],
    edges:[
      {from:'order',to:'margot',kind:'influence',text:['Margot takes on a Sisterhood assignment and assesses Feyd.','Margot wykonuje zadanie zakonu i ocenia Feyda.','Марго выполняет поручение ордена и оценивает Фейда.']},
      {from:'margot',to:'feyd',kind:'alternative',text:['The Sisterhood pursues another way to retain this branch of the bloodline.','Zakon szuka innej drogi zachowania tej gałęzi rodu.','Орден ищет другой способ сохранить эту ветвь рода.']},
      {from:'margot',to:'reported',kind:'alternative',text:['Margot reports a pregnancy by Feyd. The film does not follow the child’s later life.','Margot informuje o ciąży z Feydem. Film nie śledzi późniejszego losu dziecka.','Марго сообщает о беременности от Фейда. Фильм не показывает дальнейшую судьбу ребёнка.']},
    ],
  },
];

export function getLineage(access: Access, requested: string) {
  const view = lineages.find(item => item.view === requested && canRead(access, item.access)) ?? lineages[0]!;
  return { ...view, edges: view.edges.filter(edge => canRead(access, edge.access)),
    available: lineages.filter(item => canRead(access, item.access)) };
}
