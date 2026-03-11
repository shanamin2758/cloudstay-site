// smooth reveal

function reveal(){

const reveals=document.querySelectorAll(".reveal")

for(let i=0;i<reveals.length;i++){

let windowHeight=window.innerHeight
let elementTop=reveals[i].getBoundingClientRect().top

if(elementTop < windowHeight-100){

reveals[i].classList.add("active")

}

}

}

window.addEventListener("scroll",reveal)



// scroll progress bar

window.addEventListener("scroll",()=>{

let winScroll=document.documentElement.scrollTop
let height=document.documentElement.scrollHeight-document.documentElement.clientHeight
let scrolled=(winScroll/height)*100

document.getElementById("progress-bar").style.width=scrolled+"%"

})



// advisor selection

let size=null
let bookings=null

document.querySelectorAll(".option").forEach(option=>{

option.addEventListener("click",()=>{

option.classList.toggle("selected")

if(option.dataset.size){
size=option.dataset.size
}

if(option.dataset.bookings){
bookings=option.dataset.bookings
}

})

})



function startAnalysis(){

let scan=document.querySelector(".ai-scan")
let result=document.getElementById("ai-result")

// validation
if(!size || !bookings){

alert("Please select both Hotel Size and Monthly Bookings before running analysis.")

return

}

scan.style.display="block"

result.innerHTML=""

result.classList.remove("active")

setTimeout(()=>{

scan.style.display="none"

// AI terminal effect

let steps=[

"Analyzing reservation demand...",
"Checking infrastructure load...",
"Evaluating cloud resources...",
"Selecting optimal cloud stack..."

]

let logHTML=""

steps.forEach(step=>{

logHTML+=`<div>${step}</div>`

})

result.innerHTML=`<div class="analysis-log">${logHTML}</div>`

result.classList.add("active")

setTimeout(()=>{

let plan=""
let price=""
let features=[]

if(size==="small" && bookings<=500){

plan="Starter Cloud PMS"
price="₹3,999/month"

features=[
"Cloud Property Management System",
"Reservation Sync",
"Guest Database"
]

}

else if(size==="medium" || bookings<=2000){

plan="Professional Hospitality Cloud"
price="₹9,999/month"

features=[
"Multi Property Management",
"Analytics Dashboard",
"Reservation APIs",
"Revenue Forecasting AI"
]

}

else{

plan="Enterprise Distributed Cloud"
price="₹29,999/month"

features=[
"Global Server Infrastructure",
"AI Forecasting Engine",
"Real-time Guest Analytics",
"Multi-region Data Replication"
]

}

let featureHTML=""

features.forEach(f=>{
featureHTML+=`<li>${f}</li>`
})

result.innerHTML=`

<h3>AI Infrastructure Recommendation</h3>

<h2>${plan}</h2>

<p><strong>Estimated Cost:</strong> ${price}</p>

<ul>${featureHTML}</ul>

`

},2000)

},2000)

}

features=[
"Cloud Property Management System",
"Reservation Sync API",
"Guest Database"
]

features=[
"Multi Property Management",
"Reservation & Payment APIs",
"Analytics Dashboard",
"Revenue Forecasting AI"
]

features=[
"Global API Gateway",
"AI Forecasting Engine",
"Real-time Guest Analytics",
"Multi-region Data Replication"
]



// particle network

const canvas=document.getElementById("particles")
const ctx=canvas.getContext("2d")

canvas.width=window.innerWidth
canvas.height=window.innerHeight

let particles=[]

for(let i=0;i<80;i++){

particles.push({

x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
vx:(Math.random()-0.5)*0.7,
vy:(Math.random()-0.5)*0.7

})

}

function draw(){

ctx.clearRect(0,0,canvas.width,canvas.height)

particles.forEach((p)=>{

p.x+=p.vx
p.y+=p.vy

if(p.x<0||p.x>canvas.width)p.vx*=-1
if(p.y<0||p.y>canvas.height)p.vy*=-1

ctx.fillStyle="#ff7a00"
ctx.fillRect(p.x,p.y,2,2)

particles.forEach((p2)=>{

let dist=Math.hypot(p.x-p2.x,p.y-p2.y)

if(dist<120){

ctx.strokeStyle="rgba(255,122,0,0.2)"
ctx.beginPath()
ctx.moveTo(p.x,p.y)
ctx.lineTo(p2.x,p2.y)
ctx.stroke()

}

})

})

requestAnimationFrame(draw)

}

draw()