// Escala uniforme seguida de traslación (coordenadas del mundo).
export function transformar(vertices,{x=0,y=0,z=0,escala=1}={}){
 return vertices.map(([a,b,c])=>[a*escala+x,b*escala+y,c*escala+z]);
}
