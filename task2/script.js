const currentText=document.getElementById("currentOperand");
const previousText=document.getElementById("previousOperand");

const historyPanel=document.getElementById("historyPanel");
const historyList=document.getElementById("historyList");

let current="0";
let previous="";
let operation=null;
let history=[];

document.querySelectorAll(".btn").forEach(btn=>{

btn.addEventListener("click",()=>{

if(btn.dataset.number){
appendNumber(btn.dataset.number);
}

switch(btn.dataset.action){

case "decimal":
appendNumber(".");
break;

case "clear":
clearAll();
break;

case "delete":
deleteNumber();
break;

case "add":
chooseOperation("+");
break;

case "subtract":
chooseOperation("-");
break;

case "multiply":
chooseOperation("×");
break;

case "divide":
chooseOperation("÷");
break;

case "calculate":
calculate();
break;

case "sqrt":
sqrt();
break;

case "power":
power();
break;

case "percent":
percent();
break;

case "pi":
current=Math.PI.toString();
break;

case "e":
current=Math.E.toString();
break;

}

updateDisplay();

});

});

function appendNumber(number){

if(current==="0" && number!=="."){
current=number;
return;
}

if(number==="." && current.includes(".")){
return;
}

current+=number;
}

function chooseOperation(op){

if(current==="") return;

if(previous!==""){
calculate();
}

operation=op;
previous=current;
current="";
}

function calculate(){

let result;

const prev=parseFloat(previous);
const curr=parseFloat(current);

if(isNaN(prev)||isNaN(curr)) return;

switch(operation){

case "+":
result=prev+curr;
break;

case "-":
result=prev-curr;
break;

case "×":
result=prev*curr;
break;

case "÷":

if(curr===0){
alert("Cannot divide by zero");
return;
}

result=prev/curr;
break;

default:
return;
}

saveHistory(`${prev} ${operation} ${curr}`,result);

current=result.toString();
previous="";
operation=null;
}

function sqrt(){

let num=parseFloat(current);

if(num<0){
alert("Invalid number");
return;
}

let result=Math.sqrt(num);

saveHistory(`√(${num})`,result);

current=result.toString();
}

function power(){

let num=parseFloat(current);

let result=num*num;

saveHistory(`${num}²`,result);

current=result.toString();
}

function percent(){
current=(parseFloat(current)/100).toString();
}

function deleteNumber(){

current=current.slice(0,-1);

if(current===""){
current="0";
}
}

function clearAll(){

current="0";
previous="";
operation=null;

updateDisplay();
}

function updateDisplay(){

currentText.innerText=format(current);

if(operation){
previousText.innerText=
`${format(previous)} ${operation}`;
}else{
previousText.innerText="";
}
}

function format(num){

const n=parseFloat(num);

if(isNaN(n)) return num;

return n.toLocaleString();
}

function saveHistory(exp,res){

history.unshift({
exp,
res
});

if(history.length>20){
history.pop();
}

renderHistory();
}

function renderHistory(){

historyList.innerHTML="";

history.forEach(item=>{

const li=document.createElement("li");

li.innerHTML=
`
<div>${item.exp}</div>
<strong>${item.res}</strong>
`;

li.onclick=()=>{

current=item.res.toString();
updateDisplay();

};

historyList.appendChild(li);

});

}

document
.getElementById("toggleHistory")
.addEventListener("click",()=>{

historyPanel.classList.toggle("active");

});

document
.getElementById("clearHistory")
.addEventListener("click",()=>{

history=[];
renderHistory();

});

document
.getElementById("themeToggle")
.addEventListener("click",()=>{

document.body.classList.toggle("light");

});

document.addEventListener("keydown",(e)=>{

if(e.key>=0 && e.key<=9){
appendNumber(e.key);
}

if(e.key==="."){
appendNumber(".");
}

if(e.key==="+"){
chooseOperation("+");
}

if(e.key==="-" ){
chooseOperation("-");
}

if(e.key==="*"){
chooseOperation("×");
}

if(e.key==="/"){
chooseOperation("÷");
}

if(e.key==="Enter"){
calculate();
}

if(e.key==="Backspace"){
deleteNumber();
}

if(e.key==="Escape"){
clearAll();
}

updateDisplay();

});

updateDisplay();