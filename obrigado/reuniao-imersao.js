/* Imersão 09/01: seis perguntas com presente no final e acesso à reunião individual.
   Roda em duas páginas: /obrigado/ (depois da compra) e /presente/ (link da descrição do grupo).
   Tipo, público, quilos, máquinas e relave usam o mesmo texto e os mesmos valores do quiz /mentoria/, para comparar.
   Presente: o custo do relave aparece na hora. Quando a apostila existir, basta preencher APOSTILA com o endereço do PDF.
   ?teste=1 mostra o caminho todo sem gravar resposta. */
(function(){
  var APOSTILA='';
  var qs=new URLSearchParams(location.search), GRUPO=!!window.spPresente;
  /* o endereço com 14-12 é o que a Greenn usa; às vezes a troca para 09-01 não acontece a tempo */
  if(!GRUPO&&['imersao-09-01','imersao-14-12'].indexOf(qs.get('p'))<0) return;
  var TESTE=qs.get('teste')==='1';
  if(qs.get('ver')==='apostila'&&TESTE) APOSTILA='#apostila';
  var FIM=Date.now()>Date.parse('2027-01-09T14:00:00-03:00');
  if(FIM&&!GRUPO) return;
  var SB='https://hxnkkzvalxbcdjqxwrqt.supabase.co/rest/v1/quiz_leads', KEY='sb_publishable_msyT-c2J0qNjkzo1iUUbUQ_9bCChaA4';
  var CAL='https://calendly.com/spumaacademy/reuniao-de-alinhamento', PAGA='https://payfast.greenn.com.br/171786/offer/qBbeIv', FICHA='/obrigado/ficha-contagem-relave.pdf';
  var P=[
    {k:'tipo_lav',t:'Que tipo de lavanderia é a sua?',o:[['Industrial','Industrial: grande volume para várias empresas, uniformes, restaurantes'],['Hoteleira','Hoteleira: enxoval de hotel, pousada, motel ou Airbnb'],['Hospitalar','Hospitalar: hospital, clínica ou casa de repouso'],['Self-service','Self-service: o cliente lava e seca sozinho'],['Doméstica','Doméstica ou de bairro: roupa de casa, por peça ou por quilo'],['Ainda não tenho','Ainda não tenho lavanderia']]},
    {k:'atende',t:'Que público vocês atendem?',s:'Marque todas as que se aplicam.',m:1,o:[['Hotéis e pousadas'],['Airbnb e temporada','Airbnb e casas de temporada'],['Motéis'],['Hospitais e clínicas'],['Empresas e restaurantes','Empresas, restaurantes e uniformes'],['Pessoa física','Pessoa física: roupa de casa'],['Só a própria operação','Só a nossa própria operação (hotel, hospital ou clínica)',1]]},
    {k:'kg_dia',t:'Quantos quilos vocês lavam por dia?',o:[['Até 500 kg'],['500 a 1.500 kg','De 500 a 1.500 kg'],['1.500 a 2.500 kg','De 1.500 a 2.500 kg'],['2.500 a 4.000 kg','De 2.500 a 4.000 kg'],['Mais de 4.000 kg'],['Não sei','Não sei dizer']]},
    {k:'maquinas',t:'Quantas máquinas industriais vocês têm?',o:[['Nenhuma','Nenhuma, uso máquina doméstica'],['1','1 máquina industrial'],['2 ou 3'],['4 ou mais']]},
    {k:'relave',t:'Quanto da roupa volta para relavar hoje?',s:'Relave é toda peça que volta para a máquina porque não saiu limpa.',o:[['Até 5%'],['5 a 10%','Entre 5% e 10%'],['10 a 20%','Entre 10% e 20%'],['Mais de 20%'],['Não sei','Não sei dizer']]},
    {k:'decide',t:'Quem decide as mudanças na lavanderia?',o:[['Eu decido'],['Decido com um sócio'],['Outra pessoa decide']]}
  ];
  /* mesma conta do quiz: quilos por dia x relave x R$ 2 por quilo x 26 dias */
  var KG={'Até 500 kg':300,'500 a 1.500 kg':1000,'1.500 a 2.500 kg':2000,'2.500 a 4.000 kg':3200,'Mais de 4.000 kg':5000};
  var RL={'Até 5%':.04,'5 a 10%':.08,'10 a 20%':.15,'Mais de 20%':.25};
  var GRANDE=['500 a 1.500 kg','1.500 a 2.500 kg','2.500 a 4.000 kg','Mais de 4.000 kg'], GUARDA='sp_imersao0901', R={}, box;
  var css='.ri{margin-top:8px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);border-radius:16px;padding:22px 18px;text-align:center;color:#fff;font-family:Manrope,system-ui,sans-serif;scroll-margin-top:12px}'
   +'.ri h2{font-size:21px;line-height:1.25;font-weight:800;margin:8px 0 6px;text-wrap:balance}.ri h2.pr{font-size:24px}.ri p{font-size:15.5px;line-height:1.5;color:#d9d2ea;margin:0 0 12px}.ri .k{font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#ff8a4c;margin:0}'
   +'.ri .bar{height:6px;border-radius:6px;background:rgba(255,255,255,.16);overflow:hidden;margin:0 0 14px}.ri .bar i{display:block;height:100%;border-radius:6px;background:linear-gradient(90deg,#ff3d8b,#ff8a4c)}.ri hr{border:0;border-top:1px solid rgba(255,255,255,.16);margin:18px 0}'
   +'.ri .op{display:block;width:100%;box-sizing:border-box;min-height:50px;margin:8px 0;padding:12px 16px;border-radius:12px;border:1px solid rgba(255,255,255,.28);background:rgba(255,255,255,.07);color:#fff;font:700 16px/1.35 Manrope,system-ui,sans-serif;text-align:left;white-space:normal;cursor:pointer}.ri .op:hover,.ri .op:focus-visible,.ri .op.sel{border-color:#ff8a4c;background:rgba(255,138,76,.16);outline:none}.ri .op.sel::after{content:"✓";float:right;color:#ff8a4c}'
   +'.ri label{display:block;text-align:left;font-size:14px;font-weight:700;margin:10px 0 4px}.ri input{width:100%;box-sizing:border-box;min-height:50px;border-radius:12px;border:1px solid rgba(255,255,255,.3);background:#fff;color:#1b0a3d;font:600 16px Manrope,system-ui,sans-serif;padding:10px 14px}'
   +'.ri .go{display:flex;align-items:center;justify-content:center;width:100%;box-sizing:border-box;min-height:54px;margin:16px 0 0;padding:14px 18px;border:0;border-radius:999px;background:#25d366;color:#06331a;font:800 17px/1.25 Manrope,system-ui,sans-serif;text-decoration:none;cursor:pointer}.ri .go[disabled]{opacity:.45;cursor:default}.ri .go.b{background:#fff;color:#1b0a3d}.ri .sm{font-size:13.5px;margin:10px 0 0;color:#bdb3d6}.ri .er{color:#ffb4a2;font-weight:700;min-height:1em;margin:8px 0 0}.ri a.pv{color:#d9d2ea}.ri .vt{background:none;border:0;color:#bdb3d6;font:700 14px Manrope,system-ui,sans-serif;text-decoration:underline;padding:12px;margin-top:4px;cursor:pointer}'
   +'.ri p.fx{margin:16px 0 0}.ri .val{font-size:40px;line-height:1.1;font-weight:800;color:#fff;margin:10px 0 2px}.ri .val small{display:block;font-size:14.5px;font-weight:700;color:#d9d2ea;margin-top:4px}';
  function el(t,c,x){ var e=document.createElement(t); if(c) e.className=c; if(x) e.textContent=x; return e; }
  function brl(v){ return 'R$ '+Math.round(v).toLocaleString('pt-BR'); }
  function conta(ev){ if(window.spConta) spConta(ev); }
  function link(cls,txt,href){ var a=el('a',cls,txt); a.href=href; a.target='_blank'; a.rel='noopener noreferrer'; return a; }
  function limpa(){ box.textContent=''; if(TESTE) box.appendChild(el('p','sm','Página em modo de teste: a resposta não é gravada.')); }
  function barra(n){ var b=el('div','bar'), i=el('i'); i.style.width=Math.round(n/P.length*100)+'%'; b.appendChild(i); box.appendChild(b); }
  function promessa(){
    box.appendChild(el('p','k','Presente para quem está na imersão'));
    box.appendChild(el('h2','pr',APOSTILA?'Ganhe a apostila completa de lavanderia industrial':'Veja quanto o relave custa por mês na sua lavanderia'));
    box.appendChild(el('p','',APOSTILA?'Responda 6 perguntas rápidas e baixe no final. Junto, você vê quanto o relave custa por mês na sua lavanderia.':'Responda 6 perguntas rápidas e o valor aparece no final, com os seus números.'));
    box.appendChild(el('hr'));
  }
  function pergunta(i,foco){
    limpa(); var q=P[i];
    if(i===0) promessa(); else barra(i);
    box.appendChild(el('p','k','Pergunta '+(i+1)+' de '+P.length));
    var h=el('h2','',q.t); h.tabIndex=-1; h.style.outline='none'; box.appendChild(h);
    if(q.s) box.appendChild(el('p','',q.s));
    function segue(v){ R[q.k]=v; conta('perguntas_'+(i+1)); if(q.k==='tipo_lav'&&v==='Ainda não tenho'){ R={tipo_lav:v}; contato(); return; } i<P.length-1?pergunta(i+1,1):contato(); }
    var bs=[], bt;
    q.o.forEach(function(o){ var b=el('button','op',o[1]||o[0]); b.type='button'; bs.push(b);
      if(q.m){ b.setAttribute('aria-pressed','false'); b.addEventListener('click',function(){
        var on=!b.classList.contains('sel');
        if(on) bs.forEach(function(x,j){ if(x!==b&&(o[2]||q.o[j][2])){ x.classList.remove('sel'); x.setAttribute('aria-pressed','false'); } });
        b.classList.toggle('sel',on); b.setAttribute('aria-pressed',on?'true':'false');
        bt.disabled=!bs.some(function(x){return x.classList.contains('sel');}); }); }
      else b.addEventListener('click',function(){ segue(o[0]); });
      box.appendChild(b); });
    if(q.m){ bt=el('button','go','Continuar'); bt.type='button'; bt.disabled=true; box.appendChild(bt);
      bt.addEventListener('click',function(){ segue(q.o.filter(function(o,j){return bs[j].classList.contains('sel');}).map(function(o){return o[0];}).join(', ')); }); }
    if(i>0){ var v=el('button','vt','Voltar'); v.type='button'; v.addEventListener('click',function(){ pergunta(i-1,1); }); box.appendChild(v); }
    if(foco) mostra(h);
  }
  function mostra(h){ box.scrollIntoView({block:'start'}); if(h) h.focus({preventScroll:true}); }
  function contato(){
    limpa(); barra(P.length); var f=el('form'); f.noValidate=true;
    f.appendChild(el('p','k','Último passo')); f.appendChild(el('h2','',APOSTILA?'Para quem é a apostila?':'Falta só dizer quem é você'));
    function campo(id,rot,tipo,ac,ph){ var l=el('label','',rot); l.htmlFor=id; var n=el('input'); n.id=id; n.type=tipo; n.autocomplete=ac; n.placeholder=ph; n.maxLength=id==='riN'?100:20; f.appendChild(l); f.appendChild(n); return n; }
    var n=campo('riN','Seu nome','text','name','Nome'), w=campo('riW','Seu WhatsApp com DDD','tel','tel','(11) 99999-9999');
    var er=el('p','er'); er.setAttribute('role','alert'); f.appendChild(er);
    var b=el('button','go','Ver meu presente'); b.type='submit'; f.appendChild(b);
    var pv=el('p','sm','Usamos seus dados para preparar a aula e falar com você. '), a=el('a','pv','Privacidade'); a.href='/privacidade.html'; a.target='_blank'; pv.appendChild(a); f.appendChild(pv);
    f.addEventListener('submit',function(e){ e.preventDefault();
      var nome=n.value.trim(), d=w.value.replace(/\D/g,'');
      if(nome.length<2){ er.textContent='Escreva seu nome.'; n.focus(); return; }
      if(d.length<10||d.length>13){ er.textContent='Confira o WhatsApp com DDD, por exemplo (11) 99999-9999.'; w.focus(); return; }
      b.disabled=true; grava(nome,d.length<=11?'55'+d:d); conta('perguntas_fim');
      if(!TESTE) try{ localStorage.setItem(GUARDA,JSON.stringify({nome:nome,R:R})); }catch(x){}
      fim(nome,1);
    });
    box.appendChild(f); mostra(); n.focus({preventScroll:true});
  }
  /* reunião grátis: mais de 500 kg por dia, lavanderia com máquina industrial; fora self-service e doméstica, como no quiz */
  function grande(){ return GRANDE.indexOf(R.kg_dia)>=0&&R.maquinas!=='Nenhuma'&&['Self-service','Doméstica','Ainda não tenho'].indexOf(R.tipo_lav)<0; }
  function perda(){ return KG[R.kg_dia]?KG[R.kg_dia]*(RL[R.relave]||.10)*2*26:0; }
  function grava(nome,ph){
    if(TESTE) return;
    var g=grande(), resp={}; Object.keys(R).forEach(function(k){ resp[k]=R[k]; }); resp.prejuizo_mes=Math.round(perda()); resp.origem='imersao-09-01'; resp.veio_de=GRUPO?'grupo':'obrigado'; resp.presente=APOSTILA?'apostila':'custo do relave';
    var dados={nome:nome,whatsapp:ph,segmento:'Comprador da imersão 09/01',tipo_lavanderia:R.tipo_lav,maquinas:R.maquinas||null,cargo:R.decide||null,porte:R.kg_dia||null,qualificado:g,nivel:g?'imersao_acima_500':GRANDE.indexOf(R.kg_dia)>=0?'imersao_outro_perfil':'imersao_ate_500',respostas:resp,utm_source:'imersao',utm_medium:GRUPO?'grupo':'obrigado',utm_campaign:'imersao-09-01',pagina:GRUPO?'imersao-09-01-grupo':'imersao-09-01-obrigado'};
    try{ fetch(SB,{method:'POST',headers:{'apikey':KEY,'Authorization':'Bearer '+KEY,'Content-Type':'application/json','Prefer':'return=minimal'},body:JSON.stringify(dados),keepalive:true}).catch(function(){}); }catch(x){}
  }
  function fim(nome,foco){
    limpa(); var g=grande(), p=nome.split(' ')[0], v=perda(), semRelave=!RL[R.relave]; p=p.charAt(0).toUpperCase()+p.slice(1);
    box.appendChild(el('p','k','O seu presente'));
    if(APOSTILA){ box.appendChild(el('h2','',p+', a sua apostila está aqui')); var ap=link('go','Baixar a apostila completa',APOSTILA); ap.addEventListener('click',function(){ conta('apostila'); }); box.appendChild(ap); if(R.tipo_lav!=='Ainda não tenho') box.appendChild(el('hr')); }
    if(R.tipo_lav==='Ainda não tenho'){ if(!APOSTILA){ box.appendChild(el('h2','',p+', comece com o relave na conta')); box.appendChild(el('p','','Uma lavanderia que lava 1.000 kg por dia e relava 10% perde uns R$ 5.200 por mês. Na aula você vê como montar o processo para não começar com esse custo.')); } }
    else if(v){
      box.appendChild(el('h2','',(APOSTILA?'E o':p+', o')+' relave custa perto de'));
      var d=el('p','val',brl(v)); d.appendChild(el('small','','por mês, ou '+brl(v*12)+' por ano')); box.appendChild(d);
      box.appendChild(el('p','sm','Estimativa com '+KG[R.kg_dia].toLocaleString('pt-BR')+' kg por dia, '+(semRelave?'10% de relave, porque você ainda não tem o seu número,':Math.round(RL[R.relave]*100)+'% de relave,')+' 26 dias por mês e R$ 2 por quilo lavado outra vez.'));
    } else {
      box.appendChild(el('h2','',APOSTILA?'E cada 100 kg de relave por dia custam':p+', cada 100 kg de relave por dia custam'));
      var c=el('p','val',brl(5200)); c.appendChild(el('small','','por mês, com 26 dias e R$ 2 por quilo lavado outra vez')); box.appendChild(c);
    }
    if(R.tipo_lav!=='Ainda não tenho'){ box.appendChild(el('p','fx','Para trocar a estimativa pelo número real, conte o relave por 2 dias com a ficha e traga para a aula.')); box.appendChild(link('go b','Baixar a Ficha de Contagem de Relave',FICHA)); }
    box.appendChild(el('hr'));
    if(g){
      box.appendChild(el('p','k','Diagnóstico grátis')); box.appendChild(el('h2','','Você pode conversar com o Ivan antes da aula'));
      box.appendChild(el('p','','É um diagnóstico curto e gratuito, só sobre a sua lavanderia, pelo Google Meet. Escolha um horário até sexta, 08/01.'+(R.decide==='Outra pessoa decide'?' Se puder, leve também quem decide.':'')));
      var u=new URL(CAL); u.searchParams.set('name',nome); u.searchParams.set('utm_source','imersao'); u.searchParams.set('utm_medium',GRUPO?'grupo':'obrigado'); u.searchParams.set('utm_campaign','imersao-09-01');
      box.appendChild(link('go','Escolher meu horário',u.toString()));
      box.appendChild(el('p','sm','A agenda reserva até 1 hora. Tenha em mãos os produtos que você usa e fotos de 3 a 5 peças com problema.'));
    } else {
      box.appendChild(el('p','k','Reunião individual')); box.appendChild(el('h2','','Quer falar só com o Ivan sobre a sua lavanderia?'));
      box.appendChild(el('p','','Quem está na imersão pode acrescentar uma reunião individual por R$ 29,90. A equipe combina o horário com você pelo WhatsApp.'));
      box.appendChild(link('go','Quero a reunião individual',PAGA));
      box.appendChild(el('p','sm','Já incluiu a reunião no pagamento do ingresso? Então não precisa comprar de novo.'));
    }
    if(foco) mostra();
  }
  function encerrado(){ box.appendChild(el('h2','','As perguntas da imersão de 09/01 terminaram')); box.appendChild(el('p','','Se precisar de ajuda, fale com a Bia no WhatsApp da Spuma Academy.')); box.appendChild(link('go','Falar com a Bia','https://wa.me/5571991807051')); }
  function monta(){
    if(document.querySelector('.ri')) return true;
    /* no obrigado, o quadro fica logo abaixo do botão do grupo: mais embaixo, quase ninguém chegava até ele */
    var alvo=GRUPO?document.getElementById('presente'):document.querySelector('a[href*="chat.whatsapp.com"]'); if(!alvo) return false;
    var s=el('style'); s.textContent=css; document.head.appendChild(s);
    box=el('section','ri'); box.setAttribute('aria-label','Presente da imersão: 6 perguntas'); GRUPO?alvo.appendChild(box):alvo.insertAdjacentElement('afterend',box);
    if(FIM){ encerrado(); return true; }
    var g; try{ g=!TESTE&&JSON.parse(localStorage.getItem(GUARDA)); }catch(x){}
    if(g&&g.nome&&g.R&&g.R.tipo_lav){ R=g.R; fim(g.nome); } else pergunta(0);
    return true;
  }
  var t=0; if(!monta()) var iv=setInterval(function(){ if(monta()||++t>100) clearInterval(iv); },100);
})();
