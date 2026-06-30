let head=document.getElementById("head")
let counter=prompt("Enter timers time")
let timer=setInterval(()=>{  /// setinterval actions ko repeat krta hai
   counter--
   head.innerText=counter
   if(counter==1 || counter==0){
      clearInterval(timer)
   }
},1000)