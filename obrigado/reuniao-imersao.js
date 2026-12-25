/* Imersão 09/01: três perguntas depois da compra e acesso à reunião individual.
   Acima de 500 kg/dia: diagnóstico grátis na agenda do Ivan, antes da aula.
   Demais: reunião individual paga (R$ 29,90 só na imersão).
   ?teste=1 mostra o caminho todo sem gravar resposta. */
(function(){
  var qs=new URLSearchParams(location.search);
  if(qs.get('p')!=='imersao-09-01') return;
  if(Date.now()>Date.parse('2027-01-09T14:00:00-03:00')) return;
  var TESTE=qs.get('teste')==='1';
  var SB='https://hxnkkzvalxbcdjqxwrqt.supabase.co/rest/v1/quiz_leads', KEY='sb_publishable_msyT-c2J0qNjkzo1iUUbUQ_9bCChaA4';
  var CAL='https://calendly.com/spumaacademy/reuniao-de-alinhamento', PAGA='https://payfast.greenn.com.br/171786/offer/qBbeIv';
  var P=[
    {k:'kg_dia',t:'Quantos quilos vocês lavam por dia?',o:[['Até 500 kg'],['500 a 1.500 kg','De 500 a 1.500 kg'],['1.500 a 2.500 kg','De 1.500 a 2.500 kg'],['2.500 a 4.000 kg','De 2.500 a 4.000 kg'],['Mais de 4.000 kg'],['Não sei','Não sei dizer']]},
    {k:'relave',t:'Quanto da roupa volta para relavar hoje?',o:[['Até 5%'],['5 a 10%','Entre 5% e 10%'],['10 a 20%','Entre 10% e 20%'],['Mais de 20%'],['Não sei','Não sei dizer']]},
    {k:'decide',t:'Quem decide as mudanças na lavanderia?',o:[['Eu decido'],['Decido com um sócio'],['Outra pessoa decide']]}
  ];
  var GRANDE=['500 a 1.500 kg','1.500 a 2.500 kg','2.500 a 4.000 kg','Mais de 4.000 kg'], R={}, box;
  var css='.ri{margin-top:8px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);border-radius:16px;padding:22px 18px;text-align:center;color:#fff;font-family:Manrope,system-ui,sans-serif}'
   +'.ri h2{font-size:21px;line-height:1.25;font-weight:800;margin:8px 0 6px}.ri p{font-size:15.5px;line-height:1.5;color:#d9d2ea;margin:0 0 12px}.ri .k{font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#ff8a4c;margin:0}'
   +'.ri .op{display:block;width:100%;min-height:50px;margin:8px 0;padding:12px 16px;border-radius:12px;border:1px solid rgba(255,255,255,.28);background:rgba(255,255,255,.07);color:#fff;font:700 16px Manrope,system-ui,sans-serif;text-align:left;cursor:pointer}.ri .op:hover,.ri .op:focus-visible{border-color:#ff8a4c;background:rgba(255,138,76,.16);outline:none}'
   +'.ri label{display:block;text-align:left;font-size:14px;font-weight:700;margin:10px 0 4px}.ri input{width:100%;box-sizing:border-box;min-height:50px;border-radius:12px;border:1px solid rgba(255,255,255,.3);background:#fff;color:#1b0a3d;font:600 16px Manrope,system-ui,sans-serif;padding:10px 14px}'
   +'.ri .go{display:flex;align-items:center;justify-content:center;width:100%;box-sizing:border-box;min-height:54px;margin:16px 0 0;padding:14px 18px;border:0;border-radius:999px;background:#25d366;color:#06331a;font:800 17px Manrope,system-ui,sans-serif;text-decoration:none;cursor:pointer}.ri .sm{font-size:13.5px;margin:10px 0 0;color:#bdb3d6}.ri .er{color:#ffb4a2;font-weight:700;min-height:1em;margin:8px 0 0}.ri a.pv{color:#d9d2ea}';
  function el(t,c,x){ var e=document.createElement(t); if(c) e.className=c; if(x) e.textContent=x; return e; }
  function limpa(){ box.textContent=''; if(TESTE) box.appendChild(el('p','sm','Página em modo de teste: a resposta não é gravada.')); }
  function pergunta(i){
    limpa(); var q=P[i];
    box.appendChild(el('p','k',i===0?'Antes da aula · 3 perguntas rápidas':'Pergunta '+(i+1)+' de 3'));
    box.appendChild(el('h2','',q.t));
    if(i===0) box.appendChild(el('p','','Com as respostas, o Ivan chega na aula conhecendo a sua lavanderia. E você vê como falar com ele individualmente.'));
    q.o.forEach(function(o){ var b=el('button','op',o[1]||o[0]); b.type='button'; b.addEventListener('click',function(){ R[q.k]=o[0]; if(window.spConta) spConta('perguntas_'+(i+1)); i<P.length-1?pergunta(i+1):contato(); }); box.appendChild(b); });
  }
  function contato(){
    limpa(); var f=el('form'); f.noValidate=true;
    f.appendChild(el('p','k','Último passo')); f.appendChild(el('h2','','Para quem é a resposta?'));
    function campo(id,rot,tipo,ac,ph){ var l=el('label','',rot); l.htmlFor=id; var n=el('input'); n.id=id; n.type=tipo; n.autocomplete=ac; n.placeholder=ph; n.maxLength=id==='riN'?100:20; f.appendChild(l); f.appendChild(n); return n; }
    var n=campo('riN','Seu nome','text','name','Nome'), w=campo('riW','Seu WhatsApp com DDD','tel','tel','(11) 99999-9999');
    var er=el('p','er'); er.setAttribute('role','alert'); f.appendChild(er);
    var b=el('button','go','Ver meu acesso'); b.type='submit'; f.appendChild(b);
    var pv=el('p','sm','Usamos seus dados para preparar a aula e falar com você. '); var a=el('a','pv','Privacidade'); a.href='/privacidade.html'; a.target='_blank'; pv.appendChild(a); f.appendChild(pv);
    f.addEventListener('submit',function(e){ e.preventDefault();
      var nome=n.value.trim(), d=w.value.replace(/\D/g,'');
      if(nome.length<2){ er.textContent='Escreva seu nome.'; n.focus(); return; }
      if(d.length<10||d.length>13){ er.textContent='Confira o WhatsApp com DDD, por exemplo (11) 99999-9999.'; w.focus(); return; }
      grava(nome,d.length<=11?'55'+d:d); fim(nome);
    });
    box.appendChild(f); n.focus();
  }
  function grava(nome,ph){
    if(TESTE) return;
    var g=GRANDE.indexOf(R.kg_dia)>=0;
    var dados={nome:nome,whatsapp:ph,segmento:'Comprador da imersão 09/01',tipo_lavanderia:'Industrial',cargo:R.decide,porte:R.kg_dia,qualificado:g,nivel:g?'imersao_acima_500':'imersao_ate_500',respostas:{kg_dia:R.kg_dia,relave:R.relave,decide:R.decide,origem:'imersao-09-01'},utm_source:'imersao',utm_medium:'obrigado',utm_campaign:'imersao-09-01',pagina:'imersao-09-01-obrigado'};
    try{ fetch(SB,{method:'POST',headers:{'apikey':KEY,'Authorization':'Bearer '+KEY,'Content-Type':'application/json','Prefer':'return=minimal'},body:JSON.stringify(dados),keepalive:true}).catch(function(){}); }catch(x){}
  }
  function fim(nome){
    limpa(); var g=GRANDE.indexOf(R.kg_dia)>=0, p=nome.split(' ')[0]; p=p.charAt(0).toUpperCase()+p.slice(1);
    var a=el('a','go'); a.target='_blank'; a.rel='noopener noreferrer';
    if(g){
      box.appendChild(el('p','k','Diagnóstico grátis')); box.appendChild(el('h2','',p+', você pode conversar com o Ivan antes da aula'));
      box.appendChild(el('p','','É um diagnóstico curto e gratuito, só sobre a sua lavanderia, pelo Google Meet. Escolha um horário até sexta, 08/01.'+(R.decide==='Outra pessoa decide'?' Se puder, leve também quem decide.':'')));
      var u=new URL(CAL); u.searchParams.set('name',nome); u.searchParams.set('utm_source','imersao'); u.searchParams.set('utm_medium','obrigado'); u.searchParams.set('utm_campaign','imersao-09-01');
      a.href=u.toString(); a.textContent='Escolher meu horário'; box.appendChild(a);
      box.appendChild(el('p','sm','A agenda reserva até 1 hora. Tenha em mãos os produtos que você usa e fotos de 3 a 5 peças com problema.'));
    } else {
      box.appendChild(el('p','k','Reunião individual')); box.appendChild(el('h2','',p+', quer falar só com o Ivan sobre a sua lavanderia?'));
      box.appendChild(el('p','','Quem está na imersão pode acrescentar uma reunião individual por R$ 29,90. A equipe combina o horário com você pelo WhatsApp.'));
      a.href=PAGA; a.textContent='Quero a reunião individual'; box.appendChild(a);
      box.appendChild(el('p','sm','Já incluiu a reunião no pagamento do ingresso? Então não precisa comprar de novo.'));
    }
    box.scrollIntoView({block:'center'});
  }
  function monta(){
    var alvo=document.querySelector('a[href*="ficha-contagem-relave"]'); if(!alvo||document.querySelector('.ri')) return !!alvo;
    var s=el('style'); s.textContent=css; document.head.appendChild(s);
    box=el('section','ri'); box.setAttribute('aria-label','Perguntas antes da aula e reunião individual'); alvo.insertAdjacentElement('afterend',box); pergunta(0); return true;
  }
  var t=0, iv=setInterval(function(){ if(monta()||++t>100) clearInterval(iv); },100);
})();
