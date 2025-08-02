let user = document.querySelector("#user")
let submit = document.querySelector("#submit")
let statusSec = document.querySelector(".status")
let easy = document.querySelector(".easy")
let Medium = document.querySelector(".Medium")
let hard = document.querySelector(".hard")
let circle = document.querySelectorAll(".circle")
let textEasy = document.querySelector("#easy")
let textMedium = document.querySelector("#medium")
let textHard = document.querySelector("#hard")

statusSec.style.display = "none"

function stylingSec(div,rate){
  div.innerHTML = `${rate} / 100`
  div.style.background = `conic-gradient(rgb(97, 162, 171) ${rate}% 0%, rgb(225, 225, 225) 0% 100%)`
}

async function fetchUserDetails(user){
  let api = `https://leetcode-stats-api.herokuapp.com/${user}`
  try{
    submit.disabled = true
    submit.value = "searching..."
    const response = await fetch(api)
    if(!response.ok){
      throw new console.error("error agaya bhai");      
    }
    const data = await response.json()
    console.log(data)
    console.log(data.easySolved)
    statusSec.style.display = "block"

    const easyRate = data.easySolved
    const mediumRate = data.mediumSolved
    const hardRate = data.hardSolved
    
    stylingSec(easy,easyRate)
    stylingSec(Medium,mediumRate)
    stylingSec(hard,hardRate)
  }catch(err){
    statusSec.innerHTML = "no data found"
  }finally{
    submit.disabled = false
    submit.value = "search"
  }

}


submit.addEventListener("click",(e)=>{
  e.preventDefault()
  
  
  
  let subVal = user.value
  fetchUserDetails(subVal)
})