/* ─────────────────────────────────────────────────────────────
   ΤΑ ΔΕΔΟΜΕΝΑ ΤΟΥ SITE — ό,τι αλλάζει, αλλάζει μόνο εδώ
   ───────────────────────────────────────────────────────────── */
var DAYS=['Δευτέρα','Τρίτη','Τετάρτη','Πέμπτη','Παρασκευή','Σάββατο','Κυριακή'];
var SHORT=['Δευ','Τρί','Τετ','Πέμ','Παρ','Σάβ','Κυρ'];
/* Σχολείο: μία λίστα ανά ημέρα, με τη σειρά των ωρών */
var SCHOOL=[
 ['Τεχνολογία','Αγγλικά','Λογοτεχνία','Γερμανικά','Αρχαία','Βιολογία'],
 ['Ιστορία','Μαθηματικά','Γλώσσα','Γλώσσα','Γεωγραφία','Θρησκευτικά','Πληροφορική'],
 ['Γυμναστική','Αγγλικά','Φυσική','Μαθηματικά','Χημεία','Ιλιάδα','Αρχαία'],
 ['Θρησκευτικά','Εικαστικά','Λογοτεχνία','Γερμανικά','Μουσική','Γυμναστική'],
 ['Φυσική','Ιλιάδα','Εργαστήριο Δεξιοτήτων','Γεωγραφία','Ιστορία','Μαθηματικά']
];
var SCHOOL_START='08:15', SCHOOL_END6='13:30', SCHOOL_END7='14:15';
/* Δραστηριότητες: [από, έως, τι] ανά ημέρα, Δευτέρα → Κυριακή */
var ACT=[
 [['17:00','18:00','Αγγλικά'],['20:00','21:00','Ταεκβοντό']],
 [['16:00','17:00','Μαθηματικά / Φυσική'],['20:00','21:00','Ταεκβοντό']],
 [['16:00','17:30','Γερμανικά'],['20:00','21:00','Ταεκβοντό']],
 [['17:00','18:00','Αγγλικά'],['20:00','21:00','Ταεκβοντό']],
 [['16:00','17:30','Γερμανικά'],['18:00','19:00','Μπάσκετ']],
 [['09:30','10:30','Αγγλικά'],['12:00','13:00','Μπάσκετ'],['15:30','18:00','Χοροί']],
 [['12:00','13:00','Μπάσκετ']]
];
var KIND={'Αγγλικά':'lang','Γερμανικά':'lang','Μαθηματικά / Φυσική':'study','Ταεκβοντό':'tkd','Μπάσκετ':'bask','Χοροί':'dance'};
var LEGEND=[['school','Σχολείο'],['lang','Γλώσσες'],['study','Φροντιστήριο'],['tkd','Ταεκβοντό'],['bask','Μπάσκετ'],['dance','Χοροί']];
/* Μαθήματα στο σπίτι: [όνομα, υπότιτλος, έτοιμα, σύνολο, μονάδα, link (null = σύντομα), χρώμα] */
var COURSES=[
 ['Python','100 Days of Code',7,14,'ημέρες','python/index.html','py'],
 ['Χημεία','Από το νερό στο άτομο',7,30,'εβδομάδες','science/ximeia.html','ch'],
 ['Φυσική','Κινήσεις, δυνάμεις, ενέργεια',4,30,'εβδομάδες','science/fysiki.html','ph'],
 ['Βιολογία','Από το μόριο στο οικοσύστημα',0,30,'εβδομάδες',null,'bi']
];
/* ───────────────────────────────────────────────────────────── */
var TODAY=(new Date().getDay()+6)%7;
function hm(s){var p=s.split(':');return +p[0]+(+p[1])/60;}
function schoolEnd(k){return SCHOOL[k].length>6?SCHOOL_END7:SCHOOL_END6;}
function el(id){return document.getElementById(id);}
function fillToday(){
  if(!el('todayName')) return;
  el('todayName').textContent=DAYS[TODAY];
  var ts=el('todaySchool'), ta=el('todayAct');
  if(!ts||!ta) return;
  if(TODAY<5) SCHOOL[TODAY].forEach(function(s,i){var li=document.createElement('li');li.innerHTML='<span class="n">'+(i+1)+'η</span>'+s;ts.appendChild(li);});
  else ts.innerHTML='<li class="free">Σαββατοκύριακο — χωρίς σχολείο</li>';
  if(!ACT[TODAY].length) ta.innerHTML='<li class="free">Ελεύθερη μέρα</li>';
  ACT[TODAY].forEach(function(a){var li=document.createElement('li');li.className='k-'+KIND[a[2]];li.innerHTML='<span class="t">'+a[0]+'–'+a[1]+'</span>'+a[2];ta.appendChild(li);});
}
function fillCourses(){
  var cc=el('courses'); if(!cc) return;
  COURSES.forEach(function(c){var a=document.createElement(c[5]?'a':'div');a.className='course c-'+c[6]+(c[5]?'':' soon');if(c[5])a.href=c[5];
    var p=c[3]?Math.round(c[2]/c[3]*100):0;
    a.innerHTML='<span class="c-eye">'+c[1]+'</span><span class="c-name">'+c[0]+'</span><span class="c-prog"><i style="width:'+p+'%"></i></span><span class="c-num">'+(c[5]?c[2]+' / '+c[3]+' '+c[4]:'Σύντομα')+'</span>';
    cc.appendChild(a);});
}
function fillSchool(){
  var t=el('school'); if(!t) return;
  var h='<thead><tr><th></th>'; for(var i=0;i<5;i++) h+='<th'+(i===TODAY?' class="now"':'')+'>'+DAYS[i]+'<span class="hrs">'+SCHOOL_START+'–'+schoolEnd(i)+'</span></th>';
  h+='</tr></thead><tbody>';
  for(var r=0;r<7;r++){h+='<tr><th>'+(r+1)+'η</th>';for(var j=0;j<5;j++){var s=SCHOOL[j][r]||'';h+='<td class="'+(j===TODAY?'now ':'')+(s?'':'empty')+'">'+s+'</td>';}h+='</tr>';}
  t.innerHTML=h+'</tbody>';
}
function fillWeek(){
  var wk=el('week'); if(!wk) return;
  var START=8, END=22, W=END-START;
  var html='<div class="week-in"><div class="axis">';
  for(var hh=START;hh<=END;hh+=2) html+='<span style="left:'+((hh-START)/W*100)+'%">'+hh+':00</span>';
  html+='</div>';
  for(var k=0;k<7;k++){
    html+='<div class="row'+(k===TODAY?' now':'')+'"><span class="day">'+SHORT[k]+'</span><div class="lane">';
    if(k<5){var s0=hm(SCHOOL_START),e0=hm(schoolEnd(k));html+='<span class="blk k-school" style="left:'+((s0-START)/W*100)+'%;width:'+((e0-s0)/W*100)+'%" title="'+SCHOOL_START+'–'+schoolEnd(k)+'">Σχολείο</span>';}
    ACT[k].forEach(function(a){var s=hm(a[0]),e=hm(a[1]);html+='<span class="blk k-'+KIND[a[2]]+'" style="left:'+((s-START)/W*100)+'%;width:'+((e-s)/W*100)+'%" title="'+a[0]+'–'+a[1]+'">'+a[2]+'</span>';});
    html+='</div></div>';
  }
  wk.innerHTML=html+'</div>';
  var lg=el('legend'); if(lg) lg.innerHTML=LEGEND.map(function(x){return '<span><i class="k-'+x[0]+'"></i>'+x[1]+'</span>';}).join('');
}
function fillDays(){
  var d=el('days'); if(!d) return;
  for(var k=0;k<7;k++){
    var c=document.createElement('div'); c.className='dcard'+(k===TODAY?' now':'');
    var h='<h4>'+DAYS[k]+'</h4><ul class="list">';
    if(k<5) h+='<li><span class="t">'+SCHOOL_START+'–'+schoolEnd(k)+'</span>Σχολείο · '+SCHOOL[k].length+' ώρες</li>';
    ACT[k].forEach(function(a){h+='<li class="k-'+KIND[a[2]]+'"><span class="t">'+a[0]+'–'+a[1]+'</span>'+a[2]+'</li>';});
    c.innerHTML=h+'</ul>'; d.appendChild(c);
  }
}
fillToday(); fillCourses(); fillSchool(); fillWeek(); fillDays();
