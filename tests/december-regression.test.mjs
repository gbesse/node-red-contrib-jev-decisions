import test from 'node:test';
import assert from 'node:assert/strict';
import {decide} from '../src/index.mjs';
test('invalid timeout rejects before snapshotting or provider setup',async()=>{
  for (const timeoutMs of [0, NaN, 1.5, 300001]) {
    const poison = { get enabled() {assert.fail('input touched');} };
    await assert.rejects(decide(poison,{}, {timeoutMs}),/Invalid timeout/);
  }
});
