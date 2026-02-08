let dragged=null;
document.querySelectorAll('.puzzle span').forEach(el=>{
el.addEventListener('dragstart',()=>dragged=el);
el.addEventListener('dragover',e=>e.preventDefault());
el.addEventListener('drop',()=>{
if(dragged&&dragged!==el){
let t=el.textContent;
el.textContent=dragged.textContent;
dragged.textContent=t;
}});
});

const slider=document.getElementById('slider');
let down=false;
slider.addEventListener('touchstart',()=>down=true);
slider.addEventListener('touchend',()=>down=false);
slider.addEventListener('touchmove',e=>{
let word='';
document.querySelectorAll('.puzzle span').forEach(el=>word+=el.textContent);
if(word==='LOVE'&&down){
unlock();
}
});

function unlock(){
navigator.vibrate([200,100,200]);
lockScreen.style.display='none';
content.classList.remove('hidden');
bgMusic.play();
typeLetter();
}

const text="Siddhi, this is me choosing you. No filters. Just honesty and a heart that wants you.";
let i=0;
function typeLetter(){
if(i<text.length){
letter.innerHTML+=text.charAt(i);
i++;
setTimeout(typeLetter,40);
}
}
