import piramide from '../figuras/piramide.js';
import daga from '../figuras/daga.js';
import cofre from '../figuras/cofre.js';
import {crearSol} from '../figuras/sol.js';
import {rotarVertices} from './rotacion.js';
import {crearControlesRotacion} from './controles-rotacion.js';
import {transformar} from './transformaciones.js';
import {crearSelector,controlesTransformacion} from './selector.js';
import {controlesSol} from './controles-parametricos.js';
const $=id=>document.getElementById(id);
const canvas=$('visor'),ctx=canvas.getContext('2d');
const angulos={x:0.3,y:0.5,z:0},estado={x:0,y:0,z:0,escala:1};
const figuras=[piramide,daga,cofre,crearSol()];
let figura=piramide;
crearControlesRotacion(canvas,angulos);
crearSelector($('figura'),figuras,f=>{figura=f;$('panel-sol').hidden=$('figura').value!=='3';});
const rotInputs={};
for(const eje of ['x','y','z']){
 const l=document.createElement('label'),s=document.createElement('input'),o=document.createElement('output');
 s.type='range';s.min=-180;s.max=180;s.step=1;s.oninput=()=>angulos[eje]=Number(s.value)*Math.PI/180;
 l.append(eje.toUpperCase(),s,o);$('rotacion').append(l);rotInputs[eje]=[s,o];
}
function actualizarSol(f){figuras[3]=f;if($('figura').value==='3')figura=f;}
function montarControles(){
 $('transformaciones').replaceChildren();controlesTransformacion($('transformaciones'),estado);
 $('parametros').replaceChildren();controlesSol($('parametros'),actualizarSol);
}
montarControles();
$('reset').onclick=()=>{
 Object.assign(angulos,{x:0,y:0,z:0});Object.assign(estado,{x:0,y:0,z:0,escala:1});
 actualizarSol(crearSol());montarControles();
};
export function proyectar([x,y,z],ancho,alto){
 // Proyección perspectiva: cámara a distancia 8, plano focal 720.
 const profundidad=8+z;if(profundidad<=0.1)return null;
 const factor=720/profundidad;return [ancho/2+x*factor,alto/2-y*factor];
}
function dibujar(){
 ctx.clearRect(0,0,canvas.width,canvas.height);
 // Rotación matricial, escala uniforme, traslación y proyección perspectiva.
 const puntos=transformar(rotarVertices(figura.vertices,angulos),estado).map(v=>proyectar(v,canvas.width,canvas.height));
 ctx.beginPath();for(const [a,b] of figura.aristas){if(!puntos[a]||!puntos[b])continue;ctx.moveTo(...puntos[a]);ctx.lineTo(...puntos[b]);}
 ctx.strokeStyle='#66d9c3';ctx.lineWidth=2;ctx.stroke();
 $('datos').textContent=figura.nombre+' · '+figura.vertices.length+' vértices · '+figura.aristas.length+' aristas · '+figura.caras.length+' caras';
 for(const eje of Object.keys(rotInputs)){const [s,o]=rotInputs[eje],d=Math.round(((angulos[eje]*180/Math.PI+180)%360+360)%360-180);s.value=d;o.textContent=d+'°';}
 requestAnimationFrame(dibujar);
}
dibujar();
