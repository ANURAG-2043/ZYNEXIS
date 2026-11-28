const menu=document.querySelector('.menu-btn');
if(menu){menu.addEventListener('click',()=>document.querySelector('.mobile-nav').classList.toggle('open'))}
document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('[data-filter]').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
 const f=btn.dataset.filter;document.querySelectorAll('.product-card').forEach(c=>c.style.display=(f==='all'||c.dataset.category===f)?'':'none');
}));
document.querySelectorAll('[data-detail]').forEach(btn=>btn.addEventListener('click',()=>{
 const panel=document.getElementById('product-detail');panel.classList.add('open');
 panel.querySelector('[data-product-name]').textContent=btn.dataset.detail;
 panel.scrollIntoView({behavior:'smooth',block:'center'});
}));
document.querySelectorAll('form[data-demo-form]').forEach(form=>form.addEventListener('submit',async e=>{
 e.preventDefault();const msg=form.querySelector('.form-message');const button=form.querySelector('button[type="submit"]');const payload=Object.fromEntries(new FormData(form).entries());const formType=form.closest('#rfq')?'Request for quotation':'Product interest';const lines=[`Form: ${formType}`,...Object.entries(payload).map(([key,value])=>`${key}: ${value}`)];msg.textContent='Sending your enquiry…';msg.style.color='';button.disabled=true;try{const response=await fetch('https://formsubmit.co/ajax/zynexis.technology@gmail.com',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({_subject:`${formType} — ${payload.name||'Website visitor'}`,_template:'table',_captcha:'true',_honey:'',message:lines.join('\n'),...payload})});const result=await response.json().catch(()=>({}));if(!response.ok||result.success!==true)throw new Error('The email service could not accept your enquiry. Please email zynexis.technology@gmail.com directly.');msg.textContent='Thank you. Your enquiry has been sent to our team.';msg.style.color='#26734d';form.reset()}catch(error){msg.textContent=error.message==='Failed to fetch'?'Could not connect to the email service. Please email zynexis.technology@gmail.com directly.':error.message;msg.style.color='#a33'}finally{button.disabled=false}}));

const currentFile=(location.pathname.split('/').pop()||'index.html');
document.querySelectorAll('.navlinks a').forEach(link=>{
 if(link.getAttribute('href')===currentFile) link.classList.add('active');
});
