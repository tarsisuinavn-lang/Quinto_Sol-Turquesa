// Rotaciones alrededor del origen. Ángulos en radianes; orden X, Y, Z.
export function rotarVertice([x,y,z], {x: ax=0,y: ay=0,z: az=0} = {}) {
  const cx=Math.cos(ax), sx=Math.sin(ax);
  const cy=Math.cos(ay), sy=Math.sin(ay);
  const cz=Math.cos(az), sz=Math.sin(az);
  [y,z]=[y*cx-z*sx,y*sx+z*cx];
  [x,z]=[x*cy+z*sy,-x*sy+z*cy];
  [x,y]=[x*cz-y*sz,x*sz+y*cz];
  return [x,y,z];
}
export function rotarVertices(vertices, angulos) {
  return vertices.map(v=>rotarVertice(v,angulos));
}
