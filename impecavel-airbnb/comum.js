/* =====================================================================
   LINKS DE CHECKOUT (Greenn) — PREENCHER AQUI
   Usados pelas duas páginas: /impecavel-airbnb/ e /impecavel-hotel/
   Enquanto o link começar com "PREENCHER", o botão abre o WhatsApp da Bia.
   ===================================================================== */
var CHECKOUT_97  = 'https://payfast.greenn.com.br/211114/offer/EcJLnS?ch_id=139468&b_id_1=200573&b_offer_1=4cO96l&b_id_2=199751&b_offer_2=MuByed';
var CHECKOUT_197 = 'https://payfast.greenn.com.br/216677?ch_id=139468&b_id_1=200573&b_offer_1=5BCoiH&b_id_2=199751&b_offer_2=MuByed';
/* Oferta de R$ 194 (12x de R$ 19,95, lido no checkout em 25/12/2026) só da página /treinamento-airbnb/, produto 216677. */
var CHECKOUT_194 = 'https://payfast.greenn.com.br/216677/offer/bMP6pw?ch_id=139468&b_id_1=200573&b_offer_1=5BCoiH&b_id_2=199751&b_offer_2=MuByed';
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
  function ligarOferta(origem){
    var PL={97:{url:CHECKOUT_97,nome:'Treinamento Enxoval sem Mancha no Airbnb',msg:'Oi, Bia! Baixei a apostila Impecável e quero o treinamento Enxoval sem Mancha no Airbnb (R$ 97).'},
            197:{url:CHECKOUT_197,nome:'Plataforma Spuma Academy completa',msg:'Oi, Bia! Baixei a apostila Impecável e quero a plataforma Spuma Academy completa (R$ 197).'},
            194:{url:CHECKOUT_194,nome:'Plataforma Spuma Academy completa',msg:'Oi, Bia! Vi o treinamento Enxoval sem Mancha no Airbnb e quero o acesso completo à plataforma (R$ 194).'}};
    [].slice.call(document.querySelectorAll('[data-plano]')).forEach(function(a){
      var v=+a.getAttribute('data-plano'), p=PL[v], pronto=p.url.indexOf('PREENCHER')!==0;
      a.href=pronto?utm(p.url):wa(p.msg);
      if(!pronto){ a.target='_blank'; a.rel='noopener'; }
      a.addEventListener('click',function(){
        if(pronto) px('trackCustom','CliqueCheckout',{value:v,currency:'BRL',content_name:p.nome,content_ids:['impecavel_'+v],origem:origem});
        else px('trackCustom','OfertaViaWhats',{value:v,currency:'BRL',content_name:p.nome,origem:origem});
      });
    });
  }
  function ligarDownload(el,evento,origem,depois){
    el.href=APOSTILA; el.setAttribute('download','Impecavel_Airbnb_Pousada_Hotel_Spuma_Academy.pdf');
    el.addEventListener('click',function(){ px('trackCustom',evento,{content_name:'Apostila Impecável Airbnb',origem:origem}); if(depois) setTimeout(depois,300); });
  }
  if(TESTE){ var tb=document.getElementById('testbar'); if(tb) tb.style.display='block'; }
  return {qs:qs,TESTE:TESTE,px:px,wa:wa,utm:utm,ligarOferta:ligarOferta,ligarDownload:ligarDownload,APOSTILA:APOSTILA};
})();
