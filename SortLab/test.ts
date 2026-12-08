import {methods,trace} from './app/engine.ts';
import assert from 'node:assert/strict';
let count=0;for(const name of Object.keys(methods)){for(const a of [[],[1],[4,1,3,1,-2],[0,0,0],[9,8,7,6,5,4,3,2,1],...Array.from({length:40},()=>Array.from({length:12},()=>Math.floor(Math.random()*20)-10))]){assert.deepEqual(trace(name,a).at(-1)!.a,[...a].sort((x,y)=>x-y),name);count++}}console.log(count+' sorting cases passed')
