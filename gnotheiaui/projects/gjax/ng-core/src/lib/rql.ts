import { Query, knownOperators, updateQueryMethods } from 'rql/query';

knownOperators.push('like', 'rlike');
updateQueryMethods();

export const Q = (...args) => new Query(...args);

function buildOp(name: string) {
  return (...args) => ({ name, args });
}

// those methods are not used for chaining, just to create arguments, mostly for or() knownOperators
// example Q().eq('foo', 'a').or(eq('bar', 10),le('baz',20)) --> eq(foo,a)&or(eq(bar,10),le(baz,20))

// this should be all knownOperators
export const aggregate = buildOp('aggregate');
export const and = buildOp('and');
export const between = buildOp('between');
export const contains = buildOp('contains');
export const count = buildOp('count');
export const distinct = buildOp('distinct');
export const eq = buildOp('eq');
export const excludes = buildOp('excludes');
export const first = buildOp('first');
export const ge = buildOp('ge');
export const gt = buildOp('gt');
export const _in = buildOp('in'); // alias (reserved word)
export { _in as inOp, _in as inn }; // other aliases
export const le = buildOp('le');
export const like = buildOp('like');
export const limit = buildOp('limit');
export const lt = buildOp('lt');
export const match = buildOp('match');
export const max = buildOp('max');
export const mean = buildOp('mean');
export const min = buildOp('min');
export const ne = buildOp('ne');
export const one = buildOp('one');
export const or = buildOp('or');
export const out = buildOp('out');
export const recurse = buildOp('recurse');
export const rlike = buildOp('rlike');
export const select = buildOp('select');
export const sort = buildOp('sort');
export const sum = buildOp('sum');
export const valuescount = buildOp('valuescount');
