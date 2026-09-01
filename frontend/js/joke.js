// frontend/js/joke.js
async function fetchOfficialJoke(){
  // Official Joke API returns {setup, punchline}
  const res = await fetch('https://official-joke-api.appspot.com/random_joke');
  if(!res.ok) throw new Error('خطا در دریافت جک');
  return res.json();
}

async function fetchIcanhazJoke(){
  // icanhazdadjoke requires Accept: application/json
  const res = await fetch('https://icanhazdadjoke.com/', {headers:{'Accept':'application/json'}});
  if(!res.ok) throw new Error('خطا در دریافت جک');
  return res.json();
}

function showText(text){
  const el = document.getElementById('joke');
  el.innerHTML = '';
  const p = document.createElement('div');
  p.innerHTML = text;
  el.appendChild(p);
}

async function loadJoke(){
  const provider = document.getElementById('provider').value;
  const el = document.getElementById('joke');
  el.innerText = 'در حال بارگذاری...';
  try{
    if(provider === 'official'){
      const data = await fetchOfficialJoke();
      showText(`<div class="setup">${escapeHtml(data.setup)}</div><hr><div class="punch"><strong>${escapeHtml(data.punchline)}</strong></div>`);
    } else {
      const data = await fetchIcanhazJoke();
      showText(`<div class="punch"><strong>${escapeHtml(data.joke || data.jokes || '')}</strong></div>`);
    }
  }catch(err){
    showText('متأسفیم — بارگذاری با خطا مواجه شد. لطفاً دوباره تلاش کنید.');
    console.error(err);
  }
}

function escapeHtml(s){
  if(!s) return '';
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

document.addEventListener('DOMContentLoaded',()=>{
  document.getElementById('newJoke').addEventListener('click',loadJoke);
  document.getElementById('provider').addEventListener('change',loadJoke);
  loadJoke();
});
