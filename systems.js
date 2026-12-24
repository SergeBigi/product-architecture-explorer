// Original vector drawings for the SILENCIA architecture. All paths use the same coordinate system.
function sosIcon(name) {
  const ink='#073e6a', deep='#092f55', sky='#9dd0f6', pale='#e6f4ff', blue='#0b619d', green='#318d14', purple='#7624a5', red='#dc171f'
  const path=(d,fill='none',stroke='inherit',w='inherit')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'
  const dot=(x,y,r,fill='white',stroke='inherit',w='inherit')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'
  const rect=(x,y,w,h,r,fill='white',stroke='inherit',weight='inherit')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+weight+'"/>'
  const group=(s,transform,stroke=ink,w=3.5)=>'<g transform="'+transform+'" stroke="'+stroke+'" stroke-width="'+w+'">'+s+'</g>'
  const solid=(d,c)=>path(d,c,'none')
  const gear=(x,y,r,angle=0,fill=pale,w=3.5)=>{
    const points=[]
    for(let i=0;i<8;i++){
      for(const [a,scale] of [[-19,.76],[-12,.79],[-8,1],[8,1],[12,.79],[19,.76]]){
        const t=(45*i+a+angle)*Math.PI/180
        points.push((x+scale*r*Math.cos(t)).toFixed(1)+' '+(y+scale*r*Math.sin(t)).toFixed(1))
      }
    }
    return path('M'+points.join('L')+'Z',fill,ink,w)+dot(x,y,r*.32,'white',ink,w)
  }
  const lock=(c,k='white')=>path('M18 29V19a14 14 0 0 1 28 0v10','none',c,7)+rect(6,23,52,38,5,c,'none')+dot(32,38,6,k,'none')+path('M32 41v9','none',k,5)
  const person=()=>dot(32,17,13)+path('M6 60C7 44 14 35 32 35S57 44 58 60Z',sky)+path('M11 57C13 42 21 39 32 39S51 42 53 57','none','#d5edff',2.4)
  const laptop=()=>rect(8,12,48,35,3.8,'white')+path('M4 48H60L63 52Q63 55 59 55H5Q1 55 1 52Z',sky,'inherit',2.7)+path('M26 50H38','none',ink,2.4)
  const monitor=()=>rect(4,7,56,38,2.5,'white',deep,4.7)+path('M30 46H34V54H30Z',deep,deep,3)+path('M21 56H43','none',deep,4.7)
  const file=()=>path('M7 4h27L48 18v40H7Z','white')+path('M34 4V18H48',pale)
  const key=(c)=>solid('M25 25H55L63 32L58 37H54L51 34L47 38L43 34L39 37H36L33 34L29 37H24Z',c)+dot(15,32,13,c,'none')+dot(11,32,5,'white','none')
  const torso=(x,y,scale)=>group(dot(32,15,12)+path('M6 56Q7 32 32 32T58 56','white'),'translate('+x+' '+y+') scale('+scale+')',ink,5.5)
  function draw(){
    switch(name){
      case 'patient': return person()
      case 'developer': return group(person(),'translate(-1 9) scale(.62 .68)',ink,4.4)+group(laptop()+path('M25 24L18 29L25 34M39 24L46 29L39 34M34 22L30 36'), 'translate(26 27) scale(.59)',ink,3.5)
      case 'doctor': return path('M4 61V51C4 40 14 35 22 33M60 61V51C60 40 50 35 42 33M21 34Q32 48 43 34','white')+path('M15 20Q15 4 32 4Q49 4 49 20Q47 37 32 37Q17 37 15 20Z','white')+solid('M14 25Q8 31 16 14Q20 1 34 3Q52 4 50 25L47 22Q40 22 30 14Q26 20 17 20L16 32L11 34Z',ink)+path('M19 36V46M11 58V53A8 8 0 0 1 27 53V58M45 36V50','none',ink,2.8)+dot(45,54,4,'white',ink,2.8)
      case 'technician': return path('M4 59Q4 36 25 36Q39 36 44 46L32 59','white')+solid('M7 59Q8 39 26 39Q36 39 41 45L29 59Z',sky)+dot(25,23,11)+path('M11 16C11 1 39 1 39 16L45 18Q38 22 8 20L6 18Z',sky)+path('M11 16H39','none',ink,2.1)+path('M33 59L46 44C43 36 50 29 57 31L52 37L57 41L62 36C64 44 58 49 51 49L40 61Z','white',ink,2.6)
      case 'gears': return gear(20,21,17)+gear(44.5,43,16.3,18,'white')
      case 'gear': return gear(32,32,28,0,sky,4.6)
      case 'file': return file()+path('M31 38L46 31L61 38V52L46 60L31 52Z',pale,blue,3)+path('M31 38L46 45L61 38M46 45V60','none',blue,3)
      case 'server': return [4,23,42].map(y=>rect(4,y,56,18,5,pale)+path('M8 '+(y+4)+'h47','none','white',3)+dot(45,y+9,1.9,ink,'none')+dot(52,y+9,1.9,ink,'none')).join('')
      case 'redkey': return key(red)
      case 'bluekey': return key(blue)
      case 'greenkey': return key('#61b437')
      case 'lock': return lock(blue)
      case 'redlock': return lock(red)
      case 'application': return group(monitor(),'translate(0 3) scale(.83)',deep,5)+gear(49,39,13,0,'white',3.3)
      case 'database': return group(path('M4 15V45C4 57 49 57 49 45V15Z','#f3ffe9')+path('M4 30C4 42 49 42 49 30')+'<ellipse cx="26.5" cy="15" rx="22.5" ry="8" fill="white"/>','translate(0 0)',green,3.5)+group(lock('#52a626'),'translate(34 31) scale(.48)')
      case 'logs': return group(file()+path('M15 24H36M15 31H39M15 38H28','none',purple,2.6),'translate(0 0)',purple,3.6)+group(lock(purple),'translate(30 29) scale(.55)')
      case 'card': return rect(3,14,58,36,6,pale,blue,2.6)+rect(13,25,15,13,1,'white',blue,2)+path('M16 23V20M21 23V20M26 23V20M16 40V43M21 40V43M26 40V43M11 28H8M11 32H8M11 36H8M30 28H33M30 32H33M30 36H33','none',blue,1.8)
      case 'reader': return path('M8 16H56L61 40V48H3V40Z',pale,deep,4)+path('M4 40H60V48H4Z',deep,deep,3)+path('M28 44H36','none',sky,1.8)
      case 'msa': return monitor()+solid('M28 15H36V22H43V30H36V37H28V30H21V22H28Z',deep)
      case 'cycler': return group(path('M10 19H54L61 36V45H3V36ZM3 36H61')+path('M12 41H17M48 41H52','none','white',2.5),'translate(0 0)','white',3.4)
      case 'laptop': return group(laptop(),'translate(0 0)',deep,4)
      case 'sync': return path('M8 34A24 24 0 0 1 52 19L56 25M56 30A24 24 0 0 1 12 45L8 39M43 25H56V12M21 39H8V52','none',blue,6)
      case 'chart': return path('M3 57H61M9 55V37H19V55M26 55V22H36V55M43 55V7H53V55','none',purple,4.7)
      case 'team': return torso(-2,17,.51)+torso(34,17,.49)+torso(11,10,.66)
      case 'layers': return path('M3 18L32 4L61 18L32 33ZM13 28L3 33L32 48L61 33L51 28M13 42L3 47L32 61L61 47L51 42','none','white',3.4)
      case 'ethernet': return rect(3,7,58,50,6,'white',deep,4)+path('M12 18H52V38H42V44H36V49H28V44H22V38H12ZM20 19V27M28 19V27M36 19V27M44 19V27','none',deep,3.1)
      default: return ''
    }
  }
  return '<svg class="sos-icon" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="'+ink+'" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">'+draw()+'</svg>'
}

// Both views use the same stable identifiers as the Systeme worksheet.
const systems = {
  developer: ['SW Developer','developer'],
  build: ['CI / SW Build Toolchain','gears'],
  pki: ['Ready Cypher','server'],
  ldm: ['LDM','server'],
  image: ['Cycler SW Image','file'],
  provision: ['Protected Device Key Provisioning','greenkey'],
  patient: ['Patient','patient'],
  hcp: ['HCP','doctor'],
  silencia: ['Offline PD Cycler / Silencia','cycler'],
  software: ['Device Application / Cycler Software','application'],
  emmc: ['Encrypted eMMC','database'],
  logs: ['Encrypted SysLog Files','logs'],
  card: ['Patient Card','card'],
  reader: ['Patient Card Reader','reader'],
  msa: ['MSA (POL / Kinexus)','msa'],
  technician: ['Service Technician','technician'],
  pc: ['Service PC','laptop'],
  service: ['Service Software','gear'],
  sync: ['Sync Tool','sync'],
  complaint: ['Complaint & Incident Management','chart'],
  pms: ['Sustaining (PMS)','team']
}

const sosRoute='index.html#SILENCIA%7C%7CAPD%20Cyclers%7CPD'
function placeholderCard(key){
  const [name,icon] = Object.hasOwn(systems,key) ? systems[key] : ['System','layers']
  return `<div class="placeholder-card">
    <div class="placeholder-icon ${icon==="cycler"||icon==="layers"?"dark":""}">${sosIcon(icon)}</div>
    <div class="eyebrow">SILENCIA &nbsp; / &nbsp; SYSTEM OF SYSTEMS</div>
    <h1>${name}</h1>
    <p>Diese Systemseite ist ein Platzhalter.</p>
    <a href="${sosRoute}">Zurück zur Architektur</a></div>`
}
