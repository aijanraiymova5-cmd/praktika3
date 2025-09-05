// let incrementBtn = document.getElementById("increment") 
// let count = document.getElementById("count")
// let decrement = document.getElementById("decrement")

// let timer = 0;

// function setNumber() {
//     timer++;

//     count.innerHTML = timer
// }

// incrementBtn.addEventListener("click", setNumber)

// function catNumber() {
//     timer--;

//     count.innerHTML = timer
// }

// decrement.addEventListener("click", catNumber)

// function getNumber() {
//     if(timer > 0) {
//         timer--;
//         count.innerHTML = timer 
//     }
// }
// decrement.addEventListener("click", getNumber)


// let incrementBtn = document. getElementById("increment")
// let count = document.getElementById("count")
// let decrementBtn = document. getElementById("decrement")

// let timer = 0 ;

// function setNamber()

          
//        {
//     timer++;

//     count.innerHTML = timer
// }

// incrementBtn.addEventListener("click", setNamber)




// function ketNamber() {


    
//    if ( timer > 0  ){
//     timer -- ;
// } 
    

// count.innerHTML = timer
    
// }




// decrementBtn.addEventListener("click",ketNamber )




 


let box = document.querySelector(".box");        
let container = document.querySelector(".container");

let x = 0;
let y = 0;
let step = 10;

document.addEventListener("keydown", function(e) {
  if (e.keyCode === 37) { 
    x -= step;
  }
  if (e.keyCode === 38) { 
    y -= step;
  }
  if (e.keyCode === 39) { 
    x += step;
  }
  if (e.keyCode === 40) { 
    y += step;
  }

  
  let maxX = container.clientWidth - box.clientWidth;
  let maxY = container.clientHeight - box.clientHeight;
  if (x < 0) x = 0;
  if (y < 0) y = 0;
  if (x > maxX) x = maxX;
  if (y > maxY) y = maxY;

  box.style.left = x + "px";
  box.style.top = y + "px";
});









