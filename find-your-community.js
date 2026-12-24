/* Your Emotional Compass — Find Your Community. No storage, geolocation or third-party requests. */
(function(){
'use strict';
const languages=['en','es','it','fr','de','pt','nl','ru','ro','cs','hu','pl'];
const languageNames=['English','Español','Italiano','Français','Deutsch','Português','Nederlands','Русский','Română','Čeština','Magyar','Polski'];
// Stable values, independent of automatic browser translation; queries are composed locally.
const rows=[
['community','LGBTQ+ community and social groups','LGBTQ community social groups|grupos sociales comunidad LGBT|gruppi sociali comunità LGBT|groupes sociaux communauté LGBT|LGBTQ Gemeinschaft Freizeitgruppen|grupos sociais comunidade LGBT|LHBTI ontmoetingsgroepen|ЛГБТ сообщества группы общения|comunitate LGBT grupuri sociale|LGBT komunitní skupiny|LMBTQ közösség közösségi programok|społeczność LGBTQ+ grupy spotkania integracyjne'],
['women','Lesbian, bisexual and queer women','lesbian bisexual queer women social groups|grupos encuentro mujeres lesbianas bisexuales queer|gruppi donne lesbiche bisessuali queer|groupes femmes lesbiennes bisexuelles queer|lesbische bisexuelle queere Frauen Gruppen|grupos mulheres lésbicas bissexuais queer|groepen lesbische biseksuele queer vrouwen|группы общения лесбиянок бисексуальных женщин|grupuri femei lesbiene bisexuale queer|skupiny lesbických bisexuálních queer žen|leszbikus biszexuális queer nők találkozók csoportok|lesbijki kobiety biseksualne queer spotkania grupy'],
['friends','Friendships and social gatherings','queer friendship social meetups|amistades LGBT encuentros sociales|amicizie LGBT incontri sociali|amitiés queer rencontres amicales|queere Freundschaften Treffen|amizades LGBT encontros sociais|queer vriendschap ontmoetingen|ЛГБТ дружба встречи общение|prietenii LGBT întâlniri sociale|LGBT přátelství společenská setkání|LMBTQ barátkozás közösségi találkozók|LGBTQ+ przyjaźń spotkania towarzyskie'],
['coffee','Cafés and daytime gatherings','queer coffee social meetups|encuentros LGBT café actividades sociales|incontri LGBT caffè socialità|cafés rencontres LGBT|queere Café Treffen|encontros LGBT café convívio|LHBTI koffiebijeenkomsten|ЛГБТ встречи кафе|întâlniri LGBT cafenea|LGBT setkání kavárna|LMBTQ kávézó közösségi találkozók|LGBTQ+ kawiarnie spotkania towarzyskie'],
['books','Books, writing and reading clubs','LGBTQ queer book clubs writing groups|clubes lectura escritura LGBT|gruppi lettura scrittura LGBT|clubs lecture écriture queer|queere Buchclubs Schreibgruppen|clubes leitura escrita LGBT|queer boekenclubs schrijfgroepen|ЛГБТ книжные клубы писательские группы|cluburi lectură scriere LGBT|LGBT čtenářské literární kluby|LMBTQ könyvklub olvasókör írócsoport|LGBTQ+ kluby książki kluby czytelnicze grupy pisarskie'],
['film','Film screenings, cine-forums and festivals','LGBTQ queer film screenings film festivals|cinefórums festivales cine LGBT|cineforum festival cinema LGBT|ciné-débats festivals cinéma LGBT|queere Filmvorführungen Filmfestivals|cineclubes festivais cinema LGBT|queer filmvertoningen filmfestivals|ЛГБТ кинопоказы кинофестивали|proiecții festivaluri film LGBT|LGBT filmové projekce festivaly|LMBTQ filmvetítés filmklub filmfesztivál|LGBTQ+ pokazy filmowe dyskusyjny klub filmowy festiwale filmowe'],
['arts','Art, theatre and creative workshops','queer LGBTQ art theatre creative workshops|talleres arte teatro LGBT|laboratori arte teatro LGBT|ateliers art théâtre queer|queere Kunst Theater Workshops|oficinas arte teatro LGBT|queer kunst theater workshops|ЛГБТ искусство театр мастер-классы|ateliere artă teatru LGBT|LGBT umění divadlo workshopy|LMBTQ művészet színház kreatív műhely|LGBTQ+ sztuka teatr warsztaty kreatywne'],
['nature','Nature, hiking and outdoor activities','LGBTQ hiking walking outdoor groups|grupos senderismo naturaleza LGBT|gruppi escursionismo natura LGBT|randonnées groupes LGBT nature|queere Wandergruppen Natur|grupos caminhadas natureza LGBT|LHBTI wandelgroepen natuur|ЛГБТ походы прогулки на природе|grupuri drumeții natură LGBT|LGBT turistické skupiny příroda|LMBTQ túrázás természetjárás kirándulócsoport|LGBTQ+ wycieczki piesze grupy turystyczne przyroda'],
['sports','Sport, movement and yoga','LGBTQ sports clubs yoga groups|clubes deportivos yoga LGBT|gruppi sport yoga LGBT|clubs sport yoga LGBT|queere Sportvereine Yoga|clubes desporto yoga LGBT|LHBTI sportclubs yoga|ЛГБТ спортивные клубы йога|cluburi sport yoga LGBT|LGBT sportovní kluby jóga|LMBTQ sportklub jóga|LGBTQ+ kluby sportowe joga'],
['older','Community for older LGBTQ+ adults','LGBTQ older adults lesbian over 50 social groups|grupos LGBT personas mayores lesbianas mayores de 50|gruppi LGBT persone over 50|groupes seniors LGBT lesbiennes 50 ans|queere Seniorengruppen Lesben ab 50|grupos LGBT pessoas acima de 50 anos|LHBTI ouderen ontmoetingsgroepen|ЛГБТ люди старше 50 группы общения|grupuri LGBT persoane peste 50 de ani|LGBT skupiny pro lidi nad 50 let|LMBTQ idősebb felnőttek 50 felett leszbikus közösség|LGBTQ+ osoby starsze po 50 roku życia lesbijki grupy'],
['families','Rainbow families and parenting','LGBTQ rainbow families parenting groups|familias arcoíris crianza LGBT|famiglie arcobaleno genitori LGBT|familles arc-en-ciel parents LGBT|Regenbogenfamilien Elterngruppen|famílias arco-íris parentalidade LGBT|regenbooggezinnen LHBTI ouders|радужные семьи ЛГБТ родители|familii curcubeu părinți LGBT|duhové rodiny LGBT rodiče|szivárványcsaládok LMBTQ szülői csoport|tęczowe rodziny LGBTQ+ grupy rodzicielskie'],
['pride','Pride, community festivals and events','LGBTQ pride community events|orgullo LGBT eventos comunitarios|pride eventi comunità LGBT|marche des fiertés événements LGBT|CSD Pride queere Veranstaltungen|orgulho LGBT eventos comunitários|Pride LHBTI evenementen|ЛГБТ прайд фестивали мероприятия|Pride evenimente LGBT|Pride LGBT komunitní akce|LMBTQ Pride közösségi rendezvények|LGBTQ+ marsz równości Pride wydarzenia'],
['volunteer','Volunteering and community projects','LGBTQ volunteering community projects|voluntariado proyectos comunitarios LGBT|volontariato progetti LGBT|bénévolat projets communautaires LGBT|queeres Ehrenamt Projekte|voluntariado projetos comunitários LGBT|LHBTI vrijwilligerswerk projecten|ЛГБТ волонтёрство общественные проекты|voluntariat proiecte LGBT|LGBT dobrovolnictví komunitní projekty|LMBTQ önkéntesség közösségi projektek|LGBTQ+ wolontariat projekty społeczne'],
['online','Online communities and virtual meetings','online LGBTQ queer community groups virtual meetings|comunidades virtuales encuentros LGBT online|comunità LGBT online incontri virtuali|communautés LGBT en ligne rencontres virtuelles|queere Online-Community virtuelle Treffen|comunidades LGBT online encontros virtuais|LHBTI online gemeenschappen virtuele bijeenkomsten|ЛГБТ онлайн сообщества виртуальные встречи|comunități LGBT online întâlniri virtuale|LGBT online komunity virtuální setkání|LMBTQ online közösségek virtuális találkozók|LGBTQ+ społeczności online spotkania wirtualne'],
['associations','LGBTQ+ associations and community centres','LGBTQ associations community centres|asociaciones colectivos centros comunitarios LGBT|associazioni centri comunitari LGBT|associations centres communautaires LGBT|LGBTQ Vereine Beratungsstellen Community-Zentren|associações centros comunitários LGBT|LHBTI organisaties ontmoetingscentra|ЛГБТ организации общественные центры|asociații centre comunitare LGBT|LGBT spolky komunitní centra|LMBTQ egyesületek szervezetek közösségi központok|LGBTQ+ organizacje stowarzyszenia centra społecznościowe'],
['peer','Peer support and conversation groups','LGBTQ peer support groups|grupos apoyo mutuo conversación LGBT|gruppi auto aiuto confronto LGBT|groupes entraide parole LGBT|queere Selbsthilfe Austauschgruppen|grupos apoio mútuo conversa LGBT|LHBTI lotgenotengroepen|ЛГБТ группы взаимопомощи общения|grupuri sprijin reciproc LGBT|LGBT svépomocné podpůrné skupiny|LMBTQ sorstárssegítő önsegítő beszélgetőcsoport|LGBTQ+ grupy wsparcia rówieśniczego grupy samopomocowe'],
['psych','LGBTQ+ affirming psychological support','LGBTQ affirming counselling psychological support|apoyo psicológico afirmativo LGBT psicología|supporto psicologico affermativo LGBT|soutien psychologique affirmatif LGBT|LGBTQ affirmative psychologische Beratung|apoio psicológico afirmativo LGBT|LHBTI affirmatieve psychologische hulp|ЛГБТ-френдли психологическая помощь|sprijin psihologic afirmativ LGBT|LGBT afirmativní psychologická pomoc|LMBTQ affirmatív pszichológus pszichológiai segítség tanácsadás|LGBTQ+ afirmujący psycholog wsparcie psychologiczne poradnictwo'],
['explore','Exploring identity or coming out at your own pace','LGBTQ exploring sexuality coming out support|apoyo LGBT explorar orientación sexual salir del armario|supporto LGBT esplorazione orientamento coming out|soutien LGBT questionnement orientation coming out|queere Beratung Orientierung Coming-out|apoio LGBT explorar orientação sexual sair do armário|LHBTI ondersteuning geaardheid coming-out|ЛГБТ поддержка осознание ориентации каминг-аут|sprijin LGBT explorarea orientării coming out|LGBT podpora zkoumání orientace coming out|LMBTQ szexuális orientáció önismeret előbújás támogatás|LGBTQ+ wsparcie odkrywanie orientacji seksualnej coming out'],
['rights','Information, rights and practical guidance','LGBTQ rights information legal advice|información derechos asesoramiento legal LGBT|informazioni diritti consulenza legale LGBT|information droits aide juridique LGBT|LGBTQ Rechte Information Rechtsberatung|informação direitos aconselhamento jurídico LGBT|LHBTI rechten informatie juridisch advies|ЛГБТ права информация юридическая помощь|drepturi LGBT informare consiliere juridică|LGBT práva informace právní poradenství|LMBTQ jogok tájékoztatás jogi tanácsadás|LGBTQ+ prawa informacje pomoc prawna']
];
const preferences=[
['women','Spaces for women','women|mujeres|donne|femmes|Frauen|mulheres|vrouwen|женщины|femei|ženy|nők|kobiety'],
['mixed','Mixed LGBTQ+ groups','mixed LGBTQ groups|grupos LGBT mixtos|gruppi LGBT misti|groupes LGBT mixtes|gemischte LGBTQ Gruppen|grupos LGBT mistos|gemengde LHBTI groepen|смешанные ЛГБТ группы|grupuri LGBT mixte|smíšené LGBT skupiny|vegyes LMBTQ csoportok|mieszane grupy LGBTQ+'],
['friends','Friendship rather than dating','friendship social|amistad social|amicizia socialità|amitié rencontres amicales|Freundschaft|amizade convívio|vriendschap|дружба общение|prietenie|přátelství|barátkozás közösségi programok|przyjaźń spotkania towarzyskie'],
['free','Free or low-cost activities','free low cost|gratis bajo coste|gratis basso costo|gratuit petit budget|kostenlos günstig|gratuito baixo custo|gratis betaalbaar|бесплатно недорого|gratuit accesibil|zdarma nízká cena|ingyenes kedvező árú|bezpłatne niedrogie'],
['day','Daytime activities','daytime|actividades diurnas|diurno|en journée|tagsüber|durante o dia|overdag|днём|în timpul zilei|přes den|nappali programok|w ciągu dnia'],
['sober','Alcohol-free activities','alcohol free sober|sin alcohol|senza alcol|sans alcool|alkoholfrei|sem álcool|alcoholvrij|без алкоголя|fără alcool|bez alkoholu|alkoholmentes|bez alkoholu'],
['quiet','Small or quieter groups','small quiet groups|grupos pequeños tranquilos|piccoli gruppi tranquilli|petits groupes calmes|kleine ruhige Gruppen|grupos pequenos tranquilos|kleine rustige groepen|небольшие спокойные группы|grupuri mici liniștite|malé klidné skupiny|kis létszámú nyugodt csoportok|małe spokojne grupy'],
['discreet','Discreet or confidential spaces','private confidential|discreto confidencial|discreto riservato|discret confidentiel|diskret vertraulich|discreto confidencial|discreet vertrouwelijk|конфиденциально|discret confidențial|diskrétní důvěrné|diszkrét bizalmas|dyskretne poufne'],
['access','Accessible spaces','accessible disability friendly|accesible discapacidad|accessibile disabilità|accessible handicap|barrierefrei|acessível deficiência|toegankelijk beperking|доступность инвалидность|accesibil dizabilități|bezbariérové|akadálymentes|dostępne dla osób z niepełnosprawnościami'],
['age','Adults over 50','over 50|mayores de 50|over 50|plus de 50 ans|ab 50|acima de 50 anos|50 plus|старше 50|peste 50 de ani|nad 50 let|50 év felett|po 50 roku życia'],
['begin','Welcoming newcomers','beginner friendly newcomers|bienvenida nuevas personas|accoglienza nuovi arrivati|accueil nouvelles personnes|Willkommen Neueinsteiger|acolhimento pessoas novas|nieuwkomers welkom|для новичков|primire persoane noi|pro nováčky|új tagokat szívesen fogadnak|otwarte na nowe osoby']
];
const modes={online:'online virtual|online virtual|online virtuale|en ligne virtuel|online virtuell|online virtual|online virtueel|онлайн|online virtual|online virtuální|online virtuális|online wirtualnie',inperson:'in person|presencial|in presenza|en présentiel|vor Ort|presencial|op locatie|очно|în persoană|osobně|személyesen|stacjonarnie'};
const supportIds=new Set(['associations','peer','psych','explore','rights']);
const term=(row,lang)=>row[2].split('|')[languages.indexOf(lang)]||row[2].split('|')[0];
const modeTerm=(mode,lang)=>modes[mode]?.split('|')[languages.indexOf(lang)]||'';
const join=(parts)=>parts.map(x=>String(x||'').trim()).filter(Boolean).join(' ');
const google=(q,site)=>'https://www.google.com/search?q='+encodeURIComponent(join([site?'site:'+site:'',q]));
const maps=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
function makeQueries({ids,prefs,lang,alsoEnglish,mode,country,city,nearby,extra}){
 const result=[];
 for(const id of ids){
  const row=id==='custom'?['custom','Custom search','']:rows.find(r=>r[0]===id);if(!row)continue;
  const online=id==='online'||mode==='online';
  // Virtual searches are not restricted to a city. An optional country remains relevant for language/support.
  const places=online?[country]:[join([city,country]),nearby?join([nearby,country]):''].filter(Boolean);
  if(!places.length)places.push('');
  for(const place of [...new Set(places)]){
   for(const l of [...new Set([lang,...(alsoEnglish?['en']:[])])]){
    const q=join([term(row,l),id==='custom'?'':modeTerm(online?'online':mode,l),extra,place]);
    const refinements=prefs.map(p=>preferences.find(r=>r[0]===p)).filter(Boolean).map(r=>term(r,l));
    const links=[['Google',google(q)]];
    if(!online)links.push(['Google Maps',maps(join([term(row,l),extra,place]))]);
    if(!supportIds.has(id)||id==='peer'||id==='associations')links.push(['Meetup',google(q,'meetup.com')],['Eventbrite',google(q,'eventbrite.com')]);
    links.push(['Facebook',google(q,'facebook.com')],['Instagram',google(q,'instagram.com')]);
    if(refinements.length)links.push(['Google — with preferences',google(join([q,...refinements]))]);
    result.push({label:row[1],place,language:l,q,links,online});
   }
  }
 }
 return result;
}
const checks=(entries,name)=>entries.map(([id,label])=>`<label class="fc-choice"><input type="checkbox" name="${name}" value="${id}"><span>${label}</span></label>`).join('');
const choices=(ids,name)=>checks(rows.filter(r=>ids(r[0])),name);
function findYourCommunity(){
 const initial=languages.includes(v3Language)&&v3Language!=='en'?v3Language:(languages.find(l=>l===navigator.language?.split('-')[0])||'en');
 show(`<nav><button class="secondary" onclick="home()">← Home</button><button class="secondary" onclick="connection()">Find connection</button></nav>
 <section class="hero fc-hero"><h2>Find Your Community</h2><p>Finding spaces where you can belong.</p><p>You don't need to be struggling to deserve connection. Sometimes, you simply want to find your people.</p></section>
 <aside><strong>Your privacy matters.</strong> Search with a city or region, not your address. You decide what to share. Nothing is intentionally saved here and no search is sent until you open a link. External sites and your browser may record searches; use a safer device if needed. If local laws or circumstances make LGBTQ+ visibility unsafe, consider broader or online searches only when safe.</aside>
 <form id="fcForm" class="fc-form" autocomplete="off">
 <article><h3>Where would you like to look?</h3><div class="fc-grid">
 <label>Country <span class="muted">(optional)</span><input name="country" type="text" maxlength="100" placeholder="Country"></label>
 <label>City or region <span class="muted">(optional)</span><input name="city" type="text" maxlength="100" placeholder="City or region"></label>
 <label>Another nearby city <span class="muted">(optional)</span><input name="nearby" type="text" maxlength="100" placeholder="Another city"></label>
 <label>Search language<select name="lang" translate="no">${languages.map((l,i)=>`<option value="${l}" ${l===initial?'selected':''}>${languageNames[i]}</option>`).join('')}</select></label></div>
 <p class="muted">Use your browser’s page translation if you prefer. This language selection controls search terms, not the page translation.</p>
 <label class="fc-choice"><input name="alsoEnglish" type="checkbox"><span>Also search in English</span></label>
 <fieldset><legend>How would you prefer to connect?</legend><div class="fc-options">
 <label class="fc-choice"><input type="radio" name="mode" value="any" checked><span>Either</span></label>
 <label class="fc-choice"><input type="radio" name="mode" value="inperson"><span>In person</span></label>
 <label class="fc-choice"><input type="radio" name="mode" value="online"><span>Online</span></label></div><p class="muted">Online communities are searched without a city. An explicitly online category always uses online searches.</p></fieldset></article>
 <article><h3>What would you like to find?</h3><p>Choose as many as you like. You can explore friendships, shared interests and support without having to disclose your identity.</p>
 <fieldset><legend>Find community and shared interests</legend><div class="fc-grid">${choices(id=>!supportIds.has(id),'category')}</div></fieldset>
 <fieldset><legend>Find information and support</legend><div class="fc-grid">${choices(id=>supportIds.has(id),'category')}</div></fieldset></article>
 <article><h3>What feels right for you?</h3><p>Optional preferences for a more specific search. These are search keywords, not verified filters.</p>
 <div class="fc-grid">${checks(preferences,'preference')}</div>
 <label class="fc-extra">Other interests or words in your language (optional)<input name="extra" type="text" maxlength="140" placeholder="Photography, singing, a local term…"></label><p class="muted">For a custom search, leave all categories unchecked and enter your own search words. Use the local terms you prefer.</p></article>
 <nav><button type="submit">Generate search links</button><button type="reset" class="secondary">Clear this search</button></nav>
 <p id="fcStatus" role="status" aria-live="polite"></p></form>
 <section id="fcResults" hidden aria-labelledby="fcResultsHeading"><h3 id="fcResultsHeading" tabindex="-1">Explore your options</h3><p>These links open external search pages in a new tab; they are not a list of verified organisations or events. Meetup, Eventbrite, Facebook and Instagram links use Google to find public pages from those platforms.</p><div id="fcCards"></div></section>
 <article><h3>Other places to look</h3><p>If nothing appears, try nearby cities, fewer preferences, broader terms or online communities. Local LGBTQ+ organisations may also know of smaller events.</p><nav><a class="btn secondary" href="https://ilga.org/members-and-regions/" target="_blank" rel="noopener noreferrer">ILGA World organisations</a><a class="btn secondary" href="https://www.meetup.com/" target="_blank" rel="noopener noreferrer">Meetup</a><a class="btn secondary" href="https://www.eventbrite.com/" target="_blank" rel="noopener noreferrer">Eventbrite</a></nav></article>
 <article><h3>Before you connect</h3><p>Check that an organisation or event is still active, who runs it, eligibility, costs, accessibility, language and privacy. A listing is not a guarantee of safety or LGBTQ+ affirmation. For a first meeting, choose what feels safe for you; a public space and a trusted contact can be useful. You never owe anyone your personal details or your story.</p><p>For professional care, verify qualifications and approach. This tool is not a crisis or emergency service.</p><nav><button class="secondary" onclick="professional()">Find professional support</button><button class="secondary" onclick="urgent()">Urgent support</button></nav></article>`);
 const form=document.getElementById('fcForm'), result=document.getElementById('fcResults'),cards=document.getElementById('fcCards'),status=document.getElementById('fcStatus');
 const clear=()=>{cards.replaceChildren();result.hidden=true;status.textContent='';};
 form.addEventListener('reset',()=>{clear();status.textContent='Search cleared.';});
 form.addEventListener('input',clear);
 form.addEventListener('submit',e=>{
  e.preventDefault();clear();const d=new FormData(form),ids=d.getAll('category');
  const extra=String(d.get('extra')||'').trim();if(!ids.length&&!extra){status.textContent='Choose a category or enter your own interests.';return;}
  const country=String(d.get('country')||'').trim(), city=String(d.get('city')||'').trim(),nearby=String(d.get('nearby')||'').trim(),mode=d.get('mode'),lang=d.get('lang');
  if(mode==='inperson'&&!country&&!city&&!nearby){status.textContent='For an in-person search, add a city, region or country.';return;}
  const queries=makeQueries({ids:ids.length?ids:['custom'],prefs:d.getAll('preference'),lang,alsoEnglish:d.has('alsoEnglish'),mode,country,city,nearby,extra});
  // Build via textContent and validated fixed-provider URLs; never interpolate user text into HTML.
  for(const q of queries){
   const article=document.createElement('article'),h=document.createElement('h4'),p=document.createElement('p'),nav=document.createElement('nav');
   h.textContent=q.label; p.textContent=[languageNames[languages.indexOf(q.language)],q.place|| (q.online?'Online — any location':'Any location')].join(' · ');
   const preview=document.createElement('p');preview.className='fc-query';preview.lang=q.language;preview.setAttribute('translate','no');preview.textContent=q.q;
   for(const [name,url] of q.links){const a=document.createElement('a');a.className='btn secondary';a.target='_blank';a.rel='noopener noreferrer';a.referrerPolicy='no-referrer';a.textContent=name;a.href=url;nav.append(a);}
   article.append(h,p,preview,nav);cards.append(article);
  }
  status.textContent='Your search links are ready. Open only the searches you want.';
  result.hidden=false;document.getElementById('fcResultsHeading').focus();
 });
}
window.findYourCommunity=findYourCommunity;
// Preserve the fixed Finding My Balance index; its old wrapper assumed it was last.
const balanceIndex=modules.findIndex(m=>m[0]==='Finding My Balance');
const communityIndex=modules.length;
modules.push(['Find Your Community','Explore LGBTQ+ groups, events, friendships and support.','◎',null]);
const openBefore=openModule;
openModule=function(i){if(i===communityIndex)return findYourCommunity();if(i===balanceIndex)return balance();return openBefore(i);};
const connectionBefore=connection;
connection=function(){connectionBefore();const block=document.createElement('article');block.innerHTML='<h3>Find Your Community</h3><p>Explore local or online LGBTQ+ groups, activities, associations and support in your own way.</p><button class="secondary" onclick="findYourCommunity()">Find Your Community</button>';const hero=main.querySelector('.hero');if(hero)hero.after(block);else main.prepend(block);};
home();
})();
