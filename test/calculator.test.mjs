import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateQuote as calc } from '../src/calculator.js';
const base={quantity:5,unitPrice:12000,discount:10,shipping:1990};
test('standard order',()=>assert.deepEqual(calc(base),{subtotal:60000,savings:6000,shipping:1990,total:55990}));
test('zero discount',()=>assert.equal(calc({...base,discount:0}).total,61990));
test('full discount retains shipping',()=>assert.equal(calc({...base,discount:100}).total,1990));
test('round discount to HUF',()=>assert.equal(calc({quantity:1,unitPrice:15,discount:10,shipping:0}).total,13));
test('zero price and shipping',()=>assert.equal(calc({...base,unitPrice:0,shipping:0}).total,0));
test('maximum allowed values',()=>assert.equal(calc({quantity:10000,unitPrice:10000000,discount:0,shipping:10000000}).total,100010000000));
for(const [field,value] of [['quantity',0],['quantity',1.5],['unitPrice',-1],['discount',101],['shipping',NaN],['quantity',10001],['discount','10']]) {
  test(`reject ${field}=${value}`,()=>assert.throws(()=>calc({...base,[field]:value}),RangeError));
}
