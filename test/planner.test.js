import test from 'node:test';
import assert from 'node:assert/strict';
import {planLesson,documentRows,SKILLS} from '../src/planner.js';
import {makeWord} from '../src/word.js';
const base={topic:'Transport',year:4,duration:60,skill:'Speaking',level:'Mixed ability'};
test('measurable objectives, all activities and total duration',()=>{
 for(const skill of SKILLS){for(const duration of [15,30,60,180]){
 const p=planLesson({...base,skill,duration});
 assert.equal(p.stages.reduce((sum,x)=>sum+x[1],0),duration);
 assert.ok(p.stages.every(x=>x[1]>0));
 assert.ok(p.objectives.every(x=>x.startsWith('By the end of the lesson, students will be able to')&&/\d/.test(x)));
 }}
});
test('input validation',()=>{
 for(const patch of [{topic:''},{year:0},{duration:14},{skill:'Invalid'}]) assert.throws(()=>planLesson({...base,...patch}));
});
test('word file contains a real ZIP signature, text is escaped',()=>{
 const p=planLesson({...base,topic:'Travel & transport <test>'});
 const doc=makeWord(documentRows(p));
 assert.deepEqual([...doc.slice(0,4)],[80,75,3,4]);
 const raw=new TextDecoder().decode(doc);
 assert.match(raw,/Travel &amp; transport &lt;test&gt;/);
 assert.match(raw,/word\/document\.xml/);
});
