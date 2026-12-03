import {useState} from 'react';
export default function Contact(){
 const [state,setState]=useState('idle');
 async function submit(e){
   e.preventDefault();
   const form=e.currentTarget;
   setState('sending');
   try{
     const r=await fetch((import.meta.env.VITE_CONTACT_BACKEND_URL ?? '')+'/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))});
     if(!r.ok || !(await r.json()).success) throw Error();
     form.reset(); setState('sent');
   } catch {setState('failed');}
 }
 return <footer id="contact"><div className="wrap split"><div><div className="eyebrow"><i/> Contact</div><h2>Get in touch</h2><p>I’m interested in internships and graduate roles in backend engineering, cloud and DevOps.</p><p><a href="mailto:bhallaaditi19@gmail.com">bhallaaditi19@gmail.com</a></p><a href="https://github.com/aditibh19">GitHub ↗</a>　<a href="https://www.linkedin.com/in/aditi-bhalla-279a6b291/">LinkedIn ↗</a></div>
 <form onSubmit={submit}><label>Name<input name="name" required autoComplete="name"/></label><label>Email<input name="email" type="email" required autoComplete="email"/></label><label>Message<textarea rows="3" name="message" required/></label><button className="button" disabled={state==='sending'}>{state==='sending'?'Sending…':'Send message ↗'}</button><span role="status">{state==='sent'?'Message received. Thank you.':state==='failed'?'Your message could not be sent. Please use the email link.':''}</span></form></div></footer>;
}
