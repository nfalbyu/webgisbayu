(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
var el=function(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var val=function(v){return v==null||v===''||v==='-'?'-':esc(v)};
var ico=function(d){return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>'};
var I={plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',home:'<path d="M3 11l9-8 9 8M5 9.5V20h14V9.5"/>',loc:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3"/>',full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',rule:'<path d="M3 17L17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>'};
var S=ol.style,F=function(c){return new S.Fill({color:c})},K=function(c,w,d){return new S.Stroke({color:c,width:w,lineDash:d})};
var Lp=lyr_PompaBanjir_3,Lj=lyr_KategorisasiJalan_2,Lk=lyr_BatasAdministrasiKecamatan_1,Li=lyr_DaerahIrigasiPermukaan_4;

/* ---------- peta dasar ---------- */
var CARTO='https://{a-d}.basemaps.cartocdn.com/',AC='&copy; OpenStreetMap, &copy; CARTO';
var BM=[
 {n:'Satelit',dark:1,u:'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',a:'&copy; Google'},
 {n:'Satelit + label',dark:1,u:'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}',a:'&copy; Google'},
 {n:'Jalan',u:CARTO+'rastertiles/voyager/{z}/{x}/{y}.png',a:AC},
 {n:'Terang',u:CARTO+'light_all/{z}/{x}/{y}.png',a:AC},
 {n:'Gelap',dark:1,u:CARTO+'dark_all/{z}/{x}/{y}.png',a:AC},
 {n:'Topografi',u:'https://{a-c}.tile.opentopomap.org/{z}/{x}/{y}.png',a:'&copy; OpenStreetMap, SRTM, &copy; OpenTopoMap',max:17}
];
BM.forEach(function(b){b.l=new ol.layer.Tile({visible:false,source:new ol.source.XYZ({url:b.u,attributions:b.a,maxZoom:b.max||20})})});
var T=(function(){var z=12,n=Math.pow(2,z),r=-6.88*Math.PI/180;return[z,Math.floor((109.675+180)/360*n),Math.floor((1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*n)]})();
var thumb=function(u){return u.replace(/\{a-[a-d]\}/,'a').replace('{z}',T[0]).replace('{x}',T[1]).replace('{y}',T[2])};
var dark=true;

/* ---------- gaya layer ---------- */
var roadSt={'Jalan Kolektor':['#1fd65c',2.8],'Jalan Lain':['#6a78ff',1.1],'Jalan Lokal':['#ff7a59',1.5],'Jalan Setapak':['#e83ec9',1.1]},roadOn={};
Object.keys(roadSt).forEach(function(k){var r=roadSt[k];r[2]=new S.Style({stroke:K(r[0],r[1])})});
Lj.setStyle(function(f){var k=f.get('REMARK');return roadSt[k]&&roadOn[k]!==false?roadSt[k][2]:null});
var kD=new S.Style({stroke:K('#fff',2.5,[10,6])}),kL=new S.Style({stroke:K('#2f5d7c',2.5,[10,6])});
Lk.setStyle(function(){return dark?kD:kL});
Li.setStyle(new S.Style({fill:F('rgba(43,181,160,.3)'),stroke:K('rgba(20,125,110,.9)',1.5)}));
var pS=[new S.Style({image:new S.Circle({radius:12,fill:F('#fff')})}),new S.Style({image:new S.Circle({radius:8.5,fill:F('#ffb020'),stroke:K('#0b2e3f',2)})}),new S.Style({image:new S.Circle({radius:2.5,fill:F('#0b2e3f')})})];
Lp.setStyle(function(f,r){return r<10?pS.concat(new S.Style({text:new S.Text({text:f.get('nama_infra'),offsetY:-24,font:'600 12px "Plus Jakarta Sans",sans-serif',fill:F('#0b2e3f'),stroke:K('#fff',4)})})):pS});
var selSrc=new ol.source.Vector();
var sel=new ol.layer.Vector({source:selSrc,zIndex:9,style:function(f){var t=f.getGeometry().getType();
 if(f.get('pin'))return new S.Style({image:new S.Circle({radius:9,fill:F('#1c7fbf'),stroke:K('#fff',3)})});
 if(t==='Point')return new S.Style({image:new S.Circle({radius:17,fill:F('rgba(255,176,32,.2)'),stroke:K('#ffb020',3)})});
 return new S.Style({stroke:K('#ffe45c',/Line/.test(t)?5:3)})}});

/* ---------- peta ---------- */
var view=new ol.View({minZoom:10,maxZoom:21});
var map=new ol.Map({target:'map',view:view,controls:[new ol.control.ScaleLine({units:'metric'}),new ol.control.Attribution({collapsible:true,collapsed:true})],
 layers:BM.map(function(b){return b.l}).concat([Li,Lj,Lk,Lp,sel])});
var EXT=[12203219.246751,-774215.489862,12215861.744317,-764224.616521];
var pad=function(){return innerWidth>720?[40,70,40,40]:[70,60,90,20]};
view.fit(EXT,{size:map.getSize(),padding:pad()});
var toast=function(m){var t=$('#toast');if(!t){t=el('div');t.id='toast';document.body.appendChild(t)}t.textContent=m;t.style.display='block';clearTimeout(t._t);t._t=setTimeout(function(){t.style.display='none'},3500)};

/* ---------- pilihan peta dasar ---------- */
var bm=el('div');bm.id='bm';var list=el('div','bmlist'),cur=el('button','bmb','<b></b>');cur.setAttribute('aria-label','Ganti peta dasar');
BM.forEach(function(b,i){var x=el('button','bmb','<b>'+b.n+'</b>');x.style.backgroundImage='url('+thumb(b.u)+')';x.onclick=function(){setBM(i);bm.classList.remove('open')};b.btn=x;list.appendChild(x)});
bm.append(cur,list);document.body.appendChild(bm);
cur.onclick=function(){bm.classList.toggle('open')};
function setBM(i){BM.forEach(function(b,j){b.l.setVisible(i===j);b.btn.classList.toggle('on',i===j)});dark=!!BM[i].dark;Lk.changed();
 cur.style.backgroundImage='url('+thumb(BM[i].u)+')';cur.firstChild.textContent=BM[i].n}
setBM(0);

/* ---------- daftar layer ---------- */
var km=function(f){var m=ol.sphere.getLength(f.getGeometry(),{projection:'EPSG:3857'});return m>=1000?(m/1000).toFixed(2).replace('.',',')+' km':Math.round(m)+' m'};
var L=[
 {id:'p',lyr:Lp,name:'Pompa banjir',sw:'c',col:'#ffb020',card:function(f){var g=function(k){return f.get(k)},ok=/baik/i.test(g('teknis_kon')||'');
  return{t:g('nama_infra'),b:g('teknis_kon')||'Kondisi belum diketahui',ok:ok,r:[['Lokasi',val(g('kelurahan'))+', '+val(g('kecamatan'))],['Kapasitas',val(g('teknis_ket'))],['Saluran',val(g('teknis_sun'))],['Daerah aliran',val(g('daerah_ali'))],['Pengelola',val(g('pengelola'))],['Pemanfaatan',val(g('status_pem'))]],pt:f.getGeometry().getCoordinates(),ll:[g('latitude'),g('longitude')]}}},
 {id:'j',lyr:Lj,name:'Kategorisasi jalan',sw:'l',col:'#ff7a59',card:function(f){return{t:f.get('REMARK'),b:'Jalan',r:[['Panjang ruas',km(f)],['Sumber data',val(f.get('METADATA'))]]}}},
 {id:'k',lyr:Lk,name:'Batas kecamatan',sw:'d',col:'#2f5d7c',card:function(f){return{t:'Kecamatan '+f.get('WADMKC'),b:'Batas administrasi',r:[['Kota',val(f.get('WADMKK'))]]}}},
 {id:'i',lyr:Li,name:'Daerah irigasi',sw:'a',col:'rgba(43,181,160,.55)',card:function(f){return{t:f.get('nm_inf'),b:'Daerah irigasi',r:[['Luas',Number(f.get('luas_ha')).toLocaleString('id-ID')+' ha'],['Jenis',val(f.get('jenis_di'))]]}}}
];
L.forEach(function(d){d.cnt=d.lyr.getSource().getFeatures().filter(function(f){return d.id!=='j'||roadSt[f.get('REMARK')]}).length;
 var r=el('label','row','<input type="checkbox" checked><i class="sw '+d.sw+'" style="--c:'+d.col+'"></i><span>'+d.name+'</span><small>'+d.cnt.toLocaleString('id-ID')+'</small>');
 r.firstChild.onchange=function(e){d.lyr.setVisible(e.target.checked)};$('#layers').appendChild(r);
 if(d.id==='j')Object.keys(roadSt).forEach(function(k){var s=el('label','row sub','<input type="checkbox" checked><i class="sw l" style="--c:'+roadSt[k][0]+'"></i><span>'+k.replace('Jalan ','')+'</span>');
  s.firstChild.onchange=function(e){roadOn[k]=e.target.checked;Lj.changed()};$('#layers').appendChild(s)})});

/* ---------- popup ---------- */
var pop=el('div');pop.id='pop';document.body.appendChild(pop);
var ov=new ol.Overlay({element:pop,positioning:'bottom-center',offset:[0,-16],autoPan:{animation:{duration:250},margin:24}});map.addOverlay(ov);
function clearHl(){selSrc.getFeatures().forEach(function(f){if(!f.get('pin'))selSrc.removeFeature(f)})}
function close(){ov.setPosition(undefined);pop.style.display='none';clearHl()}
function show(hits,coord){clearHl();selSrc.addFeature(hits[0][1].clone());
 pop.innerHTML='<button class="x" aria-label="Tutup">'+ico(I.x)+'</button><div class="pb">'+hits.map(function(h){var c=h[0].card(h[1]);
  return '<div class="sec"><h3>'+esc(c.t)+'</h3><span class="bd'+(c.ok?' ok':'')+'">'+esc(c.b)+'</span><dl>'+c.r.map(function(r){return '<dt>'+r[0]+'</dt><dd>'+r[1]+'</dd>'}).join('')+'</dl>'+
  (c.pt?'<div class="act"><button class="btn p" data-z="'+c.pt+'">Perbesar</button><a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps?q='+c.ll+'">Google Maps</a></div>':'')+'</div>'}).join('')+'</div>';
 pop.style.display='block';ov.setPosition(coord)}
pop.onclick=function(e){if(e.target.closest('.x'))return close();var z=e.target.closest('[data-z]');if(z){var c=z.dataset.z.split(',').map(Number);view.animate({center:c,zoom:18,duration:600})}};
map.on('singleclick',function(e){if(mm)return;var hits=[],seen={};
 map.forEachFeatureAtPixel(e.pixel,function(f,l){var d=L.filter(function(x){return x.lyr===l})[0];if(d&&!seen[d.id]){seen[d.id]=1;hits.push([d,f])}},{hitTolerance:6,layerFilter:function(l){return L.some(function(x){return x.lyr===l})}});
 hits.sort(function(a,b){return L.indexOf(a[0])-L.indexOf(b[0])});
 if(!hits.length)return close();
 show(hits,hits[0][0].id==='p'?hits[0][1].getGeometry().getCoordinates():e.coordinate)});
var coord=el('div');coord.id='coord';document.body.appendChild(coord);
map.on('pointermove',function(e){if(e.dragging)return;var c=ol.proj.toLonLat(e.coordinate);coord.textContent=c[1].toFixed(5)+', '+c[0].toFixed(5);
 map.getTargetElement().style.cursor=!mm&&map.hasFeatureAtPixel(e.pixel,{hitTolerance:5,layerFilter:function(l){return L.some(function(x){return x.lyr===l})}})?'pointer':''});

/* ---------- daftar pompa & pencarian ---------- */
var fitTo=function(ext,mz){view.fit(ext,{padding:pad(),duration:700,maxZoom:mz||17})};
var pick=function(f){var c=f.getGeometry().getCoordinates();show([[L[0],f]],c);view.animate({center:c,zoom:17,duration:700})};
Lp.getSource().getFeatures().forEach(function(f){var b=el('button','pump','<b>'+esc(f.get('nama_infra'))+'</b><small>'+val(f.get('kelurahan'))+', '+val(f.get('kecamatan'))+'</small>');b.onclick=function(){pick(f)};$('#pumps').appendChild(b)});
var kec={};Lk.getSource().getFeatures().forEach(function(f){var n=f.get('WADMKC');kec[n]=ol.extent.extend(kec[n]||ol.extent.createEmpty(),f.getGeometry().getExtent())});
function pin(ll){selSrc.getFeatures().forEach(function(f){if(f.get('pin'))selSrc.removeFeature(f)});var f=new ol.Feature(new ol.geom.Point(ol.proj.fromLonLat(ll)));f.set('pin',1);selSrc.addFeature(f);view.animate({center:f.getGeometry().getCoordinates(),zoom:17,duration:700})}
var q=$('#q'),res=$('#res'),seq=0,tm;
function row(o){var li=el('li'),b=el('button','','<b>'+esc(o.n)+'</b><small>'+o.s+'</small>');b.onclick=function(){o.go();res.innerHTML='';if(innerWidth<=720)$('#side').classList.remove('open')};li.appendChild(b);res.appendChild(li)}
q.addEventListener('input',function(){var t=q.value.trim().toLowerCase(),s=++seq;res.innerHTML='';clearTimeout(tm);if(t.length<2)return;
 Lp.getSource().getFeatures().forEach(function(f){if(f.get('nama_infra').toLowerCase().indexOf(t)>-1)row({n:f.get('nama_infra'),s:'Pompa banjir',go:function(){pick(f)}})});
 Object.keys(kec).forEach(function(n){if(n.toLowerCase().indexOf(t)>-1)row({n:'Kecamatan '+n,s:'Batas kecamatan',go:function(){fitTo(kec[n])}})});
 Li.getSource().getFeatures().forEach(function(f){if(f.get('nm_inf').toLowerCase().indexOf(t)>-1)row({n:f.get('nm_inf'),s:'Daerah irigasi',go:function(){fitTo(f.getGeometry().getExtent())}})});
 tm=setTimeout(function(){fetch('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&countrycodes=id&viewbox=109.55,-6.78,109.8,-6.98&q='+encodeURIComponent(t)).then(function(r){return r.json()}).then(function(j){if(s!==seq)return;
  j.forEach(function(p){row({n:p.display_name.split(',').slice(0,2).join(','),s:'Alamat',go:function(){pin([+p.lon,+p.lat])}})})}).catch(function(){})},500)});
q.addEventListener('keydown',function(e){if(e.key==='Enter'){var b=res.querySelector('button');if(b)b.click()}if(e.key==='Escape'){q.value='';res.innerHTML=''}});
$('#side header').onclick=function(){if(innerWidth<=720)$('#side').classList.toggle('open')};

/* ---------- ukur jarak & luas ---------- */
var fm=function(g){if(g.getType()==='Polygon'){var a=ol.sphere.getArea(g,{projection:'EPSG:3857'});return a<1e4?Math.round(a)+' m²':a<1e6?(a/1e4).toFixed(2)+' ha':(a/1e6).toFixed(2)+' km²'}
 var m=ol.sphere.getLength(g,{projection:'EPSG:3857'});return m<1e3?Math.round(m)+' m':(m/1e3).toFixed(2)+' km'};
var mSrc=new ol.source.Vector(),mm=false,mode='LineString',draw;
map.addLayer(new ol.layer.Vector({source:mSrc,zIndex:10,style:function(f){var g=f.getGeometry(),c=g.getType()==='Polygon'?g.getInteriorPoint().getCoordinates().slice(0,2):g.getLastCoordinate();
 return[new S.Style({stroke:K('#fff',5)}),new S.Style({stroke:K('#1c7fbf',3,[8,6]),fill:F('rgba(28,127,191,.15)')}),new S.Style({geometry:new ol.geom.Point(c),text:new S.Text({text:fm(g),font:'700 12px "Plus Jakarta Sans",sans-serif',fill:F('#0b2e3f'),stroke:K('#fff',4),offsetY:-14})})]}}));
var panel=el('div');panel.id='meas';panel.innerHTML='<button data-m="LineString" class="on">Jarak</button><button data-m="Polygon">Luas</button><button data-m="x">Hapus</button><span id="mr">0 m</span>';document.body.appendChild(panel);
function startDraw(){if(draw)map.removeInteraction(draw);draw=new ol.interaction.Draw({source:mSrc,type:mode});
 draw.on('drawstart',function(e){e.feature.getGeometry().on('change',function(ev){$('#mr').textContent=fm(ev.target)})});map.addInteraction(draw)}
panel.onclick=function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.m==='x'){mSrc.clear();$('#mr').textContent='0 m';return}
 mode=b.dataset.m;panel.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});mSrc.clear();$('#mr').textContent=mode==='Polygon'?'0 m²':'0 m';startDraw()};
var mm=false;

/* ---------- tombol alat ---------- */
var tools=el('div');tools.id='tools';
var B=function(a,t,i){return '<button class="tool" data-a="'+a+'" title="'+t+'" aria-label="'+t+'">'+ico(I[i])+'</button>'};
tools.innerHTML='<div class="grp">'+B('in','Perbesar','plus')+B('out','Perkecil','minus')+'</div><div class="grp">'+B('home','Tampilan awal','home')+B('loc','Lokasi saya','loc')+B('full','Layar penuh','full')+B('meas','Ukur jarak dan luas','rule')+'</div>';
document.body.appendChild(tools);
var geo=new ol.Geolocation({projection:view.getProjection(),trackingOptions:{enableHighAccuracy:true}});
geo.on('error',function(){geo.setTracking(false);toast('Lokasi tidak bisa diakses. Cek izin lokasi di browser.')});
geo.on('change:position',function(){var p=geo.getPosition();geo.setTracking(false);if(!p)return;pin(ol.proj.toLonLat(p))});
tools.onclick=function(e){var b=e.target.closest('.tool');if(!b)return;var a=b.dataset.a;
 if(a==='in'||a==='out')view.animate({zoom:view.getZoom()+(a==='in'?1:-1),duration:200});
 if(a==='home')view.fit(EXT,{padding:pad(),duration:700});
 if(a==='loc'){if(!navigator.geolocation)return toast('Browser tidak mendukung lokasi.');geo.setTracking(true)}
 if(a==='full'){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}
 if(a==='meas'){mm=!mm;b.classList.toggle('on',mm);panel.style.display=mm?'flex':'none';if(mm){close();startDraw()}else{if(draw)map.removeInteraction(draw);mSrc.clear()}}};
map.on('click',function(){bm.classList.remove('open')});
})();
