let slide = document.querySelectorAll(".patientReview");
let card = document.querySelector(".card");
let closeBtn = document.getElementById("closedBtn");
let connectBtn = document.getElementById("connectBtn");

let cont = 0;
 
slide.forEach(function(slides, index){
    slide.style.left= ${index * 100}%
})

function myFun(){
    slide.forEach(function(curVal){
        curVal.style.transform='translateX(-${count * 100}%)'
    })
}
setInterval(function(){
    count++;
    if(count == slide.length){
        count=0;
    }
    myFun()
}, 2000)

card.forEach (function (cards){
    cards.addEventListener("click", function(){
        console.log(cards);
         document.querySelector(".detail").style.display="block"
        document.querySelector(".content").innerHTML='
          <img src=${cards.firstElementChild.src} alt="">
          <div class="contentText">
                        <h1>Alexa Zoan</h1>
                         <p>Lorea ipsum dolor sit amet consectetur, adipiscing elif. <command> ex accurancy</p>
          </div>

          closeBtn.addEventListener("click", function(){
            document.querySelector(".detail").style.display="none"

          })
        )}
     )}

     connectBtn.addEventListener("click", function(){
        let email = document.getElementById("email");
        let email = document.getElementById("pass");

        if(email.value == && PaymentAddress.valu == ""){
            alert("Enter Details")
        }else{
            alert("You Logged INS ")
        }

     })