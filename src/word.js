// Source attribution: voyabound
// Adapted from the LessonLeaf editable Word export engine.
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
// Uncompressed ZIP entries for a minimal WordprocessingML document.
function zip(files){
 const bytes=s=>new TextEncoder().encode(s),short=n=>[n&255,n>>>8&255],long=n=>[...short(n),...short(n>>>16)]
 let body=[],directory=[],count=0
 for(const [path,text] of Object.entries(files)){
  const name=bytes(path),data=typeof text==='string'?bytes(text):text
  let crc=-1
  for(const byte of data){crc^=byte;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
  const common=[20,0,0,0,0,0,0,0,33,0,...long(~crc),...long(data.length),...long(data.length),...short(name.length),0,0]
  directory.push(80,75,1,2,20,0,...common,...Array(10).fill(0),...long(body.length),...name)
  body=body.concat([80,75,3,4],common,Array.from(name),Array.from(data));count++
 }
 return new Uint8Array(body.concat(directory,[80,75,5,6,0,0,0,0,...short(count),...short(count),...long(directory.length),...long(body.length),0,0]))
}
export function makeWord(rows){
 const files={},rels=[]
 function drawing(b64){
  if(!b64)return ''
  const id=rels.length+1
  files['word/media/p'+id+'.png']=Uint8Array.from(atob(b64),c=>c.charCodeAt(0))
  rels.push('<Relationship Id="i'+id+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/p'+id+'.png"/>')
  return `<w:r><w:drawing><wp:inline><wp:extent cx="430000" cy="410000"/><wp:docPr id="${id}" name="Picture ${id}"/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="${id}" name="Picture ${id}"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="i${id}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="430000" cy="410000"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing><w:t xml:space="preserve">  </w:t></w:r>`
 }
 let content=rows.map(([value,size=21,bold=false,pic,newPage=false,mono=false],index)=>String(value).split('\n').map(line=>'<w:p><w:pPr>'+(newPage?'<w:pageBreakBefore/>':'')+(bold?'<w:keepNext/>':'')+'<w:spacing w:before="'+(bold?110:0)+'" w:after="45"/></w:pPr>'+drawing(pic)+'<w:r><w:rPr>'+(mono?'<w:rFonts w:ascii="Courier New" w:hAnsi="Courier New"/>':'')+(bold?'<w:b/><w:color w:val="'+(size>=30?'4937A3':['006C66','17549D','A03958','864800','4937A3'][Math.floor(index/2)%5])+'"/>':'')+'<w:sz w:val="'+size+'"/></w:rPr><w:t xml:space="preserve">'+esc(line).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'')+'</w:t></w:r></w:p>').join('')).join('')
 return zip({...files,'word/_rels/document.xml.rels':'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+rels.join('')+'</Relationships>','[Content_Types].xml':'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="png" ContentType="image/png"/><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>',
 '_rels/.rels':'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
 'word/document.xml':'<w:document xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+content+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="800" w:bottom="800" w:left="900" w:right="900" w:header="400" w:footer="400" w:gutter="0"/></w:sectPr></w:body></w:document>'})
}
