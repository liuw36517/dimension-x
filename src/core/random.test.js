import test from 'node:test';import assert from 'node:assert/strict';import {rng,hashSeed} from './random.js';
test('same seed produces same random stream',()=>{const a=rng('corridor'),b=rng('corridor');assert.deepEqual(Array.from({length:20},a),Array.from({length:20},b))});
test('different seeds produce different streams',()=>{assert.notEqual(hashSeed('alpha'),hashSeed('beta'))});
test('random values stay in [0,1)',()=>{const r=rng(1234);for(let i=0;i<500;i++){const n=r();assert.ok(n>=0&&n<1)}});
