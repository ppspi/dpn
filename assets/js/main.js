const slides=[...document.querySelectorAll('.hero-media img')],dots=[...document.querySelectorAll('#sliderDots button')];let current=0,timer;
function showSlide(n){current=(n+slides.length)%slides.length;slides.forEach((s,i)=>s.classList.toggle('active',i===current));dots.forEach((d,i)=>d.classList.toggle('active',i===current));}
function restart(){clearInterval(timer);timer=setInterval(()=>showSlide(current+1),6500)}
document.getElementById('prevSlide').addEventListener('click',()=>{showSlide(current-1);restart()});
document.getElementById('nextSlide').addEventListener('click',()=>{showSlide(current+1);restart()});
dots.forEach((d,i)=>d.addEventListener('click',()=>{showSlide(i);restart()}));restart();
const hero=document.querySelector('.hero');hero.addEventListener('mouseenter',()=>clearInterval(timer));hero.addEventListener('mouseleave',restart);
let startX=0;hero.addEventListener('touchstart',e=>startX=e.changedTouches[0].clientX,{passive:true});hero.addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>45){showSlide(current+(dx<0?1:-1));restart()}},{passive:true});
document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('navLinks').classList.toggle('open'));
document.querySelectorAll('#navLinks a').forEach(a=>a.addEventListener('click',()=>document.getElementById('navLinks').classList.remove('open')));
const translations={
en:{
topline:"National Executive Board • Indonesia",navHome:"Home",navAbout:"About",navProgram:"Programs",navWorkflow:"Workflow",navRoadmap:"Roadmap",workflowTag:"Workflow & Governance",workflowTitle:"National Coordination Structure",roadmapTag:"Roadmap & Priorities",roadmapTitle:"100-Day Acceleration &amp; Annual Work Plan",navAgenda:"Events",navGallery:"Gallery",navLeadership:"Leadership",navContact:"Contact",join:"Join PPSPI",
heroBadge:"National Executive Board",heroTitle:'United in Action,<br><span>Preserving Culture</span>',heroDesc:"A national collaboration platform for artists, cultural practitioners, and tourism advocates to bring the richness of the archipelago to the world stage.",heroCta1:"Explore Programs →",heroCta2:"View Events",
quick1:"Arts & Culture",quick1s:"Preserving Indonesia's cultural heritage",quick2:"Sustainable Tourism",quick2s:"Developing regional destination potential",quick3:"National Collaboration",quick3s:"Synergy across communities and institutions",
aboutTag:"About PPSPI",aboutTitle:"A Home for Cultural Preservation & Tourism Advancement",aboutDesc:"Integrating the preservation of Nusantara heritage with sustainable tourism destinations and a globally competitive creative economy.",aboutVisual:"A home for cultural preservation and tourism advancement",visionLabel:"ORGANIZATIONAL VISION",visionText:"To become a professional, independent, and integrity-driven national organization that develops, preserves, and promotes Indonesian arts, culture, and tourism internationally.",
missionTag:"Organizational Direction",missionTitle:"The Six Missions of PPSPI",missionDesc:"Our commitment to strengthening Indonesia's arts, culture, and tourism ecosystem.",
m1t:"Cultural Preservation",m1d:"Preserve and develop the arts and cultural heritage of the archipelago sustainably.",m2t:"Practitioner Capacity",m2d:"Improve the quality, competence, and professionalism of arts, culture, and tourism practitioners.",m3t:"Strategic Partnerships",m3d:"Build synergy with government, private sector, communities, and relevant institutions.",m4t:"Local Wisdom Tourism",m4d:"Develop leading regional tourism destinations based on unique local culture.",m5t:"Creative Economy",m5d:"Create business opportunities, product innovation, and a creative economy ecosystem for members.",m6t:"International Promotion",m6d:"Promote Indonesian arts and culture nationally and internationally.",
programTag:"National Work Programs",programTitle:"Six Strategic Program Pillars",programDesc:"Measurable initiatives by the PPSPI National Board to strengthen arts and culture, tourism destinations, and members' economic independence.",
p1t:"Organization & Institutions",p1d:"Establish regional boards across Indonesia, register members and issue membership cards, and strengthen the national database and work meetings.",p2t:"Arts & Culture",p2d:"Nusantara cultural festivals, preservation of dance, music, wayang and regional arts, artist empowerment and local exhibitions.",p3t:"Tourism",p3d:"Promote leading destinations, develop tourism villages, organize cultural tourism festivals, and build tourism industry partnerships.",p4t:"Education & Training",p4d:"Workshops in arts, event management and guiding, cultural seminars, and competency certification facilitation through authorized institutions.",p5t:"Creative Economy & MSMEs",p5d:"Empower member MSMEs, local marketing partnerships, craft exhibitions, culinary promotion, and cultural merchandise.",p6t:"Institutional Relations",p6d:"Work with ministries, local governments, universities, businesses, and expand international cultural networks.",
agendaTag:"Events Calendar",agendaTitle:"PPSPI Events & Activities",agendaDesc:"Discover festivals, seminars, training sessions, and organizational activities. Events will be managed through the admin dashboard.",eventComing:"Upcoming Events",eventPlaceholder:"The next PPSPI event will be announced here",eventPlaceholderDesc:"Event dates, venues, details, capacity, and registration will appear after publication by the National Board admin.",eventContact:"Contact Secretariat",calendarPreview:"Activity calendar",calendarPreviewDesc:"An interactive calendar and internal registration forms are planned for the next development phase.",calendarFeature1:"Filter activities by category and date",calendarFeature2:"Event details, venue, schedule, and capacity",calendarFeature3:"Register and make reservations directly on the website",
galleryTag:"Documentation",galleryTitle:"PPSPI Gallery",galleryDesc:"Visual documentation of the organization. New event albums can be added by the National Board admin.",galleryNoteTitle:"Chairperson Profile Artwork",galleryNoteDesc:"The two currently available assets are alternate poster designs of the same Chairperson, not two different leaders.",viewImage:"View alternate asset ↗",
leadTag:"National Executive Board",leadTitle:"National Leadership",leadRole:"PPSPI Chairperson",leadDesc:"Led by a national board committed to professionalism, independence, and integrity.",ctaTitle:"Together, Advancing Culture & Tourism",ctaDesc:"Register yourself or your community for an official PPSPI membership card, access to competency certification, and national festival networks.",ctaButton:"Membership & KTA Registration →",footerLinks:"Quick Links",footerContact:"National Secretariat"
}};
let lang="id";function setLanguage(next){lang=next;document.documentElement.lang=next;document.querySelectorAll("[data-i18n]").forEach(el=>{let k=el.dataset.i18n;if(next==="en"&&translations.en[k])el.textContent=translations.en[k];else if(next==="id")el.textContent=el.dataset.idText||originalText[k]||el.textContent});document.querySelectorAll("[data-i18n-html]").forEach(el=>{if(next==="en"&&translations.en[el.dataset.i18nHtml])el.innerHTML=translations.en[el.dataset.i18nHtml];else el.innerHTML='<span>Melestarikan Budaya</span>'});document.getElementById("langToggle").textContent=next==="id"?"ID / EN":"EN / ID";}
const originalText={};document.querySelectorAll("[data-i18n]").forEach(el=>originalText[el.dataset.i18n]=el.textContent);document.querySelectorAll("[data-i18n-html]").forEach(el=>el.dataset.idHtml=el.innerHTML);
document.getElementById("langToggle").addEventListener("click",()=>setLanguage(lang==="id"?"en":"id"));

// Kalender PPSPI 2027 — data diambil dari Google Sheets melalui Apps Script.
const PPSPI_CALENDAR_API = "https://script.google.com/macros/s/AKfycbyNKVqx4x29z4Z0VcJ4Sx_RNhxfBQ2iahRCUFtwlCZOLb8MMYP6wQ5bvEitE4fti0Xp/exec";
function ppspiParseDate(value){
  const m=String(value||'').trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m?new Date(Number(m[1]),Number(m[2])-1,Number(m[3])):null;
}
function ppspiFormatDate(value){
  const d=ppspiParseDate(value);
  return d?new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'long',year:'numeric'}).format(d):String(value||'');
}
function ppspiSetFeaturedEvent(ev){
  const title=document.getElementById('ppsFeaturedTitle');
  const desc=document.getElementById('ppsFeaturedDesc');
  const link=document.getElementById('ppsFeaturedLink');
  const label=document.getElementById('ppsFeaturedLabel');
  const image=document.querySelector('.event-feature img');
  if(!title||!desc||!link||!label)return;
  if(!ev){
    label.textContent='Agenda Mendatang';
    title.textContent='Belum ada agenda mendatang';
    desc.textContent='Agenda PPSPI berikutnya akan ditampilkan di sini setelah diterbitkan oleh Admin DPN.';
    link.href='mailto:sekretariat@ppspi.or.id';
    link.textContent='Hubungi Sekretariat';
    if(image)image.src='https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1200&q=85';
    return;
  }
  label.textContent='Agenda Terdekat';
  title.textContent=ev.Nama_Event||'Agenda PPSPI';
  const dateStart=ppspiFormatDate(ev.Tanggal_Mulai);
  const dateEnd=ev.Tanggal_Selesai&&ev.Tanggal_Selesai!==ev.Tanggal_Mulai?ppspiFormatDate(ev.Tanggal_Selesai):'';
  const dateText=dateStart+(dateEnd?' – '+dateEnd:'');
  const details=[dateText,ev.Waktu,ev.Lokasi,ev.Wilayah].filter(Boolean).join(' • ');
  desc.textContent=[details,ev.Deskripsi].filter(Boolean).join(' — ')||'Informasi kegiatan PPSPI.';
  if(ev.Link_Daftar&&/^https:\/\//i.test(ev.Link_Daftar)){
    link.href=ev.Link_Daftar;link.target='_blank';link.rel='noopener';link.textContent='Daftar kegiatan';
  }else{
    link.href='mailto:sekretariat@ppspi.or.id';link.removeAttribute('target');link.removeAttribute('rel');link.textContent='Hubungi Sekretariat';
  }
  if(image&&ev.Poster_URL&&/^https:\/\//i.test(ev.Poster_URL))image.src=ev.Poster_URL;
}
let ppspiUpcomingEvents=[];
function ppspiOpenEventDetail(ev){
  const modal=document.getElementById('ppsEventModal');
  if(!modal)return;
  document.getElementById('ppsEventModalTitle').textContent=ev.Nama_Event||'Agenda PPSPI';
  const dateEnd=ev.Tanggal_Selesai&&ev.Tanggal_Selesai!==ev.Tanggal_Mulai?' – '+ppspiFormatDate(ev.Tanggal_Selesai):'';
  const meta=document.getElementById('ppsEventModalMeta');
  meta.innerHTML='';
  [
    ['Tanggal',ppspiFormatDate(ev.Tanggal_Mulai)+dateEnd],
    ['Waktu',ev.Waktu],['Lokasi',ev.Lokasi],['Wilayah',ev.Wilayah],
    ['Kategori',ev.Kategori],['Kuota',ev.Kuota]
  ].filter(item=>item[1]).forEach(item=>{
    const row=document.createElement('div');
    const strong=document.createElement('b');strong.textContent=item[0]+': ';
    row.appendChild(strong);row.appendChild(document.createTextNode(item[1]));meta.appendChild(row);
  });
  document.getElementById('ppsEventModalDesc').textContent=ev.Deskripsi||'Informasi kegiatan PPSPI.';
  const extra=document.getElementById('ppsEventModalExtra');extra.textContent=ev.ID_Event?'Kode kegiatan: '+ev.ID_Event:'';
  const register=document.getElementById('ppsEventModalRegister');
  if(ev.Link_Daftar&&/^https:\/\//i.test(ev.Link_Daftar)){register.href=ev.Link_Daftar;register.hidden=false;}
  else{register.hidden=true;register.removeAttribute('href');}
  modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
  modal.querySelector('.event-modal-close').focus();
}
function ppspiCloseEventDetail(){
  const modal=document.getElementById('ppsEventModal');if(!modal)return;
  modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';
}
document.querySelectorAll('[data-close-event-modal]').forEach(el=>el.addEventListener('click',ppspiCloseEventDetail));
document.addEventListener('keydown',e=>{if(e.key==='Escape')ppspiCloseEventDetail();});
function ppspiRenderCalendar(){
  const target=document.getElementById('ppsCalendarEvents');
  const category=document.getElementById('ppsEventCategory');
  const month=document.getElementById('ppsEventMonth');
  const count=document.getElementById('ppsCalendarCount');
  if(!target)return;
  const cat=category?category.value:'';const mon=month?month.value:'';
  const filtered=ppspiUpcomingEvents.filter(ev=>(!cat||String(ev.Kategori||'')===cat)&&(!mon||String(ev.Tanggal_Mulai||'').slice(5,7)===mon));
  target.innerHTML='';
  if(count)count.textContent=filtered.length+' agenda ditemukan';
  if(!filtered.length){const p=document.createElement('p');p.className='calendar-live-empty';p.textContent='Tidak ada agenda yang cocok dengan filter ini.';target.appendChild(p);return;}
  filtered.slice(0,12).forEach(ev=>{
    const card=document.createElement('article');card.className='calendar-live-card';
    const title=document.createElement('b');title.textContent=ev.Nama_Event||'Agenda PPSPI';card.appendChild(title);
    const dateEnd=ev.Tanggal_Selesai&&ev.Tanggal_Selesai!==ev.Tanggal_Mulai?' – '+ppspiFormatDate(ev.Tanggal_Selesai):'';
    const meta=document.createElement('small');meta.textContent=[ppspiFormatDate(ev.Tanggal_Mulai)+dateEnd,ev.Waktu,ev.Lokasi,ev.Wilayah].filter(Boolean).join(' • ');card.appendChild(meta);
    if(ev.Deskripsi){const desc=document.createElement('p');desc.textContent=ev.Deskripsi;card.appendChild(desc);}
    const actions=document.createElement('div');actions.className='calendar-card-actions';
    const detail=document.createElement('button');detail.type='button';detail.className='calendar-detail-btn';detail.textContent='Detail kegiatan';detail.addEventListener('click',()=>ppspiOpenEventDetail(ev));actions.appendChild(detail);
    if(ev.Link_Daftar&&/^https:\/\//i.test(ev.Link_Daftar)){const link=document.createElement('a');link.href=ev.Link_Daftar;link.target='_blank';link.rel='noopener';link.className='btn btn-gold';link.textContent='Daftar kegiatan';actions.appendChild(link);}
    card.appendChild(actions);target.appendChild(card);
  });
}
function ppspiPopulateFilters(events){
  const category=document.getElementById('ppsEventCategory');const month=document.getElementById('ppsEventMonth');
  if(category){const values=[...new Set(events.map(ev=>String(ev.Kategori||'').trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'id'));values.forEach(value=>{const option=document.createElement('option');option.value=value;option.textContent=value;category.appendChild(option);});category.addEventListener('change',ppspiRenderCalendar);}
  if(month){const names=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];names.forEach((name,index)=>{const option=document.createElement('option');option.value=String(index+1).padStart(2,'0');option.textContent=name;month.appendChild(option);});month.addEventListener('change',ppspiRenderCalendar);}
}
function loadPPSPICalendar(){
  const target=document.getElementById('ppsCalendarEvents');
  if(!target||!PPSPI_CALENDAR_API)return;
  const callback='ppsCalendarCallback';
  window[callback]=function(result){
    delete window[callback];
    const events=(result&&result.ok&&Array.isArray(result.events))?result.events:[];
    const today=new Date();today.setHours(0,0,0,0);
    ppspiUpcomingEvents=events.filter(ev=>{
      const start=ppspiParseDate(ev.Tanggal_Mulai);const end=ppspiParseDate(ev.Tanggal_Selesai)||start;
      return start&&end&&end>=today;
    }).sort((a,b)=>ppspiParseDate(a.Tanggal_Mulai)-ppspiParseDate(b.Tanggal_Mulai));
    ppspiSetFeaturedEvent(ppspiUpcomingEvents[0]||null);
    ppspiPopulateFilters(ppspiUpcomingEvents);
    ppspiRenderCalendar();
  };
  const script=document.createElement('script');
  script.src=PPSPI_CALENDAR_API+(PPSPI_CALENDAR_API.includes('?')?'&':'?')+'action=events&callback='+callback;
  script.onerror=()=>{delete window[callback];ppspiSetFeaturedEvent(null);target.innerHTML='<p class="calendar-live-empty">Agenda belum dapat dimuat. Silakan coba kembali nanti.</p>';const count=document.getElementById('ppsCalendarCount');if(count)count.textContent='Agenda belum dapat dimuat';};
  document.head.appendChild(script);
}
loadPPSPICalendar();
