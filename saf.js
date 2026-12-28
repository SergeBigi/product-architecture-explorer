// SILENCIA working model. The same record is shown through each of the three lenses.
const safCases=[
 {id:'01',topic:'Therapieplanung',actor:'hcp',action:'Therapiedaten bereitstellen',context:'Das Behandlungsteam bearbeitet die Verordnung an der Arbeitsstation. Die Patientenkarte überträgt die Daten zum Offline-Cycler.',
 requirement:'Verordnungen offline übernehmen',spec:'Der Cycler soll die vorgesehene Verordnung von der Patientenkarte einlesen können, ohne eine Netzwerkverbindung zu benötigen.',
 question:'Welche Daten und Kartenformate sind freigegeben?',design:'Patientenkarte und Lesegerät',parts:['msa','reader','card','software'],port:3},
 {id:'02',topic:'Bedienung',actor:'patient',action:'Am Cycler anmelden',context:'Die Patientin oder der Patient gibt das Passwort direkt am Cycler ein. Das Gerät arbeitet ohne Verbindung zu einem zentralen Dienst.',
 requirement:'Zugriff auf Patientendaten begrenzen',spec:'Der Cycler soll geschützte Patientendaten nur nach erfolgreicher lokaler Anmeldung zugänglich machen.',
 question:'Welche Rollen und Zugriffsrechte sind vorgesehen?',design:'Lokale Bedienoberfläche',parts:['patient','software'],port:2},
 {id:'03',topic:'Datenspeicherung',actor:'patient',action:'Therapiedaten am Gerät behalten',context:'Während der Nutzung entstehen Therapiedaten. Sie verbleiben auch nach dem Ausschalten im Gerät.',
 requirement:'Gespeicherte Daten schützen',spec:'Der Cycler soll Patienten- und Therapiedaten im ausgeschalteten Zustand vor unbefugtem Lesen schützen.',
 question:'Welche Daten sind vom Schutzumfang erfasst?',design:'Verschlüsselter eMMC-Speicher',parts:['software','emmc'],port:7},
 {id:'04',topic:'Service',actor:'technician',action:'Diagnosedaten übergeben',context:'Der technische Service überträgt Protokolle vom Offline-Gerät über den Service-PC zur weiteren Analyse.',
 requirement:'Geschützten Protokollexport ermöglichen',spec:'Der Export soll Diagnoseprotokolle für die berechtigte Auswertung bereitstellen und dabei ihren Inhalt vertraulich halten.',
 question:'Wer darf die Protokolle auswerten?',design:'SysLog-Export über Service-PC',parts:['logs','service','sync','ldm'],port:4},
 {id:'05',topic:'Softwarepflege',actor:'developer',action:'Softwarestand bereitstellen',context:'Die Entwicklung erstellt ein Softwarepaket für die Installation auf einem Offline-Gerät.',
 requirement:'Software offline bereitstellen',spec:'Ein freigegebener Softwarestand soll sich ohne direkte Verbindung des Cyclers zur Entwicklungsumgebung installieren lassen.',
 question:'Wie wird die Freigabe nachgewiesen?',design:'Build und Cycler SW Image',parts:['build','image','software'],port:0}
]
const safDomains=[
 ['Operational','as-operated','Wie wird der Cycler eingesetzt?','OP'],
 ['Conceptual','as-specified','Was soll der Cycler leisten?','REQ'],
 ['Physical','as-designed','Wie ist die Umsetzung vorgesehen?','PHY']
]
const safStructure=[
 ['SILENCIA · System of Interest',['silencia','software','emmc','logs']],
 ['Therapieumgebung',['card','reader','msa']],
 ['Entwicklung und Infrastruktur',['build','image','pki','provision','ldm']],
 ['Service und Nachbeobachtung',['pc','service','sync','complaint','pms']]
]
const safOwners={}
function setupSAF(){
 const root=app.querySelector('.sos'),bar=root.querySelector('.sosbar'),tools=bar.querySelector('.viewtools')
 const diagramView=document.createElement('div')
 while(bar.nextSibling)diagramView.append(bar.nextSibling)
 const panel=document.createElement('div')
 panel.className='saf'
 root.append(panel,diagramView)
 let domain=history.state?.safDomain??0,selected=history.state?.safCase||'',ready=false
 const label=(d,c)=>safDomains[d][3]+'-'+c.id
 const choose=(d,c)=>[c.action,c.requirement,c.design][d]
 function paint(){
   history.replaceState({...history.state,safDomain:domain,safCase:selected},'')
   diagramView.hidden=tools.hidden=domain!==0
   tools.style.display=domain===0?'':'none'
   panel.dataset.domain=domain
   const c=safCases.find(v=>v.id===selected)
   panel.innerHTML=`<div class="soititle"><div><small>SYSTEM OF INTEREST &nbsp; / &nbsp; SAF</small><h1>SILENCIA <span>PD Cycler</span></h1></div><span class="draft">Arbeitsmodell · fachlich ungeprüft</span></div>
    <div class="domains">${safDomains.map(([title,mode],i)=>`<button data-domain="${i}" aria-pressed="${domain===i}"><strong>${title}</strong> <span>Domain</span><small>${mode}</small></button>`).join('')}</div>
    <div class="safline"><h2>${safDomains[domain][2]}</h2><select aria-label="Thema wählen"><option value="">Alle Themen</option>${safCases.map(x=>`<option value="${x.id}" ${x===c?'selected':''}>${x.topic}</option>`).join('')}</select></div>
    ${c?`<div class="chain">${safDomains.map((d,i)=>`<button data-domain="${i}" aria-pressed="${i===domain}">${label(i,c)} · ${choose(i,c)}</button>`).join('')}</div>`:''}
    <div class="scenarios">${(c?[c]:safCases).map(x=>`<article>
      <div class="casehead">${sosIcon(domain===0?systems[x.actor][1]:domain===1?'file':systems[x.parts[0]][1])}<div><small>${label(domain,x)} &nbsp; / &nbsp; ${x.topic}</small><h4>${choose(domain,x)}</h4></div></div>
      ${domain===0?`<b>${systems[x.actor][0]}</b><p>${x.context}</p>`:domain===1?`<p>${x.spec}</p><p class="question">Offen · ${x.question}</p>`:`<p>${x.parts.map(k=>systems[k][0]).join(' · ')}</p>`}
      <div class="jump">${domain>0?`<button data-case="${x.id}" data-domain="${domain-1}">← ${label(domain-1,x)}</button>`:''}
      ${domain===2?`<button data-focus="${x.id}">${silenciaLinks[x.port][0]} im SoS anzeigen →</button>`:`<button data-case="${x.id}" data-domain="${domain+1}">${domain?'Entwurf':'Anforderung'} ${label(domain+1,x)} →</button>`}</div>
    </article>`).join('')}</div>
    <details><summary>Systemstruktur und Verantwortlichkeiten</summary>
    ${safStructure.map(([name,ids])=>`<h4>${name}</h4>${ids.map(k=>`<div class="part"><span>${systems[k][0]}</span><small>${safOwners[k]||'Nicht zugewiesen'}</small></div>`).join('')}`).join('')}</details>`
   panel.querySelector('.scenarios').before(diagramView)
   if(domain===0&&!ready){ready=true;enableDiagram(silenciaLinks,"SILENCIA")}
   diagramView.querySelectorAll('.node').forEach(el=>el.classList.toggle('related',!!c?.parts.includes(el.dataset.system)))
   diagramView.querySelectorAll('.port').forEach(el=>el.classList.toggle('related',Number(el.dataset.if)===c?.port))
 }
 panel.onchange=e=>{selected=e.target.value;paint()}
 panel.onclick=e=>{
   const target=e.target.closest('button[data-domain],button[data-focus]')
   if(!target)return
   if(target.dataset.focus){
     domain=0
     selected=target.dataset.focus
     paint()
     const port=diagramView.querySelector('.port.related')
     port.scrollIntoView({block:'center',inline:'center',behavior:reducedMotion()?'instant':'smooth'})
     port.focus({preventScroll:true})
     return
   }
   if(target.dataset.case)selected=target.dataset.case
   domain=Number(target.dataset.domain)
   paint()
   scrollTo(0,0)
 }
 paint()
}
