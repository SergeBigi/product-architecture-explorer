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

function enableDiagram(interfaces,product){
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
    const [title,from,to,kind,description]=interfaces[index]
    const flow=diagram.querySelector('.flow[data-if="'+index+'"]')
    const reverse=flow.querySelector('.trace').hasAttribute('marker-start')
    dialog.querySelector('small').textContent=product+'  /  '+kind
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
