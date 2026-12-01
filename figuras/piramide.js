const vertices=[],aristas=[],caras=[];
for(let nivel=0;nivel<5;nivel++){
 const r=1.45-nivel*0.24,y=-1+nivel*0.36,b=vertices.length;
 for(const h of [y,y+0.36])for(const [x,z] of [[-r,-r],[r,-r],[r,r],[-r,r]])vertices.push([x,h,z]);
 for(let i=0;i<4;i++){const j=(i+1)%4;aristas.push([b+i,b+j],[b+4+i,b+4+j],[b+i,b+4+i]);caras.push([b+i,b+j,b+4+j,b+4+i]);}
 caras.push([b+3,b+2,b+1,b],[b+4,b+5,b+6,b+7]);
}
export default {nombre:'Pirámide escalonada',vertices,aristas,caras};
