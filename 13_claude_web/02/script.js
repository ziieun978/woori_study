// ===== 공학용 계산기 =====
// eval 없이 직접 만든 파서로 수식을 계산합니다.

// ---------- 1. 계산 엔진 ----------
const FUNCS = ["sin", "cos", "tan", "log", "ln", "√"];

function tokenize(src) {
  const tokens = [];
  let i = 0;
  while (i < src.length) {
    const ch = src[i];
    if (ch === " ") { i++; continue; }
    if (/[0-9.]/.test(ch)) {
      let j = i;
      while (j < src.length && /[0-9.]/.test(src[j])) j++;
      const text = src.slice(i, j);
      if ((text.match(/\./g) || []).length > 1 || text === ".") throw new Error("숫자 오류");
      tokens.push({ t: "num", v: parseFloat(text) });
      i = j;
      continue;
    }
    if (ch === "π") { tokens.push({ t: "num", v: Math.PI }); i++; continue; }
    if (ch === "e") { tokens.push({ t: "num", v: Math.E }); i++; continue; }
    const fn = FUNCS.find((f) => src.startsWith(f, i));
    if (fn) { tokens.push({ t: "fn", v: fn }); i += fn.length; continue; }
    if ("+−×÷^!%()".includes(ch)) { tokens.push({ t: ch }); i++; continue; }
    throw new Error("알 수 없는 문자");
  }
  return tokens;
}

function factorial(n) {
  if (n < 0 || !Number.isInteger(n) || n > 170) throw new Error("팩토리얼 오류");
  let r = 1;
  for (let k = 2; k <= n; k++) r *= k;
  return r;
}

function applyFn(name, x, deg) {
  const toRad = deg ? (v) => (v * Math.PI) / 180 : (v) => v;
  switch (name) {
    case "sin": return Math.sin(toRad(x));
    case "cos": return Math.cos(toRad(x));
    case "tan": {
      if (Math.abs(Math.cos(toRad(x))) < 1e-12) throw new Error("tan 정의 안 됨");
      return Math.tan(toRad(x));
    }
    case "log": if (x <= 0) throw new Error("log 오류"); return Math.log10(x);
    case "ln": if (x <= 0) throw new Error("ln 오류"); return Math.log(x);
    case "√": if (x < 0) throw new Error("√ 오류"); return Math.sqrt(x);
  }
}

function evaluate(src, deg) {
  const tokens = tokenize(src);
  let pos = 0;
  const peek = () => (pos < tokens.length ? tokens[pos].t : null);

  // expr = term (('+'|'−') term)*
  function parseExpr() {
    let v = parseTerm();
    while (peek() === "+" || peek() === "−") {
      const op = tokens[pos++].t;
      const r = parseTerm();
      v = op === "+" ? v + r : v - r;
    }
    return v;
  }

  // term = unary (('×'|'÷'|암묵적 곱셈) unary)*
  function parseTerm() {
    let v = parseUnary();
    while (true) {
      const p = peek();
      if (p === "×" || p === "÷") {
        pos++;
        const r = parseUnary();
        if (p === "÷") {
          if (r === 0) throw new Error("0으로 나눔");
          v /= r;
        } else v *= r;
      } else if (p === "num" || p === "fn" || p === "(") {
        v *= parseUnary(); // 2π, 3(4) 같은 생략된 곱셈
      } else break;
    }
    return v;
  }

  // unary = ('−'|'+') unary | power   (−2^2 = −4)
  function parseUnary() {
    if (peek() === "−") { pos++; return -parseUnary(); }
    if (peek() === "+") { pos++; return parseUnary(); }
    return parsePower();
  }

  // power = postfix ('^' unary)?   (오른쪽 결합)
  function parsePower() {
    const base = parsePostfix();
    if (peek() === "^") {
      pos++;
      return Math.pow(base, parseUnary());
    }
    return base;
  }

  // postfix = primary ('!'|'%')*
  function parsePostfix() {
    let v = parsePrimary();
    while (peek() === "!" || peek() === "%") {
      const op = tokens[pos++].t;
      v = op === "!" ? factorial(v) : v / 100;
    }
    return v;
  }

  function parsePrimary() {
    const tk = tokens[pos];
    if (!tk) throw new Error("수식이 끝남");
    if (tk.t === "num") { pos++; return tk.v; }
    if (tk.t === "(") {
      pos++;
      const v = parseExpr();
      if (peek() === ")") pos++; // 닫는 괄호 생략 허용
      return v;
    }
    if (tk.t === "fn") {
      pos++;
      if (peek() !== "(") throw new Error("함수 뒤에 ( 필요");
      pos++;
      const v = parseExpr();
      if (peek() === ")") pos++;
      return applyFn(tk.v, v, deg);
    }
    throw new Error("문법 오류");
  }

  const result = parseExpr();
  if (pos < tokens.length) throw new Error("문법 오류");
  if (!Number.isFinite(result)) throw new Error("계산 불가");
  return cleanNumber(result);
}

// 부동소수점 오차 정리 (0.1+0.2 → 0.3, sin(180) → 0)
function cleanNumber(x) {
  if (Math.abs(x) < 1e-12) return 0;
  return parseFloat(x.toPrecision(12));
}

function formatNumber(x) {
  if (Math.abs(x) >= 1e15 || (Math.abs(x) < 1e-6 && x !== 0)) {
    return x.toExponential(6).replace(/\.?0+e/, "e").replace("e+", "e");
  }
  return String(x).replace("-", "−");
}

// ---------- 2. 화면 / 상태 ----------
const exprEl = document.getElementById("expr");
const resultEl = document.getElementById("result");
const historyEl = document.getElementById("history");
const angleBtn = document.getElementById("angleMode");

let expr = "";
let deg = true;
let lastAns = 0;
let justEvaluated = false; // = 직후인지
let history = [];

function render() {
  exprEl.textContent = expr;
  if (expr === "") { resultEl.textContent = "0"; return; }
  try {
    resultEl.textContent = formatNumber(evaluate(expr, deg));
  } catch {
    // 입력 중에는 미완성 수식이므로 직전 미리보기를 유지
  }
}

function showError() {
  resultEl.textContent = "Error";
  justEvaluated = true;
  expr = "";
}

function input(text) {
  const isOperator = ["+", "−", "×", "÷", "^", "^2", "!", "%"].includes(text);
  if (justEvaluated) {
    // 연산자면 결과를 이어서 계산, 숫자/함수면 새로 시작
    expr = isOperator && resultEl.textContent !== "Error" ? resultEl.textContent.replace("−", "−") : "";
    justEvaluated = false;
  }
  expr += text;
  render();
}

function equal() {
  if (expr === "") return;
  try {
    const value = evaluate(expr, deg);
    const text = formatNumber(value);
    history.unshift({ expr, text, value });
    history = history.slice(0, 20);
    lastAns = value;
    renderHistory();
    exprEl.textContent = expr + " =";
    resultEl.textContent = text;
    expr = text;
    justEvaluated = true;
  } catch {
    exprEl.textContent = expr;
    showError();
  }
}

function negate() {
  if (justEvaluated && resultEl.textContent === "Error") return;
  if (expr === "") return;
  expr = expr.startsWith("−(") && expr.endsWith(")") ? expr.slice(2, -1) : "−(" + expr + ")";
  justEvaluated = false;
  render();
}

function renderHistory() {
  historyEl.innerHTML = "";
  history.forEach((h) => {
    const li = document.createElement("li");
    const a = document.createElement("span");
    const b = document.createElement("span");
    a.textContent = h.expr;
    b.textContent = "= " + h.text;
    li.append(a, b);
    li.title = "클릭하면 결과를 불러옵니다";
    li.addEventListener("click", () => {
      expr = h.text;
      justEvaluated = false;
      render();
    });
    historyEl.appendChild(li);
  });
}

function handleAction(action) {
  switch (action) {
    case "clear": expr = ""; justEvaluated = false; render(); break;
    case "back":
      if (justEvaluated) { expr = ""; justEvaluated = false; }
      else {
        // 함수 이름(sin( 등)은 한 번에 지움
        const m = expr.match(/(sin\(|cos\(|tan\(|log\(|ln\(|√\()$/);
        expr = m ? expr.slice(0, -m[0].length) : expr.slice(0, -1);
      }
      render();
      break;
    case "equal": equal(); break;
    case "neg": negate(); break;
    case "ans": input(formatNumber(lastAns)); break;
    case "angle":
      deg = !deg;
      angleBtn.textContent = deg ? "DEG" : "RAD";
      render();
      break;
  }
}

// ---------- 3. 이벤트 ----------
document.querySelector(".keys").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  if (btn.dataset.in !== undefined) input(btn.dataset.in);
  else if (btn.dataset.action) handleAction(btn.dataset.action);
});
angleBtn.addEventListener("click", () => handleAction("angle"));

document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key;
  const map = { "*": "×", "/": "÷", "-": "−", "+": "+", "^": "^", "!": "!", "%": "%", "(": "(", ")": ")", ".": "." };
  if (/^[0-9]$/.test(k)) input(k);
  else if (map[k]) { e.preventDefault(); input(map[k]); }
  else if (k === "Enter" || k === "=") { e.preventDefault(); equal(); }
  else if (k === "Backspace") handleAction("back");
  else if (k === "Escape" || k === "Delete") handleAction("clear");
  else if (k === "p") input("π");
  else if (k === "e") input("e");
});

render();
