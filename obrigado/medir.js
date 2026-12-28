/* Página depois da compra: conta, sem nome nem telefone, até onde cada comprador foi.
   Eventos: chegou, video_10s, video_metade, video_fim, video_som, grupo, ficha, membros, curso, perguntas_ver, perguntas_1 a perguntas_6, perguntas_fim, apostila, reuniao_gratis, reuniao_paga. */
(function(){
  var qs=new URLSearchParams(location.search), p=qs.get('p')||window.spPagina; if(!p) return;
  var T=qs.get('teste')==='1', URLB='https://hxnkkzvalxbcdjqxwrqt.supabase.co/rest/v1/pagina_eventos', KEY='sb_publishable_msyT-c2J0qNjkzo1iUUbUQ_9bCChaA4', S, feito={};
  try{ S=sessionStorage.getItem('sp_s')||(crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random().toString(16).slice(2)); sessionStorage.setItem('sp_s',S); }catch(x){ S=String(Date.now()); }
  function conta(ev){
    if(feito[ev]) return; feito[ev]=1;
    try{ fetch(URLB,{method:'POST',keepalive:true,headers:{'apikey':KEY,'Authorization':'Bearer '+KEY,'Content-Type':'application/json','Prefer':'return=minimal'},body:JSON.stringify({pagina:'obrigado:'+p.slice(0,60),sessao:S.slice(0,60),evento:ev,teste:T})}).catch(function(){}); }catch(x){}
  }
  window.spConta=conta; conta('chegou');
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a'); if(!a) return; var h=a.getAttribute('href')||'';
    if(h.indexOf('chat.whatsapp.com')>=0||h.indexOf('ficha-contagem-relave')>=0){
      conta(h.indexOf('chat.whatsapp.com')>=0?'grupo':'ficha');
      /* quem volta do WhatsApp ou da ficha encontra as 6 perguntas na tela */
      setTimeout(function(){ var b=document.querySelector('.ri'); if(b) b.scrollIntoView({block:'center'}); },700);
    }
    else if(h.indexOf('app.greenn.club')>=0) conta('membros');
    else if(h.indexOf('/210322')>=0) conta('curso');
    else if(h.indexOf('calendly.com')>=0) conta('reuniao_gratis');
    else if(h.indexOf('/171786')>=0) conta('reuniao_paga');
  },true);
  /* vídeo de boas-vindas */
  var fr=null;
  window.addEventListener('message',function(e){
    if(!fr||e.source!==fr.contentWindow||!/youtube(-nocookie)?\.com$/.test(new URL(e.origin).hostname)) return;
    var d; try{ d=typeof e.data==='string'?JSON.parse(e.data):e.data; }catch(x){ return; }
    var i=d&&d.info; if(!i||typeof i!=='object') return;
    if(i.duration) fr._d=i.duration;
    if(i.muted===false) conta('video_som');
    if(i.currentTime>=10) conta('video_10s');
    if(fr._d&&i.currentTime>=fr._d/2) conta('video_metade');
    if(i.playerState===0||(fr._d&&i.currentTime>=fr._d-1.5)) conta('video_fim');
  });
  var n=0, iv=setInterval(function(){
    if(!fr){ var f=document.querySelector('iframe[src*="youtube.com/embed"]'); if(f){ fr=f; if(f.src.indexOf('enablejsapi')<0) f.src+='&enablejsapi=1&origin='+encodeURIComponent(location.origin); } }
    if(fr) try{ fr.contentWindow.postMessage('{"event":"listening","id":"sp"}','*'); }catch(x){}
    if(++n>40) clearInterval(iv);
  },500);
  /* perguntas entraram na tela */
  var m=0, iv2=setInterval(function(){ var b=document.querySelector('.ri'); if(b&&'IntersectionObserver' in window){ clearInterval(iv2); new IntersectionObserver(function(es){ es.forEach(function(x){ if(x.isIntersecting) conta('perguntas_ver'); }); },{threshold:.4}).observe(b); } if(++m>60) clearInterval(iv2); },300);
})();
