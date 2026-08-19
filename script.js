
const MAX_NUMBER = 50; // Cambiar aquí si el profesor pide otro rango.
let secret = Math.floor(Math.random()*MAX_NUMBER)+1;
let tries = 0;
function guessNumber(){
  const input=document.getElementById('guess');
  const msg=document.getElementById('gameMsg');
  const n=Number(input.value);
  if(!Number.isInteger(n)||n<1||n>MAX_NUMBER){
    msg.textContent=`Escribe un número entero entre 1 y ${MAX_NUMBER}.`;
    return;
  }
  tries++;
  document.getElementById('tries').textContent=tries;
  if(n===secret){msg.textContent=`✨ ¡Correcto! El número secreto era ${secret}.`;}
  else if(n<secret){msg.textContent='Prueba con un número un poco más alto ↑';}
  else{msg.textContent='Prueba con un número un poco más bajo ↓';}
}
function resetGame(){
  secret=Math.floor(Math.random()*MAX_NUMBER)+1;
  tries=0;
  document.getElementById('tries').textContent='0';
  document.getElementById('guess').value='';
  document.getElementById('gameMsg').textContent='Elegí un nuevo número. Intenta adivinarlo.';
}
