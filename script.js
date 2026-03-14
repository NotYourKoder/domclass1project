var inc = document.querySelector("#inc");
var dec = document.querySelector("#dec");

var h1 = document.querySelector("h1");

var num = 0;

inc.addEventListener('click', function(){
    num++
    h1.innerHTML = num;
    // or 
    // h1.innerHTML++;
});

dec.addEventListener('click', function(){
    num--
    h1.innerHTML = num;
    // or 
    // h1.innerHTML--;
})

var b = document.querySelector("#bulb")
var btn = document.querySelector("#switch")

var flag = true;

btn.addEventListener("click", function(){
    if (flag == 0){
        b.style.backgroundColor = "yellow";
        flag = 1;
    }
    else{
        b.style.backgroundColor = "transparent";
        flag = 0;
    }    
})