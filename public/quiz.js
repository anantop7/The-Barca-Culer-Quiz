const questions = [
["Which year was FC Barcelona founded?",["1899","1902","1905","1910"],0],
["Who is known as Barça's all-time top scorer?",["Xavi","Lionel Messi","Ronaldinho","Luis Suárez"],1],
["What is the name of Barcelona's famous stadium?",["Santiago Bernabéu","Wembley","Camp Nou","San Siro"],2],
["Which country is FC Barcelona based in?",["Italy","Spain","Portugal","France"],1],
["What does 'Més que un club' mean?",["Play with pride","More than a club","The best team","Always together"],1],
["Which player was nicknamed 'The Flea'?",["Neymar","Andrés Iniesta","Lionel Messi","Rivaldo"],2],
["Who coached Barça during the 2008–09 treble season?",["Pep Guardiola","Luis Enrique","Frank Rijkaard","Johan Cruyff"],0],
["Which legendary midfielder was famous for his vision and passing?",["Xavi Hernández","Carles Puyol","Samuel Eto'o","Dani Alves"],0],
["Which Barça player scored the famous 2017 comeback goal against PSG?",["Sergi Roberto","Gerard Piqué","Ivan Rakitić","Jordi Alba"],0],
["What are Barça's traditional home colours?",["Green and white","Red and blue","Black and gold","Yellow and red"],1],
["Who is known as 'The Architect' of Total Football influence at Barça?",["Johan Cruyff","Pep Guardiola","Ronaldo Nazário","Hristo Stoichkov"],0],
["Which team did Barça beat in the 2011 Champions League final?",["Chelsea","Manchester United","Bayern Munich","Arsenal"],1],
["Who captained Barça for many years and was known as 'Tarzan'?",["Carles Puyol","Sergio Busquets","Víctor Valdés","David Villa"],0],
["Which academy is associated with Barça?",["Cobham","La Masia","Clairefontaine","Ajax Academy"],1],
["Who scored the winning goal in the 2009 Club World Cup final?",["Messi","Pedro","Sergio Busquets","Lionel Messi"],3],
["Which manager led Barça to the 2015 treble?",["Ernesto Valverde","Luis Enrique","Ronald Koeman","Xavi"],1],
["Which Brazilian star wore number 10 before Messi?",["Rivaldo","Ronaldinho","Romário","Neymar"],1],
["Against which club did Messi score his famous solo goal in the 2007 Copa del Rey?",["Getafe","Real Madrid","Sevilla","Valencia"],0],
["Which Barça player is famously associated with the phrase 'I have never seen a player like him' about Messi?",["Xavi","Andrés Iniesta","Pep Guardiola","Carles Puyol"],2],
["What is the name of Barça's women's team?",["Barça Femení","Barcelona Queens","FCB Women United","Blaugrana Ladies"],0]
];
let index=0, score=0, nickname="Anonymous", answered=false;
const $=id=>document.getElementById(id);
fetch("/api/visit",{method:"POST"}).catch(()=>{});
$("start").onclick=()=>{nickname=$("nickname").value.trim()||"Anonymous";$("intro").classList.add("hidden");$("quiz").classList.remove("hidden");render()};
function render(){answered=false;$("counter").textContent=`QUESTION ${index+1}/20`;$("score").textContent=`SCORE: ${score}`;$("progress").style.width=`${(index+1)*5}%`;$("question").textContent=questions[index][0];$("feedback").textContent="";$("next").classList.add("hidden");$("answers").innerHTML="";questions[index][1].forEach((a,i)=>{let b=document.createElement("button");b.textContent=`${String.fromCharCode(65+i)}. ${a}`;b.onclick=()=>choose(i);$("answers").appendChild(b)})}
function choose(i){if(answered)return;answered=true;const correct=questions[index][2];if(i===correct){score++;$("feedback").textContent="Correct! Visca el Barça! 🔵🔴"}else{$("feedback").textContent=`Not quite. Correct answer: ${questions[index][1][correct]}`}[...$("answers").children].forEach((b,j)=>{b.disabled=true;if(j===correct)b.style.borderColor="#e9bd43"});$("score").textContent=`SCORE: ${score}`;$("next").classList.remove("hidden")}
$("next").onclick=()=>{index++;if(index<questions.length)render();else finish()};
function finish(){ $("quiz").classList.add("hidden");$("result").classList.remove("hidden");let rank=score>=18?"BARÇA LEGEND":score>=14?"DIE-HARD CULER":score>=9?"TRUE CULER":"CULER IN THE MAKING";$("rank").textContent=rank;$("final").textContent=`${nickname}, you scored ${score}/20. ${score>=14?"What a performance!":"Keep learning the Barça history!"}`;fetch("/api/attempt",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({nickname,score})}).catch(()=>{})}
