const quizBank = [
  {c:'경제 기초',t:'돈에도 가격이 있을까요?',q:'100만 원을 연 5% 금리로 1년간 빌렸다면, 단순 계산으로 내야 하는 이자는 얼마일까요?',a:['5만 원','10만 원','50만 원','100만 원'],n:0,e:'금리는 돈을 빌려 쓰는 가격이에요. 100만 원의 5%는 5만 원입니다.',m:'금리가 오르면 돈을 빌리는 비용도 커져요.'},
  {c:'경제 기초',t:'물가가 오르면?',q:'작년에는 1,000원이던 우유가 올해 1,200원이 되었습니다. 가장 알맞은 설명은 무엇일까요?',a:['물가가 올랐다','금리가 내렸다','환율이 떨어졌다','생산량이 늘었다'],n:0,e:'같은 물건의 가격이 전반적으로 오르는 현상을 물가 상승이라고 해요.',m:'물가는 우리가 사는 물건과 서비스의 가격 흐름이에요.'},
  {c:'은행과 저축',t:'저축의 보상',q:'같은 금액을 은행에 맡길 때 예금 금리가 높으면 보통 어떻게 될까요?',a:['받는 이자가 늘어난다','원금이 사라진다','세금이 없어지다','가격이 내려간다'],n:0,e:'다른 조건이 같다면 금리가 높은 예금에서 받는 이자가 더 많습니다.',m:'저축 이자는 돈을 맡긴 대가예요.'},
  {c:'경제 기초',t:'수요와 가격',q:'인기 콘서트 표를 사려는 사람은 많은데 표가 적다면 가격은 보통 어느 방향으로 움직일까요?',a:['오를 가능성이 크다','반드시 0원이 된다','내릴 가능성이 크다','변화가 없다'],n:0,e:'사려는 사람(수요)이 많고 물건(공급)이 적으면 가격이 오르기 쉬워요.',m:'수요와 공급은 가격을 움직이는 힘이에요.'},
  {c:'생활 경제',t:'예산 세우기',q:'월급에서 꼭 내야 할 돈과 저축액을 먼저 정해 두는 가장 큰 이유는 무엇일까요?',a:['계획적인 소비를 위해','물가를 없애기 위해','금리를 고정하기 위해','환율을 바꾸기 위해'],n:0,e:'예산은 들어오는 돈과 나가는 돈을 미리 살펴보는 계획표입니다.',m:'예산은 돈의 길을 미리 정하는 지도예요.'},
  {c:'세계 경제',t:'환율이란?',q:'1달러를 사는 데 필요한 원화가 1,300원에서 1,400원으로 늘었습니다. 이는 무엇을 뜻할까요?',a:['원화 가치가 약해졌다','원화 가치가 강해졌다','달러가 사라졌다','물가가 반드시 내린다'],n:0,e:'달러 1개를 사는 데 원화가 더 많이 필요해졌으므로 원화의 상대 가치는 약해진 것입니다.',m:'환율은 나라 돈끼리 바꾸는 비율이에요.'},
  {c:'투자 기초',t:'분산의 힘',q:'투자 대상을 여러 곳에 나누는 이유로 가장 알맞은 것은?',a:['한 곳의 손실 위험을 줄이기 위해','수익을 무조건 보장하기 위해','세금을 없애기 위해','돈을 즉시 두 배로 만들기 위해'],n:0,e:'분산은 손실 가능성을 줄이는 방법이지, 수익을 보장하는 방법은 아닙니다.',m:'분산투자는 한 바구니에 모든 달걀을 담지 않는 방법이에요.'},
  {c:'경제 기초',t:'국내총생산(GDP)',q:'한 나라 안에서 일정 기간 새로 만들어진 재화와 서비스의 가치를 합친 것은?',a:['GDP','환율','이자','예산'],n:0,e:'GDP는 나라 경제의 활동 규모를 살필 때 쓰는 대표적인 지표입니다.',m:'GDP는 나라 안에서 만들어진 가치의 총합이에요.'},
  {c:'생활 경제',t:'신용카드 사용',q:'신용카드로 결제한 돈을 결제일에 모두 갚지 못하면 생길 수 있는 일은?',a:['이자 부담이 늘 수 있다','원금이 자동으로 사라진다','물가가 즉시 내린다','환율이 고정된다'],n:0,e:'카드 대금 연체나 리볼빙은 높은 비용으로 이어질 수 있어요.',m:'신용은 미래에 갚겠다는 약속이에요.'},
  {c:'경제 기초',t:'기회비용',q:'영화를 보는 대신 아르바이트를 하지 않았다면, 기회비용으로 볼 수 있는 것은?',a:['포기한 아르바이트 수입','영화관 의자','친구의 이름','내일의 날씨'],n:0,e:'어떤 선택 때문에 포기한 가장 좋은 대안의 가치를 기회비용이라고 합니다.',m:'무언가를 고르면 다른 선택 하나는 포기하게 돼요.'}
];
let state = JSON.parse(localStorage.getItem('haruEconomyProgress') || '{"completed":[],"correct":0}');
let current = 0;
const $ = id => document.getElementById(id);
function save(){localStorage.setItem('haruEconomyProgress',JSON.stringify(state));}
function render(){
  current = state.completed.length % quizBank.length; const x=quizBank[current];
  $('dayLabel').textContent=`DAY ${String(state.completed.length+1).padStart(3,'0')}`;
  $('progressText').textContent=`${state.completed.length} / 180일`;
  $('progressBar').style.width=`${Math.min(100,state.completed.length/180*100)}%`;
  $('streakText').textContent=state.completed.length ? `지금까지 ${state.completed.length}일째 경제 습관을 만들고 있어요.` : '오늘의 3분 학습을 시작해 보세요.';
  $('category').textContent=x.c;$('title').textContent=x.t;$('question').textContent=x.q;$('memory').textContent=x.m;
  $('choices').innerHTML=''; $('result').hidden=true;$('nextButton').hidden=true;
  x.a.forEach((answer,i)=>{const b=document.createElement('button');b.className='choice';b.textContent=`${String.fromCharCode(65+i)}. ${answer}`;b.onclick=()=>answerQuestion(i,b,x);$('choices').appendChild(b)});
}
function answerQuestion(i,button,x){
  document.querySelectorAll('.choice').forEach((b,n)=>{b.disabled=true;if(n===x.n)b.classList.add('correct')});
  const correct=i===x.n;if(!correct)button.classList.add('wrong');if(correct)state.correct++;state.completed.push({at:new Date().toISOString(),correct});save();
  $('result').innerHTML=`<strong>${correct?'정답이에요!':'아쉽지만 다시 기억해 봐요.'}</strong><br>${x.e}`;$('result').hidden=false;$('nextButton').hidden=false;
  $('progressText').textContent=`${state.completed.length} / 180일`;$('progressBar').style.width=`${Math.min(100,state.completed.length/180*100)}%`;
}
$('nextButton').onclick=render;$('resetButton').onclick=()=>{if(confirm('이 기기의 학습 기록을 모두 초기화할까요?')){state={completed:[],correct:0};save();render();}};
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');render();
