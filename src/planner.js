// Source attribution: voyabound
// Adapted from LessonLeaf's measurable-objective and time-planning logic.
const LEAD = 'By the end of the lesson, students will be able to';
export const SKILLS = ['Listening', 'Speaking', 'Reading', 'Writing', 'Language Arts'];
export function planLesson(input) {
  const topic = String(input.topic ?? '').trim();
  const year = Number(input.year);
  const duration = Number(input.duration);
  const skill = String(input.skill ?? '');
  const level = String(input.level ?? 'Mixed ability');
  if (!topic || topic.length > 120) throw new Error('Enter a topic of 1–120 characters.');
  if (!Number.isInteger(year) || year < 1 || year > 13) throw new Error('Choose a year from 1 to 13.');
  if (!Number.isInteger(duration) || duration < 15 || duration > 180) throw new Error('Enter 15–180 whole minutes.');
  if (!SKILLS.includes(skill)) throw new Error('Choose an English language skill.');
  const n = level.includes('A1') || year < 3 ? 2 : duration < 30 ? 3 : 5;
  const goal = {
    Speaking: 'ask and answer 2 questions about '+topic+' in complete sentences',
    Listening: 'identify at least 2 of 3 details in a short talk about '+topic,
    Reading: 'locate 2 details in a text about '+topic+' and underline 1 supporting sentence for each',
    Writing: 'write '+n+' complete sentences about '+topic+' with capital letters and full stops',
    'Language Arts': 'perform 1 two-line verse about '+topic+' using at least 2 gestures'
  }[skill];
  const warm = Math.max(2, Math.round(duration * .15));
  const model = Math.max(3, Math.round(duration * .25));
  const guided = Math.max(3, Math.round(duration * .30));
  const independent = Math.max(3, Math.round(duration * .20));
  const exit = duration - warm-model-guided-independent;
  const stages = [
    ['Warm-up',warm,'Elicit prior knowledge and introduce '+n+' key terms about '+topic+'.'],
    ['Model',model,'Demonstrate the target '+skill.toLowerCase()+' task with a short example.'],
    ['Guided practice',guided,'Work in pairs or a small group. Provide a model and gradually withdraw support.'],
    ['Independent practice',independent,'Complete the target task independently. Offer sentence starters where appropriate.'],
    ['Exit check',exit,'Use an observable task to review the two learning objectives. Record counts and plan follow-up.']
  ];
  return {topic,year,duration,skill,level,objectives:[LEAD+' identify at least '+n+' key terms related to '+topic+'.',LEAD+' '+goal+'.'],stages,reflection:'Number meeting each objective: __ / __. Next step: __________________.'};
}
export function documentRows(plan) {
  return [['LessonLeaf • Daily lesson plan',32,true],[plan.topic,26,true],['Year '+plan.year+' • '+plan.skill+' • '+plan.level+' • '+plan.duration+' min'],['Learning objectives',24,true],...plan.objectives.map((x,i)=>[(i+1)+'. '+x]),['Lesson activities',24,true],...plan.stages.flatMap(([stage,m,activity])=>[[stage+' · '+m+' min',21,true],[activity]]),['Reflection',24,true],[plan.reflection]];
}
