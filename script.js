/*console.log("hello world")
console.error("hi")
console.warn("heyy")
alert("good morning")
document.write("welcome to javascript")

const pi=3.14
console.log(typeof(pi))
console.log(pi)

var myName 
myName="hadiya"
console.log(myName)

let profession="trainer"
console.log(profession)

var myName="ann"
console.log(myName)

console.log(100/4)
console.log(10%5)
console.log(2**5)
let a=2
a+=3// a=a+3
console.log(a)

let flag1=true
let flag2=false

console.log(flag1 || flag2)//or
console.log(flag1 && flag2)//and
console.log(!flag1)// not

console.log(flag1==flag2)
let c=10
let d="10"
console.log(c==d) //value comparison
console.log(c===d) //value and type comparison

console.log(c>d)
console.log((flag1 != flag2)|| (2==3))

let x=10
let y=20
if(x>y){
    console.log(`${x} is greater than ${y}`)
}
else if(x<y)
{
    console.log(`${x} is less than ${y}`)
}
else
{
console.log("x=y")
}
let time=new Date().getHours()

if(time<12)
{
    console.log("gud morning")
}
else if(time>=12 && time<=15)
{
    console.log("gud afternoon")
}
else if(time>15 && time <=18){
 console.log("gud evening")
}
else{
    console.log("gud night")
}
// for loop
let sum=0
for(let i=0;i<=10;i++)
{
    sum+=i
}
console.log(sum)
 sum=0
for(let i=2;i<=10;i++)
{
    if(i%2==0)
    {
        sum+=i
    }
}
console.log(sum)

//objects

let student={
    name:"hari",
    age:22,
    hobby:"singing"
}
console.log(student)
console.log(student.name)

//arrays
let seasons=['winter','summer']
console.log(seasons)
console.log(seasons.length)
//console.log(seasons[0])

for(let i=0;i<seasons.length;i++)
{
    console.log(seasons[i])
}
//function
function sumofno(n){
    let sum=0
for(let i=0;i<=n;i++)
{
    sum+=i
}
//console.log(sum)
return sum
}
let n=9
const res=sumofno(n)
console.log(res)

function vote(age)
{
    if(age<18)
    {
        console.log("not eligible")
    }
    else
    {
        console.log("eligible")
    }
}
let age=15
vote(age)

// array of objects
const employees=[
    {name:"hadiya",age:18},
    {name:"huhu",age:20}
]
//foreach
employees.forEach(display)

function display(val)
{
    console.log(val.name)
}

let numbers=[10,20,30,40,50]
numbers.forEach(add)

function add(val)
{
    val+=5
    console.log(val)
}
// arrow functions
function add(a,b)
{
    return a+b
}
const add=(a,b)=>{
    return a+b
}
const add=(a,b)=>a+b
console.log(add(3,4))

const sumofeven=(n)=>
{
     sum=0
for(let i=2;i<=10;i++)
{
    if(i%2==0)
    {
        sum+=i
    }
}
console.log(sum)

}
let n=10
sumofeven(n)*/

const display=(val)=>
{
    console.log(val)
}

const employees=[
    {name:"hadiya",age:18},
    {name:"huhu",age:20}
]
employees.forEach(display)

const add=(a,b)=>a+b
console.log(add(3,4))

const o =document.querySelector("#output")
o.textContent="hello rit"


function displayDate(){
    document.getElementById("demo").innerHTML=Date()
}