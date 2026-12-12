/*fhsj = 43
console.log(fhsj)
let age = 1+2+10000
console.log(age)
const person = {
    name: "ramu",
    years : 14,
    pass : false,
    school: "sjbsvm"
};
person["years"] = person["years"]+1
person["name"] = "nakul"
console.log(person.name)
console.log(person.years)
{
    let a = 5
    console.log(a)
}
{
    let a = 3
    console.log(a)
}
let profile = {
    Name: "nakul",
    IsFollow: false,
    followers: 345,
    posts: 540,
}
console.log(profile)*/
/*let a = 5 ;
let b = 2 ;
/*let c = a + b ;
console.log("a = ",a )
console.log("b =" ,b)
console.log("a + b =" , a + b )
console.log("a - b =" , a - b)
console.log("a * b =" , a * b)
console.log("a % b =" , a % b)
console.log("a ** b =" , a ** b)
console.log("a++ =" , a++)
console.log("++a =" , ++a)
console.log("a-- =" , a--)
console.log("--b =" , --b)
console.log("a != b",a!=b )*/
 /*let cond1= a === 5 ;
 let cond2= b !== 2 ;
 console.log("cond1 || cond2 =", cond1 || cond2 ) ;
 let mode = "dark" ;
 let color;
 if(mode === "dark") { color = "black" }else{ color = "white"}
 console.log(color)
 let age = 26;
 if(age >= 18){ console.log("so you can vote")}else{ console.log("you cannot vote")}
 let num = 10;
 if (num%2 === 0){console.log(num ,"is even" )}else{console.log(num,"is odd")}
  let result = age >= 18 ? "adult" : "not adult" ;
  console.log(result);
let number=prompt("enter a number");
if (number%5 === 0){console.log(number,"is divisible by 5");}else{console.log(number,"is not divisible by 5")}
let score = prompt("enter your score ");
let grade;
if(score >= 90 && score <= 100 ){grade = "A";}
else if (score >= 70 && score <= 89 ){grade = "B"}
else if (score >= 60 && score <= 69 ){grade = "c"}
else if (score >= 50 && score <= 59 ){grade = "D"}
else if (score >= 0 && score <= 49 ){grade = "F"}
console.log("your grade is", grade);*/
/*for(let i = 1; i <= 5; i++){console.log(i)}
let sum = 0;
let n = prompt("Enter any number which calculate sum off that no. till it counting");
for (let count = 1; count <= n; count++){ sum = sum + 1}
console.log( "your sum is ",sum)*/

/*let i = 1;
do{console.log("welcome"); i++}while(i <= 5);
let str = "Nakul";
let sieze = 0;
for ( let val of str ){ console.log("val =", val);
sieze++}
console.log("sieze =", sieze);
let profile ={
    Name : "Nakul",
    ispass : true,
    sister : "gauri",
};
let num = 0;
for (let val in profile ){console.log(val, profile[val])}
for (i = 1; i <= 100; i++){
    if (i%2 === 0){console.log(i)}
}
let gameNum = 25;*/
/*for(i = 25 ; i <= gameNum ; i++){
if ( gameNum == 25 ){ alert("win")} else { gameNum = prompt ("retry")}}*/
/*userNum = prompt("guess correct value of number");
  /*if( gameNum == 25 ){ alert("you Won{2}")} else{ gameNum = prompt ("oops retry{2}")} 
   if ( gameNum == 25 ){ alert("you Won{1}")} else { gameNum = prompt ("oops retry{1}")}
  if ( gameNum == 25 ){ alert("you Won{1}")} else { gameNum = alert ("you lose{1}")}*/
/*while (gameNum != userNum){ userNum = prompt("retry") }
alert("you won");
console.log(str[1]);console.log(str[0]);
console.log("nakul");
let nakul ={
    cgpi : 2.3,
    weight : 70,
    name : "NAKUL",
}
let  greeting = `Hello ${nakul.cgpi}!`;
console.log(greeting);
let out = `hello ${nakul.name} ${2+3+1+7}`
console.log(out);
console.log( "Hello\nWorld!" );
console.log("NAKUL \n singhal")
let str = "shiva";
let str2 = " bhakt nakul"
str = str.toLowerCase()
console.log(str);
let res = str + str2 + "jai";
console.log(res);*/
/* let str1 = "gorilla" ;
 let str2 = "chimpangee" ;
 let res = str1.replace( "o", "au");
 console.log(str1.charAt(0));*/
 /*let str = prompt("enter your full name")
 let username = "@"+str + str.length;
 console.log(username);*/
 /*(let friends = ["kuldeep", "manav","pulkit"];
console.log (friends);
for (let ind = 0; ind < friends.length; ind++){
     console.log(friends[ind]);}*/

/*let marks = [85,97,44,37,76,60];
let sum = 0;
for(let val of marks){
  sum += val;
}
let avg = sum/marks.length;
console.log(avg);*/
/*let price = [250,645,300,900,50];
let sum = 0;
let i = 0;
for(let val of price){
    let total = val / 10;
     price [i]= price[i]- total;
    console.log(price[i]);
    i++
}*/
/*let friends = ["kuldeep", "manav","pulkit"];
let friends2 = ["nakul","ridhiman","naman"];
let friends1 = friends.pop();
console.log(friends.toString());
console.log(friends);
let friends3 = friends.concat(friends2);
console.log(friends3);
let friends4 = friends.unshift("pulkit");
console.log(friends4);
let friends5 = friends.shift();
console.log(friends5);
console.log(friends);
let friends6 = friends.slice(1 ,3) ;
console.log(friends6);
console.log(friends);
let friends7 = friends.splice(0,1,"ridhiman");
console.log(friends7);
console.log(friends);*/
/*let companies = ["Bloomberg","Microsoft","Uber","Google","IBM","Netflix"]
console.log(companies.shift());
console.log(companies);
console.log(companies.splice(2,1,"Ola"));
console.log(companies);
console.log(companies.push("Amazon"));
console.log(companies);*/
/*function myfunction(x , y){
    console.log("hello")
    return x + y;

}
let  countvowel = (str) =>{
    
    let count = 0;
    for(let char of str){
        if(char === "a" || char === "e" || char === "i" || char === "o" || char === "u"  )
    {
        count++; 
    }
    }
    
    console.log(alert(count));
}
countvowel(prompt("Give any word this program return the value of vowels in your word"))//2
let arr = ["1", "2", "3", "4"];
arr.forEach((val)=> {
    console.log (val + 1);
})
let arr1 = ["spiderman", "superman", "Bheem", "MightyRAju"] 
let arr2 = ["shaktiman", "ShriRam", "hanuman"]
arr1.forEach(() => {
    let Marr = arr1 + arr2 + arr1 ;
    console.log(Marr);
})
arr1.forEach((car) => {
console.log(car.toUpperCase())
})
let num = [1, 2, 3, 4]
num.forEach(function square(tal,car,tar){
    console.log(tal**2,car,tar);
})
let newnum = num.map(function newfunc(val){
    return val*val
})
console.log(newnum);
let mixarr = [1,2,3,4,5,6];
let evenarr = mixarr.filter((val) => {
    return val%2 == 0 ;
})
alert(evenarr);
let grarr = [2,3,4,5,6,7,8];
let filtered = grarr.reduce((val,curr) => {
 if(val < curr){
    return curr
 }else{
    return val
 }
})
console.log(filtered);
let marks = [75,35,95,100,97,99,98,98.7];
let best = marks.filter((val) => {
    if (val > 90 ){
        return val
    } else{

    }
})
console.log(best);
let n = prompt("enter a number");
let arr = [];
for (i = 1;i <= n ; i++){
    arr[i - 1] = i
}
alert(arr);
let sum = arr.reduce((val, curr) => {
return val + curr ;
})
alert(sum)
let product = arr.reduce((val,curr) =>{
    return val * curr;
}) 
alert(product);
console.dir(document.body.style.backgroundColor = ("blue");
document.body.childNodes[1].innertext = "abcd";
let starting = document.getElementById("starting").innerText = "hello";
console.log(starting);
let divs = document.getElementsByClassName("divs");
console.dir(divs);
console.log(divs);
let tag = document.getElementsByTagName("p").innerText = ("happy") 
let firstelm = document.querySelector("p") 
let elements = document.querySelectorAll("#starting").innerText = ("hello")
console.log(tag)
console.log(firstelm)
console.log(elements)
console.dir(tag)
console.dir(firstelm)
console.dir(elements)
let p2 = document.querySelector("h2");
console.dir(p2.innerText);
p2.innerText = p2.innerText + " from apna college students"
let box = document.querySelectorAll(".box")
let idx = 1;
for(let divs of box){
 divs.innerText = `unique ${idx}`;
 idx++
}
let attr = document.querySelector("div")
let final = attr.setAttribute("class","id")
console.dir(final);
console.log(final);
let aura = attr.getAttribute("class")
console.dir(aura)
let div = document.querySelector("div");
let styles = div.style.backgroundColor = "orange";
console.dir(styles)
let btn = document.createElement("button")
let divs = document.querySelector("div")
divs.append(btn)
let btn = document.createElement("h1");
btn.innerHTML = "<i>hey hello<i>";
let divs = document.querySelector("div");
divs.append(btn);
document.querySelector("body").prepend(btn);
let para = document.querySelector("btn");
para.remove();
let newbtn = document.createElement("button")
newbtn.style.backgroundColor = "red";
newbtn.style.color = "white";
newbtn.innerText = "Click Me";
document.querySelector("body").prepend(newbtn)
let para = document.querySelector("p") 
let div1 = document.querySelector("button");
div1.addEventListener("click",() => {
    div1.style.backgroundColor = "red";
})
let div2 = document.querySelector("div");
div2.addEventListener("mouseup",() => {
    console.log("hello")
})
let body = document.querySelector("body")
let btn = document.querySelector("button")
btn.addEventListener("click",() => {
body.style.backgroundColor = "black";
body.style.color = "white";
})
btn.addEventListener("click",() => {
    btn.innerText = "change to light mode do 2 click"
    
    })
    btn.addEventListener("dblclick",() => {
        body.style.backgroundColor = "white";
        body.style.color = "black";
        })
        btn.addEventListener("dblclick",() => {
            btn.innerText = "change to dark mode"
            
            })*/
alert("This webpage is work only on horizontal view ")
 let btns = document.querySelectorAll(".btns");
 let reset = document.querySelector("#gameReset");
 let xwins = 0 ;
 let owins = 0 ;
 let xwinsdisplay = " " ;
 let owinsdisplay = " " ;
  reset.addEventListener('click', () => {
    location.reload(); // reloads the page
  });
 let turn = true;
 const possibilities = 
 [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
             ];
btns.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("hello");
        if(turn){
            box.innerText = "X";
            turn = false;
        }
        else{
            box.innerText = "O"
            turn = true;
        }
        box.disabled = true;
        checkwinner();
    });
}) ;            
const checkwinner = () => {
    for(let patterns of possibilities){
        let pos1val = btns[patterns[0]].innerText;
        let pos2val = btns[patterns[1]].innerText;
        let pos3val = btns[patterns[2]].innerText;
        let wins    = document.querySelector("#winner")
    if(pos1val != "" && pos2val != "" && pos3val != ""){
        if(pos1val === pos2val && pos2val === pos3val){
            wins.innerText = "Winner is  " + pos1val;
            
        }
        if (pos1val === "X"){
            xwins++; 
            console.log(xwins)
        }else if(pos1val === "X"){
            owins++;
            console.log(owins)
        }
         
}
    }}
btns.forEach((box) =>{
    if(xwins !== 0){
        box.disabled = true; 
    }
    else if(owins !== 0){
        box.disabled = true;
    }
    else {box.disabled = false};
} )
alert("This webpage work only in horizontal view")
