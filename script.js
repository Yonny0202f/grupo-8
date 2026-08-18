
let secret = Math.floor(Math.random()*50)+1;
let tries = 0;
function guessNumber(){
  const input=document.getElementById("guess"), msg=document.getElementById("gameMsg");
  const value=Number(input.value);
  if(!Number.isInteger(value)||value<1||value>50){msg.textContent="Escribe un número entero entre 1 y 50.";return;}
  tries++; document.getElementById("tries").textContent=tries;
  if(value===secret) msg.textContent=`✨ ¡Lo encontraste! El número secreto era ${secret}.`;
  else if(value<secret) msg.textContent="Un poquito más arriba ↑";
  else msg.textContent="Prueba un poco más abajo ↓";
}
function resetGame(){
  secret=Math.floor(Math.random()*50)+1;tries=0;
  document.getElementById("tries").textContent="0";
  document.getElementById("guess").value="";
  document.getElementById("gameMsg").textContent="Ya elegí otro número. ¿Cuál crees que es?";
}
