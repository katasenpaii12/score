let initH = document.getElementById("sc1")
let initG = document.getElementById("sc2")
let res1 = 0
let res2 = 0

function add1H(){
  res1 = parseInt(initH.textContent) + 1
  initH.textContent =  parseInt(res1)
  leader()
}

function add2H(){
  res1 = parseInt(initH.textContent) + 2
  initH.textContent = parseInt(res1)
  leader()
}

function add3H(){
  res1 = parseInt(initH.textContent) + 3
  initH.textContent = parseInt(res1)
  leader()
}

function add1G(){
  res2 = parseInt(initG.textContent) + 1
  initG.textContent = parseInt(res2)
  leader()
}

function add2G(){
  res2 = parseInt(initG.textContent) + 2
  initG.textContent = parseInt(res2)
  leader()
}

function add3G(){
  res2 = parseInt(initG.textContent) + 3
  initG.textContent = parseInt(res2)
  leader()
}

function leader(){

  if (res1 > res2){
    document.getElementById('leader1').innerText = 'The current leader!'
    document.getElementById('leader2').innerText = ''
  }
  else if (res1 < res2) {
    document.getElementById('leader2').innerText = 'The current leader!'
    document.getElementById('leader1').innerText = ''
  }
  else {
    document.getElementById('leader2').innerText = ''
    document.getElementById('leader1').innerText = ''
  }
  
}

function reset() {

  initH.innerText = 0
  initG.innerText = 0
  res1 = 0
  res2 = 0
  document.getElementById('leader2').innerText = ''
  document.getElementById('leader1').innerText = ''
}

