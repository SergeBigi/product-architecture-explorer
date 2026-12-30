// The workbook owns the contents of the portfolio. The static snapshot only
// supplies the first view when a browser cannot read neighbouring .xlsx files.
const $ = id => document.getElementById(id)
const app = $('app'), search = $('search'), picker = $('picker')
const statusLine = $('statusLine'), forget = $('forget'), connect = $('connect')
let data = JSON.parse($('startData').textContent)

let query = ''
const areas = {
  PD: ['Peritoneal dialysis', '#05689e'],
  CC: ['Critical care', '#00736f'],
  HHD: ['Home hemodialysis', '#70449b']
}
const esc = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
// Filenames are independent of navigation. Replacing a picture keeps all deep links.
const id = row => encodeURIComponent([row[0], row[3], row[2], row[1]].join('|'))

function placeholder(reason, title) {
  return '<span class="pic placeholder" title="' + esc(title) + '">' +
    '<svg viewBox="0 0 32 28" aria-hidden="true"><rect x="2" y="2" width="28" height="24" rx="4"/>' +
    '<circle cx="11" cy="10" r="2.5"/><path d="M3 22l8-6 4 3 6-7 9 10"/></svg>' +
    '<span>' + reason + '</span></span>'
}

function picture(filename) {
  if (!filename) return placeholder('Kein Bild', 'Kein Dateiname in Spalte Bild')
  // Only accept one local filename. Encoding it as a single URL component
  // keeps spaces, accents and characters such as #, & and % intact.
  if (!/^[^/\\:\u0000-\u001f]+[.](?:png|jpe?g)$/i.test(filename)) {
    return placeholder('Bild prüfen', 'In Spalte Bild gehört nur der Dateiname mit .png, .jpg oder .jpeg')
  }
  const src = 'Product%20Images/' + encodeURIComponent(filename)
  return '<span class="pic"><img src="' + src + '" alt="" draggable="false"></span>'
}

app.addEventListener('error', event => {
  const img = event.target
  if (!img.matches?.('.pic > img')) return
  const filename = decodeURIComponent(img.getAttribute('src').split('/').pop())
  img.parentElement.outerHTML = placeholder('Bild fehlt', 'Datei in „Product Images“ prüfen: ' + filename)
}, true)

function tile(row) {
  const [name, , group, sub, note, filename] = row
  const text = group === 'Digital'
    ? '<strong>' + esc(sub) + '</strong><em>' + esc(note) + '</em>'
    : '<em>' + esc(sub) + '</em>'
  return '<a class="tile" href="#' + id(row) + '">' + picture(filename) +
    '<span>' + esc(name) + text + '</span></a>'
}

function cards() {
  const rows = data.filter(row => row.slice(0,5).join(' ').toLowerCase().includes(query.toLowerCase()))
  app.innerHTML = Array.from(new Set(rows.map(row => row[1]))).map(area => {
    const [label, color] = Object.hasOwn(areas, area) ? areas[area] : ['', '#50667b']
    const groups = new Map()
    for (const row of rows) {
      if (row[1] !== area) continue
      if (!groups.has(row[2])) groups.set(row[2], [])
      groups.get(row[2]).push(row)
    }
    const acc = groups.get('Accessories') || []
    const digital = groups.get('Digital') || []
    groups.delete('Accessories')
    groups.delete('Digital')
    const devices = Array.from(groups, ([title, items]) =>
      '<div class="group" style="--size:' + items.length + '"><h3>' + esc(title) + '</h3>' +
      '<div class="items" style="--size:' + Math.min(8, items.length) + '">' +
      items.map(tile).join('') + '</div></div>').join('')
    return '<div class="band" style="--c:' + color + '"><div class="label"><b>' + esc(area) +
      '</b>' + label + '</div><div class="systems">' + devices + '</div>' +
      (acc.length ? '<div class="tag">Disposables &amp; accessories</div><div class="extras">' +
        acc.map(tile).join('') + '</div>' : '') +
      (digital.length ? '<div class="digital"><h3>Digital solutions &amp; connectivity</h3>' +
        digital.map(tile).join('') + '</div>' : '') + '</div>'
  }).join('') || 'Keine Produkte gefunden.'
}

search.oninput = () => {
  query = search.value
  if (location.hash) location.hash = ''
  else cards()
}

const product=$('product'), viewer=$('viewer'), zoomImage=$('zoomImage')
let active=''
function render(){
  const selected=data.find(row=>'#'+id(row)===location.hash)
  search.value=query
  if(!app.childElementCount || !selected) cards()
  if(!selected){
    active=''
    viewer.close()
    product.close()
    return
  }
  if(active===JSON.stringify(selected)&&product.open)return
  active=JSON.stringify(selected)
  viewer.close()
  const [name,,,,,,description='',filename='',link='']=selected
  $('productName').textContent=name
  $('description').textContent=description
  $('description').hidden=!description
  const anchor=$('external')
  anchor.removeAttribute('href')
  anchor.hidden=true
  try{
    const url=new URL(link)
    if(['https:','http:'].includes(url.protocol)&&!url.username&&!url.password){
      anchor.href=url.href
      anchor.hidden=false
    }
  }catch{}
  const preview=$('preview')
  preview.hidden=true
  preview.replaceChildren()
  product.classList.remove('illustrated')
  if(/^[^/\\:\x00-\x1f]+\.(png|jpe?g)$/i.test(filename)){
    const image=new Image()
    image.alt='SoS – '+name
    image.onload=()=>{
      if(preview.firstChild!==image)return
      preview.hidden=false
      product.classList.add('illustrated')
    }
    preview.append(image)
    image.src='SoS/'+encodeURIComponent(filename)
  }
  if(!product.open)product.showModal()
  product.scrollTop=0
}
function dismiss(){
  if(location.hash)history.replaceState(null,'',location.pathname+location.search)
  active=''
  product.close()
}
$('closeProduct').onclick=dismiss
product.oncancel=e=>{e.preventDefault();dismiss()}
product.onclick=e=>{
  if(e.target.closest('a,#closeProduct'))return
  const r=product.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return dismiss()
  if($('preview').hidden||window.getSelection()?.toString())return
  const img=$('preview').firstChild
  zoomImage.width=img.naturalWidth
  zoomImage.height=img.naturalHeight
  zoomImage.src=img.src
  zoomImage.alt=img.alt
  viewer.showModal()
  scale(innerWidth<600&&img.naturalWidth>img.naturalHeight?2:1)
}
let factor=1
function scale(value){
  const frame=$('frame')
  const x=(frame.scrollLeft+frame.clientWidth/2)/frame.scrollWidth
  const y=(frame.scrollTop+frame.clientHeight/2)/frame.scrollHeight
  factor=Math.max(1,Math.min(8,value))
  zoomImage.style.width=factor*100+'%'
  zoomImage.style.height=factor===1?'100%':'auto'
  zoomImage.style.minHeight='100%'
  frame.scrollLeft=x*frame.scrollWidth-frame.clientWidth/2
  frame.scrollTop=y*frame.scrollHeight-frame.clientHeight/2
  $('scale').textContent=Math.round(100*factor)+' %'
  $('out').disabled=factor===1
  $('in').disabled=factor===8
}
$('out').onclick=()=>scale(factor/2)
$('in').onclick=()=>scale(factor*2)
$('scale').onclick=()=>scale(1)
zoomImage.onclick=()=>scale(factor===1?2:1)
$('closeViewer').onclick=()=>viewer.close()
window.onhashchange=render

function parse(buf){
  let size=0
  const files=fflate.unzipSync(new Uint8Array(buf),{filter:f=>{
    if(!['xl/sharedStrings.xml','xl/worksheets/sheet1.xml','xl/worksheets/sheet2.xml'].includes(f.name))return false
    if((size+=f.originalSize)>10000000)throw Error()
    return true
  }})
  const tags=(e,t)=>Array.from(e.getElementsByTagNameNS('*',t))
  const xml=(path,t)=>tags(new DOMParser().parseFromString(fflate.strFromU8(files['xl/'+path+'.xml']),'application/xml'),t)
  const strings=files['xl/sharedStrings.xml']?xml('sharedStrings','si').map(s=>s.textContent):[]
  const rows=[], seen=new Set()
  let header=false
  for(const sheet of ['worksheets/sheet1','worksheets/sheet2']){
    if(!files['xl/'+sheet+'.xml'])continue
    let type=''
    for(const row of xml(sheet,'row')){
      const fields={}
      for(const cell of tags(row,'c')){
        const value=tags(cell,'v')[0]?.textContent ?? tags(cell,'t').map(t=>t.textContent).join('')
        fields[cell.getAttribute('r').replace(/[0-9]/g,'')]=(cell.getAttribute('t')==='s'?strings[value]:value).trim()
      }
      if(!type){
        if(fields.B==='Produkt' && fields.G==='Bild'){header=true;type='products'}
        
        continue
      }
      if(!fields.B)continue
      if(type==='products'){
        const entry=[fields.B,fields.C||'Weitere',fields.D||'Systems',fields.E||'',fields.F||'',fields.G||'',fields.H||'',fields.I||'',fields.J||'']
        const key=id(entry).toLowerCase()
        if(seen.has(key))throw Error('Doppelter Eintrag in Zeile '+row.getAttribute('r'))
        seen.add(key)
        rows.push(entry)
      }
    }
  }
  if(!header)throw Error()
  return {rows}
}

// A selected workbook takes priority over the adjacent server workbook.
// Save only the product rows, never the entire workbook or unrelated sheets.
const server = 'Produkte.xlsx'
const defaultSource = ['http:', 'https:'].includes(location.protocol) ? server : null
let watchedSource = null, pendingGrant = null
let current = null, last = '', version = 0, loading = false
let storageMode = ''

function status(message, mode) {
  const title = current ? current.name + ' · ' + data.length + ' Produkte · ' : ''
  const text = title + message
  if (statusLine.textContent !== text) statusLine.textContent = text
  connect.title = text
  if (mode) connect.dataset.state = mode
  else delete connect.dataset.state
  forget.hidden = !current?.selected
}

function showStatus() {
  let message = watchedSource ? 'Aktualisierung alle 10 Sekunden.' :
    'Gespeicherter Stand. Für Änderungen „Excel verbinden“ wählen.'
  if (pendingGrant) message = 'Gespeicherter Stand. Mit „Excel verbinden“ den Lesezugriff erneut erlauben.'
  if (storageMode === 'none') message = 'Speichern im Browser nicht möglich. Nach dem Neuladen neu verbinden.'
  if (storageMode === 'session') message += ' Nur für diesen Tab gespeichert.'
  if (watchedSource && current.selected && storageMode === 'snapshot') {
    message += ' Nach dem Neuladen bleibt der letzte Stand erhalten.'
  }
  status(message, watchedSource ? 'live' : 'saved')
}

function restorePayload(payload) {
  if(!Array.isArray(payload?.rows)||!payload.rows.every(row=>Array.isArray(row)&&[6,9].includes(row.length)&&row.every(v=>typeof v==='string')&&row[0]))throw Error('Speicherformat')
  return {rows:payload.rows}
}

function display(record, interactive) {
  data = record.payload.rows
  current = record
  last = JSON.stringify(record.payload)
  if (interactive) {
    query = ''
    if (location.hash) location.hash = ''
  }
  render()
}

async function load(source, interactive = false) {
  const request = ++version
  loading = true
  const remote = source === server
  const handle = !remote && typeof source.getFile === 'function' ? source : null
  try {
    let file = source
    if (remote) {
      file = await fetch(server, {cache:'no-store'})
      if (!file.ok) throw Error()
    } else if (handle) {
      file = await handle.getFile()
    }
    const bytes = await file.arrayBuffer()
    if (request !== version) return
    const payload = parse(bytes)
    const changed = interactive || !current || JSON.stringify(payload) !== last
    if (changed) {
      const record = {name:remote ? server : file.name, payload, selected:!remote}
      if (!remote) {
        const mode = await workbookStore.save({...record, handle})
        if (request !== version) return
        storageMode = mode
      }
      display(record, interactive)
    }
    pendingGrant = null
    watchedSource = remote ? server : handle
    showStatus()
  } catch (error) {
    if (request !== version) return
    const denied = error.name === 'NotAllowedError' || error.name === 'SecurityError'
    const missing = error.name === 'NotFoundError'
    if (source === watchedSource && handle && (denied || missing)) {
      watchedSource = null
      pendingGrant = denied ? handle : null
    }
    const message = error.message?.startsWith('Doppelter') ? error.message + '.' :
      missing ? 'Datei nicht gefunden. Bitte neu verbinden.' :
      denied ? 'Lesezugriff fehlt. Bitte neu verbinden.' :
      'Excel-Datei nicht lesbar. Bitte Datei und Spalten prüfen.'
    status(message + ' Die bisherige Ansicht bleibt erhalten.', 'saved')
  } finally {
    if (request === version) loading = false
  }
}

function refresh() {
  if (!loading && watchedSource && !document.hidden) return load(watchedSource)
}

async function restore() {
  const saved = await workbookStore.read()
  if (saved && typeof saved.name === 'string') {
    try {
      const payload = restorePayload(saved.payload)
      display({name:saved.name, payload, selected:true}, false)
      showStatus()
      const handle = saved.handle
      if (typeof handle?.getFile !== 'function') return
      let grant = 'granted'
      try {
        if (handle.queryPermission) grant = await handle.queryPermission({mode:'read'})
      } catch { grant = 'prompt' }
      if (grant === 'granted') {
        watchedSource = handle
        await refresh()
      } else {
        if (grant === 'prompt' && handle.requestPermission) pendingGrant = handle
        showStatus()
      }
      return
    } catch {
      status('Gespeicherte Daten nicht lesbar. Bitte Excel erneut verbinden.', 'saved')
      render()
      forget.hidden = false
      return
    }
  }
  render()
  status('Startansicht · Mit „Excel verbinden“ eine Arbeitsmappe auswählen.')
  watchedSource = defaultSource
  await refresh()
}

connect.onclick = async () => {
  // A new permission prompt must originate from the user's click.
  if (pendingGrant) {
    const handle = pendingGrant
    pendingGrant = null
    try {
      if (await handle.requestPermission({mode:'read'}) === 'granted') {
        return load(handle)
      }
    } catch {}
    status('Zugriff nicht erteilt. Mit „Excel verbinden“ eine Datei auswählen.', 'saved')
    return
  }
  if (typeof window.showOpenFilePicker === 'function') {
    try {
      const [handle] = await window.showOpenFilePicker({
        multiple:false, types:[{description:'Excel', accept:{
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':['.xlsx']
        }}]
      })
      return load(handle, true)
    } catch (error) {
      if (error.name === 'AbortError') return
    }
  }
  picker.click()
}
picker.onchange = () => {
  if (picker.files.length) load(picker.files[0], true)
  picker.value = ''
}

forget.onclick = async () => {
  ++version
  watchedSource = pendingGrant = null
  loading = false
  connect.disabled = forget.disabled = true
  try {
    const cleared = await workbookStore.save(null)
    current = null
    storageMode = last = query = ''
    data = JSON.parse($('startData').textContent)
    if (location.hash) location.hash = ''
    render()
    if (!cleared) {
      status('Browserdaten konnten nicht vollständig gelöscht werden. Bitte im Browser entfernen.', 'saved')
      return
    }
    status('Verbindung entfernt. Die Excel-Datei bleibt unverändert.')
    watchedSource = defaultSource
    await refresh()
  } finally {
    connect.disabled = forget.disabled = false
  }
}

forget.disabled = true
restore().finally(() => {
  connect.disabled = forget.disabled = false
  setInterval(refresh, 10000)
  document.addEventListener('visibilitychange', refresh)
})
