export const FACES=['U','R','F','D','L','B'] as const;
export type Face=typeof FACES[number];
export type Move=`${Face}${''|"'"}`;
export type Coord={x:number;y:number;z:number};
export type QuarterTurn=1|-1;

export const NORMALS:Readonly<Record<Face,Coord>>={
 U:{x:0,y:1,z:0},D:{x:0,y:-1,z:0},R:{x:1,y:0,z:0},
 L:{x:-1,y:0,z:0},F:{x:0,y:0,z:1},B:{x:0,y:0,z:-1}
};

export function parseMove(value:string){
 if(!/^[URFDLB]'?$/.test(value))return null;
 const face=value[0] as Face;
 const base=baseTurn(face);
 const quarter:QuarterTurn=value.length===1?base:inverseTurn(base);
 return{face,axis:NORMALS[face],quarter,angle:quarter*Math.PI/2};
}

export function moveForTurn(face:Face,quarter:QuarterTurn):Move{
 return quarter===baseTurn(face)?face:`${face}'`;
}

export function inverseMove(move:Move):Move{
 const face=move[0] as Face;
 return move.length===1?`${face}'`:face;
}

// Preserve the cube's existing visual move labels for all six faces.
function baseTurn(face:Face):QuarterTurn{
 return NORMALS[face].y?1:-1;
}

function inverseTurn(quarter:QuarterTurn):QuarterTurn{
 return quarter===1?-1:1;
}

// Exact integer rotation, matching THREE's right-handed positive angle.
export function rotateCoord(p:Coord,a:Coord,quarter:QuarterTurn):Coord{
 // Clone on-axis points and normalize negative zero from integer products.
 const clean=(n:number)=>n===0?0:n;
 if(a.x)return{x:p.x,y:clean(-quarter*a.x*p.z),z:clean(quarter*a.x*p.y)};
 if(a.y)return{x:clean(quarter*a.y*p.z),y:p.y,z:clean(-quarter*a.y*p.x)};
 return{x:clean(-quarter*a.z*p.y),y:clean(quarter*a.z*p.x),z:p.z};
}
