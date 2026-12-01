// Controles independientes del renderizador.
export function crearControlesRotacion(canvas, angulos={x:0,y:0,z:0}, paso=0.08) {
  const teclas={w:['x',1],s:['x',-1],a:['y',-1],d:['y',1],q:['z',-1],e:['z',1]};
  const anterior=canvas.style.touchAction;
  canvas.style.touchAction='none';
  let puntero=null, px=0, py=0;
  function teclado(e) {
    if(e.ctrlKey||e.altKey||e.metaKey||e.target?.closest?.('input,textarea,select,[contenteditable]')) return;
    const k=e.key.toLowerCase();
    if(k==='r') { angulos.x=angulos.y=angulos.z=0; e.preventDefault(); }
    else if(teclas[k]) { const [eje,signo]=teclas[k]; angulos[eje]+=signo*paso; e.preventDefault(); }
  }
  function inicio(e) {
    if(puntero!==null||e.button!==0) return;
    puntero=e.pointerId; px=e.clientX; py=e.clientY;
    canvas.setPointerCapture(puntero);
  }
  function mover(e) {
    if(e.pointerId!==puntero) return;
    angulos.y+=(e.clientX-px)*0.01; angulos.x+=(e.clientY-py)*0.01;
    px=e.clientX; py=e.clientY;
  }
  function fin(e) { if(e.pointerId===puntero) puntero=null; }
  const eventos=[['pointerdown',inicio],['pointermove',mover],['pointerup',fin],['pointercancel',fin],['lostpointercapture',fin]];
  eventos.forEach(([n,f])=>canvas.addEventListener(n,f));
  window.addEventListener('keydown',teclado);
  return {angulos, destruir(){ eventos.forEach(([n,f])=>canvas.removeEventListener(n,f)); window.removeEventListener('keydown',teclado); canvas.style.touchAction=anterior; }};
}
