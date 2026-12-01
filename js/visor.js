import piramide from '../figuras/piramide.js';
import daga from '../figuras/daga.js';
import {rotarVertices} from './rotacion.js';
import {crearControlesRotacion} from './controles-rotacion.js';
const canvas=document.querySelector('#visor'),ctx=canvas.getContext('2d');
const angulos={x:0.3,y:0.5,z:0};
crearControlesRotacion(canvas,angulos);
const figuras=[piramide,daga];
let figura=piramide;
const selector=document.querySelector('#figura');
if(selector){figuras.forEach((f,i)=>selector.add(new Option(f.nombre,String(i))));selector.onchange=()=>figura=figuras[Number(selector.value)];}
export function proyectar([x,y,z],ancho,alto){
 // Proyección perspectiva: cámara a distancia 6, plano focal 550.
 const profundidad=6+z;
 if(profundidad<=0.1)return null;
 const factor=550/profundidad;
 return [ancho/2+x*factor,alto/2-y*factor];
}
function dibujar(){
 ctx.clearRect(0,0,canvas.width,canvas.height);
 // Las matrices de rotación se aplican antes de proyectar.
 const puntos=rotarVertices(figura.vertices,angulos).map(v=>proyectar(v,canvas.width,canvas.height));
 ctx.beginPath();
 for(const [a,b] of figura.aristas){if(!puntos[a]||!puntos[b])continue;ctx.moveTo(...puntos[a]);ctx.lineTo(...puntos[b]);}
 ctx.strokeStyle='#66d9c3';ctx.lineWidth=2;ctx.stroke();
 const datos=document.querySelector('#datos');if(datos)datos.textContent=figura.nombre+' · '+figura.vertices.length+' vértices · '+figura.aristas.length+' aristas';
 requestAnimationFrame(dibujar);
}
dibujar();
