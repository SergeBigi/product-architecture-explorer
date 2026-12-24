const silenciaLinks=[
 ['SW Installation I/F','Cycler SW Image','Cycler Software','Flash / Update'],
 ['Key Management I/F','Ready Cypher','Encrypted eMMC','DEK Provisioning'],
 ['UI I/F','Patient / HCP','Cycler Software','Password Entry'],
 ['Patient Card I/F','Cycler Software','Patient Card','Read / Write'],
 ['Ethernet Service I/F','Encrypted SysLog Files','Service PC','Encrypted SysLogs download'],
 ['Approved Public Keys','Ready Cypher','CI / SW Build Toolchain','Key Metadata'],
 ['Authorized key operation','Ready Cypher','LDM','SysLog decryption'],
 ['eMMC access','Cycler Software','Encrypted eMMC','Read / Write'],
 ['SysLog access','Cycler Software','Encrypted SysLog Files','Logging / Export'],
 ['Card reader','Patient Card','Patient Card Reader','Read / Write'],
 ['MSA connection','Patient Card Reader','MSA','Read / Write'],
 ['Sync Tool','Service Software','Sync Tool','Transfer to LDM'],
 ['SysLog upload','Sync Tool','LDM','Encrypted SysLogs'],
 ['Incident review','LDM','Complaint & Incident Management','Log analysis'],
 ['PMS','Complaint & Incident Management','Sustaining','Complaint investigation'],
 ['Development','SW Developer','CI / SW Build Toolchain','Software build'],
 ['Build output','CI / SW Build Toolchain','Cycler SW Image','Signed image'],
 ['Service access','Service Technician','Service PC','Device access']
]

// Coordinates follow the same artboard for the links, the labels and the system boundaries.
function showSoS(){
  const pos=(x,y,w,h)=>'left:'+x/17.2+'%;top:'+y/8.32+'%;width:'+w/17.2+'%;height:'+h/8.32+'%'
  const icon=sosIcon
  let blocks='',arrows='',labels=''
  function region(x,y,w,h,title='',type=''){
    blocks+='<div class="zone '+type+'" style="'+pos(x,y,w,h)+'">'+title+'</div>'
  }
  function block(slug,x,y,w,h,body='',type='',custom=''){
    const [name,symbol]=systems[slug]
    const destination=systemUrls.get(slug)||'system.html?id='+slug
    const label=custom||'<b>'+name+'</b>'
    blocks+='<a class="node '+type+'" data-system="'+slug+'" href="'+esc(destination).replaceAll('"','&quot;')+'" style="'+pos(x,y,w,h)+'" aria-label="'+name+' öffnen">'+
      icon(symbol)+'<div>'+label+body+'</div></a>'
  }
  function link(i,d,x,y,w,h,both=false,color='navy',label=''){
    const name=silenciaLinks[i][0]
    arrows+='<g class="flow" data-if="'+i+'"><path class="hit" d="'+d+'"/><path class="trace" d="'+d+'" stroke="var(--'+color+')" marker-end="url(#'+color+')" '+(both?'marker-start="url(#'+color+')"':'')+'/></g>'
    labels+='<button type="button" class="port '+(i<5?'primary':'')+'" data-if="'+i+'" style="'+pos(x,y,w,h)+';--ink:var(--'+color+')" aria-label="'+name+'" aria-haspopup="dialog">'+(label||name)+'</button>'
  }

  region(6,5,820,178,'SW Development Environment')
  region(837,5,877,178,'Digital Infrastructure (FMC)')
  region(6,303,1708,348,'Therapy Provisioning / Medical Workflow')
  region(6,661,1708,164,'Technical Service / Post-Market Surveillance')
  region(310,357,690,281,'','device')
  region(326,697,460,116,'','workstation')

  block('developer',16,47,146,118,'','actor stack')
  block('build',283,45,315,120,'<ul><li>Integration of approved public keys (SysLog encryption)</li><li>Build and sign Cycler SW image</li></ul>')
  block('pki',851,45,442,120,'<span class="keys"><span>'+icon('redkey')+'<span><b>Private key</b>Secure, not distributed</span></span><span>'+icon('bluekey')+'<span><b>Public keys</b>SysLog encryption, delivered to build</span></span></span>','blue pki','<span><b>Ready Cypher</b>Key provider /<br>Public Key Infrastructure</span>')
  block('ldm',1481,45,214,120,'<span>Log Data<br>Management</span>','ldm')
  block('image',286,200,363,90,'<ul><li>Application, configuration, public keys</li><li>No private keys or generic eMMC DEK</li></ul>')
  block('provision',779,213,430,67,'<span>Device-specific DEK · e.g. i.MX93 security hardware</span>','green')
  block('patient',16,372,161,96,'<span>Bedient den Cycler</span>','actor')
  block('hcp',16,515,173,110,'<span>Healthcare Professional</span><span>Konfiguriert Therapien</span>','actor')
  block('silencia',400,366,507,38,'','banner')
  block('software',334,414,211,211,'<ul><li>Therapy control</li><li>Data processing</li><li>Patient card (R/W)</li><li>Logging (SysLogs)</li><li>Log export (service)</li></ul>','app-node stack')
  block('emmc',666,414,316,100,'<ul><li>Patient and therapy data, configuration</li><li>Transparent read / write</li><li>Device key · i.MX93</li></ul>','green storage','<b>Encrypted eMMC – Data at Rest</b>')
  block('logs',666,527,316,98,'<ul><li>Diagnostic / system logs</li><li>Public key encryption</li><li>Exportable files (service access)</li></ul>','purple storage')
  block('card',1110,388,142,163,'<span>Encrypted treatments and prescriptions</span>','blue stack','<b>Patient Card</b><span>Data carrier</span>')
  block('reader',1353,406,98,125,'','stack')
  block('msa',1542,370,156,206,'<span class="password">'+icon('redlock')+'Password entry as on Cycler</span><span>Read / write card<br>Edit prescriptions</span>','stack')
  block('technician',17,704,174,100,'','actor')
  block('pc',425,699,263,40,'','pc')
  block('service',337,745,161,56,'<span>Device access</span>','blue compact')
  block('sync',606,745,168,56,'<span>Transfer to LDM</span>','blue compact')
  block('ldm',910,699,238,106,'<ul><li>Authorized decryption via Ready Cypher</li><li>Secure log storage</li></ul>','','<b>LDM</b><span>Log Data Management</span>')
  block('complaint',1264,699,174,106,'','purple')
  block('pms',1518,689,185,124,'<span>SysLog analysis<br>Complaint investigation</span>','actor stack')

  link(0,'M530 290V357',543,301,174,47,false,'navy','SW Installation I/F<small>Flash / Update</small>')
  link(1,'M992 165V213M779 246V357',792,301,182,47,false,'green','Key Management I/F<small>DEK provisioning</small>')
  link(2,'M177 426H198V497H334M189 570H198V497H334',204,413,99,76,false,'navy',icon('lock')+'UI I/F<small>Password entry</small>')
  link(3,'M982 469H1110',1009,413,93,47,true,'navy','Patient<br>Card I/F')
  link(4,'M982 578H1091V676H717V697',1100,570,219,57,false,'purple','Ethernet Service I/F<small>Encrypted SysLogs download</small>')
  link(5,'M851 115H598',619,39,190,67,false,'navy','Approved Public Keys /<br>Key Metadata'+icon('redkey'))
  link(6,'M1293 115H1481',1301,28,171,80,true,'navy',icon('lock')+'Authorized key operation<small>SysLog decryption</small>')
  link(7,'M545 469H666',551,424,109,38,true,'green','eMMC access<small>Read / Write</small>')
  link(8,'M545 578H666',551,533,109,38,true,'purple','SysLog access<small>Logging / Export</small>')
  link(9,'M1252 469H1353',1258,412,89,49,true,'navy','Card reader<small>Read / Write</small>')
  link(10,'M1451 469H1542',1456,407,81,54,true,'navy','MSA<br>connection')
  link(11,'M498 775H606',505,741,94,29,true,'navy','Sync Tool')
  link(12,'M786 772H910',792,716,112,49,false,'purple','SysLog upload<small>Encrypted</small>')
  link(13,'M1148 758H1264',1153,705,106,46,false,'navy','Incident<br>review')
  link(14,'M1438 758H1518',1443,718,70,33)
  link(15,'M162 115H283',165,73,115,35)
  link(16,'M307 165V200',327,166,121,32)
  link(17,'M191 761H326',200,718,117,36)
  const defs=['navy','green','purple'].map(c=>'<marker id="'+c+'" markerWidth="5" markerHeight="5" refX="5" refY="2.5" orient="auto-start-reverse"><path d="M0 0L5 2.5L0 5Z" fill="var(--'+c+')"/></marker>').join('')
  const terminals=[[530,357],[779,357],[310,497],[1000,469],[1000,578]].map(([x,y])=>'<rect x="'+(x-8)+'" y="'+(y-8)+'" width="16" height="16" rx="2" fill="white" stroke="#142b49"/>').join('')
  app.innerHTML=`<div class="sos">
    <div class="sosbar">
      <a href="#">‹ &nbsp;Produktportfolio</a>
      <div class="viewtools"><button id="minus" aria-label="Verkleinern">−</button><button id="fit">Übersicht</button><button id="plus" aria-label="Vergrößern">+</button></div>
    </div>
    <div class="heading"><div><h2>System of Systems – Data at Rest Encryption</h2><div class="sub">Silencia PD Cycler &nbsp; | &nbsp; Conceptual Architecture &nbsp; | &nbsp; Offline Device</div></div>
    <div class="seal">${icon('layers')}<div>SoS Architecture<small>Encryption | Key Management | Service | PMS</small></div></div></div>
    <div class="navigator" hidden><svg viewBox="0 0 1720 832" aria-hidden="true"></svg>
      <div><b>Ausschnitt wählen</b>Tippe auf die Karte oder verschiebe den blauen Rahmen.</div></div>
    <div class="pan" tabindex="0" role="region" aria-label="SILENCIA Systemarchitektur">
      <div class="diagram">${blocks}
        <svg class="wires" viewBox="0 0 1720 832" aria-hidden="true"><defs>${defs}</defs><g stroke-width="2.2" fill="none">${arrows}${terminals}</g></svg>
        <span class="ethernet" style="${pos(1039,564,35,28)}">${icon('ethernet')}</span>
        ${labels}
      </div>
    </div>
    <div class="legend"><b>Legende</b><span>↔ Lesen / Schreiben</span><span>→ Datenfluss</span><span>${icon('redkey')} Öffentlicher Schlüssel</span><span>${icon('redlock')} Privater Schlüssel</span><span>${icon('greenkey')} Geräteschlüssel</span><span class="green">eMMC</span><span class="blue">Patient Card</span><span class="purple">SysLogs</span></div>
    <dialog id="info" aria-labelledby="iftitle"><form method="dialog"><button aria-label="Schließen" autofocus>×</button></form><small></small><h2 id="iftitle"></h2><strong></strong><p></p></dialog>
  </div>`
  enableDiagram()
}

const reducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches

// A native anchor remains available for context menus, new tabs and keyboard navigation.
async function followSystem(event,anchor,pan){
  if(event.defaultPrevented||event.metaKey||event.ctrlKey||event.altKey||event.shiftKey||event.button!==0)return
  const destination=new URL(anchor.href)
  const isPlaceholder=destination.origin===location.origin &&
    destination.pathname===new URL('system.html',location.href).pathname &&
    destination.searchParams.get('id')===anchor.dataset.system
  const diagram=pan.querySelector('.diagram')
  const view={width:diagram.offsetWidth,x:pan.scrollLeft,y:pan.scrollTop,node:[...diagram.querySelectorAll('.node')].indexOf(anchor)}
  try{history.replaceState({...history.state,sosView:view},'')}catch{}
  if(reducedMotion() || !anchor.animate)return
  event.preventDefault()
  if(pan.dataset.busy)return
  pan.dataset.busy='1'
  let surface
  const box=anchor.getBoundingClientRect()
  try{
    const press=anchor.animate([{transform:'scale(1)'},{transform:'scale(.945)'},{transform:'scale(1.02)'},{transform:'scale(1)'}],
      {duration:255,easing:'cubic-bezier(.22,.75,.22,1)'})
    if(!isPlaceholder){await press.finished;return}
    surface=document.createElement('div')
    surface.className='sheet-surface'
    surface.setAttribute('aria-hidden','true')
    surface.inert=true
    surface.innerHTML=placeholderCard(anchor.dataset.system)
    document.body.append(surface)
    const panel=surface.firstElementChild
    const target=panel.getBoundingClientRect()
    const dx=box.x+box.width/2-target.x-target.width/2
    const dy=box.y+box.height/2-target.y-target.height/2
    const start=Math.min(.74,Math.max(.16,box.width/target.width))
    surface.animate([{opacity:0},{opacity:1}],{duration:245,easing:'ease-out'})
    const pop=panel.animate([
      {transform:'translate('+dx+'px,'+dy+'px) scale('+start+')',opacity:.25},
      {transform:'translate(0,0) scale(1.018)',opacity:1,offset:.81},
      {transform:'none',opacity:1}
    ],{duration:405,easing:'cubic-bezier(.2,.8,.24,1)'})
    await pop.finished
  }finally{
    const reset=()=>{
      surface?.remove()
      delete pan.dataset.busy
    }
    window.addEventListener('pagehide',reset,{once:true})
    setTimeout(reset,3500)
    location.assign(destination.href)
  }
}

function enableDiagram(){
  const pan=app.querySelector('.pan'),diagram=pan.querySelector('.diagram'),dialog=$('info')
  // On narrow screens the small map acts as a two-axis scrollbar.
  const nav=app.querySelector('.navigator')
  const map=nav.querySelector('svg')
  const mini=Array.from(diagram.querySelectorAll('.zone,.node'),n=>{
    const tint=n.classList.contains('zone')?'#fff':n.classList.contains('green')?'#a6d78e':
      n.classList.contains('purple')?'#c3a5db':n.classList.contains('banner')?'#074877':'#abc8df'
    const bounds=['left','top','width','height'].map(k=>n.style[k])
    return '<rect x="'+bounds[0]+'" y="'+bounds[1]+'" width="'+bounds[2]+'" height="'+bounds[3]+'" fill="'+tint+'" stroke="#8ba9c0" stroke-width="5" rx="15"/>'
  }).join('')
  map.innerHTML=mini+'<rect fill="#2485df22" stroke="#0068c4" stroke-width="20" rx="24"/>'
  const lens=map.lastElementChild
  function reflect(){
    nav.hidden=pan.scrollWidth<=pan.clientWidth+1&&pan.scrollHeight<=pan.clientHeight+1
    lens.setAttribute('x',1720*pan.scrollLeft/diagram.offsetWidth)
    lens.setAttribute('y',832*pan.scrollTop/diagram.offsetHeight)
    lens.setAttribute('width',1720*pan.clientWidth/diagram.offsetWidth)
    lens.setAttribute('height',832*pan.clientHeight/diagram.offsetHeight)
  }
  function moveMap(e){
    const rect=map.getBoundingClientRect()
    const x=(e.clientX-rect.x)/rect.width
    const y=(e.clientY-rect.y)/rect.height
    pan.scrollTo({left:diagram.offsetWidth*x-pan.clientWidth/2,top:diagram.offsetHeight*y-pan.clientHeight/2,
      behavior:e.type==='pointerdown'&&!reducedMotion()?'smooth':'instant'})
  }
  map.onpointerdown=e=>{map.setPointerCapture(e.pointerId);moveMap(e)}
  map.onpointermove=e=>{if(map.hasPointerCapture(e.pointerId))moveMap(e)}
  pan.onscroll=reflect
  pan.onkeydown=e=>{
    if(e.target!==pan)return
    if(e.key==='Home')pan.scrollTo(0,0)
    if(e.key==='End')pan.scrollTo(pan.scrollWidth,pan.scrollHeight)
  }
  const width=()=>pan.clientWidth
  const limit=()=>Math.max(2600,width()*1.7)
  const stored=history.state?.sosView
  let fitted=false
  function resize(value,center){
    const target=Math.min(limit(),Math.max(width(),Math.round(value)))
    fitted=target<=width()+1
    diagram.style.width=fitted?'100%':target+'px'
    const actual=diagram.offsetWidth
    pan.scrollLeft=actual*center[0]-pan.clientWidth/2
    pan.scrollTop=diagram.offsetHeight*center[1]-pan.clientHeight/2
    reflect()
    $('minus').disabled=fitted
    $('plus').disabled=actual>=limit()-1
    $('fit').textContent=fitted?'Vergrößern':'Übersicht'
  }
  const compact=()=>width()<980
  const focus=compact()?[.288,.59]:[.345,.58]
  if(stored){
    resize(stored.width,focus)
    pan.scrollLeft=stored.x
    pan.scrollTop=stored.y
    reflect()
  }else if(compact()){
    resize(1820,focus)
  }else resize(width(),focus)

  if(stored)diagram.querySelectorAll('.node')[stored.node]?.classList.add('returned')
  const sizeObserver=new ResizeObserver(()=>{
    if(!pan.isConnected){sizeObserver.disconnect();return}
    if(!fitted && diagram.offsetWidth<width())resize(width(),focus)
    reflect()
  })
  sizeObserver.observe(pan)
  function zoom(factor){
    const x=(pan.scrollLeft+pan.clientWidth/2)/diagram.offsetWidth
    const y=(pan.scrollTop+pan.clientHeight/2)/diagram.offsetHeight
    resize(diagram.offsetWidth*factor,[x,y])
  }
  $('plus').onclick=()=>zoom(1.28)
  $('minus').onclick=()=>zoom(1/1.28)
  $('fit').onclick=()=>resize(fitted?Math.max(1820,width()*1.35):width(),focus)

  // Natural touch scrolling on iOS, drag the canvas with a mouse on desktop.
  let start
  pan.onpointerdown=e=>{
    if(e.pointerType!=='mouse'||e.button!==0||fitted)return
    start={x:e.clientX,y:e.clientY,left:pan.scrollLeft,top:pan.scrollTop}
  }
  pan.ondragstart=e=>{if(start)e.preventDefault()}
  pan.onpointermove=e=>{
    if(!start||e.buttons!==1)return
    const dx=e.clientX-start.x,dy=e.clientY-start.y
    if(!start.moved&&Math.hypot(dx,dy)<6)return
    start.moved=true
    pan.setPointerCapture(e.pointerId)
    pan.scrollLeft=start.left-dx
    pan.scrollTop=start.top-dy
  }
  pan.onpointerup=pan.onpointercancel=()=>{start=null}

  dialog.onclick=e=>{
    if(e.target!==dialog)return
    const r=dialog.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
  }
  pan.onclick=event=>{
    const node=event.target.closest('a[data-system]')
    if(node){followSystem(event,node,pan);return}
    const port=event.target.closest('[data-if]')
    if(!port)return
    const index=Number(port.dataset.if)
    const [title,from,to,kind,description]=silenciaLinks[index]
    const flow=diagram.querySelector('.flow[data-if="'+index+'"]')
    const reverse=flow.querySelector('.trace').hasAttribute('marker-start')
    dialog.querySelector('small').textContent='SILENCIA  /  '+kind
    $('iftitle').textContent=title
    dialog.querySelector('strong').textContent=from+(reverse?' ↔ ':' → ')+to
    dialog.querySelector('p').textContent=description||'Die detaillierte Beschreibung dieser Verbindung wird noch ergänzt.'
    dialog.showModal()
  }
  for(const port of diagram.querySelectorAll('.port')){
    const flow=diagram.querySelector('.flow[data-if="'+port.dataset.if+'"]')
    port.onpointerenter=()=>flow.classList.add('hot')
    port.onpointerleave=()=>flow.classList.remove('hot')
  }
}
