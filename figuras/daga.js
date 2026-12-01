// Figura decorativa ficticia de Quinto Sol, en unidades normalizadas.
const vertices=[], aristas=[], caras=[];
function prisma(contorno, profundidad) {
  const inicio=vertices.length, n=contorno.length;
  for(const z of [-profundidad/2,profundidad/2])
    for(const [x,y] of contorno) vertices.push([x,y,z]);
  for(let i=0;i<n;i++){
    const j=(i+1)%n;
    aristas.push([inicio+i,inicio+j],[inicio+n+i,inicio+n+j],[inicio+i,inicio+n+i]);
    caras.push([inicio+i,inicio+j,inicio+n+j,inicio+n+i]);
  }
  caras.push(Array.from({length:n},(_,i)=>inicio+n-1-i),Array.from({length:n},(_,i)=>inicio+n+i));
}
prisma([[0,1.65],[-0.32,0.95],[-0.43,0.35],[-0.22,0.05],[0.22,0.05],[0.43,0.35],[0.32,0.95]],0.16);
prisma([[-0.55,0.05],[-0.55,-0.16],[0.55,-0.16],[0.55,0.05]],0.30);
prisma([[-0.16,-0.16],[-0.20,-1.05],[0.20,-1.05],[0.16,-0.16]],0.28);
prisma([[-0.28,-1.05],[-0.18,-1.30],[0.18,-1.30],[0.28,-1.05]],0.34);
export const daga={nombre:'Daga de obsidiana',vertices,aristas,caras};
export default daga;
