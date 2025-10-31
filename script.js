function handleClick() {
    let val=document.querySelector("input").value
    console.log(val)
    let n=Math.floor(Math.random()*100)+1
    console.log(n)

    const res=document.getElementById("result")
    if(n>val){
      res.textContent="Too high!! Try a smaller number🎈" 
    }
    else if(n<val){
       res.textContent="Too Low!! Try a higher number✨" 
    }
    else if (n===val){
        res.textContent="🎉🎊🎉Congrats!! You guessed it!🎉🎊🎉" 
    }
}