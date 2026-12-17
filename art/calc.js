(()=>{const T={de:{},pl:{},en:{}};
  document.querySelectorAll('[data-grupa]').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;g.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));}));
  document.querySelectorAll('[data-krok]').forEach(b=>b.addEventListener('click',()=>{const o=document.getElementById('sztuki');o.textContent=Math.max(1,Number(o.textContent)+Number(b.dataset.krok));}));  Object.assign(T.de,{w_msg:'Anfrage 3D-Druck: {m}, Farbe {k}, {n} Stück.',w_file:'Datei: '});
  Object.assign(T.pl,{w_msg:'Zapytanie o druk 3D: {m}, kolor {k}, {n} szt.',w_file:'Plik: '});
  Object.assign(T.en,{w_msg:'3D print request: {m}, colour {k}, {n} pcs.',w_file:'File: '});
  const L=()=>document.documentElement.lang||'de';
  const wplik=document.getElementById('w-plik'), drop=document.getElementById('w-drop'), nazwa=document.getElementById('w-nazwa');
  const pokaz=()=>{nazwa.textContent=wplik.files[0]?T[L()].w_file+wplik.files[0].name:'';};
  wplik.addEventListener('change',pokaz);
  ['dragenter','dragover'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.add('nad');}));
  ['dragleave','drop'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.remove('nad');}));
  drop.addEventListener('drop',e=>{if(e.dataTransfer.files.length){try{wplik.files=e.dataTransfer.files;}catch(_){}pokaz();}});  /* ===== KALKULATOR DRUKU 3D (orientacyjny) – tu edytujesz parametry ===== */
  // Kalibracja 28.10.2026 na Bambu P1S, dysza 0,4, warstwa 0,08 mm (Bambu Studio):
  //  kostka 20 mm (8 cm³, 24 cm², 2 ścianki, 15%): 3,89 g, 29 min łącznie
  //  smok flexi 120 mm (32,6 cm³, 137 cm², 3 ścianki, 15%, podpory drzewkowe): 24,38 g (podpory 0,90 g), 3 h 27 min
  // Cena = przygotowanie (raz na zlecenie) + filament + czas drukarki. Bez minimalnej kwoty (decyzja Krisa 28.10.2026).
  const KALK={
    przygotowanie:0,      // bez opłaty za zlecenie – cena za gram
    zaGodzine:0,          // czas druku nie jest liczony – cena za gram
    zaGram:{PLA:0.285,PETG:0.3325}, // € za gram = 5% poniżej 3DZelle Dortmund (PLA 0,30 / PETG 0,35 €/g)
    zaKg:{PLA:12,PETG:15}, // € za kg filamentu – tylko informacyjnie (nieużywane w cenie)
    specjalny:14,         // € za kg dopłaty: Silk i kolory specjalne (PLA Silk = 12+14 = 26 €/kg)
    mat:{PLA:{g:1.24},PETG:{g:1.27}}, // gęstość g/cm³, wolniej = mnożnik czasu
    warstwa:{szybka:0.24,standard:0.2,wysoka:0.08},   // wysokość warstwy w mm
    wypelnienie:{standard:{t:0.086,f:0.15,w:1},wyzsze:{t:0.12,f:0.25,w:1.25},premium:{t:0.16,f:0.40,w:1.5}}, // t = grubość ścianek w cm, f = wypełnienie środka, w = mnożnik czasu za ścianki
    podpory:1.04,         // +4% materiału na podpory (smok: 0,90 g z 24,38 g)
    czasStart:0.11,       // h: nagrzewanie, kalibracja, czyszczenie dyszy (Bambu: 6 min 50 s)
    czasScianki:0.00155,  // h na (cm² powierzchni / mm warstwy) – skalibrowane na kostce i smoku
    stol:256              // pole robocze P1S w mm
  };
  Object.assign(T.de,{k_f:'Filament',k_f1:'Basic',k_f2:'Silk / Spezialfarben',k_q:'Druckqualität',k_q1:'Schnell',k_q2:'Standard',k_q3:'Fein',k_i:'Füllung',k_i1:'Standard',k_i2:'Höher',k_i3:'Premium',k_prev:'3D-Vorschau',k_prev0:'Nach dem Hochladen sehen Sie hier Ihr Modell.',k_vol:'Volumen',k_dim:'Maße',k_w:'Gewicht ca.',k_t:'Druckzeit ca.',k_calc:'Preis berechnen',k_res:'Richtpreis',k_szt:'pro Stück',k_need:'Bitte zuerst eine Datei hochladen.',k_err:'Die Datei konnte nicht gelesen werden. Senden Sie sie trotzdem – ich prüfe sie manuell.',k_big:'Das Modell ist größer als mein Bauraum (256 × 256 × 256 mm). Ich teile es oder melde mich mit einer Lösung.',k_note:'Orientierungswert. Den verbindlichen Preis nenne ich nach Prüfung der Datei. Für kleine Aufträge kontaktieren Sie mich am besten direkt. Alle Preise sind Endpreise – gemäß § 19 UStG wird keine Umsatzsteuer berechnet.',k_load:'Datei wird gelesen…',k_msg:'Qualität {q}, Füllung {i}. Richtpreis ca. {p} € ({w} g, ca. {t}).'});
  Object.assign(T.pl,{k_f:'Filament',k_f1:'Basic',k_f2:'Silk / kolory specjalne',k_q:'Jakość druku',k_q1:'Szybka',k_q2:'Standard',k_q3:'Wysoka',k_i:'Wypełnienie',k_i1:'Standard',k_i2:'Wyższe',k_i3:'Premium',k_prev:'Podgląd 3D',k_prev0:'Po wgraniu pliku zobaczysz tu swój model.',k_vol:'Objętość',k_dim:'Wymiary',k_w:'Waga ok.',k_t:'Czas druku ok.',k_calc:'Oblicz wycenę',k_res:'Cena orientacyjna',k_szt:'za sztukę',k_need:'Najpierw wgraj plik.',k_err:'Nie udało się odczytać pliku. Wyślij go mimo to – sprawdzę go ręcznie.',k_big:'Model jest większy niż pole robocze drukarki (256 × 256 × 256 mm). Podzielę go albo zaproponuję rozwiązanie.',k_note:'Wartość orientacyjna. Wiążącą cenę podam po sprawdzeniu pliku. Przy małych zamówieniach najlepiej skontaktuj się ze mną bezpośrednio. Ceny są cenami końcowymi – zgodnie z § 19 UStG nie naliczam podatku VAT.',k_load:'Wczytuję plik…',k_msg:'Jakość {q}, wypełnienie {i}. Cena orientacyjna ok. {p} € ({w} g, ok. {t}).'});
  Object.assign(T.en,{k_f:'Filament',k_f1:'Basic',k_f2:'Silk / special colours',k_q:'Print quality',k_q1:'Fast',k_q2:'Standard',k_q3:'Fine',k_i:'Infill',k_i1:'Standard',k_i2:'Higher',k_i3:'Premium',k_prev:'3D preview',k_prev0:'Your model appears here after upload.',k_vol:'Volume',k_dim:'Size',k_w:'Weight approx.',k_t:'Print time approx.',k_calc:'Calculate price',k_res:'Guide price',k_szt:'per piece',k_need:'Please upload a file first.',k_err:'The file could not be read. Send it anyway – I will check it manually.',k_big:'The model is larger than my build volume (256 × 256 × 256 mm). I will split it or come back with a solution.',k_note:'Guide value. I confirm the binding price after checking the file. For small orders, please contact me directly. All prices are final prices – no VAT is charged under § 19 UStG.',k_load:'Reading file…',k_msg:'Quality {q}, infill {i}. Guide price approx. €{p} ({w} g, approx. {t}).'});
  const W=document.getElementById('wycena');
  const wyb=W.querySelector('.wybor'), kolDiv=W.querySelector('[data-grupa="kol"]').parentElement;
  const grupa=(id,etyk,opcje,dom)=>{const d=document.createElement('div');d.innerHTML=`<span class="wybor-label" data-t="${etyk}">${T.de[etyk]}</span><div class="chipy" data-k="${id}">`+opcje.map(([v,k])=>`<button type="button" class="chip" data-v="${v}" aria-pressed="${v===dom}" data-t="${k}">${T.de[k]}</button>`).join('')+'</div>';
    d.querySelector('.chipy').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;d.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));licz();});return d;};
  kolDiv.insertAdjacentElement('beforebegin',grupa('q','k_q',[['szybka','k_q1'],['standard','k_q2'],['wysoka','k_q3']],'standard'));
  kolDiv.insertAdjacentElement('beforebegin',grupa('i','k_i',[['standard','k_i1'],['wyzsze','k_i2'],['premium','k_i3']],'standard'));
  kolDiv.insertAdjacentElement('beforebegin',grupa('f','k_f',[['basic','k_f1'],['spezial','k_f2']],'basic'));
  // podgląd 3D
  const pv=document.createElement('div');pv.className='podglad3d';
  pv.innerHTML=`<div class="p3-scena"><canvas aria-hidden="true"></canvas><p class="p3-pusto" data-t="k_prev0">${T.de.k_prev0}</p><span class="p3-tytul" data-t="k_prev">${T.de.k_prev}</span></div>
  <dl class="p3-dane"><div><dt data-t="k_vol">${T.de.k_vol}</dt><dd id="k-vol">–</dd></div><div><dt data-t="k_dim">${T.de.k_dim}</dt><dd id="k-dim">–</dd></div><div><dt data-t="k_w">${T.de.k_w}</dt><dd id="k-w">–</dd></div><div><dt data-t="k_t">${T.de.k_t}</dt><dd id="k-t">–</dd></div></dl><p class="p3-info" id="k-info" role="status"></p>`;
  W.querySelector('#w-drop').insertAdjacentElement('afterend',pv);
  const wyn=document.createElement('div');wyn.className='w-wynik';
  wyn.innerHTML=`<button type="button" class="btn btn-obrys" id="k-licz" data-t="k_calc">${T.de.k_calc}</button><div class="w-cena"><span data-t="k_res">${T.de.k_res}</span><b id="k-cena">–</b><small id="k-szt"></small></div><p class="w-uwaga"><span data-t="k_note">${T.de.k_note}</span></p>`;
  W.querySelector('.wycena-dol').insertAdjacentElement('beforebegin',wyn);
  // ---- odczyt plików STL / 3MF ----
  const czytajSTL=buf=>{const dv=new DataView(buf);const n=buf.byteLength>=84?dv.getUint32(80,true):0;
    if(buf.byteLength===84+n*50&&n>0){const p=new Float32Array(n*9);for(let i=0;i<n;i++){const o=84+i*50+12;for(let j=0;j<9;j++)p[i*9+j]=dv.getFloat32(o+j*4,true);}return p;}
    const t=new TextDecoder().decode(buf);const m=t.match(/vertex\s+[-+\d.eE]+\s+[-+\d.eE]+\s+[-+\d.eE]+/g)||[];const p=new Float32Array(m.length*3);m.forEach((v,i)=>{const a=v.trim().split(/\s+/);p[i*3]=+a[1];p[i*3+1]=+a[2];p[i*3+2]=+a[3];});return p;};
  const rozpakuj=async buf=>{const dv=new DataView(buf),u8=new Uint8Array(buf);let e=buf.byteLength-22;while(e>=0&&dv.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw 'zip';
    const ile=dv.getUint16(e+10,true);let c=dv.getUint32(e+16,true);const pliki=[];
    for(let i=0;i<ile;i++){const met=dv.getUint16(c+10,true),rozm=dv.getUint32(c+20,true),nl=dv.getUint16(c+28,true),el=dv.getUint16(c+30,true),kl=dv.getUint16(c+32,true),lo=dv.getUint32(c+42,true);
      const nazwa=new TextDecoder().decode(u8.subarray(c+46,c+46+nl));c+=46+nl+el+kl;
      if(!/\.model$/i.test(nazwa))continue;const start=lo+30+dv.getUint16(lo+26,true)+dv.getUint16(lo+28,true);const dane=u8.subarray(start,start+rozm);
      let txt;if(met===0)txt=new TextDecoder().decode(dane);else{const s=new Blob([dane]).stream().pipeThrough(new DecompressionStream('deflate-raw'));txt=await new Response(s).text();}pliki.push({n:nazwa,t:txt});}
    return pliki;};
  const at=(t,n)=>{const r=t.match(new RegExp('(?:^|\\s)'+n+'\\s*=\\s*["\']([^"\']*)["\']'));return r?r[1]:undefined;};
  const czytaj3MF=async buf=>{const xs=await rozpakuj(buf);const OB={};const jed={micron:0.001,millimeter:1,centimeter:10,inch:25.4,foot:304.8,meter:1000};
    const mul=(a,b)=>{const r=new Array(12);for(let i=0;i<3;i++)for(let j=0;j<3;j++)r[i*3+j]=a[i*3]*b[j]+a[i*3+1]*b[3+j]+a[i*3+2]*b[6+j];for(let j=0;j<3;j++)r[9+j]=a[9]*b[j]+a[10]*b[3+j]+a[11]*b[6+j]+b[9+j];return r;};
    const par=t=>{const a=(t||'').trim().split(/\s+/).map(Number);return a.length===12&&a.every(isFinite)?a:[1,0,0,0,1,0,0,0,1,0,0,0];};
    const norm=q=>'/'+String(q).replace(/^\/+/,'');const items=[];
    for(const f of xs){const x=f.t;const sk=jed[(at((x.match(/<model\b([^>]*)>/i)||[])[1]||'','unit')||'').toLowerCase()]||1;const path=norm(f.n);
      for(const om of x.matchAll(/<object\b([^>]*?)(?:\/>|>([\s\S]*?)<\/object>)/g)){
        const id=at(om[1],'id');if(id==null)continue;const body=om[2]||'';const o={sk,tri:null,comp:[]};
        const mm=body.match(/<mesh[\s>][\s\S]*?<\/mesh>/);
        if(mm){const v=[];for(const vm of mm[0].matchAll(/<vertex\b([^>]*)>/g))v.push(+at(vm[1],'x'),+at(vm[1],'y'),+at(vm[1],'z'));
          const out=[];for(const tm of mm[0].matchAll(/<triangle\b([^>]*)>/g)){for(const k of ['v1','v2','v3']){const q=+at(tm[1],k)*3;out.push(v[q],v[q+1],v[q+2]);}}o.tri=out;}
        for(const cm of body.matchAll(/<component\b([^>]*?)\/?>/g)){const a=cm[1];o.comp.push({id:at(a,'objectid'),p:at(a,'p:path'),m:par(at(a,'transform'))});}
        OB[path+'#'+id]=o;}
      const bm=x.match(/<build[\s>][\s\S]*?<\/build>/);
      if(bm)for(const im of bm[0].matchAll(/<item\b([^>]*?)\/?>/g)){const a=im[1];const pp=at(a,'p:path');items.push({k:(pp?norm(pp):path)+'#'+at(a,'objectid'),m:par(at(a,'transform')),sk});}}
    const out=[];
    const emit=(key,M,sk,d)=>{const o=OB[key];if(!o||d>8)return;
      if(o.tri){const t=o.tri;for(let i=0;i<t.length;i+=3){const x=t[i],y=t[i+1],z=t[i+2];out.push((x*M[0]+y*M[3]+z*M[6]+M[9])*sk,(x*M[1]+y*M[4]+z*M[7]+M[10])*sk,(x*M[2]+y*M[5]+z*M[8]+M[11])*sk);}}
      const base=key.slice(0,key.lastIndexOf('#'));
      for(const c of o.comp)emit((c.p?norm(c.p):base)+'#'+c.id,mul(c.m,M),sk,d+1);};
    for(const it of items)emit(it.k,it.m,it.sk,0);
    if(!out.length){for(const k in OB){const o=OB[k];if(o.tri)for(let i=0;i<o.tri.length;i++)out.push(o.tri[i]*o.sk);}}
    return new Float32Array(out);};
  const sprawdz=p=>{const n=p.length/9;if(n>600000)return 'zlozony';const E=new Map(),idm=new Map();
    const vk=i=>{const k=Math.round(p[i]*1000)+','+Math.round(p[i+1]*1000)+','+Math.round(p[i+2]*1000);let r=idm.get(k);if(r===undefined){r=idm.size;idm.set(k,r);}return r;};
    for(let t=0;t<n;t++){const a=vk(t*9),b=vk(t*9+3),c=vk(t*9+6);for(const [u,w] of [[a,b],[b,c],[c,a]]){const k=u<w?u*8388608+w:w*8388608+u;E.set(k,(E.get(k)||0)+1);}}
    let bad=0;for(const c of E.values())if(c!==2)bad++;return E.size&&bad/E.size>0.02?'otwarty':'';};
  const KE={de:{gross:'Die Datei ist größer als 50 MB. Senden Sie sie trotzdem – ich prüfe sie manuell und nenne den Preis.',zlozony:'Das Modell ist sehr komplex. Senden Sie es trotzdem – ich prüfe es manuell und nenne den Preis.',otwarty:'Das Modell ist nicht geschlossen (Löcher oder lose Flächen), daher berechne ich hier keinen Preis. Senden Sie es trotzdem – ich prüfe es manuell.'},
    pl:{gross:'Plik jest większy niż 50 MB. Wyślij go mimo to – sprawdzę go ręcznie i podam cenę.',zlozony:'Model jest bardzo złożony. Wyślij go mimo to – sprawdzę go ręcznie i podam cenę.',otwarty:'Model nie jest zamkniętą bryłą (dziury lub luźne powierzchnie), więc nie liczę tu ceny. Wyślij go mimo to – sprawdzę go ręcznie.'},
    en:{gross:'The file is larger than 50 MB. Send it anyway – I will check it manually and quote the price.',zlozony:'The model is very complex. Send it anyway – I will check it manually and quote the price.',otwarty:'The model is not a closed solid (holes or loose surfaces), so I do not calculate a price here. Send it anyway – I will check it manually.'}};
  const analiza=p=>{let V=0,A=0,mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];
    for(let i=0;i<p.length;i+=9){const a=[p[i],p[i+1],p[i+2]],b=[p[i+3],p[i+4],p[i+5]],c=[p[i+6],p[i+7],p[i+8]];
      V+=(a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]))/6;
      {const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];A+=Math.hypot(u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0])/2;}
      for(const q of [a,b,c])for(let k=0;k<3;k++){if(q[k]<mn[k])mn[k]=q[k];if(q[k]>mx[k])mx[k]=q[k];}}
    return {cm3:Math.abs(V)/1000,cm2:A/100,wym:mx.map((x,k)=>x-mn[k])};};
  // ---- three.js ładowany dopiero po wgraniu pliku ----
  let threeP=null;const three=()=>threeP||(threeP=new Promise((ok,nie)=>{if(window.THREE)return ok();const s=document.createElement('script');s.src=document.querySelector('[data-three]').dataset.three;s.onload=ok;s.onerror=nie;document.head.appendChild(s);}));
  let scena=null;
  const rysuj=async p=>{try{await three();}catch(_){return;}const T3=window.THREE,cv=pv.querySelector('canvas'),box=pv.querySelector('.p3-scena');
    if(!scena){const r=new T3.WebGLRenderer({canvas:cv,antialias:true,alpha:true});const s=new T3.Scene();const k=new T3.PerspectiveCamera(35,1,0.1,5000);
      s.add(new T3.HemisphereLight(0xffffff,0x223344,1.1));const d=new T3.DirectionalLight(0xffffff,0.8);d.position.set(1,2,3);s.add(d);
      scena={r,s,k,g:null,ry:0.6,rx:-0.5,auto:true};
      let drag=null;cv.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];scena.auto=false;cv.setPointerCapture(e.pointerId);});
      cv.addEventListener('pointermove',e=>{if(!drag)return;scena.ry+=(e.clientX-drag[0])*0.01;scena.rx+=(e.clientY-drag[1])*0.01;drag=[e.clientX,e.clientY];});
      cv.addEventListener('pointerup',()=>drag=null);
      const RM=window.matchMedia('(prefers-reduced-motion: reduce)').matches;const petla=()=>{if(document.hidden||!cv.offsetParent){setTimeout(()=>requestAnimationFrame(petla),300);return;}if(!scena.g){requestAnimationFrame(petla);return;}const w=box.clientWidth,h=box.clientHeight;if(cv.width!==w*devicePixelRatio){r.setPixelRatio(devicePixelRatio);r.setSize(w,h,false);k.aspect=w/h;k.updateProjectionMatrix();}
        if(scena.auto&&!RM)scena.ry+=0.006;scena.g.rotation.set(scena.rx,scena.ry,0,'XYZ');r.render(s,k);requestAnimationFrame(petla);};petla();}
    if(scena.g){scena.s.remove(scena.g);scena.g.geometry.dispose();}
    const geo=new T3.BufferGeometry();geo.setAttribute('position',new T3.BufferAttribute(p,3));geo.computeVertexNormals();geo.center();geo.rotateX(-Math.PI/2);
    const kol=(document.querySelector('[data-grupa="kol"] [aria-pressed="true"]')||{}).style;let c=0xff4b5c;try{const m=(kol&&kol.background||'').match(/#([0-9a-f]{6})/i);if(m&&m[1].toLowerCase()!=='111111')c=parseInt(m[1],16);}catch(_){}
    const mesh=new T3.Mesh(geo,new T3.MeshStandardMaterial({color:c,roughness:0.55,metalness:0.05}));geo.computeBoundingSphere();const R=geo.boundingSphere.radius||1;
    scena.k.position.set(0,R*0.6,R*3.2);scena.k.lookAt(0,0,0);scena.k.near=R/100;scena.k.far=R*20;scena.k.updateProjectionMatrix();scena.s.add(mesh);scena.g=mesh;scena.auto=true;pv.classList.add('ma');};
  // ---- wycena ----
  let model=null;const info=pv.querySelector('#k-info'),$=id=>document.getElementById(id);
  const wybrane=k=>(W.querySelector(`[data-k="${k}"] [aria-pressed="true"]`)||{}).dataset.v;
  const fmt=(x,d=1)=>x.toLocaleString(document.documentElement.lang||'de',{minimumFractionDigits:d,maximumFractionDigits:d});
  const czas=h=>{const m=Math.round(h*60);return m<60?m+' min':Math.floor(m/60)+' h '+String(m%60).padStart(2,'0')+' min';};
  let ost=null;
  const licz=()=>{const t=T[document.documentElement.lang||'de'];if(!model){$('k-cena').textContent='–';$('k-szt').textContent='';return;}
    const matN=W.querySelector('[data-grupa="mat"] [aria-pressed="true"]').textContent.trim(),M=KALK.mat[matN]||KALK.mat.PLA;
    const q=wybrane('q')||'standard',i=wybrane('i')||'standard',fl=wybrane('f')||'basic',n=Math.max(1,+$('sztuki').textContent||1);
    const P=KALK.wypelnienie[i]||KALK.wypelnienie.standard,sc=Math.min(model.cm3,model.cm2*P.t);
    const g=(sc+(model.cm3-sc)*P.f)*M.g*KALK.podpory;
    const h=KALK.czasStart+KALK.czasScianki*model.cm2/(KALK.warstwa[q]||0.2)*P.w*(M.wolniej||1);
    const gr=(KALK.zaGram[matN]||KALK.zaGram.PLA)+(fl==='spezial'?KALK.specjalny/1000:0);
    const szt=g*gr;const suma=szt*n;
    const sf=n>1?' ('+t.k_szt+')':'';$('k-w').textContent=fmt(g,0)+' g'+sf;$('k-t').textContent=czas(h)+sf;
    $('k-cena').textContent='≈ '+fmt(suma,2)+' €';$('k-szt').textContent=n>1?'≈ '+fmt(suma/n,2)+' € '+t.k_szt+' × '+n:'';
    ost={p:fmt(suma,2),w:fmt(g*n,0),t:czas(KALK.czasStart+(h-KALK.czasStart)*n),q:t['k_q'+({szybka:1,standard:2,wysoka:3})[q]],i:t['k_i'+({standard:1,wyzsze:2,premium:3})[i]]};};
  const wczytaj=async f=>{model=null;ost=null;pv.classList.remove('ma','blad');info.textContent=T[document.documentElement.lang||'de'].k_load;['k-vol','k-dim','k-w','k-t'].forEach(i=>$(i).textContent='–');
    try{if(f.size>52428800)throw 'gross';const buf=await f.arrayBuffer();const p=/\.3mf$/i.test(f.name)?await czytaj3MF(buf):czytajSTL(buf);if(p.length<9||p.some(x=>!isFinite(x)))throw 'pusty';const sc=sprawdz(p);if(sc)throw sc;
      model=analiza(p);$('k-vol').textContent=fmt(model.cm3,1)+' cm³';$('k-dim').textContent=model.wym.map(x=>fmt(x,x<1?2:0)).join(' × ')+' mm';
      const za=model.wym.some(x=>x>KALK.stol);info.textContent=za?T[document.documentElement.lang||'de'].k_big:'';pv.classList.toggle('za-duzy',za);
      licz();rysuj(p);}catch(e){const L=document.documentElement.lang||'de';info.textContent=((KE[L]||KE.de)[e])||T[L].k_err;pv.classList.add('blad');licz();}};
  const plik=document.getElementById('w-plik');
  plik.addEventListener('change',()=>{if(plik.files[0])wczytaj(plik.files[0]);});
  document.getElementById('w-drop').addEventListener('drop',e=>{const f=e.dataTransfer.files[0];if(f)wczytaj(f);});
  W.querySelector('[data-grupa="mat"]').addEventListener('click',()=>setTimeout(licz,0));
  W.querySelector('[data-grupa="kol"]').addEventListener('click',()=>setTimeout(()=>{if(scena&&scena.g){const m=(W.querySelector('[data-grupa="kol"] [aria-pressed="true"]').style.background||'').match(/#([0-9a-f]{6})/i);if(m)scena.g.material.color.setHex(parseInt(m[1],16));}},0));
  W.querySelectorAll('[data-krok]').forEach(b=>b.addEventListener('click',()=>setTimeout(licz,0)));
  $('k-licz').addEventListener('click',()=>{if(!model){info.textContent=T[document.documentElement.lang||'de'].k_need;plik.click();return;}licz();wyn.classList.remove('miga');void wyn.offsetWidth;wyn.classList.add('miga');});
  // dopisz parametry i wycenę do wiadomości (używa m7)
  window.__kalkMsg=()=>{if(!ost)return '';const t=T[document.documentElement.lang||'de'];return t.k_msg.replace('{q}',ost.q).replace('{i}',ost.i).replace('{p}',ost.p).replace('{w}',ost.w).replace('{t}',ost.t);};
W.querySelectorAll('[data-t]').forEach(x=>{const v=T[L()][x.dataset.t];if(v)x.textContent=v});
$('w-wyslij').onclick=()=>{const m=$('f-msg');m.value=['3D', $('sztuki').textContent+' × '+W.querySelector('[data-grupa=mat] [aria-pressed=true]').textContent,W.querySelector('[data-grupa=kol] [aria-pressed=true]').ariaLabel,window.__kalkMsg()].join(' ');};
})();