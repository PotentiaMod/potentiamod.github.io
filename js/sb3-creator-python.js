(window["webpackJsonpGUI"] = window["webpackJsonpGUI"] || []).push([["sb3-creator-python"],{

/***/ "./src/lib/sb3-creator-python.js":
/*!***************************************!*\
  !*** ./src/lib/sb3-creator-python.js ***!
  \***************************************/
/*! exports provided: default, Translator */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return pythonToPseudocode; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Translator", function() { return Translator; });
/* harmony import */ var _sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sb3-creator-scratchruntime.js */ "./src/lib/sb3-creator-scratchruntime.js");


// Python (restricted subset) -> Brickwright pseudocode.
//
// This is the back half of the round-trip: blocks -> Python (generatePython) and
// Python -> pseudocode -> blocks (this file + SB3Creator.parse). It targets exactly
// the "algorithmic subset" the emitter produces — assignments, if/elif/else, while,
// for-range, print/input, def, arithmetic, comparisons, `_eq`, and list ops — plus
// idiomatic hand-written Python in the same shape. Anything outside the subset (real
// sprite/pen/sensing behaviour) lives in the blocks, not the text, so it is dropped
// with a warning rather than guessed at.
//
// Pipeline: tokenize (indentation-aware) -> parse to a small statement/expression AST
// -> translate to pseudocode lines. Kept dependency-free and self-contained so it can
// be unit-tested and vendored into the editor alongside the compiler.

// ---- Tokenizer -------------------------------------------------------------------

const KEYWORDS = new Set(['if', 'elif', 'else', 'while', 'for', 'in', 'def', 'return', 'pass', 'del', 'and', 'or', 'not', 'True', 'False', 'None', 'global', 'import', 'from', 'as', 'break', 'continue', 'range']);
const OPS = ['**', '//', '==', '!=', '<=', '>=', '+=', '-=', '*=', '/=', '%=', '(', ')', '[', ']', '{', '}', ',', ':', '.', '+', '-', '*', '/', '%', '<', '>', '='];
class Tokenizer {
  constructor(src) {
    this.src = src.replace(/\r\n?/g, '\n');
    this.i = 0;
    this.line = 1;
    this.tokens = [];
    this.indents = [0];
    this.bracketDepth = 0;
    this.atLineStart = true;
    this._pendingComment = ''; // comment-only lines, attached to the next content token
  }
  error(msg) {
    const e = new Error("Python parse error (line ".concat(this.line, "): ").concat(msg));
    e.isPyParseError = true;
    throw e;
  }
  tokenize() {
    const s = this.src;
    while (this.i < s.length) {
      if (this.atLineStart && this.bracketDepth === 0) {
        this.handleIndent();
        if (this.i >= s.length) break;
      }
      const c = s[this.i];
      if (c === '\n') {
        this.i++;
        if (this.bracketDepth === 0) {
          this.pushNewline();
          this.atLineStart = true;
          this.line++;
        } else {
          this.line++;
        }
        continue;
      }
      if (c === ' ' || c === '\t') {
        this.i++;
        continue;
      }
      if (c === '#') {
        while (this.i < s.length && s[this.i] !== '\n') this.i++;
        continue;
      }
      if (c === '\\' && s[this.i + 1] === '\n') {
        this.i += 2;
        this.line++;
        continue;
      }
      if (c === '"' || c === "'") {
        this.readString(c);
        continue;
      }
      if (/[0-9]/.test(c) || c === '.' && /[0-9]/.test(s[this.i + 1] || '')) {
        this.readNumber();
        continue;
      }
      if (/[A-Za-z_]/.test(c)) {
        this.readName();
        continue;
      }
      this.readOp();
    }
    // close out any open indents
    if (this.tokens.length && this.tokens[this.tokens.length - 1].type !== 'NEWLINE') this.pushNewline();
    while (this.indents.length > 1) {
      this.indents.pop();
      this.push('DEDENT');
    }
    this.push('EOF');
    return this.tokens;
  }
  handleIndent() {
    const s = this.src;
    let width = 0;
    const start = this.i;
    while (this.i < s.length && (s[this.i] === ' ' || s[this.i] === '\t')) {
      width += s[this.i] === '\t' ? 8 - width % 8 : 1;
      this.i++;
    }
    // Blank or comment-only line: no indent tokens. A comment-only line is a
    // leading comment for the next statement -- capture its text.
    if (this.i >= s.length || s[this.i] === '\n' || s[this.i] === '#') {
      this.atLineStart = false;
      if (s[this.i] === '#') {
        this.i++; // skip '#'
        if (s[this.i] === ' ') this.i++; // skip one leading space
        let text = '';
        while (this.i < s.length && s[this.i] !== '\n') {
          text += s[this.i];
          this.i++;
        }
        this._pendingComment = this._pendingComment ? "".concat(this._pendingComment, "\n").concat(text) : text;
      }
      return;
    }
    this.atLineStart = false;
    const cur = this.indents[this.indents.length - 1];
    if (width > cur) {
      this.indents.push(width);
      this.push('INDENT');
    } else if (width < cur) {
      while (this.indents.length > 1 && width < this.indents[this.indents.length - 1]) {
        this.indents.pop();
        this.push('DEDENT');
      }
      if (this.indents[this.indents.length - 1] !== width) this.error("inconsistent indentation");
    }
    void start;
  }
  pushNewline() {
    const last = this.tokens[this.tokens.length - 1];
    if (last && last.type !== 'NEWLINE' && last.type !== 'INDENT' && last.type !== 'DEDENT') this.push('NEWLINE');
  }
  push(type, value) {
    const tok = {
      type,
      value,
      line: this.line
    };
    // Attach a buffered leading comment to the first real content token that follows.
    if (this._pendingComment && type !== 'NEWLINE' && type !== 'INDENT' && type !== 'DEDENT' && type !== 'EOF') {
      tok.comment = this._pendingComment;
      this._pendingComment = '';
    }
    this.tokens.push(tok);
  }
  readString(quote) {
    const s = this.src;
    // triple-quoted?
    const triple = s.slice(this.i, this.i + 3) === quote + quote + quote;
    this.i += triple ? 3 : 1;
    let out = '';
    while (this.i < s.length) {
      const c = s[this.i];
      if (c === '\\') {
        const n = s[this.i + 1];
        const map = {
          n: '\n',
          t: '\t',
          r: '\r',
          '\\': '\\',
          "'": "'",
          '"': '"',
          '0': '\0'
        };
        out += map[n] !== undefined ? map[n] : n;
        this.i += 2;
        continue;
      }
      if (triple && s.slice(this.i, this.i + 3) === quote + quote + quote) {
        this.i += 3;
        this.push('STRING', out);
        return;
      }
      if (!triple && c === quote) {
        this.i++;
        this.push('STRING', out);
        return;
      }
      if (!triple && c === '\n') this.error('unterminated string');
      if (c === '\n') this.line++;
      out += c;
      this.i++;
    }
    this.error('unterminated string');
  }
  readNumber() {
    const s = this.src;
    let out = '';
    while (this.i < s.length && /[0-9._eExXaAbBcCdDfF+-]/.test(s[this.i])) {
      // stop a trailing +/- that isn't part of an exponent
      if ((s[this.i] === '+' || s[this.i] === '-') && !/[eE]/.test(s[this.i - 1])) break;
      out += s[this.i];
      this.i++;
    }
    this.push('NUMBER', out);
  }
  readName() {
    const s = this.src;
    let out = '';
    while (this.i < s.length && /[A-Za-z0-9_]/.test(s[this.i])) {
      out += s[this.i];
      this.i++;
    }
    this.push(KEYWORDS.has(out) ? out : 'NAME', out);
  }
  readOp() {
    const s = this.src;
    for (const op of OPS) {
      if (s.slice(this.i, this.i + op.length) === op) {
        if (op === '(' || op === '[' || op === '{') this.bracketDepth++;
        if (op === ')' || op === ']' || op === '}') this.bracketDepth = Math.max(0, this.bracketDepth - 1);
        this.push('OP', op);
        this.i += op.length;
        return;
      }
    }
    this.error("unexpected character \"".concat(s[this.i], "\""));
  }
}

// ---- Parser (statements + Pratt expressions) -------------------------------------

class Parser {
  constructor(tokens) {
    this.toks = tokens;
    this.p = 0;
  }
  peek() {
    let k = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
    return this.toks[this.p + k] || {
      type: 'EOF'
    };
  }
  next() {
    return this.toks[this.p++];
  }
  at(type, value) {
    const t = this.peek();
    return t.type === type && (value === undefined || t.value === value);
  }
  eat(type, value) {
    if (!this.at(type, value)) this.err("expected ".concat(value || type, ", got ").concat(this.peek().type, " ").concat(this.peek().value || ''));
    return this.next();
  }
  err(msg) {
    const e = new Error("Python parse error (line ".concat(this.peek().line || '?', "): ").concat(msg));
    e.isPyParseError = true;
    throw e;
  }
  parseProgram() {
    const body = [];
    while (!this.at('EOF')) {
      if (this.at('NEWLINE')) {
        this.next();
        continue;
      }
      const st = this.parseStatement();
      if (st) body.push(st);
    }
    return {
      type: 'Program',
      body
    };
  }

  // A suite is either a single inline simple-statement after ':' or an INDENT block.
  parseSuite() {
    this.eat('OP', ':');
    if (this.at('NEWLINE')) {
      this.eat('NEWLINE');
      this.eat('INDENT');
      const body = [];
      while (!this.at('DEDENT') && !this.at('EOF')) {
        if (this.at('NEWLINE')) {
          this.next();
          continue;
        }
        const st = this.parseStatement();
        if (st) body.push(st);
      }
      if (this.at('DEDENT')) this.next();
      return body;
    }
    // inline: one or more simple statements on the same line (rare)
    const body = [];
    const st = this.parseSimpleStatement();
    if (st) body.push(st);
    if (this.at('NEWLINE')) this.next();
    return body;
  }
  parseStatement() {
    const t = this.peek();
    const lead = t.comment; // captured leading `# comment`
    const st = this.parseStatementInner(t);
    if (st && lead && !st.comment) st.comment = lead;
    return st;
  }
  parseStatementInner(t) {
    if (t.type === 'if') return this.parseIf();
    if (t.type === 'while') return this.parseWhile();
    if (t.type === 'for') return this.parseFor();
    if (t.type === 'def') return this.parseDef();
    if (t.type === 'import' || t.type === 'from') {
      this.skipToNewline();
      return null;
    }
    if (t.type === 'global') {
      this.skipToNewline();
      return null;
    }
    // Generated driver classes (`class _BoostDriver:`) are re-emitted — skip them.
    if (t.type === 'NAME' && t.value === 'class') {
      while (!this.at('OP', ':') && !this.at('EOF') && !this.at('NEWLINE')) this.next();
      this.skipSuite();
      return null;
    }
    return this.parseSimpleStatement();
  }
  skipToNewline() {
    while (!this.at('NEWLINE') && !this.at('EOF')) this.next();
    if (this.at('NEWLINE')) this.next();
  }
  parseIf(isElif) {
    this.eat(isElif ? 'elif' : 'if');
    const test = this.parseExpr();
    const body = this.parseSuite();
    let orelse = [];
    if (this.at('elif')) orelse = [this.parseIf(true)];else if (this.at('else')) {
      this.eat('else');
      orelse = this.parseSuite();
    }
    return {
      type: 'If',
      test,
      body,
      orelse
    };
  }
  parseWhile() {
    this.eat('while');
    const test = this.parseExpr();
    const body = this.parseSuite();
    return {
      type: 'While',
      test,
      body
    };
  }
  parseFor() {
    this.eat('for');
    const target = this.eat('NAME').value;
    this.eat('in');
    const iter = this.parseExpr();
    const body = this.parseSuite();
    return {
      type: 'For',
      target,
      iter,
      body
    };
  }
  parseDef() {
    this.eat('def');
    const name = this.eat('NAME').value;
    this.eat('OP', '(');
    const args = [];
    while (!this.at('OP', ')')) {
      args.push(this.eat('NAME').value);
      if (this.at('OP', ',')) this.next();
    }
    this.eat('OP', ')');
    // Emitter helper defs (`_eq`, `_rand`) use try/except etc. outside the subset —
    // they're re-emitted by generatePython, so drop them wholesale here.
    if (name.startsWith('_')) {
      this.skipSuite();
      return null;
    }
    const body = this.parseSuite();
    return {
      type: 'Def',
      name,
      args,
      body
    };
  }

  // Consume a suite's tokens without parsing them (for unsupported/helper blocks).
  skipSuite() {
    this.eat('OP', ':');
    if (!this.at('NEWLINE')) {
      this.skipToNewline();
      return;
    }
    this.eat('NEWLINE');
    if (!this.at('INDENT')) return;
    this.eat('INDENT');
    let depth = 1;
    while (depth > 0 && !this.at('EOF')) {
      if (this.at('INDENT')) depth++;else if (this.at('DEDENT')) depth--;
      this.next();
    }
  }
  parseSimpleStatement() {
    const t = this.peek();
    if (t.type === 'pass') {
      this.next();
      this.endSimple();
      return {
        type: 'Pass'
      };
    }
    if (t.type === 'break') {
      this.next();
      this.endSimple();
      return {
        type: 'Break'
      };
    }
    if (t.type === 'continue') {
      this.next();
      this.endSimple();
      return {
        type: 'Continue'
      };
    }
    if (t.type === 'return') {
      this.next();
      let val = null;
      if (!this.at('NEWLINE') && !this.at('EOF')) val = this.parseExpr();
      this.endSimple();
      return {
        type: 'Return',
        value: val
      };
    }
    if (t.type === 'del') {
      this.next();
      const target = this.parseExpr();
      this.endSimple();
      return {
        type: 'Del',
        target
      };
    }
    // expression / assignment / aug-assign
    const target = this.parseExpr();
    if (this.at('OP', '=')) {
      this.next();
      const value = this.parseExpr();
      this.endSimple();
      return {
        type: 'Assign',
        target,
        value
      };
    }
    for (const aug of ['+=', '-=', '*=', '/=', '%=']) {
      if (this.at('OP', aug)) {
        this.next();
        const value = this.parseExpr();
        this.endSimple();
        return {
          type: 'AugAssign',
          op: aug[0],
          target,
          value
        };
      }
    }
    this.endSimple();
    return {
      type: 'Expr',
      value: target
    };
  }
  endSimple() {
    if (this.at('NEWLINE')) this.next();
  }

  // Pratt-style expression parser. Precedence low->high: or, and, not, compare,
  // add/sub, mul/div/mod, unary, power, atom (call/subscript/attribute).
  parseExpr() {
    return this.parseOr();
  }
  parseOr() {
    let l = this.parseAnd();
    while (this.at('or')) {
      this.next();
      l = {
        type: 'Bool',
        op: 'or',
        left: l,
        right: this.parseAnd()
      };
    }
    return l;
  }
  parseAnd() {
    let l = this.parseNot();
    while (this.at('and')) {
      this.next();
      l = {
        type: 'Bool',
        op: 'and',
        left: l,
        right: this.parseNot()
      };
    }
    return l;
  }
  parseNot() {
    if (this.at('not')) {
      this.next();
      return {
        type: 'Not',
        operand: this.parseNot()
      };
    }
    return this.parseCompare();
  }
  parseCompare() {
    let l = this.parseAdd();
    const cmp = () => {
      if (this.at('OP', '<')) return '<';
      if (this.at('OP', '>')) return '>';
      if (this.at('OP', '<=')) return '<=';
      if (this.at('OP', '>=')) return '>=';
      if (this.at('OP', '==')) return '==';
      if (this.at('OP', '!=')) return '!=';
      if (this.at('in')) return 'in';
      if (this.at('not') && this.peek(1).type === 'in') return 'notin';
      return null;
    };
    let op;
    while (op = cmp()) {
      if (op === 'notin') {
        this.next();
        this.next();
      } else if (op === 'in') this.next();else this.next();
      const right = this.parseAdd();
      l = {
        type: 'Compare',
        op,
        left: l,
        right
      };
    }
    return l;
  }
  parseAdd() {
    let l = this.parseMul();
    while (this.at('OP', '+') || this.at('OP', '-')) {
      const op = this.next().value;
      l = {
        type: 'BinOp',
        op,
        left: l,
        right: this.parseMul()
      };
    }
    return l;
  }
  parseMul() {
    let l = this.parseUnary();
    while (this.at('OP', '*') || this.at('OP', '/') || this.at('OP', '%') || this.at('OP', '//')) {
      const op = this.next().value;
      l = {
        type: 'BinOp',
        op,
        left: l,
        right: this.parseUnary()
      };
    }
    return l;
  }
  parseUnary() {
    if (this.at('OP', '-') || this.at('OP', '+')) {
      const op = this.next().value;
      return {
        type: 'Unary',
        op,
        operand: this.parseUnary()
      };
    }
    return this.parsePower();
  }
  parsePower() {
    let l = this.parseAtom();
    if (this.at('OP', '**')) {
      this.next();
      l = {
        type: 'BinOp',
        op: '**',
        left: l,
        right: this.parseUnary()
      };
    }
    return l;
  }
  parseAtom() {
    let node = this.parsePrimary();
    // trailers: call, subscript, attribute
    for (;;) {
      if (this.at('OP', '(')) {
        this.next();
        const args = [];
        while (!this.at('OP', ')')) {
          args.push(this.parseExpr());
          if (this.at('OP', ',')) this.next();
        }
        this.eat('OP', ')');
        node = {
          type: 'Call',
          func: node,
          args
        };
      } else if (this.at('OP', '[')) {
        this.next();
        const index = this.parseExpr();
        this.eat('OP', ']');
        node = {
          type: 'Subscript',
          value: node,
          index
        };
      } else if (this.at('OP', '.')) {
        this.next();
        const attr = this.eat('NAME').value;
        node = {
          type: 'Attribute',
          value: node,
          attr
        };
      } else break;
    }
    return node;
  }
  parsePrimary() {
    const t = this.peek();
    if (t.type === 'NUMBER') {
      this.next();
      return {
        type: 'Num',
        value: t.value
      };
    }
    if (t.type === 'STRING') {
      this.next();
      return {
        type: 'Str',
        value: t.value
      };
    }
    if (t.type === 'True') {
      this.next();
      return {
        type: 'Const',
        value: true
      };
    }
    if (t.type === 'False') {
      this.next();
      return {
        type: 'Const',
        value: false
      };
    }
    if (t.type === 'None') {
      this.next();
      return {
        type: 'Const',
        value: null
      };
    }
    if (t.type === 'range') {
      this.next();
      return {
        type: 'Name',
        id: 'range'
      };
    }
    if (t.type === 'NAME') {
      this.next();
      return {
        type: 'Name',
        id: t.value
      };
    }
    if (this.at('OP', '(')) {
      this.next();
      const e = this.parseExpr();
      this.eat('OP', ')');
      return e;
    }
    if (this.at('OP', '[')) {
      this.next();
      const elts = [];
      while (!this.at('OP', ']')) {
        elts.push(this.parseExpr());
        if (this.at('OP', ',')) this.next();
      }
      this.eat('OP', ']');
      return {
        type: 'List',
        elts
      };
    }
    // dict/set literal (e.g. the generated `_arrays = {}` registry) — not in the
    // subset; consume the balanced braces and return a placeholder so parsing survives.
    if (this.at('OP', '{')) {
      this.skipBalanced('{', '}');
      return {
        type: 'Const',
        value: null
      };
    }
    this.err("unexpected ".concat(t.type, " ").concat(t.value || ''));
    return null;
  }
  skipBalanced(open, close) {
    this.eat('OP', open);
    let depth = 1;
    while (depth > 0 && !this.at('EOF')) {
      if (this.at('OP', open)) depth++;else if (this.at('OP', close)) depth--;
      this.next();
    }
  }
}

// ---- Translator (AST -> pseudocode) ----------------------------------------------

class Translator {
  constructor() {
    this.warnings = [];
    this.lists = new Set(); // names known to be lists
    this.scalars = new Set(); // module-level scalar names (for GLOBAL decls)
    this.usesAnswer = false;
    this.procMap = new Map(); // stripped custom-block fn name -> { proccode, warp }
    this.renameMap = new Map(); // sanitized identifier -> original Scratch name (spaces etc.)
  }
  warn(m) {
    this.warnings.push(m);
  }

  // Strip the generated `s<idx>_` sprite prefix and un-mangle back to the original Scratch
  // name (which may contain spaces/punctuation) via the rename map.
  vname(id) {
    const s = Object(_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_0__["stripSpritePrefix"])(id);
    return this.renameMap.get(s) || s;
  }

  // If `node` is an `<obj>.<method>(args)` call, return {method, args}; else null.
  asObjCall(node, obj) {
    if (node && node.type === 'Call' && node.func.type === 'Attribute' && node.func.value.type === 'Name' && node.func.value.id === obj) {
      return {
        method: node.func.attr,
        args: node.args
      };
    }
    return null;
  }
  asScratch(node) {
    return this.asObjCall(node, 'scratch');
  }
  asStc(node) {
    return this.asObjCall(node, '_stc12');
  }

  /** A `_stc12.<method>(...)` call as its pseudocode sentence, or null. */
  stcCall(node) {
    const c = this.asStc(node);
    if (!c) return null;
    const a = c.args.map(x => this.expr(x));
    const name = Object(_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_0__["unq"])(a[0] || '');
    switch (c.method) {
      case 'setPin':
        {
          const state = Object(_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_0__["unq"])(a[1] || '');
          if (state === 'on' || state === 'off') return "turn ".concat(state, " ").concat(name);
          return "set ".concat(name, " ").concat(state); // high | low
        }
      case 'togglePin':
        return "toggle ".concat(name);
      case 'writePin':
        return "set ".concat(name, " to ").concat(a[1]);
      case 'readPin':
        return "read ".concat(name);
      default:
        return null;
    }
  }
  asArrays(node) {
    return this.asObjCall(node, '_arrays');
  }

  // Map a def name (possibly mangled by the emitter) back to a WHEN hat header,
  // or null if it should be treated as a custom block DEFINE.
  hatHeader(name, args) {
    if (name === 'when_flag_clicked') return 'WHEN flag clicked:';
    if (name === 'when_clicked') return 'WHEN sprite clicked:';
    if (name === 'when_clone_starts') return 'WHEN I start as a clone:';
    let m;
    if (m = /^when_(.+)_key$/.exec(name)) return "WHEN ".concat(m[1].replace(/_/g, ' '), " key pressed:");
    if (m = /^on_(.+)$/.exec(name)) return "WHEN I receive \"".concat(m[1].replace(/_/g, ' '), "\":");
    if (args.length === 0 && /^handler/.test(name)) return 'WHEN flag clicked:';
    return null;
  }

  // Strip coercion wrappers the emitter adds so pseudocode reads cleanly.
  unwrap(node) {
    while (node && node.type === 'Call' && node.func.type === 'Name' && ['str', 'int', 'float'].includes(node.func.id) && node.args.length === 1) node = node.args[0];
    return node;
  }
  expr(nodeRaw) {
    const node = nodeRaw;
    if (!node) return '';
    switch (node.type) {
      case 'Num':
        return node.value;
      case 'Str':
        return JSON.stringify(node.value);
      case 'Const':
        return node.value === true ? 'true' : node.value === false ? 'false' : '""';
      case 'Name':
        return this.vname(node.id);
      case 'Unary':
        {
          const x = this.expr(node.operand);
          if (node.op === '-') return node.operand.type === 'Num' ? "-".concat(x) : "(0 - ".concat(x, ")");
          return x;
        }
      case 'Not':
        return "(not ".concat(this.expr(node.operand), ")");
      case 'Bool':
        return "(".concat(this.expr(node.left), " ").concat(node.op, " ").concat(this.expr(node.right), ")");
      case 'Compare':
        return this.compare(node);
      case 'BinOp':
        return this.binop(node);
      case 'Call':
        return this.callExpr(node);
      case 'Subscript':
        return this.subscript(node);
      case 'List':
        return node.elts.length ? "[".concat(node.elts.map(e => this.expr(e)).join(', '), "]") : '""';
      case 'Ternary':
        this.warn('ternary expression flattened to its true branch');
        return this.expr(node.then);
      case 'Attribute':
        // JS `x.length` (string or list length); other members aren't in the subset.
        if (node.attr === 'length') return "(length of ".concat(this.expr(node.value), ")");
        // Planète Maths constants: math.pi / Math.PI -> pi, math.e / Math.E -> euler.
        if (node.value.type === 'Name' && (node.value.id === 'math' || node.value.id === 'Math')) {
          if (node.attr === 'pi' || node.attr === 'PI') return 'pi';
          if (node.attr === 'e' || node.attr === 'E') return 'euler';
        }
        this.warn("dropped attribute access .".concat(node.attr));
        return '""';
      default:
        this.warn("unsupported expression ".concat(node.type));
        return '""';
    }
  }
  compare(node) {
    const map = {
      '<': '<',
      '>': '>',
      '<=': '<=',
      '>=': '>='
    };
    if (map[node.op]) return "(".concat(this.expr(node.left), " ").concat(map[node.op], " ").concat(this.expr(node.right), ")");
    if (node.op === '==') return "(".concat(this.expr(node.left), " = ").concat(this.expr(node.right), ")");
    if (node.op === '!=') return "(not (".concat(this.expr(node.left), " = ").concat(this.expr(node.right), "))");
    // a in b  ->  (b contains a)   (list-contains or string-contains)
    if (node.op === 'in') return "(".concat(this.expr(this.unwrap(node.right)), " contains ").concat(this.expr(this.unwrap(node.left)), ")");
    if (node.op === 'notin') return "(not (".concat(this.expr(this.unwrap(node.right)), " contains ").concat(this.expr(this.unwrap(node.left)), "))");
    return "(".concat(this.expr(node.left), " = ").concat(this.expr(node.right), ")");
  }
  binop(node) {
    const L = node.left,
      R = node.right;
    // str(a) + str(b)  ->  join
    if (node.op === '+' && this.isStrCall(L) && this.isStrCall(R)) return "(".concat(this.expr(L.args[0]), " join ").concat(this.expr(R.args[0]), ")");
    // a ** b  ->  Planète Maths "to the power of" (no standard Scratch power)
    if (node.op === '**') return "(".concat(this.expr(L), " to the power of ").concat(this.expr(R), ")");
    const map = {
      '+': '+',
      '-': '-',
      '*': '*',
      '/': '/',
      '%': 'mod',
      '//': '/'
    };
    return "(".concat(this.expr(L), " ").concat(map[node.op] || node.op, " ").concat(this.expr(R), ")");
  }
  isStrCall(n) {
    return n && n.type === 'Call' && n.func.type === 'Name' && n.func.id === 'str' && n.args.length === 1;
  }
  callExpr(node) {
    const f = node.func;
    const a = node.args;
    // scratch.<reporter/boolean>(...) -> pseudocode reporter, e.g. scratch.touching("A")
    const sc = this.asScratch(node);
    if (sc) {
      const r = Object(_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_0__["scratchCallToPseudo"])(sc.method, sc.args.map(x => this.expr(x)));
      if (r) return "(".concat(r.text, ")");
      this.warn("unknown scratch.".concat(sc.method, " in expression"));
      return '""';
    }
    const st = this.stcCall(node);
    if (st) return "(".concat(st, ")");
    // _arrays.<reporter/boolean>(...) -> Arrays & Vectors reporter, e.g. _arrays.get("v", 0)
    const ar = this.asArrays(node);
    if (ar) {
      const r = Object(_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_0__["arraysCallToPseudo"])(ar.method, ar.args.map(x => this.expr(x)));
      if (r) return "(".concat(r.text, ")");
      this.warn("unknown _arrays.".concat(ar.method, " in expression"));
      return '""';
    }
    // math.* / random.*
    if (f.type === 'Attribute' && f.value.type === 'Name') {
      const q = "".concat(f.value.id, ".").concat(f.attr);
      if (q === 'random.randint') return "(pick random ".concat(this.expr(a[0]), " to ").concat(this.expr(a[1]), ")");
      const mathUnary = {
        'math.floor': 'floor',
        'math.ceil': 'ceiling',
        'math.sqrt': 'sqrt',
        'math.sin': 'sin',
        'math.cos': 'cos',
        'math.tan': 'tan',
        'math.log': 'ln',
        'math.log10': 'log',
        'math.exp': 'e ^'
      };
      if (mathUnary[q]) {
        // math.sin(math.radians(x)) -> sin of x
        let arg = a[0];
        if (arg && arg.type === 'Call' && arg.func.type === 'Attribute' && arg.func.attr === 'radians') arg = arg.args[0];
        return "(".concat(mathUnary[q], " of ").concat(this.expr(arg), ")");
      }
      // Planète Maths: math.factorial(int(x)) -> factorial of x;
      // JS Math.min/max/pow normalise to math.* here.
      if (q === 'math.factorial') return "(factorial of ".concat(this.expr(this.unwrap(a[0])), ")");
      if (q === 'math.min') return "(min of ".concat(this.expr(a[0]), " and ").concat(this.expr(a[1]), ")");
      if (q === 'math.max') return "(max of ".concat(this.expr(a[0]), " and ").concat(this.expr(a[1]), ")");
      if (q === 'math.pow') return "(".concat(this.expr(a[0]), " to the power of ").concat(this.expr(a[1]), ")");
    }
    if (f.type === 'Name') {
      const id = f.id;
      if (id === '_eq') return "(".concat(this.expr(a[0]), " = ").concat(this.expr(a[1]), ")");
      if (id === '_rand') return "(pick random ".concat(this.expr(a[0]), " to ").concat(this.expr(a[1]), ")");
      if (id === '_fact') return "(factorial of ".concat(this.expr(a[0]), ")");
      if (id === '_sumdigits') return "(sum of digits of ".concat(this.expr(a[0]), ")");
      if (id === '_multiple') return "".concat(this.expr(a[0]), " is multiple of ").concat(this.expr(a[1]));
      // Planète Maths min/max (no standard Scratch equivalent)
      if (id === 'min') return "(min of ".concat(this.expr(a[0]), " and ").concat(this.expr(a[1]), ")");
      if (id === 'max') return "(max of ".concat(this.expr(a[0]), " and ").concat(this.expr(a[1]), ")");
      if (id === 'abs') return "(abs of ".concat(this.expr(a[0]), ")");
      if (id === 'round') return "(round ".concat(this.expr(a[0]), ")");
      if (id === 'len') {
        const x = this.unwrap(a[0]);
        if (x.type === 'Name' && this.lists.has(x.id)) return "(length of ".concat(x.id, ")");
        return "(length of ".concat(this.expr(x), ")");
      }
      if (id === 'str' || id === 'int' || id === 'float') return this.expr(a[0]);
      if (id === 'input') {
        this.usesAnswer = true;
        return 'answer';
      }
    }
    this.warn("dropped call in expression");
    return '""';
  }
  subscript(node) {
    // recover 1-based Scratch index from `base[int(i) - 1]` (or `base[i]`)
    const base = node.value;
    let idx = this.unwrap(node.index);
    let oneBased;
    if (idx.type === 'BinOp' && idx.op === '-' && idx.right.type === 'Num' && Number(idx.right.value) === 1) {
      oneBased = this.expr(this.unwrap(idx.left));
    } else {
      oneBased = "(".concat(this.expr(idx), " + 1)");
    }
    if (base.type === 'Name' && this.lists.has(this.vname(base.id))) return "(item ".concat(oneBased, " of ").concat(this.vname(base.id), ")");
    // string subscript -> letter of
    return "(letter ".concat(oneBased, " of ").concat(this.expr(this.unwrap(base)), ")");
  }

  // Translate a list of statements to indented pseudocode lines.
  block(stmts, indent) {
    const out = [];
    for (const s of stmts) out.push(...this.stmt(s, indent));
    return out;
  }
  pad(n) {
    return '    '.repeat(n);
  }

  // Prepend any leading `#`/`//` comment (captured on the AST node) as pseudocode
  // `# comment` lines, so a comment written in Python/JS survives back to blocks.
  stmt(s, indent) {
    const out = this.stmtCore(s, indent);
    if (s && s.comment && out.length) {
      const p = this.pad(indent);
      const lead = String(s.comment).split('\n').map(l => "".concat(p, "# ").concat(l));
      return lead.concat(out);
    }
    return out;
  }
  stmtCore(s, indent) {
    const p = this.pad(indent);
    switch (s.type) {
      case 'Pass':
      case 'Break':
      case 'Continue':
        return [];
      case 'Return':
        return [p + 'stop this script'];
      case 'Assign':
        return this.assign(s, indent);
      case 'AugAssign':
        {
          const val = s.op === '-' ? "(0 - ".concat(this.expr(s.value), ")") : this.expr(s.value);
          return [p + "change ".concat(this.expr(s.target), " by ").concat(val)];
        }
      case 'Del':
        {
          if (s.target.type === 'Subscript') {
            const _this$listIndex = this.listIndex(s.target),
              name = _this$listIndex.name,
              oneBased = _this$listIndex.oneBased;
            if (name) return [p + "delete ".concat(oneBased, " of ").concat(name)];
          }
          return [];
        }
      case 'Expr':
        return this.exprStmt(s.value, indent);
      case 'If':
        return this.ifStmt(s, indent);
      case 'While':
        return this.whileStmt(s, indent);
      case 'For':
        return this.forStmt(s, indent);
      case 'Def':
        this.warn('nested def is not supported');
        return [];
      default:
        this.warn("unsupported statement ".concat(s.type));
        return [];
    }
  }
  listIndex(sub) {
    const base = sub.value;
    let idx = this.unwrap(sub.index);
    let oneBased;
    if (idx.type === 'BinOp' && idx.op === '-' && idx.right.type === 'Num' && Number(idx.right.value) === 1) oneBased = this.expr(this.unwrap(idx.left));else oneBased = "(".concat(this.expr(idx), " + 1)");
    return {
      name: base.type === 'Name' ? this.vname(base.id) : null,
      oneBased
    };
  }
  assign(s, indent) {
    const p = this.pad(indent);
    // list[i] = v  ->  replace item i of list with v
    if (s.target.type === 'Subscript') {
      const _this$listIndex2 = this.listIndex(s.target),
        name = _this$listIndex2.name,
        oneBased = _this$listIndex2.oneBased;
      if (name) return [p + "replace item ".concat(oneBased, " of ").concat(name, " with ").concat(this.expr(s.value))];
    }
    // JS `xs.length = 0`  ->  clear the list
    if (s.target.type === 'Attribute' && s.target.attr === 'length' && s.target.value.type === 'Name') {
      const ln = this.vname(s.target.value.id);
      this.lists.add(ln);
      return [p + "delete all of ".concat(ln)];
    }
    if (s.target.type !== 'Name') {
      this.warn('unsupported assignment target');
      return [];
    }
    const name = this.vname(s.target.id);
    // x = input(prompt)  ->  ask prompt and wait  (+ bind if not `answer`)
    if (s.value.type === 'Call' && s.value.func.type === 'Name' && s.value.func.id === 'input') {
      this.usesAnswer = true;
      let q = s.value.args[0];
      // emitter wraps as  str(<q>) + " "  -> recover <q>
      if (q && q.type === 'BinOp' && q.op === '+' && this.isStrCall(q.left)) q = q.left.args[0];
      const out = [p + "ask ".concat(this.expr(q), " and wait")];
      if (name !== 'answer') out.push(p + "set ".concat(name, " to answer"));
      return out;
    }
    // x = []  ->  reset list
    if (s.value.type === 'List' && s.value.elts.length === 0) {
      this.lists.add(name);
      return [p + "delete all of ".concat(name)];
    }
    return [p + "set ".concat(name, " to ").concat(this.expr(s.value))];
  }
  exprStmt(e, indent) {
    const p = this.pad(indent);
    if (e.type !== 'Call') return [];
    const f = e.func;
    // scratch.<command>(...) -> pseudocode statement (motion/looks/pen/sound/clones/…).
    // Structure markers (sprite/stage/local/costume) are consumed at the program level.
    const sc = this.asScratch(e);
    if (sc) {
      if (['sprite', 'stage', 'local', 'local_list', 'costume'].includes(sc.method)) return [];
      const r = Object(_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_0__["scratchCallToPseudo"])(sc.method, sc.args.map(x => this.expr(x)));
      if (r) return [p + r.text];
      this.warn("unknown scratch.".concat(sc.method));
      return [];
    }
    const st = this.stcCall(e);
    if (st) return [p + st];
    // _arrays.<command>(...) -> Arrays & Vectors statement, e.g. _arrays.push("v", 5)
    const ar = this.asArrays(e);
    if (ar) {
      const r = Object(_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_0__["arraysCallToPseudo"])(ar.method, ar.args.map(x => this.expr(x)));
      if (r) return [p + r.text];
      this.warn("unknown _arrays.".concat(ar.method));
      return [];
    }
    // list method calls
    if (f.type === 'Attribute' && f.value.type === 'Name') {
      const list = this.vname(f.value.id);
      if (f.attr === 'append') {
        this.lists.add(list);
        return [p + "add ".concat(this.expr(e.args[0]), " to ").concat(list)];
      }
      if (f.attr === 'clear') {
        this.lists.add(list);
        return [p + "delete all of ".concat(list)];
      }
      if (f.attr === 'insert') {
        this.lists.add(list);
        const oneBased = this.recoverIndex(e.args[0]);
        return [p + "insert ".concat(this.expr(e.args[1]), " at ").concat(oneBased, " of ").concat(list)];
      }
      // JS list ops: xs.splice(i-1, 1) delete; xs.splice(i-1, 0, item) insert
      if (f.attr === 'splice') {
        this.lists.add(list);
        const oneBased = this.recoverIndex(e.args[0]);
        if (e.args.length >= 3) return [p + "insert ".concat(this.expr(e.args[2]), " at ").concat(oneBased, " of ").concat(list)];
        return [p + "delete ".concat(oneBased, " of ").concat(list)];
      }
      if (f.value.id === 'time' && f.attr === 'sleep') return [p + "wait ".concat(this.expr(e.args[0]), " seconds")];
    }
    if (f.type === 'Name') {
      const id = f.id;
      if (['print'].includes(id)) return [p + "say ".concat(e.args.map(x => this.expr(x)).join(' join '))];
      // a bare call to a hat function at any level is the emitter's "# run" invocation
      if (this.resolveHat(id, e.args) && e.args.length === 0) return [];
      // a known custom-block call: substitute args back into the proccode template
      const proc = this.procMap.get(Object(_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_0__["stripSpritePrefix"])(id));
      if (proc) {
        let ai = 0;
        const text = proc.proccode.replace(/%[sb]/g, () => this.expr(e.args[ai++]));
        return [p + text];
      }
      // otherwise a best-effort custom-block call
      const blockName = Object(_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_0__["stripSpritePrefix"])(id).replace(/^do_/, '').replace(/_/g, ' ');
      const args = e.args.map(x => this.expr(x)).join(' ');
      return [p + "call: ".concat(blockName).concat(args ? ' ' + args : '')];
    }
    this.warn('dropped expression statement');
    return [];
  }
  recoverIndex(node) {
    const idx = this.unwrap(node);
    if (idx.type === 'BinOp' && idx.op === '-' && idx.right.type === 'Num' && Number(idx.right.value) === 1) return this.expr(this.unwrap(idx.left));
    return "(".concat(this.expr(idx), " + 1)");
  }
  ifStmt(s, indent) {
    const p = this.pad(indent);
    const out = [p + "IF ".concat(this.stripOuterParens(this.expr(s.test)), " THEN:"), ...this.block(s.body, indent + 1)];
    if (s.orelse && s.orelse.length) {
      out.push(p + 'ELSE:');
      out.push(...this.block(s.orelse, indent + 1));
    }
    return out;
  }
  whileStmt(s, indent) {
    const p = this.pad(indent);
    // while True -> FOREVER
    if (s.test.type === 'Const' && s.test.value === true) return [p + 'FOREVER:', ...this.block(s.body, indent + 1)];
    // while not (COND): pass  -> wait until COND
    const onlyPass = s.body.every(b => b.type === 'Pass');
    if (s.test.type === 'Not') {
      const cond = this.stripOuterParens(this.expr(s.test.operand));
      if (onlyPass) return [p + "wait until ".concat(cond)];
      return [p + "REPEAT UNTIL ".concat(cond, ":"), ...this.block(s.body, indent + 1)];
    }
    // general while cond -> REPEAT UNTIL (not cond)
    const inv = "(not ".concat(this.expr(s.test), ")");
    if (onlyPass) return [p + "wait until ".concat(this.expr(s.test))];
    return [p + "REPEAT UNTIL ".concat(inv, ":"), ...this.block(s.body, indent + 1)];
  }
  forStmt(s, indent) {
    const p = this.pad(indent);
    // for _ in range(n)
    if (s.iter.type === 'Call' && s.iter.func.type === 'Name' && s.iter.func.id === 'range') {
      const n = this.unwrap(s.iter.args[s.iter.args.length - 1]);
      return [p + "REPEAT ".concat(this.expr(n), ":"), ...this.block(s.body, indent + 1)];
    }
    this.warn('only `for _ in range(n)` loops are supported');
    return this.block(s.body, indent);
  }
  stripOuterParens(str) {
    if (str[0] !== '(' || str[str.length - 1] !== ')') return str;
    let depth = 0;
    for (let i = 0; i < str.length; i++) {
      if (str[i] === '(') depth++;else if (str[i] === ')') {
        depth--;
        if (depth === 0 && i !== str.length - 1) return str;
      }
    }
    return str.slice(1, -1);
  }

  // Map a (possibly sprite-prefixed / dedup-suffixed) function name to a hat header, or null.
  resolveHat(name, args) {
    const base = Object(_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_0__["stripSpritePrefix"])(name);
    return this.hatHeader(base, args) || (/_\d+$/.test(base) ? this.hatHeader(base.replace(/_\d+$/, ''), args) : null);
  }

  // ---- top level ----
  // Reconstruct the multi-sprite project from the flat module. Sprite/costume structure
  // is carried by scratch.sprite()/stage()/local()/costume() markers; sprite-local names
  // are `s<idx>_`-prefixed (stripped on the way out). Falls back to a single "Main" sprite
  // for marker-less hand-written code.
  program(ast) {
    // Pre-scan list names (stripped of prefix) so subscripts/`in` translate as list ops.
    const preScanLists = stmts => {
      for (const s of stmts) {
        if (s.type === 'Assign' && s.target.type === 'Name' && s.value.type === 'List') this.lists.add(this.vname(s.target.id));
        if (s.type === 'Expr' && s.value.type === 'Call' && s.value.func.type === 'Attribute' && s.value.func.value.type === 'Name' && ['append', 'clear', 'insert'].includes(s.value.func.attr)) this.lists.add(this.vname(s.value.func.value.id));
        const sc = s.type === 'Expr' ? this.asScratch(s.value) : null;
        if (sc && sc.method === 'local_list' && sc.args[0]) this.lists.add(Object(_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_0__["unq"])(this.expr(sc.args[0])));
        // Build the rename map: any marker carrying an original var/list name lets us
        // map its sanitized identifier back (e.g. `game_active` -> `game active`).
        if (sc && ['local', 'local_list', 'global_var', 'global_list'].includes(sc.method) && sc.args[0]) {
          const orig = Object(_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_0__["unq"])(this.expr(sc.args[0]));
          const san = Object(_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_0__["sanitizeIdent"])(orig);
          if (san !== orig) this.renameMap.set(san, orig);
        }
        for (const k of ['body', 'orelse']) if (s[k]) preScanLists(s[k]);
      }
    };
    preScanLists(ast.body);
    const sections = []; // { kind, name, shape, locals[], localLists[], costumes[], defs[], hats[], inits[] }
    const initsByKey = {}; // 'global' | '<sprite-idx>' -> [initLine]
    const gScalars = [],
      gLists = [];
    let current = null;
    const ensure = () => current || (current = pushSection('sprite', 'Main'));
    const pushSection = (kind, name, shape) => {
      const sec = {
        kind,
        name,
        shape,
        locals: [],
        localLists: [],
        costumes: [],
        sounds: [],
        defs: [],
        hats: [],
        inits: []
      };
      sections.push(sec);
      current = sec;
      return sec;
    };
    const stcHeader = []; // DEVICE / CLOCK / PIN, from scratch.device()/pin() markers
    let pendingDef = null; // {proccode, warp} from a scratch.defblock() marker
    for (const s of ast.body) {
      if (s.type === 'Def') {
        if (pendingDef) {
          s._proc = pendingDef;
          this.procMap.set(Object(_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_0__["stripSpritePrefix"])(s.name), pendingDef);
          pendingDef = null;
          ensure().defs.push(s);
          continue;
        }
        const header = this.resolveHat(s.name, s.args);
        if (header) ensure().hats.push({
          header,
          body: s.body,
          comment: s.comment
        });else ensure().defs.push(s);
        continue;
      }
      if (s.type === 'Expr') {
        const sc = this.asScratch(s.value);
        if (sc) {
          const arg0 = sc.args[0] ? Object(_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_0__["unq"])(this.expr(sc.args[0])) : '';
          if (sc.method === 'sprite') {
            pushSection('sprite', arg0, sc.args[1] ? Object(_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_0__["unq"])(this.expr(sc.args[1])) : '');
            continue;
          }
          if (sc.method === 'stage') {
            pushSection('stage', 'Stage');
            continue;
          }
          if (sc.method === 'local') {
            ensure().locals.push(arg0);
            continue;
          }
          if (sc.method === 'local_list') {
            ensure().localLists.push(arg0);
            this.lists.add(arg0);
            continue;
          }
          if (sc.method === 'costume') {
            ensure().costumes.push(arg0);
            continue;
          }
          if (sc.method === 'sound') {
            ensure().sounds.push(arg0);
            continue;
          }
          if (sc.method === 'global_var' || sc.method === 'global_list') continue; // handled in pre-pass (rename map)
          if (sc.method === 'device') {
            stcHeader.push("DEVICE ".concat(arg0.toUpperCase()));
            if (sc.args[1]) stcHeader.push("CLOCK ".concat(this.expr(sc.args[1])));
            continue;
          }
          if (sc.method === 'pin') {
            const where = Object(_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_0__["unq"])(this.expr(sc.args[1] || ''));
            const dir = Object(_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_0__["unq"])(this.expr(sc.args[2] || '')).toUpperCase();
            const low = /^(1|true)$/.test(this.expr(sc.args[3] || '0'));
            stcHeader.push("PIN ".concat(arg0, " = ").concat(where, " ").concat(dir).concat(low ? ' ACTIVE LOW' : ''));
            continue;
          }
          if (sc.method === 'defblock') {
            pendingDef = {
              proccode: arg0,
              warp: sc.args[1] && /^(1|true)$/.test(this.expr(sc.args[1]))
            };
            continue;
          }
          continue; // stray scratch command at top level
        }
        const v = s.value;
        if (!(v.type === 'Call' && v.func.type === 'Name' && this.resolveHat(v.func.id, v.args))) this.warn('dropped top-level statement');
        continue;
      }
      if (s.type === 'Assign' && s.target.type === 'Name') {
        // Shim instances are machinery: `scratch`, the arrays registry, and any
        // `_<runtime>` hardware driver. Treated as a variable, `_stc12` came
        // back as `GLOBAL _stc12` and the pins vanished.
        if (s.target.id === 'scratch' || s.target.id === '_arrays' || /^_[a-z][\w]*$/.test(s.target.id)) continue;
        const m = /^s(\d+)_/.exec(s.target.id);
        const key = m ? m[1] : 'global';
        const name = this.vname(s.target.id);
        if (!m) {
          if (s.value.type === 'List') gLists.push(name);else if (name !== 'answer') gScalars.push(name);
        }
        // keep non-default initialisers so they survive as a flag-clicked prologue
        if (s.value.type !== 'List' && !(s.value.type === 'Num' && Number(s.value.value) === 0) && !(s.value.type === 'Str' && s.value.value === '')) {
          (initsByKey[key] || (initsByKey[key] = [])).push('set ' + name + ' to ' + this.expr(s.value));
        }
        continue;
      }
      this.warn("dropped top-level ".concat(s.type));
    }

    // Assign section indices in order so `s<idx>_` inits attach to the right sprite.
    sections.forEach((sec, i) => {
      sec.inits = initsByKey[String(i)] || [];
    });
    const globalInits = initsByKey.global || [];
    if (!sections.length && (gScalars.length || gLists.length || globalInits.length)) pushSection('sprite', 'Main');
    const lines = [];
    if (stcHeader.length) {
      lines.push(...stcHeader);
      lines.push('');
    }
    for (const n of gScalars) lines.push('GLOBAL ' + n);
    for (const n of gLists) lines.push('GLOBAL LIST ' + n);
    if (lines.length) lines.push('');
    let globalInitsPlaced = globalInits.length === 0;
    for (const sec of sections) {
      lines.push(sec.kind === 'stage' ? 'STAGE:' : "SPRITE ".concat(sec.name, ":"));
      if (sec.shape) lines.push('    SHAPE ' + sec.shape);
      for (const n of sec.locals) lines.push('    LOCAL ' + n);
      for (const n of sec.localLists) lines.push('    LOCAL LIST ' + n);
      for (const c of sec.costumes) lines.push('    COSTUME ' + c);
      for (const sd of sec.sounds) lines.push('    SOUND ' + sd);
      lines.push('');

      // Non-default initialisers (this sprite's locals + any pending globals) -> flag prologue.
      let prologue = sec.inits.slice();
      let flagEmitted = false;
      for (const d of sec.defs) {
        let header;
        if (d._proc) {
          // Rebuild the exact signature from the proccode (args interleave with words).
          let ai = 0;
          const sig = d._proc.proccode.replace(/%[sb]/g, tok => tok === '%b' ? "<".concat(d.args[ai++], ">") : "(".concat(d.args[ai++], ")"));
          header = "DEFINE ".concat(d._proc.warp ? 'FAST ' : '').concat(sig);
        } else {
          const sig = Object(_sb3_creator_scratchruntime_js__WEBPACK_IMPORTED_MODULE_0__["stripSpritePrefix"])(d.name).replace(/^do_/, '').replace(/_/g, ' ');
          const params = d.args.map(a => "(".concat(a, ")")).join(' ');
          header = "DEFINE ".concat(sig).concat(params ? ' ' + params : '');
        }
        lines.push('    ' + header + ':');
        const body = this.block(d.body, 2);
        lines.push(...(body.length ? body : ['        stop this script']));
        lines.push('');
      }
      for (const h of sec.hats) {
        // The emitter writes its own note above a non-flag handler ("… call it
        // when that event happens"); that is the generator talking, not the
        // project, so it must not come back as a comment the user wrote.
        const own = String(h.comment || '').split('\n').filter(l => !/\(event handler — call it when that event happens\)\s*$/.test(l));
        for (const l of own) if (l.trim()) lines.push('    # ' + l);
        lines.push('    ' + h.header);
        let body = this.block(h.body, 2);
        if (h.header === 'WHEN flag clicked:' && !flagEmitted) {
          const pre = [...(globalInitsPlaced ? [] : globalInits), ...prologue].map(l => this.pad(2) + l);
          body = [...pre, ...body];
          flagEmitted = true;
          globalInitsPlaced = true;
          prologue = [];
        }
        lines.push(...(body.length ? body : ['        say ""']));
        lines.push('');
      }
      // Inits but no flag hat in this sprite -> synthesise one.
      const leftover = [...(globalInitsPlaced ? [] : globalInits), ...prologue];
      if (leftover.length && !flagEmitted) {
        lines.push('    WHEN flag clicked:');
        lines.push(...leftover.map(l => this.pad(2) + l));
        lines.push('');
        globalInitsPlaced = true;
      }
    }
    return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
  }
}
function pythonToPseudocode(source) {
  if (!source || !source.trim()) throw new Error('Python source is empty');
  const tokens = new Tokenizer(source).tokenize();
  const ast = new Parser(tokens).parseProgram();
  const t = new Translator();
  const pseudocode = t.program(ast);
  return {
    pseudocode,
    warnings: t.warnings
  };
}

// The AST -> pseudocode translator is language-agnostic: the JavaScript front-end
// (javascriptToPseudocode.js) produces the same node shapes and reuses it.


/***/ }),

/***/ "./src/lib/sb3-creator-scratchruntime.js":
/*!***********************************************!*\
  !*** ./src/lib/sb3-creator-scratchruntime.js ***!
  \***********************************************/
/*! exports provided: unq, OP_TO_ARRAYS, arraysCallToPseudo, OP_TO_SCRATCH, SCRATCH_METHODS, scratchCallToPseudo, spritePrefix, stripSpritePrefix, sanitizeIdent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "unq", function() { return unq; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "OP_TO_ARRAYS", function() { return OP_TO_ARRAYS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "arraysCallToPseudo", function() { return arraysCallToPseudo; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "OP_TO_SCRATCH", function() { return OP_TO_SCRATCH; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SCRATCH_METHODS", function() { return SCRATCH_METHODS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "scratchCallToPseudo", function() { return scratchCallToPseudo; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "spritePrefix", function() { return spritePrefix; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "stripSpritePrefix", function() { return stripSpritePrefix; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "sanitizeIdent", function() { return sanitizeIdent; });
// Single source of truth for the "scratch runtime" shim used by the Python/JavaScript
// code generators (blocks -> code) and the reverse parsers (code -> pseudocode).
//
// The algorithmic subset (variables, math, loops, lists) maps to plain Python/JS.
// Everything Scratch-specific (motion, looks, sensing, sound, pen, clones, broadcasts)
// used to be dropped to `# comments` / `None` / `False`, which made round-tripping code
// back to blocks destroy the project (sprites merged, costumes gone, collisions dead).
//
// Instead we emit those blocks as calls into a `scratch` runtime object —
// `scratch.go_to(px, py)`, `scratch.touching("Apple")` — exactly mirroring the pluggable
// hardware-driver convention. The calls are real (a shim makes the code runnable) and,
// crucially, reversible: this table drives both the generator and the parser, so every
// hop (pseudocode -> blocks -> js -> blocks -> python -> ...) preserves the project.
//
// Sprite/costume structure is carried by `scratch.sprite(...)` / `scratch.costume(...)`
// marker calls and `s<idx>_` prefixes on generated function names (see naming helpers).

// Strip a JSON string literal ("hero") back to its raw value (hero). Non-literals pass
// through unchanged (e.g. a dynamic costume expression).
function unq(s) {
  if (typeof s !== 'string') return s;
  const t = s.trim();
  if (t.length >= 2 && t[0] === '"' && t[t.length - 1] === '"') {
    try {
      return JSON.parse(t);
    } catch (_unused) {/* fall through */}
  }
  return t;
}
function lower(s) {
  return String(s).toLowerCase();
}
function dprop(p) {
  return p === 'costume #' ? 'costume number' : p === 'backdrop #' ? 'backdrop number' : p;
}

// Each entry: method name (same in Python and JS), the Scratch opcode it represents, its
// kind, how the generator builds its args, and how the parser rebuilds the pseudocode.
//   gen specs: {v:KEY} value input | {m:KEY} menu shadow | {f:KEY} field | {bc:KEY} broadcast
//   ps(a, u): a = arg strings (already pseudocode); u = unq helper for menu/field literals
const ENTRIES = [
// ---- motion (commands) ----
{
  m: 'move',
  op: 'motion_movesteps',
  gen: [{
    v: 'STEPS'
  }],
  ps: a => "move ".concat(a[0], " steps")
}, {
  m: 'turn_right',
  op: 'motion_turnright',
  gen: [{
    v: 'DEGREES'
  }],
  ps: a => "turn right ".concat(a[0], " degrees")
}, {
  m: 'turn_left',
  op: 'motion_turnleft',
  gen: [{
    v: 'DEGREES'
  }],
  ps: a => "turn left ".concat(a[0], " degrees")
}, {
  m: 'go_to_xy',
  op: 'motion_gotoxy',
  gen: [{
    v: 'X'
  }, {
    v: 'Y'
  }],
  ps: a => "go to x: ".concat(a[0], " y: ").concat(a[1])
}, {
  m: 'glide_to_xy',
  op: 'motion_glidesecstoxy',
  gen: [{
    v: 'SECS'
  }, {
    v: 'X'
  }, {
    v: 'Y'
  }],
  ps: a => "glide ".concat(a[0], " secs to x: ").concat(a[1], " y: ").concat(a[2])
}, {
  m: 'change_x',
  op: 'motion_changexby',
  gen: [{
    v: 'DX'
  }],
  ps: a => "change x by ".concat(a[0])
}, {
  m: 'change_y',
  op: 'motion_changeyby',
  gen: [{
    v: 'DY'
  }],
  ps: a => "change y by ".concat(a[0])
}, {
  m: 'set_x',
  op: 'motion_setx',
  gen: [{
    v: 'X'
  }],
  ps: a => "set x to ".concat(a[0])
}, {
  m: 'set_y',
  op: 'motion_sety',
  gen: [{
    v: 'Y'
  }],
  ps: a => "set y to ".concat(a[0])
}, {
  m: 'point_in_direction',
  op: 'motion_pointindirection',
  gen: [{
    v: 'DIRECTION'
  }],
  ps: a => "point in direction ".concat(a[0])
},
// ---- motion (reporters) ----
{
  m: 'x_position',
  op: 'motion_xposition',
  kind: 'reporter',
  gen: [],
  ps: () => 'x position'
}, {
  m: 'y_position',
  op: 'motion_yposition',
  kind: 'reporter',
  gen: [],
  ps: () => 'y position'
}, {
  m: 'direction',
  op: 'motion_direction',
  kind: 'reporter',
  gen: [],
  ps: () => 'direction'
},
// ---- looks (commands) ----
{
  m: 'say',
  op: 'looks_say',
  gen: [{
    v: 'MESSAGE'
  }],
  ps: a => "say ".concat(a[0])
}, {
  m: 'say',
  op: 'looks_sayforsecs',
  gen: [{
    v: 'MESSAGE'
  }, {
    v: 'SECS'
  }],
  ps: a => "say ".concat(a[0], " for ").concat(a[1], " seconds")
}, {
  m: 'think',
  op: 'looks_think',
  gen: [{
    v: 'MESSAGE'
  }],
  ps: a => "think ".concat(a[0])
}, {
  m: 'think',
  op: 'looks_thinkforsecs',
  gen: [{
    v: 'MESSAGE'
  }, {
    v: 'SECS'
  }],
  ps: a => "think ".concat(a[0], " for ").concat(a[1], " seconds")
}, {
  m: 'show',
  op: 'looks_show',
  gen: [],
  ps: () => 'show'
}, {
  m: 'hide',
  op: 'looks_hide',
  gen: [],
  ps: () => 'hide'
}, {
  m: 'switch_costume',
  op: 'looks_switchcostumeto',
  gen: [{
    m: 'COSTUME'
  }],
  ps: (a, u) => "switch costume to ".concat(u(a[0]))
}, {
  m: 'next_costume',
  op: 'looks_nextcostume',
  gen: [],
  ps: () => 'next costume'
}, {
  m: 'set_size',
  op: 'looks_setsizeto',
  gen: [{
    v: 'SIZE'
  }],
  ps: a => "set size to ".concat(a[0])
}, {
  m: 'change_size',
  op: 'looks_changesizeby',
  gen: [{
    v: 'CHANGE'
  }],
  ps: a => "change size by ".concat(a[0])
}, {
  m: 'set_effect',
  op: 'looks_seteffectto',
  gen: [{
    f: 'EFFECT'
  }, {
    v: 'VALUE'
  }],
  ps: (a, u) => "set ".concat(lower(u(a[0])), " effect to ").concat(a[1])
}, {
  m: 'change_effect',
  op: 'looks_changeeffectby',
  gen: [{
    f: 'EFFECT'
  }, {
    v: 'CHANGE'
  }],
  ps: (a, u) => "change ".concat(lower(u(a[0])), " effect by ").concat(a[1])
},
// ---- pen ----
{
  m: 'pen_clear',
  op: 'pen_clear',
  gen: [],
  ps: () => 'clear'
}, {
  m: 'stamp',
  op: 'pen_stamp',
  gen: [],
  ps: () => 'stamp'
}, {
  m: 'pen_down',
  op: 'pen_penDown',
  gen: [],
  ps: () => 'pen down'
}, {
  m: 'pen_up',
  op: 'pen_penUp',
  gen: [],
  ps: () => 'pen up'
}, {
  m: 'set_pen_color',
  op: 'pen_setPenColorToColor',
  gen: [{
    v: 'COLOR'
  }],
  ps: (a, u) => "set pen color to ".concat(u(a[0]))
}, {
  m: 'set_pen_size',
  op: 'pen_setPenSizeTo',
  gen: [{
    v: 'SIZE'
  }],
  ps: a => "set pen size to ".concat(a[0])
}, {
  m: 'change_pen_size',
  op: 'pen_changePenSizeBy',
  gen: [{
    v: 'SIZE'
  }],
  ps: a => "change pen size by ".concat(a[0])
}, {
  m: 'change_pen_param',
  op: 'pen_changePenColorParamBy',
  gen: [{
    m: 'COLOR_PARAM',
    field: 'colorParam'
  }, {
    v: 'VALUE'
  }],
  ps: (a, u) => "change pen ".concat(u(a[0]), " by ").concat(a[1])
}, {
  m: 'set_pen_param',
  op: 'pen_setPenColorParamTo',
  gen: [{
    m: 'COLOR_PARAM',
    field: 'colorParam'
  }, {
    v: 'VALUE'
  }],
  ps: (a, u) => "set pen ".concat(u(a[0]), " to ").concat(a[1])
},
// ---- sound ----
{
  m: 'play_sound',
  op: 'sound_play',
  gen: [{
    v: 'SOUND_MENU'
  }],
  ps: a => "play sound ".concat(a[0])
}, {
  m: 'play_sound_until_done',
  op: 'sound_playuntildone',
  gen: [{
    v: 'SOUND_MENU'
  }],
  ps: a => "play sound ".concat(a[0], " until done")
}, {
  m: 'stop_sounds',
  op: 'sound_stopallsounds',
  gen: [],
  ps: () => 'stop all sounds'
}, {
  m: 'set_volume',
  op: 'sound_setvolumeto',
  gen: [{
    v: 'VOLUME'
  }],
  ps: a => "set volume to ".concat(a[0])
}, {
  m: 'change_volume',
  op: 'sound_changevolumeby',
  gen: [{
    v: 'VOLUME'
  }],
  ps: a => "change volume by ".concat(a[0])
},
// ---- sensing (commands + reporters) ----
{
  m: 'reset_timer',
  op: 'sensing_resettimer',
  gen: [],
  ps: () => 'reset timer'
}, {
  m: 'mouse_x',
  op: 'sensing_mousex',
  kind: 'reporter',
  gen: [],
  ps: () => 'mouse x'
}, {
  m: 'mouse_y',
  op: 'sensing_mousey',
  kind: 'reporter',
  gen: [],
  ps: () => 'mouse y'
}, {
  m: 'timer',
  op: 'sensing_timer',
  kind: 'reporter',
  gen: [],
  ps: () => 'timer'
}, {
  m: 'loudness',
  op: 'sensing_loudness',
  kind: 'reporter',
  gen: [],
  ps: () => 'loudness'
}, {
  m: 'distance_to',
  op: 'sensing_distanceto',
  kind: 'reporter',
  gen: [{
    m: 'DISTANCETOMENU'
  }],
  ps: (a, u) => "distance to ".concat(u(a[0]))
}, {
  m: 'property_of',
  op: 'sensing_of',
  kind: 'reporter',
  gen: [{
    f: 'PROPERTY'
  }, {
    m: 'OBJECT'
  }],
  ps: (a, u) => "".concat(dprop(u(a[0])), " of ").concat(u(a[1]))
},
// ---- sensing (booleans) ----
{
  m: 'touching',
  op: 'sensing_touchingobject',
  kind: 'boolean',
  gen: [{
    m: 'TOUCHINGOBJECTMENU'
  }],
  ps: (a, u) => "touching ".concat(u(a[0]))
}, {
  m: 'touching_color',
  op: 'sensing_touchingcolor',
  kind: 'boolean',
  gen: [{
    v: 'COLOR'
  }],
  ps: (a, u) => "touching color ".concat(u(a[0]))
}, {
  m: 'key_pressed',
  op: 'sensing_keypressed',
  kind: 'boolean',
  gen: [{
    m: 'KEY_OPTION'
  }],
  ps: (a, u) => "key ".concat(u(a[0]), " pressed?")
}, {
  m: 'mouse_down',
  op: 'sensing_mousedown',
  kind: 'boolean',
  gen: [],
  ps: () => 'mouse down?'
},
// ---- control ----
// wait / wait_until are emitted explicitly by the generators (op:null — not opcode-driven),
// but need reverse entries so `scratch.wait(x)` / `scratch.wait_until(c)` map back.
{
  m: 'wait',
  op: null,
  gen: [{
    v: 'DURATION'
  }],
  ps: a => "wait ".concat(a[0], " seconds")
}, {
  m: 'wait_until',
  op: null,
  gen: [{
    v: 'COND'
  }],
  ps: a => "wait until ".concat(a[0])
},
// stop: 'this script' stays a plain return in codegen; 'all' / 'other scripts in
// sprite' come through here so the option round-trips (field value == pseudocode tail).
{
  m: 'stop',
  op: 'control_stop',
  gen: [{
    f: 'STOP_OPTION'
  }],
  ps: (a, u) => "stop ".concat(u(a[0]))
}, {
  m: 'create_clone',
  op: 'control_create_clone_of',
  gen: [{
    m: 'CLONE_OPTION'
  }],
  ps: (a, u) => "create clone of ".concat(u(a[0]))
}, {
  m: 'delete_clone',
  op: 'control_delete_this_clone',
  gen: [],
  ps: () => 'delete this clone'
},
// ---- data (monitor visibility) ----
{
  m: 'show_variable',
  op: 'data_showvariable',
  gen: [{
    f: 'VARIABLE'
  }],
  ps: (a, u) => "show variable ".concat(u(a[0]))
}, {
  m: 'hide_variable',
  op: 'data_hidevariable',
  gen: [{
    f: 'VARIABLE'
  }],
  ps: (a, u) => "hide variable ".concat(u(a[0]))
}, {
  m: 'show_list',
  op: 'data_showlist',
  gen: [{
    f: 'LIST'
  }],
  ps: (a, u) => "show list ".concat(u(a[0]))
}, {
  m: 'hide_list',
  op: 'data_hidelist',
  gen: [{
    f: 'LIST'
  }],
  ps: (a, u) => "hide list ".concat(u(a[0]))
},
// ---- events (broadcasts) ----
{
  m: 'broadcast',
  op: 'event_broadcast',
  gen: [{
    bc: 'BROADCAST_INPUT'
  }],
  ps: a => "broadcast ".concat(a[0])
}, {
  m: 'broadcast_and_wait',
  op: 'event_broadcastandwait',
  gen: [{
    bc: 'BROADCAST_INPUT'
  }],
  ps: a => "broadcast ".concat(a[0], " and wait")
}];

// ---- Arrays & Vectors extension (id `arrays`) ------------------------------------
// Same reversible-call convention, but on the `_arrays` registry object instead of
// `scratch`. Array NAME args arrive already quoted (v('NAME')), so pseudocode keeps the
// quotes exactly as decompile emits them (`new array "v"`). 0-based indices, verbatim.
const ARRAY_ENTRIES = [
// commands
{
  m: 'create1d',
  op: 'arrays_create1D',
  gen: [{
    v: 'NAME'
  }, {
    v: 'JSON'
  }],
  ps: (a, u) => "new array ".concat(a[0], " = ").concat(u(a[1]))
}, {
  m: 'create',
  op: 'arrays_createEmpty',
  gen: [{
    v: 'NAME'
  }],
  ps: a => "new array ".concat(a[0])
}, {
  m: 'create_range',
  op: 'arrays_createRange',
  gen: [{
    v: 'NAME'
  }, {
    v: 'START'
  }, {
    v: 'END'
  }],
  ps: a => "new array ".concat(a[0], " = range ").concat(a[1], " to ").concat(a[2])
}, {
  m: 'set',
  op: 'arrays_set',
  gen: [{
    v: 'NAME'
  }, {
    v: 'INDEX'
  }, {
    v: 'VALUE'
  }],
  ps: a => "set item ".concat(a[1], " of array ").concat(a[0], " to ").concat(a[2])
}, {
  m: 'push',
  op: 'arrays_push',
  gen: [{
    v: 'NAME'
  }, {
    v: 'VALUE'
  }],
  ps: a => "push ".concat(a[1], " to array ").concat(a[0])
}, {
  m: 'insert',
  op: 'arrays_insert',
  gen: [{
    v: 'NAME'
  }, {
    v: 'INDEX'
  }, {
    v: 'VALUE'
  }],
  ps: a => "insert ".concat(a[2], " at ").concat(a[1], " of array ").concat(a[0])
}, {
  m: 'remove',
  op: 'arrays_remove',
  gen: [{
    v: 'NAME'
  }, {
    v: 'INDEX'
  }],
  ps: a => "remove item ".concat(a[1], " of array ").concat(a[0])
}, {
  m: 'drop',
  op: 'arrays_delete',
  gen: [{
    v: 'NAME'
  }],
  ps: a => "delete array ".concat(a[0])
},
// reporters
{
  m: 'get',
  op: 'arrays_get',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }, {
    v: 'INDEX'
  }],
  ps: a => "item ".concat(a[1], " of array ").concat(a[0])
}, {
  m: 'pop',
  op: 'arrays_pop',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }],
  ps: a => "pop from array ".concat(a[0])
}, {
  m: 'length',
  op: 'arrays_length',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }],
  ps: a => "length of array ".concat(a[0])
}, {
  m: 'sum',
  op: 'arrays_sum',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }],
  ps: a => "sum of array ".concat(a[0])
}, {
  m: 'mean',
  op: 'arrays_mean',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }],
  ps: a => "mean of array ".concat(a[0])
}, {
  m: 'min',
  op: 'arrays_min',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }],
  ps: a => "smallest of array ".concat(a[0])
}, {
  m: 'max',
  op: 'arrays_max',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }],
  ps: a => "largest of array ".concat(a[0])
}, {
  m: 'index_of',
  op: 'arrays_indexOf',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }, {
    v: 'VALUE'
  }],
  ps: a => "index of ".concat(a[1], " in array ").concat(a[0])
}, {
  m: 'reverse',
  op: 'arrays_reverse',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }],
  ps: a => "reverse of array ".concat(a[0])
}, {
  m: 'flatten',
  op: 'arrays_flatten',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }],
  ps: a => "flatten of array ".concat(a[0])
}, {
  m: 'sort',
  op: 'arrays_sort',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }, {
    f: 'ORDER'
  }],
  ps: (a, u) => "sort of array ".concat(a[0], " ").concat(u(a[1]) || 'ascending')
}, {
  m: 'slice',
  op: 'arrays_slice',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }, {
    v: 'START'
  }, {
    v: 'END'
  }],
  ps: a => "slice of array ".concat(a[0], " from ").concat(a[1], " to ").concat(a[2])
}, {
  m: 'to_text',
  op: 'arrays_toJSON',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }],
  ps: a => "array ".concat(a[0], " as text")
},
// 2D / matrix ops
{
  m: 'create2d',
  op: 'arrays_create2D',
  gen: [{
    v: 'NAME'
  }, {
    v: 'JSON'
  }],
  ps: (a, u) => "new 2D array ".concat(a[0], " = ").concat(u(a[1]))
}, {
  m: 'get2d',
  op: 'arrays_get2D',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }, {
    v: 'ROW'
  }, {
    v: 'COL'
  }],
  ps: a => "item row ".concat(a[1], " col ").concat(a[2], " of array ").concat(a[0])
}, {
  m: 'set2d',
  op: 'arrays_set2D',
  gen: [{
    v: 'NAME'
  }, {
    v: 'ROW'
  }, {
    v: 'COL'
  }, {
    v: 'VALUE'
  }],
  ps: a => "set item row ".concat(a[1], " col ").concat(a[2], " of array ").concat(a[0], " to ").concat(a[3])
}, {
  m: 'transpose',
  op: 'arrays_transpose',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }],
  ps: a => "transpose of array ".concat(a[0])
}, {
  m: 'reshape',
  op: 'arrays_reshape',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }, {
    v: 'SHAPE'
  }],
  ps: (a, u) => "reshape array ".concat(a[0], " to ").concat(u(a[1]))
},
// functional ops -- FUNC stays a quoted JS-arrow string end-to-end (the runtime
// shim compiles it), so these round-trip through code hops like any other reporter.
{
  m: 'map',
  op: 'arrays_map',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }, {
    v: 'FUNC'
  }],
  ps: a => "map ".concat(a[1], " over array ").concat(a[0])
}, {
  m: 'filter',
  op: 'arrays_filter',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }, {
    v: 'FUNC'
  }],
  ps: a => "filter array ".concat(a[0], " by ").concat(a[1])
}, {
  m: 'reduce',
  op: 'arrays_reduce',
  kind: 'reporter',
  gen: [{
    v: 'NAME'
  }, {
    v: 'FUNC'
  }, {
    v: 'INIT'
  }],
  ps: a => "reduce array ".concat(a[0], " with ").concat(a[1], " from ").concat(a[2])
},
// boolean
{
  m: 'contains',
  op: 'arrays_contains',
  kind: 'boolean',
  gen: [{
    v: 'NAME'
  }, {
    v: 'VALUE'
  }],
  ps: a => "array ".concat(a[0], " contains ").concat(a[1])
}];
const OP_TO_ARRAYS = {};
for (const e of ARRAY_ENTRIES) OP_TO_ARRAYS[e.op] = e;
OP_TO_ARRAYS.arrays_toString = OP_TO_ARRAYS.arrays_toJSON; // both decompile to `array N as text`
const ARRAY_METHODS = {};
for (const e of ARRAY_ENTRIES) (ARRAY_METHODS[e.m] || (ARRAY_METHODS[e.m] = [])).push(e);
function arraysCallToPseudo(method, args) {
  const cands = ARRAY_METHODS[method];
  if (!cands) return null;
  const e = cands.find(c => c.gen.length === args.length) || cands[0];
  return {
    text: e.ps(args, unq),
    kind: e.kind || 'command'
  };
}

// opcode -> entry (generator lookup); entries with op:null are reverse-only.
const OP_TO_SCRATCH = {};
for (const e of ENTRIES) if (e.op) OP_TO_SCRATCH[e.op] = e;

// method -> [entries] keyed by arg count (parser lookup; say/think overload by arity).
const SCRATCH_METHODS = {};
for (const e of ENTRIES) (SCRATCH_METHODS[e.m] || (SCRATCH_METHODS[e.m] = [])).push(e);

// Rebuild the pseudocode for a `scratch.<method>(args)` call, or null if unknown.
// `args` are already-translated pseudocode strings.
function scratchCallToPseudo(method, args) {
  const cands = SCRATCH_METHODS[method];
  if (!cands) return null;
  const e = cands.find(c => c.gen.length === args.length) || cands.find(c => c.gen.length <= args.length) || cands[0];
  return {
    text: e.ps(args, unq),
    kind: e.kind || 'command'
  };
}

// ---- generated-function naming (sprite disambiguation) ----------------------
// Generated hat/def function names are prefixed `s<idx>_` so every sprite's flag hat is a
// distinct Python/JS function. The parser strips the prefix (and any pyName `_N` dedup
// suffix) to recover the semantic name.
function spritePrefix(idx) {
  return "s".concat(idx, "_");
}
function stripSpritePrefix(name) {
  return String(name).replace(/^s\d+_/, '');
}

// Sanitize an arbitrary Scratch name (which may contain spaces/punctuation) into a valid
// Python/JS identifier. Single source of truth shared by the generator (SB3Creator.pyName)
// and the parser (to rebuild the original name via a rename map). No dedup here — callers
// that need uniqueness add it (pyName) or avoid collisions structurally (sprite prefixes).
const RESERVED = new Set(['for', 'while', 'if', 'else', 'elif', 'and', 'or', 'not', 'in', 'is', 'def', 'return', 'True', 'False', 'None', 'import', 'class', 'lambda', 'global', 'pass', 'break', 'continue', 'answer', 'function', 'var', 'let', 'const', 'null', 'undefined', 'new', 'delete', 'typeof', 'void', 'this', 'super', 'switch', 'case', 'default', 'try', 'catch', 'finally', 'throw', 'yield', 'await', 'async', 'do']);
function sanitizeIdent(name) {
  let id = String(name).trim().replace(/[^A-Za-z0-9_]+/g, '_').replace(/^_+|_+$/g, '') || 'v';
  if (/^[0-9]/.test(id)) id = 'v_' + id;
  if (RESERVED.has(id)) id += '_';
  return id;
}

/***/ })

}]);
//# sourceMappingURL=sb3-creator-python.js.map