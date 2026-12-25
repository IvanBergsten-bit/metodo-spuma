/* =====================================================================
   LINKS DE CHECKOUT (Greenn) — PREENCHER AQUI
   Usados pelas duas páginas: /impecavel-airbnb/ e /impecavel-hotel/
   Enquanto o link começar com "PREENCHER", o botão abre o WhatsApp da Bia.
   ===================================================================== */
var CHECKOUT_97  = 'https://payfast.greenn.com.br/211114/offer/EcJLnS?ch_id=139468&b_id_1=200573&b_offer_1=4cO96l&b_id_2=199751&b_offer_2=MuByed';
var CHECKOUT_197 = 'https://payfast.greenn.com.br/216677?ch_id=139468&b_id_1=200573&b_offer_1=5BCoiH&b_id_2=199751&b_offer_2=MuByed';
/* ===================================================================== */

var SPUMA = (function(){
  var WA='5571991807051';
  var APOSTILA='../apostilas/impecavel-airbnb-pousada-hotel.pdf';
  var qs=new URLSearchParams(location.search), TESTE=qs.get('teste')==='1';
  function px(){ if(TESTE) return; try{ fbq.apply(null,arguments); }catch(e){} }
  function wa(txt){ return 'https://wa.me/'+WA+'?text='+encodeURIComponent(txt); }
  function utm(url){
    var keys=['utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid'];
    var add=keys.filter(function(k){return qs.get(k);}).map(function(k){return k+'='+encodeURIComponent(qs.get(k));}).join('&');
    if(!add) return url;
    return url+(url.indexOf('?')>=0?'&':'?')+add;
  }
  function ligarOferta(origem,raiz){
    var PL={97:{url:CHECKOUT_97,nome:'Treinamento Enxoval sem Mancha no Airbnb',msg:'Oi, Bia! Baixei a apostila Impecável e quero o treinamento Enxoval sem Mancha no Airbnb (R$ 97).'},
            197:{url:CHECKOUT_197,nome:'Plataforma Spuma Academy completa',msg:'Oi, Bia! Baixei a apostila Impecável e quero a plataforma Spuma Academy completa (R$ 197).'}};
    [].slice.call((raiz||document).querySelectorAll('[data-plano]')).forEach(function(a){
      var v=+a.getAttribute('data-plano'), p=PL[v], pronto=p.url.indexOf('PREENCHER')!==0;
      a.href=pronto?utm(p.url):wa(p.msg);
      if(!pronto){ a.target='_blank'; a.rel='noopener'; }
      a.addEventListener('click',function(){
        if(pronto) px('track','InitiateCheckout',{value:v,currency:'BRL',content_name:p.nome,content_ids:['impecavel_'+v],origem:origem});
        else px('trackCustom','OfertaViaWhats',{value:v,currency:'BRL',content_name:p.nome,origem:origem});
      });
    });
  }
  function ligarDownload(el,evento,origem,depois){
    el.href=APOSTILA; el.setAttribute('download','Impecavel_Airbnb_Pousada_Hotel_Spuma_Academy.pdf');
    el.addEventListener('click',function(){ px('trackCustom',evento,{content_name:'Apostila Impecável Airbnb',origem:origem}); if(depois) setTimeout(depois,300); });
  }
  /* Vídeo que aparece depois do download da apostila, com o botão do treinamento embaixo */
  function videoPos(origem,antes){
    if(document.getElementById('videoPos')||!antes) return;
    var s=document.createElement('div'); s.id='videoPos'; s.setAttribute('style','max-width:380px;margin:0 auto 34px;scroll-margin-top:12px');
    s.innerHTML='<video id="vPos" playsinline controls preload="auto" poster="../video/pos-download-airbnb.jpg" src="../video/pos-download-airbnb.mp4" style="display:block;width:100%;aspect-ratio:9/16;max-height:72vh;object-fit:contain;background:#160640;border-radius:18px"></video>'+
      '<a class="btn pri" data-plano="97" href="#" style="margin-top:14px">Quero o treinamento em vídeo · R$ 97</a>'+
      '<p class="mini" style="text-align:center">Pagamento único, 1 ano de acesso e garantia de 7 dias.</p>';
    antes.parentNode.insertBefore(s,antes); ligarOferta(origem+'-video',s);
    var v=s.querySelector('video'), viu={};
    function ev(n){ if(!viu[n]){ viu[n]=1; px('trackCustom',n,{origem:origem}); } }
    v.addEventListener('play',function(){ ev('VideoPosDownloadPlay'); }); v.addEventListener('ended',function(){ ev('VideoPosDownloadFim'); });
    s.scrollIntoView({behavior:'smooth',block:'start'});
    var pr=v.play(); if(pr&&pr.catch) pr.catch(function(){ v.muted=true; var q=v.play(); if(q&&q.catch) q.catch(function(){}); });
  }
  if(TESTE){ var tb=document.getElementById('testbar'); if(tb) tb.style.display='block'; }
  return {qs:qs,TESTE:TESTE,px:px,wa:wa,utm:utm,ligarOferta:ligarOferta,ligarDownload:ligarDownload,videoPos:videoPos,APOSTILA:APOSTILA};
})();
