import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {getFirestore,doc,getDoc} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
import {firebaseConfig} from './firebase-config.js';
export const app=initializeApp(firebaseConfig),db=getFirestore(app);
export const WD=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'],WDL=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
const H=(o,f,t)=>({open:o,from:f,to:t,bOn:false,bf:'12:00',bt:'13:00'});
export const DEFAULTS={name:'Dauanynails',wa:'5562992207270',pkg:{on:true,price:'',hand:45,foot:60},extras:[{n:'Remoção',d:15,p:''},{n:'Decoração',d:15,p:''}],minHours:3,closed:[],
 about:'Aqui é a Dauany, manicure e pedicure em Jaraguá, Goiás. Atendo com hora marcada e muito cuidado, para deixar suas unhas bonitas e saudáveis. Será um prazer te receber!',
 address:'',showAddress:false,
 services:[{n:'Manicure',d:45,p:''},{n:'Pedicure',d:60,p:''},{n:'Unha em gel',d:90,p:''}],
 hours:{0:H(false,'09:00','18:00'),1:H(true,'09:00','18:00'),2:H(true,'09:00','18:00'),3:H(true,'09:00','18:00'),4:H(true,'09:00','18:00'),5:H(true,'09:00','18:00'),6:H(true,'09:00','14:00')}};
export const tm=s=>{const[a,b]=s.split(':');return +a*60+ +b};
export const ft=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
export const dk=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
export const dur=m=>m>=60?Math.floor(m/60)+'h'+(m%60?m%60:''):m+' min';
export const cellsOf=(t,d)=>{const a=[];for(let c=Math.floor(t/30)*30;c<t+d;c+=30)a.push(c);return a};
export function h(t,a,...k){const e=document.createElement(t);for(const n in a||{}){const v=a[n];if(n.startsWith('on'))e.addEventListener(n.slice(2),v);else if(n==='class')e.className=v;else if(v===true)e.setAttribute(n,'');else if(v!==false&&v!=null)e.setAttribute(n,v)}for(const c of k.flat())if(c!=null&&c!==false)e.append(c);return e}
export async function loadConfig(){try{const s=await getDoc(doc(db,'config','site'));if(!s.exists())return structuredClone(DEFAULTS);const d={...structuredClone(DEFAULTS),...s.data()};d.pkg={...DEFAULTS.pkg,...(d.pkg||{})};for(const k in DEFAULTS.hours)d.hours[k]={...DEFAULTS.hours[k],...((d.hours&&d.hours[k])||{})};return d}catch(e){return structuredClone(DEFAULTS)}}

export const isClosed=(S,key)=>(S.closed||[]).some(r=>key>=r.from&&key<=r.to);
