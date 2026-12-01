const vertices=[],aristas=[],caras=[];
function caja(x,y,z,w,h,d){const b=vertices.length;for(const H of [y,y+h])for(const [X,Z] of [[x,z],[x+w,z],[x+w,z+d],[x,z+d]])vertices.push([X,H,Z]);for(let i=0;i<4;i++){const j=(i+1)%4;aristas.push([b+i,b+j],[b+i+4,b+j+4],[b+i,b+i+4]);caras.push([b+i,b+j,b+j+4,b+i+4]);}caras.push([b+3,b+2,b+1,b],[b+4,b+5,b+6,b+7]);}
caja(-1,-.65,-.55,2,.95,1.1);caja(-1.08,.3,-.6,2.16,.25,1.2);caja(-.18,.05,-.63,.36,.35,.12);
export default {nombre:'Cofre ceremonial',vertices,aristas,caras};
