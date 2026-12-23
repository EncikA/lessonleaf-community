import {planLesson,documentRows} from './planner.js';
import {makeWord} from './word.js';
const form=document.getElementById('form'), preview=document.getElementById('preview'), error=document.getElementById('error'), exportButton=document.getElementById('export');
let current;
function el(tag,value,parent){const e=document.createElement(tag); e.textContent=value; parent.append(e); return e;}
function generate(){
  try{
    current=planLesson(Object.fromEntries(new FormData(form)));
    preview.replaceChildren();
    el('h3',current.topic,preview);
    el('p','Year '+current.year+' · '+current.skill+' · '+current.duration+' minutes',preview);
    el('h3','Learning objectives',preview);
    const ol=el('ol','',preview);
    current.objectives.forEach(v=>el('li',v,ol));
    el('h3','Lesson activities',preview);
    for(const [s,m,a] of current.stages){const div=el('div','',preview); div.className='stage'; el('strong',s+' · '+m+' min',div); el('div',a,div);}
    el('h3','Reflection',preview);el('p',current.reflection,preview);
    error.textContent='';exportButton.disabled=false;
  }catch(e){error.textContent=e.message;exportButton.disabled=true;}
}
form.addEventListener('submit',e=>{e.preventDefault();generate();});
exportButton.addEventListener('click',()=>{
  generate();if(exportButton.disabled)return;
  const blob=new Blob([makeWord(documentRows(current))],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='LessonLeaf-'+current.topic.replace(/[^\p{L}\p{N} -]/gu,'_')+'.docx';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
});
generate();
