var iStatus = document.querySelector("h5");
var btn = document.querySelector("#friend")
var cheak = 0
btn.addEventListener("click",function(){
    if(cheak == 0){
    iStatus.innerHTML = "Friends"
    iStatus.style.color = "green"
    btn.innerHTML = "Remove Friend"
    cheak = 1
    }
    else{
    iStatus.innerHTML = "Stranger"
    iStatus.style.color = "red"
    btn.innerHTML = "Add Friend"
    cheak = 0
    }
})

