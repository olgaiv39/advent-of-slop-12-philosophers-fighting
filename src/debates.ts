import type { Fact } from './world';

export interface Debate {
  id: string;
  title: string;
  question: string;
  dilemma: string;
  positions: readonly [string, string];
  rounds: readonly (readonly [context: string, a: string, b: string])[];
  lens: string;
  reading: readonly string[];
  sisterhood: string;
  facts: readonly Fact[];
}

export const debates: Debate[] = [
  {
    id:'free-will', title:'Free will vs predestination', question:'Can a person who sees the future still choose freely?',
    dilemma:'Imagine the Atreides heir can glimpse two futures after accepting the Arrakis fief. In one, refusing the political role others expect of him brings disaster close to home. In the other, accepting protects his household but binds distant people to decisions they never make.',
    positions:['Foresight enlarges agency','Foresight narrows agency'],
    rounds:[
      ['What does a vision add?', 'A vision adds information, much as knowledge of the desert adds choices about when to travel. You can compare outcomes and decide what to protect. Knowing a constraint can be the beginning of freedom.', 'The observer becomes a captive of the futures they can see. A person who treats a vision as more authoritative than someone present gives the imagined future a vote that the living cannot challenge.'],
      ['The prediction enters the situation.', 'A vision can be conditional. The response is to make smaller, reversible commitments and revise as circumstances change. A changing forecast describes a changing field of action.', 'People behave differently around a person who claims to foresee the future. Their loyalty or fear can make the prediction come true. Being the cause of an outcome differs from merely observing it.'],
      ['Suppose every visible path carries a cost.', 'Necessity does not end responsibility. It makes the allocation of risk central. The decision can still be freer when reasons are understood, disclosed where possible and challenged by others.', 'If the decision maker cannot imagine an alternative outside the forecast, there is no meaningful public test of necessity. Even a perceptive ruler can mistake the limits of their own imagination for the limits of history.'],
    ],
    lens:'Spinoza distinguishes acting through understanding from being driven by causes we do not understand. The fit with prescience is an editorial analogy. It does not imply that Spinoza would endorse either reconstructed position.',
    reading:['spinoza'],sisterhood:'The Sisterhood seeks wider vision because vision appears to enlarge control. Its succession plan depends on the very agency that makes its candidate hard to direct.',
    facts:[[0,'Dune · editorial reading','The first novel sets a young heir with unusual perception inside an institution that already has plans for his future. The debate asks what additional knowledge can do when the terms of action are set by other people.'],[1,'Part One','Paul’s visions show possibilities, including versions of encounters that do not occur exactly as seen. Treat them as part of the drama rather than as an infallible timeline.'],[3,'Dune Messiah','Paul’s greater knowledge leaves him accountable for choices that he experiences as narrowing. The novel asks what power is worth once a ruler feels unable to step outside a path.']],
  },
  {
    id:'faith', title:'Religion vs political engineering', question:'Can manufactured belief produce genuine faith?',
    dilemma:'A Sister arrives on Arrakis and recognizes a story first planted by her order. A community’s members kept it alive through their own history. She can tell them how it began or speak its familiar words to win safe passage.',
    positions:['A borrowed story can become sincere','Concealing its origin corrupts consent'],
    rounds:[
      ['Who owns a story after it travels?', 'Years of ritual and interpretation can give an inherited story meanings its first authors never intended. The community may have made truth out of the story through how it cares for people.', 'A belief can be sincerely held and still be exploited. The visitor is using privileged knowledge that the community cannot factor into its decision to trust her.'],
      ['Disclosure may damage a shared practice.', 'If a story already binds people to duties they freely affirm, exposing its first author need not empower them. The ethical question is whether they retain the right to reinterpret or refuse it now.', 'The possibility of loss is a reason for care in disclosure. It is also evidence of what is being withheld. An institution has leverage if it alone can say which part of the sacred narrative was a plan.'],
      ['A believer asks to keep the practice after learning its origin.', 'The request shows why genealogy alone cannot settle value. People can choose to keep a practice on grounds different from those who planted it, and that choice may be deeply meaningful.', 'The choice becomes legitimate because control over interpretation has changed. Sincerity is compatible with deception, but it does not excuse a Sister who continues using the story in secret.'],
    ],
    lens:'Nietzsche’s genealogical approach asks how values came to hold authority and what work they do. Here origins open a question about present use. They do not automatically settle whether a belief matters.',
    reading:['nietzsche'],sisterhood:'Missionaria Protectiva creates recognizable signs, but it cannot dictate the significance Arrakis’s people attach to them. Strategic leverage and lived faith can occupy the same scene.',
    facts:[[0,'Dune · editorial reading','The novel’s appendix on religion describes how belief changes as it travels. Arrakis gives the Sisterhood’s methods a specific test: an imported story enters a society with an existing religious life.'],[1,'Novel / Part One','The novel names Missionaria Protectiva. Part One depicts Jessica recognizing the preparatory work of the Sisterhood on Arrakis.'],[2,'Part Two','The film makes Chani’s skepticism a visible alternative to Stilgar’s prophetic reading. It stages a disagreement within Fremen society.']],
  },
  {
    id:'liberation', title:'Liberation vs empire', question:'Does replacing an oppressor dismantle oppression?',
    dilemma:'Imagine a Fremen coalition takes control of a spice district. The occupying house is gone. The Guild offers recognition if deliveries continue and one commander can bind every settlement to the contract.',
    positions:['Take the deal and change the order from within','Build councils before accepting recognition'],
    rounds:[
      ['What secures the victory tomorrow?', 'A recognized commander can obtain transport and deter another occupation. Political survival is a condition for institutional reform. Without it, an independent council may only govern until the old regime returns.', 'Freedom should alter who gets to set the terms. A single negotiator with authority to bind every sietch may reproduce the chain of command that made extraction possible.'],
      ['Distant workers need the supplies too.', 'Ending every established arrangement at once could harm people whose lives depend on reliable trade. The coalition can negotiate using an inherited system while redirecting its benefits.', 'Trade can continue under a limited agreement whose terms are known and reversible. A promise that one commander will represent everybody indefinitely trades collective power for a short path to recognition.'],
      ['A former fighter objects to the new ruler.', 'Ask whether the objection can change a decision. A transitional deal can be justified only if a timetable, recall powers and independent representatives can outlast the first emergency.', 'Transitions create their own constituencies. Officials and traders gain a stake in preserving the deal. If people cannot remove a ruler before power consolidates, the promised transition may already be over.'],
    ],
    lens:'Machiavelli asks how political orders survive. Arendt locates power in people acting together. Their concerns can both matter after liberation, even when survival and shared action point toward different institutions.',
    reading:['machiavelli','arendt','empire'],sisterhood:'Marriage and recognition allow a new leadership to slot into existing dynastic machinery. The Sisterhood’s preferred channels can survive a reversal in which claimant occupies the throne.',
    facts:[[0,'Dune · editorial reading','Under imperial rule, the Great Houses describe Arrakis as a fief. Fremen have reasons to describe it as a homeland. Those descriptions suggest different tests for political change.'],[2,'Novel ending / Part Two','Paul’s victory uses Fremen military power and retains the imperial throne. The disparity between military liberation and self-government is the editorial question.'],[3,'Dune Messiah','The sequel turns attention to the religious war and the formal machinery of empire built around Paul’s success.']],
  },
  {
    id:'survival', title:'Individual freedom vs collective survival', question:'Who has the right to sacrifice present lives for an imagined future?',
    dilemma:'A group planning an ecological transition on Arrakis asks you to ration water away from some households for years. They say the plan offers the best chance of making the planet more habitable. Those who pay the highest cost have the fewest seats on the council.',
    positions:['Accept a costly collective plan','Refuse sacrifice without consent'],
    rounds:[
      ['Whose interests count?', 'Future people have interests even if they cannot vote today. Refusing every burden may protect people in the present by transferring a much larger cost to their children.', 'People who plan for generations can hide present injustice in numbers nobody can challenge for decades. A future benefit does not grant the council a blank check on lives it represents poorly.'],
      ['The forecast looks credible, with real uncertainty.', 'Compare likely outcomes and test the assumptions in public. Revenues, stored water and the power to revise can be assigned to the people carrying the burden. The costs of doing nothing belong in the same comparison.', 'Averages can obscure distribution. A safer plan for most people may expose exactly those who already have the least authority. The marginal benefit must be set beside their ability to refuse or obtain redress.'],
      ['Some participants volunteer, others do not.', 'Start with willing participants and negotiate fair compensation. If catastrophic risk remains, a temporary obligation can be debated under limits that continue to apply after the emergency.', 'If the council can redefine every objection as sabotage of the future, its limits are decorative. Real consent requires an option to decline and institutions able to test whether an emergency still exists.'],
    ],
    lens:'Consequentialism supplies tools for examining expected outcomes and the distribution of harms. The comparison here also draws on consent and rights. Neither side is meant to exhaust a tradition.',
    reading:['consequences','arendt'],sisterhood:'The breeding programme treats generations as the unit of strategy. A long horizon may reveal neglected interests while making it remarkably easy to treat particular people as expendable.',
    facts:[[0,'Dune · editorial reading','On Arrakis, access to water shapes daily obligations and ambitions for future generations. Herbert gives readers people who must live with the costs of long-term plans.'],[1,'Novel canon','Ecological ambitions and long planning on Arrakis belong to the people who live there as well as to outsiders who study it. The proposed council decision here is constructed for the debate.'],[3,'Dune Messiah · interpretation','When the ruler says other paths were worse, the question remains who had a chance to evaluate those alternatives or refuse the burden.']],
  },
  {
    id:'charisma', title:'Charismatic leadership vs human autonomy', question:'Why do societies willingly surrender power to their saviours?',
    dilemma:'A leader arrives with practical knowledge and an apparent capacity to anticipate danger. Several Fremen communities will coordinate only if this person can speak for all of them. They ask whether to confer open-ended authority.',
    positions:['Coordinate around the leader','Keep authority revocable'],
    rounds:[
      ['A capacity that institutions lack.', 'Existing authorities can fail routinely. A capable leader can persuade people across groups to risk cooperation. Trust can be rational when the alternatives offer little protection.', 'Competence is a reason to appoint somebody for a task. It is a poor reason to transfer judgment over new tasks, especially when disagreeing comes to feel like betrayal.'],
      ['Followers begin acting ahead of orders.', 'This can be collective initiative rather than obedience. The same shared confidence that gives organizers permission to move can also be organized into independent assemblies.', 'Followers may magnify cues the leader never meant as commands. The more authority depends on a person’s reputation, the harder it becomes for a movement to admit that its own actions betray its aims.'],
      ['The leader proposes limits on their power.', 'A leader with credibility can establish protections that would otherwise be impossible. Judge the limits by whether they remain usable when the leader is unpopular or gone.', 'Limits written by one exceptional person still need ordinary people who can enforce them. Power that evaporates when a leader withdraws approval is a privilege, not a way to govern in common.'],
    ],
    lens:'Weber helps describe authority rooted in recognition of the extraordinary and what happens as that authority becomes routine. Arendt puts emphasis on plurality and acting in concert. The comparison is ours.',
    reading:['weber','arendt','genesis','herbert'],sisterhood:'A credible saviour looks useful to those who build legitimacy from behind the scenes. If followers come to believe that he has authority independent of them, a cultivated story can subordinate its authors.',
    facts:[[0,'Dune · editorial reading','A young Atreides heir can draw on the authority of a house, a trained body and what others believe him capable of. Each basis of authority creates a different problem for followers who want to disagree.'],[2,'Part Two · film framing','Chani’s refusal to see Paul’s decision as a shared victory gives the audience another position from which to judge him.'],[3,'Dune Messiah','Paul remains powerful while the institutions built around his authority pursue their own interests. A ruler can be both beneficiary and prisoner of his legitimacy.']],
  },
];
