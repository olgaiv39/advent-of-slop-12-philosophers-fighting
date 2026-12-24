import type { Answer } from './progress.js';

export function originalFindings(ids: readonly string[], answers: Readonly<Record<string, Answer>>) {
  const [free, religion, empire, survival, leader] = ids.map(id => answers[id]?.final);
  const tension = [
    free === 'a' && survival === 'b' ? 'You leave room for foresight to expand a person’s choices, while requiring that the people affected can refuse what the future demands of them.' :
      free === 'b' && survival === 'a' ? 'You doubt that a seer can choose freely, yet are prepared to act on a forecast for the sake of collective survival. Who gets to test that forecast?' :
      free === 'both' || survival === 'both' ? 'You suspended judgment on at least one question about foresight or survival. Separate what a leader can reasonably know from what they can ask others to give up.' :
      'Your judgments on foresight and collective survival raise the same practical question: how can other people contest a claim that only one person can see the consequences?',
    religion === 'a' && leader === 'b' ? 'You allow a community to make meaning from a planted story, while insisting that its leader remain removable. What would let the community keep its story if it removed the leader?' :
      religion === 'b' && leader === 'a' ? 'You distrust the authority of a planted story, but would coordinate around an exceptional leader. The leader’s authority may still depend on a story their followers tell.' :
      religion === 'both' || leader === 'both' ? 'Your open judgment on faith or charisma leaves room to ask whether a shared belief can support cooperation without putting its interpreter above scrutiny.' :
      'Read your choices about faith and charisma together. How easily could believers question their leader without losing standing in their community?',
    empire === 'a' && leader === 'b' ? 'You accept that a liberation movement may use the institutions it inherits, while keeping authority revocable. The new ruler would need to surrender some of the very leverage that won the struggle.' :
      empire === 'b' && leader === 'a' ? 'You favor dismantling the old instruments of rule while trusting an exceptional leader to coordinate resistance. When would that leader’s emergency authority end?' :
      empire === 'both' || leader === 'both' ? 'You leave a question open about institutions or leadership. What would show that an emergency arrangement had become a permanent form of rule?' :
      'Your choices about a new empire and its leader invite one final test: who could stop a popular ruler from using the institutions that defeated the old one?',
  ];
  return tension;
}
