// One optional JSON document per product. No code or markup is accepted from a model.
const templateIcons='application server laptop patient doctor technician team card reader database file lock gear sync chart msa logs'.split(' ')
const productKey=row=>[row[0],row[1],row[2],row[3]].filter(Boolean).map(s=>
  s.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'produkt').join('--')
const drafts=new Map()
function readArchitecture(text,product){
  const check=(test,msg)=>{if(!test)throw new Error(msg)}
  check(text.length<500000,'Die Datei ist zu groß.')
  let doc
  try{doc=JSON.parse(text.trim().replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,''))}
  catch{throw Error('Ungültiges JSON. Prüfe Anführungszeichen, Kommas und Klammern.')}
  const valid=(s,max=100)=>typeof s==='string'&&s.trim()&&s.length<=max
  check(doc?.product===product,'Das Feld product muss genau „'+product+'“ lauten.')
  check(Array.isArray(doc.systems)&&doc.systems.length>0&&doc.systems.length<=100,'Bitte 1 bis 100 Systeme angeben.')
  check(Array.isArray(doc.interfaces)&&doc.interfaces.length<=300,'interfaces muss eine Liste mit maximal 300 Einträgen sein.')
  const ids=new Set()
  for(const [i,n] of doc.systems.entries()){
    const at='System '+(i+1)+' · '
    check(typeof n?.id==='string'&&/^[a-z][a-z0-9_-]{0,39}$/.test(n.id),at+'Ungültige ID.')
    check(!ids.has(n.id),at+'Doppelte ID '+n.id)
    ids.add(n.id)
    check(valid(n.name),at+'Name fehlt oder überschreitet 100 Zeichen.')
    check(n.icon===undefined||templateIcons.includes(n.icon),at+'Unbekanntes Icon. Entferne das Feld icon oder wähle eines aus der Vorlage.')
    check(n.link===undefined||valid(n.link,2000)&&n.link.startsWith('https://')&&readLink(n.link),at+'Nur gültige HTTPS-Links sind erlaubt.')
  }
  for(const [i,e] of doc.interfaces.entries()){
    const at='Interface '+(i+1)+' · '
    check(ids.has(e?.from)&&ids.has(e?.to)&&e.from!==e.to,at+'Prüfe die IDs in from und to.')
    check(valid(e.name),at+'Name fehlt oder überschreitet 100 Zeichen.')
    check(['forward','both','unknown'].includes(e.direction),at+'Erlaubte Richtungen sind forward, both und unknown.')
    check(e.description===undefined||typeof e.description==='string'&&e.description.length<=3000,at+'Ungültige Beschreibung.')
  }
  doc.review??=[]
  check(Array.isArray(doc.review)&&doc.review.every(x=>valid(x,1000)),'review muss eine Liste kurzer Texte sein.')
  return doc
}
function downloadText(name,text){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([text],{type:'application/json'}))
  a.download=name
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function openTemplate(row,detail){
  const product=row[0],key=productKey(row),filename=key+'.json'
  const path='architectures/'+filename
  let published=null
  detail.innerHTML='<p id="modelState">Architektur wird geprüft …</p><div id="modelCanvas"></div>'
  const section=detail.closest('section')
  section.classList.add('model')
  const editor=document.createElement('details')
  editor.className='editor'
  editor.innerHTML=`<summary>Architektur mit Copilot ergänzen</summary>
  <p>1. Kopiere den Prompt und ergänze in Copilot deine freigegebene Quelle.</p>
  <textarea readonly aria-label="Copilot-Prompt" rows="4"></textarea>
  <button type="button" class="copy">Prompt kopieren</button>
  <p>2. Füge die Antwort hier ein oder öffne eine JSON-Datei. Die Vorschau bleibt in diesem Tab.</p>
  <textarea aria-label="Architektur als JSON" rows="7" spellcheck="false" placeholder="JSON aus Copilot"></textarea>
  <div class="actions"><button class="preview">Vorschau prüfen</button><button class="choose">JSON laden</button><input type="file" accept=".json,application/json" hidden><button class="example">Testbeispiel</button></div>
  <div class="feedback" role="status"></div>
  <p>3. Prüfe die Inhalte fachlich. Speichere die freigegebene Datei im Projekt unter <code>${path}</code>.</p>
  <div class="actions"><button class="save">JSON speichern</button><button class="reset">Vorschau verwerfen</button></div>`
  detail.append(editor)
  const [prompt,input]=editor.querySelectorAll('textarea')
  const el=sel=>editor.querySelector(sel)
  const state=detail.querySelector('#modelState'),canvas=detail.querySelector('#modelCanvas')
  prompt.value=masterPrompt.split('PRODUKTNAME').join(product)
  el('.copy').onclick=async e=>{
    try{await navigator.clipboard.writeText(prompt.value);e.target.textContent='Kopiert'}
    catch{prompt.focus();prompt.select();e.target.textContent='Markierten Text kopieren'}
  }
  function display(){
    const doc=drafts.get(key)||published
    const dirty=drafts.has(key)
    el('.save').disabled=!dirty
    el('.reset').disabled=!dirty
    state.textContent=doc?(dirty?'Lokale Vorschau · ':'')+doc.systems.length+' Systeme · '+doc.interfaces.length+' Interfaces':'Noch keine Systeme oder Interfaces hinterlegt.'
    canvas.replaceChildren()
    if(doc)drawModel(doc,canvas,key)
    if(!input.value&&doc)input.value=JSON.stringify(doc,null,2)
  }
  function preview(){
    try{
      const doc=readArchitecture(input.value,product)
      drafts.set(key,doc)
      display()
      el('.feedback').textContent='Struktur gültig. Prüfe die Vorschau oberhalb.'
      state.scrollIntoView({block:'start'})
      return doc
    }catch(err){
      el('.feedback').textContent=err.message
      el('.save').disabled=true
    }
  }
  input.oninput=()=>{el('.save').disabled=true;el('.feedback').textContent=''}
  el('.preview').onclick=preview
  el('.example').onclick=()=>{
    if(input.value.trim()&&!confirm('Eingabetext durch ein fiktives Beispiel ersetzen?'))return
    input.value=JSON.stringify({...modelExample,product},null,2)
    preview()
  }
  el('.choose').onclick=()=>el('input').click()
  el('input').onchange=async e=>{
    const f=e.target.files[0]
    if(!f)return
    e.target.value=''
    if(f.size>1000000){el('.feedback').textContent='Datei zu groß.';return}
    input.value=await f.text()
    preview()
  }
  el('.reset').onclick=()=>{drafts.delete(key);input.value='';el('.feedback').textContent='';display()}
  el('.save').onclick=()=>downloadText(filename,JSON.stringify(drafts.get(key),null,2))
  display()
  if(location.protocol.startsWith('http'))fetch(path,{cache:'no-store'}).then(async response=>{
    if(response.status===404)return
    if(!response.ok)throw Error('Datei nicht erreichbar.')
    published=readArchitecture(await response.text(),product)
    if(detail.isConnected)display()
  }).catch(err=>{state.textContent='Fehler in '+path+' · '+err.message})
}
function drawModel(doc,canvas,key){
  const nodes=new Map(doc.systems.map(n=>[n.id,n]))
  const popup=document.createElement('dialog')
  popup.innerHTML='<form method="dialog"><button aria-label="Schließen">×</button></form><h2></h2><strong></strong><p></p>'
  canvas.append(popup)
  function show(title,relation,body){
    popup.querySelector('h2').textContent=title
    popup.querySelector('strong').textContent=relation
    popup.querySelector('p').textContent=body
    popup.showModal()
  }
  if(doc.review.length){
    const review=document.createElement('aside')
    review.innerHTML='<b>Offene Prüfpunkte</b>'+doc.review.map(x=>'<p>'+esc(x)+'</p>').join('')
    canvas.append(review)
  }
  function node(n){
    const id=key+'__'+n.id
    const url=systemUrls.get(id)||n.link
    const b=document.createElement(url?'a':'button')
    b.className='component'
    b.innerHTML=sosIcon(n.icon||'application')+'<b>'+esc(n.name)+'</b>'
    if(url)b.href=url
    else b.onclick=()=>show(n.name,doc.product,'Platzhalter · External Link in Excel für die ID '+id+' hinterlegen.')
    return b
  }
  const targets=new Set(doc.interfaces.map(e=>e.to))
  for(const n of doc.systems){
    const outgoing=doc.interfaces.filter(e=>e.from===n.id)
    if(!outgoing.length&&targets.has(n.id))continue
    const group=document.createElement('div')
    group.className='branch'
    group.append(node(n))
    if(outgoing.length){
      const branches=document.createElement('div')
      for(const e of outgoing){
        const edge=document.createElement('div')
        edge.className='edge'
        const link=document.createElement('button')
        link.className='connection'
        const arrow={both:'↔',forward:'→',unknown:'?'}[e.direction]
        link.innerHTML='<span>'+esc(e.name)+'</span><b>'+arrow+'</b>'
        const target=nodes.get(e.to)
        link.onclick=()=>show(e.name,n.name+' '+arrow+' '+target.name,e.description||'Die detaillierte Beschreibung dieser Verbindung wird noch ergänzt.')
        edge.append(link,node(target))
        branches.append(edge)
      }
      group.append(branches)
    }
    canvas.append(group)
  }
}

const masterPrompt="Erstelle aus meiner freigegebenen Systembeschreibung für PRODUKTNAME eine einzelne JSON-Datei für den Product & Architecture Explorer. Verwende ausschließlich die Angaben meiner Quelle. Das folgende Beispiel zeigt nur die Struktur. Übernimm keine Beispieldaten.\n\n{\"product\":\"PRODUKTNAME\",\"systems\":[{\"id\":\"a\",\"name\":\"Gerät\",\"icon\":\"application\"},{\"id\":\"b\",\"name\":\"Server\",\"icon\":\"server\"}],\"interfaces\":[{\"from\":\"a\",\"to\":\"b\",\"name\":\"Status\",\"direction\":\"forward\",\"description\":\"\"}],\"review\":[]}\n\nGib ausschließlich gültiges JSON aus. Kein Markdown, kein Code, keine Kommentare. product muss genau PRODUKTNAME lauten.\nJedes System und jede Person einmal. ID mit Kleinbuchstaben beginnen, danach nur a-z, Ziffern, Bindestrich oder Unterstrich, maximal 40 Zeichen. Namen maximal 100 Zeichen. Erlaubte Icons sind application, server, laptop, patient, doctor, technician, team, card, reader, database, file, lock, gear, sync, chart, msa, logs. Wenn unklar, icon weglassen.\nPro Verbindung genau ein Objekt. from und to sind vorhandene verschiedene IDs. direction ist forward für von from nach to, both für beidseitig oder unknown bei unklarer Richtung. Keine technischen Details oder Verbindungen erfinden. description enthält einen belegten Satz oder einen leeren String. Unklare Endpunkte als offene Frage unter review eintragen und die Verbindung auslassen. review ist eine Liste kurzer Texte. Keine URLs, keine Koordinaten und kein HTML ergänzen.\nPrüfe vor Ausgabe alle IDs, Endpunkte und Richtungen. Wenn keine Systeme erkennbar sind, gib {\"product\":\"PRODUKTNAME\",\"systems\":[],\"interfaces\":[],\"review\":[\"Quelle ergänzen\"]} zurück.\n\nMeine Quelle folgt hier.\n"
const modelExample={
  "product": "DEMO",
  "systems": [
    {"id":"a","name":"Beispielgerät","icon":"application"},
    {"id":"b","name":"Beispielkarte","icon":"card"},
    {"id":"c","name":"Beispielserver","icon":"server"}
  ],
  "interfaces": [
    {"from":"a","to":"b","name":"Kartenschnittstelle","direction":"both","description":"Fiktives Beispiel für Lesen und Schreiben."},
    {"from":"a","to":"c","name":"Statusmeldung","direction":"forward","description":"Fiktives Beispiel für eine Meldung an den Server."}
  ],
  "review": ["Alle Beispieldaten vor Verwendung ersetzen."]
}
