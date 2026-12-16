import assert from 'node:assert/strict';
import {test} from 'node:test';
import {FACES,inverseMove,moveForTurn,parseMove,rotateCoord} from '../src/cubeMoves.ts';

test('rejects unknown or unsupported notation',()=>{
 for(const value of ['', 'X', 'U2', 'RR', 'u', "F''", ' U', 'U\n']){
  assert.equal(parseMove(value),null,value);
 }
});

test('all twelve turns use the same signed rotation as the animated angle',()=>{
 for(const face of FACES)for(const move of [face,face+"'"]){
  const {axis,quarter,angle}=parseMove(move);
  assert.equal(moveForTurn(face,quarter),move);
  for(const x of [-1,0,1])for(const y of [-1,0,1])for(const z of [-1,0,1]){
   const p={x,y,z};
   const dot=axis.x*x+axis.y*y+axis.z*z;
   const cross={x:axis.y*z-axis.z*y,y:axis.z*x-axis.x*z,z:axis.x*y-axis.y*x};
   const actual=rotateCoord(p,axis,quarter);
   for(const k of ['x','y','z']){
    const expected=p[k]*Math.cos(angle)+cross[k]*Math.sin(angle)+axis[k]*dot*(1-Math.cos(angle));
    assert.ok(Math.abs(actual[k]-expected)<1e-12,`${move} ${k}`);
   }
  }
 }
});

test('inverse and four-turn identity restore each point',()=>{
 for(const face of FACES){
  const turn=parseMove(face), inverse=parseMove(inverseMove(face));
  for(const point of [{x:1,y:0,z:-1},{x:-1,y:1,z:0},{x:0,y:0,z:0}]){
   const step=(p)=>rotateCoord(p,turn.axis,turn.quarter);
   assert.deepEqual(rotateCoord(step(point),inverse.axis,inverse.quarter),point);
   assert.deepEqual(step(step(step(step(point)))),point);
  }
 }
});
