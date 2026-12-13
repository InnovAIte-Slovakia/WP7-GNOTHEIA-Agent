/**
 * RQL (Resource Query Language) parser + serializer for ng-base.
 *
 * Adapted from the reference implementation (used under the BSD option of its
 * AFL-2.1/BSD dual license):
 * - https://github.com/HarperFast/rql/blob/master/parser.js
 * - https://github.com/HarperFast/rql/blob/master/query.js
 * Copyright (c) Kris Zyp and contributors.
 * See THIRD_PARTY_NOTICES.md in this library for the full license text.
 *
 * Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
 *
 * Supports the normalized call syntax used across GTI/GKO3 backends, e.g.:
 * - `eq(customerId,ACME%20Corp)`
 * - `in(workflow.state,(open,inProgress))`
 * - `or(eq(solver,u1),eq(_revision.created.user,u1))`
 * - `ge(dueDate,2024-01-01)&le(dueDate,2024-12-31)`
 *
 * Values are percent-encoded/decoded the same way as the `rql` template tag
 * (see `./rql.ts`, uses `uri.encodeRqlValue`).
 */

import { uri } from '@gjax/uri';
import { isArray, isBoolean, isNumber } from 'lodash-es';

export type RqlPrimitive = string | number | boolean | null;

export interface RqlTerm {
  name: string;
  args: RqlArg[];
}

export type RqlArg = RqlTerm | RqlPrimitive | RqlArg[];

/** Operators that take a single (possibly optional) value argument after the property. */
const SINGLE_VALUE_OPERATORS = new Set([
  'eq', 'ne', 'lt', 'le', 'gt', 'ge', 'contains', 'exists', 'match', 'recurse', 'distinct'
]);

/** Operators that take a list of values as their second argument. */
const LIST_VALUE_OPERATORS = new Set(['in', 'nin', 'out']);

const AUTO_CONVERTED: Record<string, RqlPrimitive> = {
  true: true,
  false: false,
  null: null
};

const NAME_CHAR = /[A-Za-z0-9_%$*+.\-:]/;
const VALUE_CHAR = /[^,()&|]/;

function isNameChar(c: string): boolean {
  return NAME_CHAR.test(c);
}

function isValueChar(c: string): boolean {
  return c !== '' && VALUE_CHAR.test(c);
}

/**
 * Converts a raw (still percent-encoded) RQL value token into a JS primitive.
 * Mirrors the `auto` converter from the reference parser.js.
 */
function convertValue(raw: string): RqlPrimitive {
  if (raw === '') {
    return '';
  }
  if (Object.prototype.hasOwnProperty.call(AUTO_CONVERTED, raw)) {
    return AUTO_CONVERTED[raw];
  }
  const number = +raw;
  if (!isNaN(number) && number.toString() === raw) {
    return number;
  }
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

/**
 * Parses an RQL query string into a term tree.
 *
 * @returns the root {@link RqlTerm}, or `null` for an empty/whitespace query.
 * @throws {Error} when the query is syntactically invalid (mismatched parens,
 *                 mixed conjunctions without grouping, etc.).
 */
function assertBalancedParentheses(src: string): void {
  let depth = 0;
  for (let i = 0; i < src.length; i++) {
    if (src[i] === '(') {
      depth++;
    } else if (src[i] === ')') {
      depth--;
      if (depth < 0) {
        throw new Error(`Unexpected ')' in RQL query at position ${i}`);
      }
    }
  }
  if (depth > 0) {
    throw new Error(`Missing ${depth} closing parenthesis(es) in RQL query`);
  }
}

/** Known operators must carry at least one argument; functions such as
 *  `currentUser()` are legal RQL and may be called without arguments. */
const ARG_REQUIRED_OPERATORS = new Set([...SINGLE_VALUE_OPERATORS, ...LIST_VALUE_OPERATORS]);

function assertValidTree(term: RqlTerm): void {
  if (term.args.length === 0 && (term.name === 'and' || term.name === 'or' || ARG_REQUIRED_OPERATORS.has(term.name))) {
    throw new Error(`Operator '${term.name}' in RQL query expects at least one argument`);
  }
  for (const arg of term.args) {
    if (isRqlTerm(arg)) {
      assertValidTree(arg);
    }
  }
}

export function parseRql(query: string | null | undefined): RqlTerm | null {
  const src = (query ?? '').trim();
  if (!src) {
    return null;
  }
  assertBalancedParentheses(src);

  let pos = 0;

  function peek(): string {
    return pos < src.length ? src[pos] : '';
  }

  function readName(): string {
    let name = '';
    while (pos < src.length && isNameChar(peek())) {
      name += src[pos];
      pos++;
    }
    return name;
  }

  function readValue(): string {
    let value = '';
    while (pos < src.length && isValueChar(peek())) {
      value += src[pos];
      pos++;
    }
    return value;
  }

  function parseArg(): RqlArg {
    // Nested term (non-empty name followed by '(')
    const save = pos;
    const name = readName();
    if (name !== '' && peek() === '(') {
      pos = save;
      return parseTerm();
    }
    if (peek() === '(') {
      // array group: (a,b,c)
      pos = save;
      pos++; // consume '('
      const arr: RqlArg[] = [];
      while (pos < src.length && peek() !== ')') {
        if (peek() === ',') {
          pos++;
          continue;
        }
        arr.push(parseArg());
        if (peek() === ',') {
          pos++;
        }
      }
      if (peek() === ')') {
        pos++;
      }
      return arr;
    }
    // plain value (name was just the leading part of a value token)
    pos = save;
    return convertValue(readValue());
  }

  function parseTerm(): RqlTerm {
    const name = readName();
    const term: RqlTerm = { name, args: [] };
    if (peek() !== '(') {
      term.args.push(convertValue(readValue()));
      return term;
    }
    pos++; // consume '('
    while (pos < src.length && peek() !== ')') {
      if (peek() === ',') {
        pos++;
        continue;
      }
      term.args.push(parseArg());
      if (peek() === ',') {
        pos++;
      }
    }
    if (peek() === ')') {
      pos++;
    }
    return term;
  }

  const first = parseTerm();
  if (peek() !== '&' && peek() !== '|') {
    if (pos < src.length) {
      throw new Error(`Illegal character in RQL query at position ${pos}: '${src[pos]}'`);
    }
    assertValidTree(first);
    return first;
  }

  const conjunction = peek();
  const root: RqlTerm = { name: conjunction === '&' ? 'and' : 'or', args: [first] };
  while (pos < src.length && (peek() === '&' || peek() === '|')) {
    const c = peek();
    if (c !== conjunction) {
      throw new Error('Can not mix conjunctions within a group, use paranthesis around each set of same conjuctions (& and |)');
    }
    pos++;
    root.args.push(parseTerm());
  }
  if (pos < src.length) {
    throw new Error(`Illegal character in RQL query at position ${pos}: '${src[pos]}'`);
  }
  assertValidTree(root);
  return root;
}

function isRqlTerm(arg: RqlArg): arg is RqlTerm {
  return !!arg && typeof arg === 'object' && !isArray(arg) && 'name' in arg && 'args' in arg;
}

function encodeValue(v: RqlPrimitive): string {
  if (v === null) {
    return 'null';
  }
  if (isBoolean(v)) {
    return v ? 'true' : 'false';
  }
  if (isNumber(v)) {
    return `${v}`;
  }
  return uri.encodeRqlValue(v);
}

function serializeArg(arg: RqlArg): string {
  if (isRqlTerm(arg)) {
    if (arg.name === 'and') {
      // A nested explicit and(...) inside or(...)/other terms must keep its wrapper.
      return `and(${arg.args.map(serializeArg).join(',')})`;
    }
    return stringifyRql(arg);
  }
  if (isArray(arg)) {
    return `(${arg.map(serializeArg).join(',')})`;
  }
  return encodeValue(arg as RqlPrimitive);
}

/**
 * Serializes a parsed term tree back into an RQL string.
 * A root `and` term is emitted as `a(...)&b(...)`, everything else as call syntax.
 */
export function stringifyRql(term: RqlTerm): string {
  if (term.name === 'and') {
    return term.args.map(serializeArg).join('&');
  }
  if (term.name === 'or') {
    return `or(${term.args.map(serializeArg).join(',')})`;
  }
  return `${term.name}(${term.args.map(serializeArg).join(',')})`;
}

const NORMALIZED_CONJUNCTIONS = new Set(['and', 'or']);

/**
 * Removes all whitespace from an RQL query.
 *
 * Safe because in the normalized call syntax every value is percent-encoded
 * (spaces become `%20`), so whitespace is never significant inside a token.
 */
export function normalizeRqlWhitespace(query: string | null | undefined): string {
  return (query ?? '').replace(/\s+/g, '');
}

/**
 * Checks whether an RQL query string is syntactically valid.
 * An empty / null value counts as valid (it means "no filter").
 *
 * @example
 * isValidRql('or(eq(solver,u1), eq(state,completed))') // → true
 * isValidRql('or(eq(solver,u1),')                     // → false
 */
export function isValidRql(query: string | null | undefined): boolean {
  const src = normalizeRqlWhitespace(query);
  if (!src) {
    return true;
  }
  try {
    parseRql(src);
    return true;
  } catch {
    return false;
  }
}

function formatArg(arg: RqlArg, depth: number, indent: string): string {
  if (isRqlTerm(arg)) {
    return formatRqlNode(arg, depth, indent);
  }
  if (isArray(arg)) {
    return `(${arg.map((item) => formatArg(item, depth + 1, indent)).join(',')})`;
  }
  return encodeValue(arg);
}

function formatRqlNode(term: RqlTerm, depth: number, indent: string): string {
  if (!NORMALIZED_CONJUNCTIONS.has(term.name)) {
    return `${term.name}(${term.args.map((a) => formatArg(a, depth + 1, indent)).join(',')})`;
  }
  const lines = term.args.map((a, i) =>
    `${indent.repeat(depth + 1)}${formatArg(a, depth + 1, indent)}${i < term.args.length - 1 ? ',' : ''}`
  );
  return `${term.name}(\n${lines.join('\n')}\n${indent.repeat(depth)}` + ')';
}

/**
 * Formats an RQL query string into its normalized multi-line form:
 * every `and`/`or` term spans multiple lines, one operand per line,
 * indented by 2 spaces per nesting level, with trailing commas.
 *
 * ```
 * or(
 *   eq(solver,currentUser()),
 *   and(
 *     eq(_revision.created.user,currentUser()),
 *     exists(solver,false)
 *   ),
 *   eq(approver,currentUser())
 * )
 * ```
 *
 * @param query RQL query in any whitespace layout.
 * @param indent indentation unit per nesting level (default 2 spaces).
 * @returns the formatted (possibly multi-line) RQL string, or `null` for an empty query.
 * @throws {Error} when the query is syntactically invalid.
 */
export function formatRql(query: string | null | undefined, indent: string = '  '): string | null {
  const src = normalizeRqlWhitespace(query);
  if (!src) {
    return null;
  }
  return formatRqlNode(parseRql(src), 0, indent);
}

function findFieldTerm(term: RqlTerm, field: string): RqlTerm | null {
  if (typeof term.args[0] === 'string' && term.args[0] === field) {
    return term;
  }
  for (const arg of term.args) {
    if (isRqlTerm(arg)) {
      const found = findFieldTerm(arg, field);
      if (found) {
        return found;
      }
    }
  }
  return null;
}

export interface RqlFieldValues {
  operator: string;
  values: RqlPrimitive[];
}

/**
 * Extracts the value(s) bound to a single field from an RQL query string.
 *
 * @example
 * rqlFieldValues('in(workflow.state,(open,inProgress))', 'workflow.state')
 * // → { operator: 'in', values: ['open', 'inProgress'] }
 */
export function rqlFieldValues(query: string | null | undefined, field: string): RqlFieldValues | null {
  const term = parseRql(query);
  if (!term) {
    return null;
  }
  const found = findFieldTerm(term, field);
  if (!found) {
    return null;
  }
  if (LIST_VALUE_OPERATORS.has(found.name)) {
    const list = found.args[1];
    const values = isArray(list)
      ? list.filter((item) => !isRqlTerm(item) && !isArray(item)) as RqlPrimitive[]
      : [list as RqlPrimitive];
    return { operator: found.name, values };
  }
  if (SINGLE_VALUE_OPERATORS.has(found.name)) {
    return { operator: found.name, values: [found.args[1] as RqlPrimitive] };
  }
  return { operator: found.name, values: found.args.slice(1) as RqlPrimitive[] };
}
