const quizDiv = document.getElementById("quiz");
const resultDiv = document.getElementById("result");
document.getElementById("year").textContent = new Date().getFullYear();

let state = { i: 0, score: 0, shuffled: [] };

function shuffle(arr){
  const a = [...arr];
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}

async function loadQuiz(){
  const res = await fetch("data/quiz.json");
  const data = await res.json();
  state.shuffled = shuffle(data.questions);
  state.i = 0; state.score = 0;
  renderQ();
}

function renderQ(){
  if(state.i >= state.shuffled.length){
    quizDiv.innerHTML = "";
    resultDiv.style.display = "block";
    resultDiv.innerHTML = `<h3>結果</h3><p>${state.score} / ${state.shuffled.length} 問正解！</p>
    <button id="retry">もう一度</button>`;
    document.getElementById("retry").onclick = loadQuiz;
    return;
  }
  const q = state.shuffled[state.i];
  const opts = shuffle(q.options.map((o,idx)=>({text:o,correct: idx===q.answer})));
  quizDiv.innerHTML = `<article class="card">
    <h3>${q.q}</h3>
    <div id="opts"></div>
  </article>`;
  const optsDiv = document.getElementById("opts");
  opts.forEach(o=>{
    const btn = document.createElement("button");
    btn.textContent = o.text;
    btn.style.marginRight = "8px";
    btn.onclick = ()=>{
      if(o.correct){ state.score++; }
      state.i++;
      renderQ();
    };
    optsDiv.appendChild(btn);
  });
}

loadQuiz();
