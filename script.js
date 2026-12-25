const $=id=>document.getElementById(id);
const replies=['Are you sure? 🥺','Really really sure?','Please? It is a sweet one!'];let n=0;
$('no').onclick=()=>{$('ask').textContent=replies[n++%3];$('yes').style.transform='scale('+Math.min(1+n*.15,1.6)+')'};
$('yes').onclick=()=>{document.body.className='open';for(let i=0;i<30;i++){const c=document.createElement('span');c.className='fall';c.textContent='🍒';c.style.left=Math.random()*92+'vw';c.style.animationDelay=Math.random()*1.5+'s';c.onanimationend=()=>c.remove();document.body.appendChild(c)}};
$('save').onclick=()=>{
const copy=document.documentElement.cloneNode(true);
copy.querySelector('body').className='';
copy.querySelectorAll('.fall').forEach(e=>e.remove());
copy.querySelector('#ask').textContent='Do you want to see my message?';
copy.querySelector('#yes').removeAttribute('style');
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['<!DOCTYPE html>'+copy.outerHTML],{type:'text/html'}));a.download='for-you.html';a.click();
document.body.classList.add('more');$('letter').scrollIntoView({behavior:'smooth'})};
