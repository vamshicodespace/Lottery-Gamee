const PickNumber=document.getElementById("PickNumber")
const lotteryContainer=document.getElementById("lottery-container-sheet")
const result=document.getElementById("result")
 const tick =new Audio("tap.wav")
 const CompletedSound =new Audio("completed.wav")
const gifts = [
  "₹100 Cash",
  "Toy Car",
  "Chocolate Box",
  "₹500 Cash",
  "Smartphone Cover",
  "Book",
  "Headphones",
  "₹50 Cash",
  "Gift Voucher",
  "Watch",
  "Teddy Bear",
  "Bluetooth Speaker",
  "Movie Ticket",
  "₹200 Cash",
  "Puzzle Game",
  "Perfume",
  "Sunglasses",
  "₹1000 Cash",
  "Board Game",
  "Fitness Band",
  "Digital Clock",
  "Lamp",
  "Shopping Voucher",
  "Laptop Bag",
  "Wireless Mouse",
  "Travel Mug",
  "Notebook Set",
  "Gaming Mousepad",
  "₹250 Cash",
  "Keychain",
  "Water Bottle",
  "Portable Charger",
  "Desk Organizer",
  "Cooking Set",
  "Action Figure",
  "₹300 Cash",
  "Travel Pillow",
  "Mini Backpack",
  "Personalized Mug",
  "Gaming Controller",
  "Camera Strap",
  "Toy Robot",
  "₹750 Cash",
  "Sports Equipment",
  "Pen Set",
  "Bluetooth Earbuds",
  "Digital Photo Frame",
  "Wallet",
  "Backpack",
  "Gift Hamper"
];


PickNumber.addEventListener('click', function(){
  for(let i=1;i<50;i++){
    document.getElementById(i).classList.remove("wining")
  }
  result.textContent="please wait..."
  // setTimeout(function(){
  //   let randomnum=Math.random()*50
  //    let drawnum = Math.floor(randomnum)+1
  //    let gift=drawnum-1
  //   result.textContent=`you hava got =  ${drawnum} :${gifts[gift]} `;
  //   document.getElementById(drawnum).classList.add("wining")

  // },5000)

  let secCounter=0
   const intervalId=setInterval(function(){
    tick.pause()
    tick.currentTime=0
    tick.play()
    secCounter=secCounter+1
     const randomBox=Math.floor(Math.random()*50)+1
    
     document.getElementById(randomBox).classList.add("highlightedBox")
     for(let i=1;i<=50;i++){
      //randobox=2 
      if(i===randomBox){
         document.getElementById(i).classList.add("highlightedBox")
        }else{
          document.getElementById(i).classList.remove("highlightedBox")
        }
     }
     if(secCounter==5){
        let randomnum=Math.random()*50
     let drawnum = Math.floor(randomnum)+1
     let gift=drawnum-1
    result.textContent=`you hava got =  ${drawnum} :${gifts[gift]} `;
    document.getElementById(randomBox).classList.remove("highlightedBox")
    document.getElementById(drawnum).classList.add("wining")

    CompletedSound.pause()
    CompletedSound.currentTime=0

    CompletedSound.play()
     clearInterval(intervalId)
     }
  },1000)
     

    
    
})

gifts.forEach(function(value, i){
  // <div class="box">1.cash </div>
  const boxElement=`<div class="box" id=${i+1}> ${i+1}. ${value}</div>`
  
  lotteryContainer.insertAdjacentHTML("beforeend",boxElement)

})







