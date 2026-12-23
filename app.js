'use strict';
const $ = (s) => document.querySelector(s);
const scenarios = {
  "coach": {
    "business": "Example: your coaching business",
    "name": "Alex Laurent",
    "initials": "AL",
    "source": "Messaged you on Instagram",
    "interest": "Help building muscle",
    "steps": [
      {
        "messages": [
          [
            "inbound",
            "Hey, I saw your coaching post. How does it work?"
          ],
          [
            "outbound",
            "Hey! I'm the studio's automated assistant. What's the main goal you'd like help with?"
          ]
        ],
        "stage": "New message received",
        "action": "Ask what Alex needs",
        "button": "See the next question",
        "benefit": "Alex gets an answer without waiting for the owner to check the inbox. The owner can already see a new person to follow up with."
      },
      {
        "messages": [
          [
            "inbound",
            "Build muscle and be more consistent. I've been training for about a year."
          ],
          [
            "outbound",
            "Got you. Are you looking for a personalized plan and ongoing support?"
          ]
        ],
        "stage": "Learning what Alex needs",
        "action": "Check whether coaching fits",
        "button": "See when a call is offered",
        "benefit": "The assistant collects useful details. The coach can see the goal without rereading the whole conversation or copying it into a spreadsheet."
      },
      {
        "messages": [
          [
            "inbound",
            "Yes, I'd like help getting a proper routine."
          ],
          [
            "outbound",
            "Sounds like it's worth a conversation with the coach. Want the link to book an introductory call?"
          ]
        ],
        "stage": "Interested in coaching",
        "action": "Offer a call with the coach",
        "button": "See the booking link offered",
        "benefit": "Alex has shown interest in the service. The assistant offers a conversation with the coach instead of leaving the inquiry with no next step."
      },
      {
        "messages": [
          [
            "inbound",
            "Yes, send it over."
          ],
          [
            "outbound",
            "Here's the coach's booking link: [Choose a time]. The coach will see your goal before the call."
          ]
        ],
        "stage": "Booking link offered",
        "action": "Wait for Alex to book",
        "button": "Start the example again",
        "benefit": "The link has been offered, but Alex has not booked yet. The owner can see exactly who still needs attention. Only a confirmed appointment counts as booked."
      }
    ]
  },
  "service": {
    "business": "Example: your service business",
    "name": "Morgan Reed",
    "initials": "MR",
    "source": "Sent a website inquiry",
    "interest": "Help improving an existing setup",
    "steps": [
      {
        "messages": [
          [
            "inbound",
            "Hi, I'm interested in your service. Can someone help?"
          ],
          [
            "outbound",
            "Hi! I'm the automated assistant. What are you looking to get done?"
          ]
        ],
        "stage": "New message received",
        "action": "Ask what Morgan needs",
        "button": "See the next question",
        "benefit": "Morgan gets a relevant first response. The business owner can see the new inquiry in one place instead of relying on memory."
      },
      {
        "messages": [
          [
            "inbound",
            "We need help with a project this coming month."
          ],
          [
            "outbound",
            "Thanks. Is this a new project or an improvement to an existing setup?"
          ]
        ],
        "stage": "Learning about the project",
        "action": "Collect the key details",
        "button": "See when a call is offered",
        "benefit": "The assistant asks a useful question before a person gets involved. Your team receives context instead of an empty name and phone number."
      },
      {
        "messages": [
          [
            "inbound",
            "An improvement. We've got something in place but it's taking too much time."
          ],
          [
            "outbound",
            "A conversation with the team would help us understand what you need. Would you like a booking link?"
          ]
        ],
        "stage": "Interested in speaking to the team",
        "action": "Offer a call",
        "button": "See the booking link offered",
        "benefit": "The request is ready for a real conversation. Morgan gets a clear way to speak to the team."
      },
      {
        "messages": [
          [
            "inbound",
            "That would be great."
          ],
          [
            "outbound",
            "Here's the team's booking link: [Choose a time]. A summary of your project will be saved for them."
          ]
        ],
        "stage": "Booking link offered",
        "action": "Wait for Morgan to book",
        "button": "Start the example again",
        "benefit": "The owner sees the request and the next step. Sending a booking link is tracked separately from an appointment actually being booked."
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
  $('#messages').replaceChildren(); const p=document.createElement('p');p.className='demo-start';p.textContent='Someone asks about your service. Click below to see the reply and what your team can see.';$('#messages').append(p);
  $('#lead-stage').textContent='No message yet';$('#lead-interest').textContent='Not known yet';$('#lead-action').textContent='See the first message';$('#next-step').textContent='Show the first message';$('#next-step').disabled=false;
  document.querySelectorAll('.demo-progress span').forEach(s=>s.classList.remove('active'));
  $('#demo-explanation').textContent='This example shows how an inquiry is answered and saved so your team knows what to do next.';
}
function advance() {
  if(step===3){setScenario(scenario);return}
  step++; const data=scenarios[scenario], current=data.steps[step];
  $('#messages').replaceChildren();
  current.messages.forEach(([direction,content])=>{const div=document.createElement('div');div.className='message '+direction;const label=document.createElement('small');label.textContent=direction==='inbound'?data.name.toUpperCase():'AUTOMATED ASSISTANT';div.append(label,document.createTextNode(content));$('#messages').append(div)});
  $('#lead-stage').textContent=current.stage;$('#lead-interest').textContent=step>0?data.interest:'Not known yet';$('#lead-action').textContent=current.action;
  document.querySelectorAll('.demo-progress span').forEach((s,i)=>s.classList.toggle('active',i<=step));
  $('#next-step').textContent=current.button;
  $('#demo-explanation').textContent=current.benefit;
}
document.querySelectorAll('[data-scenario]').forEach(btn=>{btn.addEventListener('click',()=>setScenario(btn.dataset.scenario));btn.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();const key=scenario==='coach'?'service':'coach';setScenario(key);$('#tab-'+key).focus()}})});
$('#next-step').addEventListener('click',advance);$('#replay').addEventListener('click',()=>setScenario(scenario));setScenario('service');
const money = new Intl.NumberFormat('en-CA',{style:'currency',currency:'CAD',maximumFractionDigits:0});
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
 $('#extra-calls-value').textContent=model.calls+' '+(model.calls===1?'call':'calls');
 $('#new-clients-value').textContent=model.clients+' '+(model.clients===1?'client':'clients');
 $('#calc-result').textContent=money.format(model.total);
 $('#calc-example').textContent=model.clients+' new '+(model.clients===1?'client':'clients')+' x '+money.format(model.profit)+' profit each = '+money.format(model.total)+'.';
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
 const consent='I authorize ZVDE Systems to use the details I choose to send to assess and respond to this request, as described in the privacy policy. This does not authorize marketing.';
 const lines=['ZVDE Systems - Free booking plan request','', 'Name or business (optional): '+(data.get('name')||'Not provided'),'Reply email: '+data.get('email'),'','What I would like help with:',data.get('problem'),'','Request-only consent: '+consent,'Policy version: 2026-12-22','Device-generated date: '+new Date().toISOString()];
 const text=lines.join('\n');$('#brief-preview').value=text;form.hidden=true;$('#brief-ready').hidden=false;
 $('#brief-ready .ready-title').focus();window.location.href='mailto:brandon.limas26@gmail.com?subject='+encodeURIComponent('Free booking plan request')+'&body='+encodeURIComponent(text);
});
$('#edit-brief').addEventListener('click',()=>{$('#brief-ready').hidden=true;$('#brief-form').hidden=false;$('#brief-preview').value='';$('#copy-status').textContent='';$('#inquiry-message').focus()});
$('#copy-brief').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('#brief-preview').value);$('#copy-status').textContent='Copied. Paste this into an email to brandon.limas26@gmail.com.'}catch(e){$('#brief-preview').focus();$('#brief-preview').select();$('#copy-status').textContent='Select the text above and copy it using your device’s copy command.'}});
$('.menu-toggle').addEventListener('click',()=>{const open=$('.header').classList.toggle('menu-open');$('.menu-toggle').setAttribute('aria-expanded',String(open));$('.menu-toggle').setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');$('.menu-toggle').textContent=open?'Close':'Menu'});
document.querySelectorAll('.header nav a').forEach(a=>a.addEventListener('click',()=>{$('.header').classList.remove('menu-open');$('.menu-toggle').setAttribute('aria-expanded','false');$('.menu-toggle').setAttribute('aria-label','Open navigation menu');$('.menu-toggle').textContent='Menu'}));
$('#year').textContent=new Date().getFullYear();

document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.header').classList.contains('menu-open')){$('.header').classList.remove('menu-open');$('.menu-toggle').setAttribute('aria-expanded','false');$('.menu-toggle').setAttribute('aria-label','Open navigation menu');$('.menu-toggle').textContent='Menu';$('.menu-toggle').focus()}});
