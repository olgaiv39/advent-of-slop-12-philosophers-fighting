export type Level = 0 | 1 | 2 | 3;
export const levels = ['Introduction without major spoilers', 'Dune: Part One', 'Dune: Part Two', 'Original novels, including Dune Messiah'];
export const shortLevels = ['Introduction', 'Part One', 'Part Two', 'Novels'];
export type Fact = readonly [level: Level, label: string, text: string];
export const sources = [
  ['novel', 'Frank Herbert · Dune (1965)', 'https://www.penguinrandomhouse.com/books/352036/dune-by-frank-herbert/', 'Primary novel. See the dinner on Arrakis, Mohiam’s discussions with Jessica, and the appendices on religion and the Bene Gesserit.'],
  ['messiah', 'Frank Herbert · Dune Messiah (1969)', 'https://www.penguinrandomhouse.com/series/AU8/dune/', 'Primary sequel. The opening and conspiracy chapters frame the costs of charismatic rule. The publisher’s series page contains book spoilers.'],
  ['genesis', 'Frank Herbert · Dune Genesis (1980)', 'https://vasil.ludost.net/dunegenesis.pdf', 'Herbert’s essay in Omni on the making of Dune and his concern about the institutions that gather around charismatic leaders.'],
  ['herbert', 'Frank Herbert · UPI interview (1984)', 'https://www.upi.com/Archives/1984/12/06/LEADER-OF-THE-DUNES/8617471157200/', 'Herbert discusses hero worship and the dangers of charismatic authority.'],
  ['one', 'Denis Villeneuve · Dune (2021)', 'https://www.legendary.com/film/dune/', 'Official film page. The film covers the Atreides transfer to Arrakis and its immediate consequences.'],
  ['two', 'Denis Villeneuve · Dune: Part Two (2024)', 'https://www.legendary.com/film/dune-part-two/', 'Official film page. Adaptation details in the text are attributed to the films.'],
  ['chani', 'Denis Villeneuve · Part Two Q&A', 'https://cinemadailyus.com/?p=28264', 'The director explains why Chani’s point of view frames the final act. Contains Part Two spoilers.'],
  ['empire', 'Daniel Immerwahr · The Quileute Dune', 'https://www.cambridge.org/core/journals/journal-of-american-studies/article/quileute-dune-frank-herbert-indigeneity-and-empire/83A9B64760B9B9F495D5039B2CD3F20F', 'Literary and historical analysis of indigeneity and empire. Contains book spoilers.'],
  ['spinoza', 'Stanford Encyclopedia · Spinoza', 'https://plato.stanford.edu/entries/spinoza/', 'Necessity, adequate understanding and freedom.'],
  ['nietzsche', 'Stanford Encyclopedia · Nietzsche', 'https://plato.stanford.edu/entries/nietzsche/', 'Genealogy and the assessment of values.'],
  ['machiavelli', 'Stanford Encyclopedia · Machiavelli', 'https://plato.stanford.edu/entries/machiavelli/', 'The preservation of states, political judgment and republican liberty.'],
  ['arendt', 'Stanford Encyclopedia · Hannah Arendt', 'https://plato.stanford.edu/entries/arendt/', 'Political action, plurality and power as a capacity to act together.'],
  ['weber', 'Stanford Encyclopedia · Max Weber', 'https://plato.stanford.edu/entries/weber/', 'Legitimate domination, charisma and routinization.'],
  ['consequences', 'Stanford Encyclopedia · Consequentialism', 'https://plato.stanford.edu/entries/consequentialism/', 'Consequentialist families, including competing accounts of outcomes and obligations.'],
] as const;

export const nodes = [
  ['corrino','House Corrino','House',14,14,'The imperial dynasty. Its power depends on military supremacy and on keeping rival houses divided.'],
  ['landsraad','Landsraad','Council',38,14,'The Great Houses act collectively here. Their combined strength helps check the Emperor, even when individual houses cannot.'],
  ['choam','CHOAM','Company',63,14,'The Combine Honnete Ober Advancer Mercantiles distributes profits and directorships that make trade a stake in imperial politics.'],
  ['guild','Spacing Guild','Institution',87,14,'Its near monopoly on interstellar transport gives it leverage over everyone who needs to move people, troops or goods.'],
  ['sardaukar','Sardaukar','Force',14,38,'The Emperor’s elite troops underwrite Corrino authority. Their reputation makes a relatively small force politically important.'],
  ['atrei','House Atreides','House',38,38,'Duke Leto’s house gains prestige from loyalty and leadership. Its relocation makes prestige difficult to separate from danger.'],
  ['bg','Bene Gesserit','Order',63,38,'A transgenerational Sisterhood that places advisers and trains members to observe, persuade and intervene within ruling households.'],
  ['hark','House Harkonnen','House',87,38,'A wealthy rival house that has treated Arrakis as a source of extractive income. It holds a different idea of loyalty from the Atreides.'],
  ['salusa','Salusa Secundus','Planet',14,63,'An imperial prison world controlled by House Corrino.'],
  ['caladan','Caladan','Planet',38,63,'The wet ancestral home of House Atreides. Its water makes the obligations of Arrakis immediately unfamiliar.'],
  ['arrakis','Arrakis','Planet',63,63,'The desert source of melange. The political map converges here because the economy needs spice and the people who live there bear the costs of extraction.'],
  ['giedi','Giedi Prime','Planet',87,63,'The Harkonnen homeworld. Its industrial power throws the ecological and social constraints of Arrakis into relief.'],
  ['kaitain','Kaitain','Planet',14,87,'The imperial seat. Power radiates from here, but the dependencies that sustain it run through other worlds.'],
  ['fremen','Fremen','People',63,87,'Arrakis’s desert communities. Their water discipline and local knowledge sustain a society the occupying houses routinely underestimate.'],
] as const;
export type Relation = { from: string; to: string; kind: string; title: string; fact: Fact; hidden?: boolean };
export const relations: Relation[] = [
  {from:'corrino',to:'landsraad',kind:'Political rivalry',title:'A throne checked by rivals',fact:[0,'Novel · constitutional balance','A united Landsraad could threaten the Emperor. An isolated duke cannot. The distance between those two possibilities is where imperial strategy operates.']},
  {from:'corrino',to:'sardaukar',kind:'Public allegiance',title:'The imperial army',fact:[0,'Novel · public order','The Sardaukar answer to the Emperor, giving Corrino a credible way to compel houses that otherwise govern their own worlds.']},
  {from:'sardaukar',to:'salusa',kind:'Hidden interests',title:'An army made on a prison world',fact:[1,'Novel / Part One','The novel links Sardaukar toughness to Salusa Secundus. Part One visualizes an imperial environment that produces and disciplines soldiers.']},
  {from:'kaitain',to:'corrino',kind:'Public allegiance',title:'The seat of empire',fact:[0,'Novel · imperial geography','Kaitain is the seat of imperial government. It can issue commands, but it does not produce spice.']},
  {from:'atrei',to:'caladan',kind:'Public allegiance',title:'An ancestral seat',fact:[0,'Novel / Part One','Caladan is the Atreides home before the move to Arrakis. Trading its familiar resources for the spice fief changes the house’s dependencies.']},
  {from:'hark',to:'giedi',kind:'Public allegiance',title:'The Harkonnen seat',fact:[0,'Novel canon','Giedi Prime is the ancestral Harkonnen center, separate from the desert world that made its regime wealthy.']},
  {from:'hark',to:'atrei',kind:'Political rivalry',title:'A fief changes hands',fact:[0,'Novel / Part One setup','The Atreides receive stewardship of Arrakis after its exploitation by the Harkonnens. An apparent promotion transfers the burden of keeping spice flowing.']},
  {from:'atrei',to:'arrakis',kind:'Public allegiance',title:'A dangerous stewardship',fact:[0,'Novel / Part One setup','The imperial grant puts House Atreides in charge of the spice fief. It needs desert knowledge and a working labor force to make that grant mean anything.']},
  {from:'guild',to:'arrakis',kind:'Economic dependency',title:'The route runs through spice',fact:[0,'Novel · Guild monopoly','Melange gives Guild Navigators the prescient capacity used to select safe routes. Guild transport ties an entire interstellar order to the output of one desert planet.']},
  {from:'guild',to:'choam',kind:'Economic dependency',title:'Transport and profits',fact:[0,'Novel · institutional economy','CHOAM profits from interstellar commerce. Even a house with political influence needs transport to turn an off-world resource into profit.']},
  {from:'choam',to:'arrakis',kind:'Economic dependency',title:'The commodity behind the dividends',fact:[0,'Novel · institutional economy','Spice revenues are a major source of CHOAM wealth. An interruption threatens profits, transport and the balance of power at the same time.']},
  {from:'arrakis',to:'fremen',kind:'Homeland',title:'The people who know the desert',fact:[0,'Novel / films','The Fremen are a long-established desert society on Arrakis. Their political hopes and ecological projects cannot be reduced to the interests of the spice fief.']},
  {from:'corrino',to:'hark',kind:'Hidden interests',title:'An alliance that cannot be acknowledged',fact:[1,'Novel / Part One','Imperial Sardaukar assist the Harkonnen attack while its imperial sponsorship remains deniable. Open intervention would risk pushing other houses into an alliance.']},
  {from:'atrei',to:'fremen',kind:'Military alliance',title:'The coalition changes the desert',fact:[2,'Novel ending / Part Two','Paul’s alliance with Fremen fighters makes an imperial challenge possible. Its success raises a question about who gets to define Fremen freedom afterward.']},
  {from:'bg',to:'corrino',kind:'Hidden interests',title:'The adviser beside the throne',fact:[0,'Novel / films','Reverend Mother Mohiam serves as Imperial Truthsayer. An advisory post supplies information and access without giving the Sisterhood direct command.'],hidden:true},
  {from:'bg',to:'atrei',kind:'Hidden interests',title:'A household inside a long experiment',fact:[1,'Novel / Part One','Jessica bears a son against the Sisterhood’s instruction to bear a daughter. Paul inherits part of her training and becomes an unscheduled variable.'],hidden:true},
  {from:'bg',to:'fremen',kind:'Religious influence',title:'Stories planted in advance',fact:[1,'Novel / Part One','Missionaria Protectiva plants traditions that trained Sisters can use when vulnerable. Arrakis has its own culture, which interprets and transforms those traditions.'],hidden:true},
  {from:'atrei',to:'hark',kind:'Bloodline connections',title:'Enemies within one pedigree',fact:[2,'Novel / Part Two','Jessica is the Baron’s daughter. Paul belongs to the Atreides household and carries Harkonnen ancestry. Political opposition does not imply genealogical separation.'],hidden:true},
  {from:'bg',to:'hark',kind:'Bloodline connections',title:'The intended union',fact:[3,'Novel · documented plan','The first novel sets out the plan for an Atreides daughter to marry Feyd-Rautha. That pairing was meant to join rival bloodlines. Jessica’s decision leaves no such daughter to make the match.'],hidden:true},
];

export const files: { title: string; mark: string; facts: Fact[] }[] = [
  {title:'The breeding programme',mark:'01',facts:[
    [0,'Novel · strategy','The Sisterhood makes heredity a political resource. By tracking families and arranging pairings across generations, it hopes to produce an unusual capacity it can direct. Long horizons create reach, but also more chances for people to disobey.'],
    [1,'Novel / Part One','The Kwisatz Haderach is the Sisterhood’s anticipated male figure whose awareness could reach where theirs cannot. Paul’s unusual abilities resemble the goal before the conditions of control are in place.'],
    [3,'Novel · intended union','An Atreides daughter and the Harkonnen heir Feyd-Rautha were intended to unite the lines. The genealogy below distinguishes an actual descent from a pairing that never occurred.']]},
  {title:'Missionaria Protectiva',mark:'02',facts:[
    [0,'Novel · institution','The Sisterhood cultivates beliefs in advance, so that a trained member who arrives in danger has a language of signs, obligations and protection she can use. The project is strategic. A community’s reception of a story can still be sincere.'],
    [2,'Film adaptation','Part Two foregrounds disagreement among Fremen. Jessica advances a prophecy and Chani openly resists its political use. The film gives belief a geography and a politics rather than depicting a unanimous response.']]},
  {title:'Counsel and marriage',mark:'03',facts:[
    [0,'Novel · political method','Imperial advisers see decisions before the people affected by them do. Marriage can bind property, reputation and future claims. The Sisterhood works through these recurring arrangements instead of fielding its own imperial army.'],
    [2,'Novel ending / Part Two','Paul’s claim to the throne is supported by a political marriage to Irulan. It shows the continuing value of an institution the new ruler inherits from the order he displaces.']]},
  {title:'The Voice and its limits',mark:'04',facts:[
    [0,'Novel / films','The Voice exploits perception and vocal control to compel a response. It works through attention and susceptibility. A command in a room does not settle a succession or make a constituency faithful.'],
    [1,'Novel / Part One','Jessica’s decision to bear Paul shows the gap between training and obedience. The Sisterhood can refine somebody’s capacities without owning the purposes to which that person puts them.'],
    [3,'Dune Messiah','The Sisterhood participates in a conspiracy against a ruler whose arrival it did not control. This is a reversal of strategic position. The institution that planned to guide a powerful figure must now respond to him.']]},
];

export const people = [
  ['Paul','Atreides heir','blade',['To survive the contest for his house and protect those to whom he is bound.','That seeing consequences may impose an obligation to act.','House prestige, Bene Gesserit training, and unusual perception.','People able to organize around his name.','People whose futures are decided by those claiming to see further.'],[
    [2,'Novel ending / Part Two','He mobilizes Fremen forces, defeats Feyd and makes a dynastic claim through Irulan. In Part Two, the Great Houses’ rejection helps turn the victory into a new war.'],
    [3,'Dune Messiah','The religious war fought in his name and the institutions it creates narrow the emperor’s choices as well as everyone else’s.']]],
  ['Jessica','Bene Gesserit · Atreides household','thread',['To protect her family and exercise agency within competing duties.','That loyalty to Leto and Paul can outweigh an instruction.','Training, court access, and skill in reading other people.','Her household when her choices buy it room to act.','People whose beliefs or futures become instruments in that protection.'],[
    [1,'Novel / Part One','In bearing Paul instead of the daughter she was instructed to have, Jessica interferes with the Sisterhood’s sequence. Her loyalty is both the source of the disruption and the reason it is difficult to reverse.']]],
  ['Chani','Fremen','water',['To defend her people and their claim to Arrakis.','In Villeneuve’s films, that Fremen liberation should belong to the Fremen.','Desert knowledge, combat skill and credibility among the fighters who know her.','The people she teaches and fights alongside, including those whose aims may diverge from hers.','Chani when the people she loves make decisions that bind her without consulting her.'],[
    [0,'Editorial reading · loyalties','Chani’s practical judgment comes from the desert and the people she fights beside. That gives her authority in matters of survival and resistance. It gives her less leverage where dynasties decide whose word carries the force of law.'],
    [2,'Part Two · love and resistance','Chani trains and fights alongside Paul, and they become lovers. She remains skeptical of the prophecy that makes him a figure of devotion for other Fremen. When he announces that he will marry Irulan, Chani refuses to bow and walks out.'],
    [2,'Part Two · editorial reading','Chani helps win a struggle against the Harkonnens. That victory gives Paul the means to claim power she never agreed to give him. Her refusal makes that disagreement visible, but it cannot undo the alliance or stop the new settlement. Other Fremen make their own choices about whether to follow him.'],
    [3,'Dune · novel contrast','At the end of Dune, the novel keeps Chani beside Paul. She questions what the marriage will mean for her. Jessica reassures her that Irulan’s title need not displace their relationship. The assurance leaves the legal power of the marriage intact.'],
    [3,'Dune Messiah · succession','Irulan secretly gives Chani contraceptives to prevent her from bearing an heir. Chani turns to a traditional Fremen fertility diet and conceives. She dies giving birth to twins. Her decision takes some control back from the palace while showing how deeply the contest over succession reaches into her life.']]],
  ['Stilgar','Fremen naib','circle',['To keep his community alive and realize its aspirations for Arrakis.','That a leader who earns allegiance can unite a divided struggle.','Sietch authority, desert expertise and the ability to mobilize fighters.','Fremen communities when cooperation strengthens their position.','People within those communities who cannot consent to what is done in their name.'],[
    [2,'Novel / Part Two','The films make Stilgar’s prophetic reading increasingly overt. His convictions matter independently of Jessica’s strategic use of the same religious language.']]],
  ['Leto','Duke of House Atreides','seal',['To preserve his house and make the new fief governable.','That loyalty earned through conduct is stronger than loyalty extracted through fear.','Dynastic authority, a skilled household and a respected reputation.','People given a reason to cooperate with the Atreides.','Dependants exposed when his honor is treated as a political threat.'],[
    [1,'Novel / Part One','Leto enters Arrakis knowing that the favor may be a trap. His fate makes the costs of a political system readable through the destruction of a household.']]],
  ['Baron Harkonnen','House Harkonnen','weight',['To preserve wealth and restore control of the spice fief.','That rivalry can be managed through leverage, dependence and fear.','Extraction revenues, patronage and the ability to bargain with the Emperor.','Selected heirs and clients.','Workers, occupied communities and rivals used as expendable instruments.'],[
    [2,'Novel / Part Two','The Baron’s place in Jessica’s ancestry connects his house to Paul despite their political enmity. Neither household’s public story advertises that connection.']]],
  ['Feyd-Rautha','Harkonnen heir','blade',['To secure standing as his house’s heir and prove that he can wield its power.','That public displays of strength can establish a claim.','Dynastic eligibility, training and the Baron’s patronage.','The house that can present him as a viable successor.','Those for whom succession means another round of coercion.'],[
    [3,'Novel · breeding strategy','The Sisterhood has reasons to value Feyd’s lineage even where it has no allegiance to his political program. The intended pairing was never realized.']]],
  ['Irulan','Imperial princess · Bene Gesserit','thread',['To retain a place in a dynastic order she did not choose.','That knowledge, family standing and training can remain useful when formal autonomy is limited.','Imperial lineage, education and the authority to frame events in writing.','Actors seeking a credible bridge between dynasties.','Irulan when her consent is subordinated to public settlement.'],[
    [2,'Novel ending / Part Two','The proposed political marriage helps transfer a claim to the throne. Its public meaning is larger than the private relationship it represents.'],
    [3,'Dune Messiah','Her position in the imperial household and the Sisterhood’s interest in succession place her inside the conspiracy.']]],
  ['Shaddam IV','Padishah Emperor','seal',['To secure his throne against rising rivals.','That no Great House should become strong enough to organize the others against him.','Dynastic legitimacy, Sardaukar and influence over appointments.','Clients protected by the imperial balance.','Houses and populations exposed when the center maintains stability through covert rivalry.'],[
    [1,'Novel / Part One','Covert aid to the Harkonnens keeps the Emperor’s public posture separate from his private intervention.']]],
  ['Mohiam','Reverend Mother · Imperial Truthsayer','circle',['To safeguard the Sisterhood’s plans and its influence at court.','That individual impulses need to be disciplined within a longer strategy.','Truthsaying, teaching, testing, and privileged access to the Emperor.','The networks that benefit from information gathered inside the court.','People treated as pieces of a plan to which they never consented.'],[
    [1,'Novel / Part One','Mohiam’s encounter with Paul tests a capacity for self-command. Her later discussion with Jessica makes clear that the Sisterhood judges her decision against an institutional timetable.']]],
] as const;

export const comparison = [
  ['Imperial authority','Corrino holds the throne and balances the Great Houses.','Paul claims the same imperial office from a different coalition.','Dune Messiah tests imperial authority against conspirators, dependants, and a religious bureaucracy.'],
  ['Control of spice','Production on Arrakis supports transport and profits across the Imperium.','Paul turns command of Arrakis and the threat to spice into leverage over the Guild and the throne.','The Guild’s dependence persists and helps explain its participation in the conspiracy.'],
  ['Military power','Sardaukar strength makes Corrino coercion credible.','Fremen fighters become the decisive force in the seizure of power.','The expansion of force in Paul’s name exceeds a local war of liberation.'],
  ['Religious legitimacy','The court and the Great Houses rely on dynasty. Prophetic traditions circulate on Arrakis.','Messianic authority becomes a source of imperial obedience.','A priesthood can act in the name of a leader even where his private intentions diverge.'],
  ['Political marriage','Dynastic alliances convert private relationships into claims and obligations.','Paul’s marriage to Irulan carries a Corrino claim into the new regime.','Succession remains a problem that the Sisterhood seeks to influence.'],
  ['Freedom of the Fremen','Fremen communities resist extraction and pursue aims of their own.','Fremen military success ends the old occupation while binding fighters to a new imperial project.','Questions about whose freedom the revolution secured become harder to separate from the costs paid elsewhere.'],
  ['Rulers and ruled','Most subjects must act through houses and distant institutions.','Allegiance is reorganized around a leader and a sacred narrative.','The distance between Paul’s intentions and acts performed in his name becomes part of the political order.'],
] as const;
