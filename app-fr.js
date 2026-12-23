'use strict';
const $ = (s) => document.querySelector(s);
const scenarios = {
  "coach": {
    "business": "Exemple : votre activité de coaching",
    "name": "Alex Laurent",
    "initials": "AL",
    "source": "Vous a écrit sur Instagram",
    "interest": "Aide pour développer sa musculature",
    "steps": [
      {
        "messages": [
          [
            "inbound",
            "Bonjour, j'ai vu votre publication sur le coaching. Comment ça fonctionne?"
          ],
          [
            "outbound",
            "Bonjour! Je suis l'assistant automatisé du studio. Quel est le principal objectif pour lequel vous souhaitez de l'aide?"
          ]
        ],
        "stage": "Nouveau message reçu",
        "action": "Demander le besoin d'Alex",
        "button": "Voir la prochaine question",
        "benefit": "Alex reçoit une réponse sans attendre que le propriétaire consulte les messages. Le propriétaire voit déjà la nouvelle demande à suivre."
      },
      {
        "messages": [
          [
            "inbound",
            "Développer ma musculature et être plus régulier. Je m'entraîne depuis environ un an."
          ],
          [
            "outbound",
            "D'accord. Cherchez-vous un plan personnalisé et un accompagnement continu?"
          ]
        ],
        "stage": "Précision du besoin d'Alex",
        "action": "Vérifier si le coaching convient",
        "button": "Voir quand un appel est proposé",
        "benefit": "L'assistant recueille les détails utiles. Le coach voit l'objectif sans relire toute la conversation ni la copier dans un tableur."
      },
      {
        "messages": [
          [
            "inbound",
            "Oui, j'aimerais de l'aide pour établir une bonne routine."
          ],
          [
            "outbound",
            "Une conversation avec le coach pourrait être utile. Voulez-vous le lien pour réserver un appel de présentation?"
          ]
        ],
        "stage": "Intéressé par le coaching",
        "action": "Proposer un appel avec le coach",
        "button": "Voir le lien de réservation proposé",
        "benefit": "Alex a manifesté son intérêt. L'assistant propose une conversation avec le coach pour donner une suite à la demande."
      },
      {
        "messages": [
          [
            "inbound",
            "Oui, envoyez-le-moi."
          ],
          [
            "outbound",
            "Voici le lien du coach : [Choisir une heure]. Le coach connaîtra votre objectif avant l'appel."
          ]
        ],
        "stage": "Lien de réservation proposé",
        "action": "Attendre la réservation d'Alex",
        "button": "Recommencer l'exemple",
        "benefit": "Le lien a été proposé, mais Alex n'a pas encore réservé. Le propriétaire voit qui a encore besoin d'un suivi. Seul un rendez-vous confirmé compte comme réservation."
      }
    ]
  },
  "service": {
    "business": "Exemple : votre entreprise de services",
    "name": "Morgan Reed",
    "initials": "MR",
    "source": "A envoyé une demande par le site",
    "interest": "Aide pour améliorer un processus existant",
    "steps": [
      {
        "messages": [
          [
            "inbound",
            "Bonjour, votre service m'intéresse. Quelqu'un peut-il m'aider?"
          ],
          [
            "outbound",
            "Bonjour! Je suis l'assistant automatisé. Que souhaitez-vous réaliser?"
          ]
        ],
        "stage": "Nouveau message reçu",
        "action": "Demander le besoin de Morgan",
        "button": "Voir la prochaine question",
        "benefit": "Morgan reçoit une première réponse pertinente. Le propriétaire voit la nouvelle demande au même endroit plutôt que de se fier à sa mémoire."
      },
      {
        "messages": [
          [
            "inbound",
            "Nous avons besoin d'aide pour un projet le mois prochain."
          ],
          [
            "outbound",
            "Merci. S'agit-il d'un nouveau projet ou d'une amélioration à un processus existant?"
          ]
        ],
        "stage": "Précision du projet",
        "action": "Recueillir les détails importants",
        "button": "Voir quand un appel est proposé",
        "benefit": "L'assistant pose une question utile avant l'intervention d'une personne. Votre équipe reçoit du contexte plutôt qu'un simple nom et un numéro."
      },
      {
        "messages": [
          [
            "inbound",
            "Une amélioration. Nous avons déjà un processus, mais il prend trop de temps."
          ],
          [
            "outbound",
            "Une conversation avec l'équipe aiderait à préciser votre besoin. Souhaitez-vous un lien de réservation?"
          ]
        ],
        "stage": "Souhaite parler à l'équipe",
        "action": "Proposer un appel",
        "button": "Voir le lien de réservation proposé",
        "benefit": "La demande est prête pour une vraie conversation. Morgan dispose d'un moyen clair de parler à l'équipe."
      },
      {
        "messages": [
          [
            "inbound",
            "Avec plaisir."
          ],
          [
            "outbound",
            "Voici le lien de l'équipe : [Choisir une heure]. Un résumé de votre projet sera enregistré pour elle."
          ]
        ],
        "stage": "Lien de réservation proposé",
        "action": "Attendre la réservation de Morgan",
        "button": "Recommencer l'exemple",
        "benefit": "Le propriétaire voit la demande et la prochaine étape. L'envoi du lien est suivi séparément de la confirmation réelle d'un rendez-vous."
      }
    ]
  }
};
let scenario = 'service'; let step = -1;
function setScenario(key) {
  scenario = key; step = -1;
  const data = scenarios[key];
  document.querySelectorAll('[data-scenario]').forEach(btn => {const active=btn.dataset.scenario===key;btn.setAttribute('aria-selected',String(active));btn.tabIndex=active?0:-1});
  $('#demo-panel').setAttribute('aria-labelledby','tab-'+key);
  $('#demo-business').textContent = data.business; $('#lead-name').textContent=data.name; $('#lead-initials').textContent=data.initials; $('#lead-source').textContent=data.source;
  $('#messages').replaceChildren(); const p=document.createElement('p');p.className='demo-start';p.textContent="Une personne s'informe sur votre service. Cliquez ci-dessous pour voir la réponse et le suivi visible par votre équipe.";$('#messages').append(p);
  $('#lead-stage').textContent="Aucun message pour le moment";$('#lead-interest').textContent="Pas encore précisé";$('#lead-action').textContent="Voir le premier message";$('#next-step').textContent="Afficher le premier message";$('#next-step').disabled=false;
  document.querySelectorAll('.demo-progress span').forEach(s=>s.classList.remove('active'));
  $('#demo-explanation').textContent="Cet exemple montre comment une demande reçoit une réponse et est enregistrée pour que votre équipe connaisse la prochaine étape.";
}
function advance() {
  if(step===3){setScenario(scenario);return}
  step++; const data=scenarios[scenario], current=data.steps[step];
  $('#messages').replaceChildren();
  current.messages.forEach(([direction,content])=>{const div=document.createElement('div');div.className='message '+direction;const label=document.createElement('small');label.textContent=direction==='inbound'?data.name.toUpperCase():"ASSISTANT AUTOMATISÉ";div.append(label,document.createTextNode(content));$('#messages').append(div)});
  $('#lead-stage').textContent=current.stage;$('#lead-interest').textContent=step>0?data.interest:"Pas encore précisé";$('#lead-action').textContent=current.action;
  document.querySelectorAll('.demo-progress span').forEach((s,i)=>s.classList.toggle('active',i<=step));
  $('#next-step').textContent=current.button;
  $('#demo-explanation').textContent=current.benefit;
}
document.querySelectorAll('[data-scenario]').forEach(btn=>{btn.addEventListener('click',()=>setScenario(btn.dataset.scenario));btn.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();const key=scenario==='coach'?'service':'coach';setScenario(key);$('#tab-'+key).focus()}})});
$('#next-step').addEventListener('click',advance);$('#replay').addEventListener('click',()=>setScenario(scenario));setScenario('service');
const money = new Intl.NumberFormat("fr-CA",{style:'currency',currency:'CAD',maximumFractionDigits:0});
function modelScenario(callsInput,clientsInput,profitInput){
 const calls=Math.min(30,Math.max(0,Math.floor(Number(callsInput)||0)));
 const clients=Math.min(calls,Math.max(0,Math.floor(Number(clientsInput)||0)));
 const profit=Math.min(1000000,Math.max(0,Math.round(Number(profitInput)||0)));
 return {calls,clients,profit,total:clients*profit};
}
function calculate(){
 const model=modelScenario($('#extra-calls').value,$('#new-clients').value,$('#profit').value);
 $('#extra-calls').value=model.calls;
 $('#new-clients').max=model.calls;
 $('#new-clients').value=model.clients;
 $('#extra-calls-value').textContent=model.calls+' '+(model.calls===1?"appel":"appels");
 $('#new-clients-value').textContent=model.clients+' '+(model.clients===1?'client':'clients');
 $('#calc-result').textContent=money.format(model.total);
 $('#calc-example').textContent=model.clients+' '+(model.clients===1?'nouveau client':'nouveaux clients')+' × '+money.format(model.profit)+' de profit chacun = '+money.format(model.total)+'.';
}
['extra-calls','new-clients','profit'].forEach(id=>$('#'+id).addEventListener('input',calculate));
$('#profit').addEventListener('change',()=>{$('#profit').value=modelScenario($('#extra-calls').value,$('#new-clients').value,$('#profit').value).profit;calculate()});
calculate();
const dialog=$('#brief-dialog');let inquiryOpener=null;
document.querySelectorAll('[data-brief]').forEach(button=>button.addEventListener('click',()=>{inquiryOpener=button;dialog.showModal();$('#brief-title').focus()}));
function resetInquiry(){const form=$('#brief-form');form.reset();form.hidden=false;$('#brief-ready').hidden=true;$('#brief-preview').value='';$('#copy-status').textContent=''}
resetInquiry();dialog.addEventListener('close',()=>{resetInquiry();if(inquiryOpener)inquiryOpener.focus()});
document.querySelectorAll('dialog').forEach(d=>{d.querySelector('.close-dialog').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d){const rect=d.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)d.close()}})});

$('#brief-form').addEventListener('submit',e=>{
 e.preventDefault();const form=e.currentTarget;if(!form.reportValidity())return;
 const data=new FormData(form);if(data.get('consent')!=='request-only')return;
 const consent="J'autorise ZVDE Systems à utiliser les renseignements que je choisis d'envoyer pour évaluer cette demande et y répondre, comme indiqué dans la politique de confidentialité. Cette autorisation ne couvre pas les communications promotionnelles.";
 const lines=["ZVDE Systems - Demande de plan gratuit",'', "Nom ou entreprise (facultatif) : "+(data.get('name')||"Non indiqué"),"Courriel de réponse : "+data.get('email'),'',"Mon besoin :",data.get('problem'),'',"Autorisation limitée à cette demande : "+consent,"Version de la politique : 2026-12-22","Date générée par l'appareil : "+new Date().toISOString()];
 const text=lines.join('\n');$('#brief-preview').value=text;form.hidden=true;$('#brief-ready').hidden=false;
 $('#brief-ready .ready-title').focus();window.location.href='mailto:brandon.limas26@gmail.com?subject='+encodeURIComponent("Demande de plan gratuit")+'&body='+encodeURIComponent(text);
});
$('#edit-brief').addEventListener('click',()=>{$('#brief-ready').hidden=true;$('#brief-form').hidden=false;$('#brief-preview').value='';$('#copy-status').textContent='';$('#inquiry-message').focus()});
$('#copy-brief').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('#brief-preview').value);$('#copy-status').textContent="Texte copié. Collez-le dans un courriel à brandon.limas26@gmail.com."}catch(e){$('#brief-preview').focus();$('#brief-preview').select();$('#copy-status').textContent="Sélectionnez le texte ci-dessus et utilisez la commande de copie de votre appareil."}});
$('.menu-toggle').addEventListener('click',()=>{const open=$('.header').classList.toggle('menu-open');$('.menu-toggle').setAttribute('aria-expanded',String(open));$('.menu-toggle').setAttribute('aria-label',open?"Fermer le menu de navigation":"Ouvrir le menu de navigation");$('.menu-toggle').textContent=open?"Fermer":"Menu"});
document.querySelectorAll('.header nav a').forEach(a=>a.addEventListener('click',()=>{$('.header').classList.remove('menu-open');$('.menu-toggle').setAttribute('aria-expanded','false');$('.menu-toggle').setAttribute('aria-label',"Ouvrir le menu de navigation");$('.menu-toggle').textContent="Menu"}));
$('#year').textContent=new Date().getFullYear();

document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.header').classList.contains('menu-open')){$('.header').classList.remove('menu-open');$('.menu-toggle').setAttribute('aria-expanded','false');$('.menu-toggle').setAttribute('aria-label',"Ouvrir le menu de navigation");$('.menu-toggle').textContent="Menu";$('.menu-toggle').focus()}});
