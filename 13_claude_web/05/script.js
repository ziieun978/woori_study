const mainEl = document.getElementById("main");
const prevEl = document.getElementById("prev");
const liveBadge = document.getElementById("liveBadge");
const historyList = document.getElementById("historyList");
const historyEmpty = document.getElementById("historyEmpty");

const OPS = ["+", "−", "×", "÷"];
const ERROR_MSG = "계산할 수 없는 식이에요";

let expr = "";
let done = false;   // = 로 계산을 끝낸 직후인지
let error = false;

/* ---------- 수식 파서 (eval 대신 직접 계산) ---------- */
function evaluate(src) {
  let pos = 0;
  const peek = () => src[pos];

  function parseExpr() {
    let v = parseTerm();
    while (peek() === "+" || peek() === "−") {
      const op = src[pos++];
      const r = parseTerm();
      v = op === "+" ? v + r : v - r;
    }
    return v;
  }
  function parseTerm() {
    let v = parseUnary();
    while (peek() === "×" || peek() === "÷") {
      const op = src[pos++];
      const r = parseUnary();
      if (op === "÷" && r === 0) throw new Error("div0");
      v = op === "×" ? v * r : v / r;
    }
    return v;
  }
  function parseUnary() {
    if (peek() === "−") { pos++; return -parseUnary(); }
    if (peek() === "+") { pos++; return parseUnary(); }
    return parsePostfix();
  }
  function parsePostfix() {
    let v = parsePrimary();
    while (peek() === "%") { pos++; v /= 100; }
    return v;
  }
  function parsePrimary() {
    if (peek() === "(") {
      pos++;
      const v = parseExpr();
      if (peek() !== ")") throw new Error("paren");
      pos++;
      return v;
    }
    const m = /^\d*\.?\d+|^\d+\./.exec(src.slice(pos));
    if (!m) throw new Error("syntax");
    pos += m[0].length;
    return parseFloat(m[0]);
  }

  const v = parseExpr();
  if (pos !== src.length) throw new Error("syntax");
  if (!isFinite(v)) throw new Error("range");
  return v;
}

function calculate(src) {
  // 안 닫힌 괄호는 자동으로 닫는다
  const open = (src.match(/\(/g) || []).length;
  const close = (src.match(/\)/g) || []).length;
  const full = src + ")".repeat(Math.max(0, open - close));
  const v = evaluate(full);
  return String(parseFloat(v.toPrecision(12))).replace("-", "−");
}

/* ---------- 화면 ---------- */
function render() {
  mainEl.classList.toggle("is-error", error);
  if (error) {
    mainEl.textContent = ERROR_MSG;
    mainEl.classList.remove("is-long");
  } else {
    const text = expr === "" ? "0" : expr;
    mainEl.textContent = text;
    mainEl.classList.toggle("is-long", text.length > 11);
  }
  liveBadge.hidden = !(expr !== "" && !done && !error);
}

function resetIfNeeded(startsNew) {
  if (error) { expr = ""; prevEl.textContent = ""; error = false; done = false; return; }
  if (done) {
    if (startsNew) { expr = ""; prevEl.textContent = ""; }
    done = false;
  }
}

/* ---------- 입력 ---------- */
const last = () => expr[expr.length - 1] || "";
const isDigit = (c) => /\d/.test(c);

function input(v) {
  const isOp = OPS.includes(v);
  const startsNew = !isOp && v !== "%";   // 숫자, (, . 는 새 식, 연산자는 결과에서 이어서
  resetIfNeeded(startsNew);

  if (isDigit(v)) {
    if (last() === ")" || last() === "%") expr += "×";
    expr += v;
  } else if (v === ".") {
    const curNum = expr.match(/[\d.]*$/)[0];
    if (curNum.includes(".")) return render();
    if (curNum === "") expr += (last() === ")" || last() === "%" ? "×" : "") + "0";
    expr += ".";
  } else if (v === "(") {
    if (isDigit(last()) || last() === ")" || last() === "%") expr += "×";
    expr += "(";
  } else if (v === ")") {
    const open = (expr.match(/\(/g) || []).length;
    const close = (expr.match(/\)/g) || []).length;
    if (open <= close || OPS.includes(last()) || last() === "(" || expr === "") return render();
    expr += ")";
  } else if (v === "%") {
    if (!(isDigit(last()) || last() === ")" || last() === "%")) return render();
    expr += "%";
  } else if (isOp) {
    if (expr === "" ) {
      if (v === "−") expr = "−";
      return render();
    }
    if (last() === "(") {
      if (v === "−") expr += "−";
      return render();
    }
    if (OPS.includes(last())) {
      // 마지막 연산자를 바꾼다. 단 ×÷ 뒤의 − 는 음수 부호로 허용
      if (v === "−" && (last() === "×" || last() === "÷")) expr += "−";
      else expr = expr.replace(/[+−×÷]+$/, "") + v;
      return render();
    }
    expr += v;
  }
  render();
}

function clearAll() {
  expr = ""; done = false; error = false; prevEl.textContent = "";
  render();
}

function backspace() {
  if (error || done) return clearAll();
  expr = expr.slice(0, -1);
  render();
}

function toggleSign() {
  if (error) return;
  if (done) done = false;
  // 끝이 (−숫자) 모양이면 부호를 벗기고, 아니면 끝의 숫자를 (−숫자)로 감싼다
  const neg = expr.match(/\(−(\d*\.?\d+%*)\)$/);
  if (neg) {
    expr = expr.slice(0, neg.index) + neg[1];
  } else {
    const m = expr.match(/\d*\.?\d+%*$|\d+\.$/);
    if (!m) return;
    const start = expr.length - m[0].length;
    expr = expr.slice(0, start) + "(−" + m[0] + ")";
  }
  render();
}

function equals() {
  if (error || done || expr === "") return;
  const src = expr;
  try {
    const result = calculate(src);
    addHistory(src, result);
    prevEl.textContent = src + " =";
    expr = result;
    done = true;
  } catch (e) {
    error = true;
    prevEl.textContent = src;
  }
  render();
}

/* ---------- 기록 ---------- */
function addHistory(src, result) {
  const li = document.createElement("li");
  const btn = document.createElement("button");
  btn.className = "history__item";
  btn.innerHTML = '<span class="history__expr"></span><span class="history__result"></span>';
  btn.querySelector(".history__expr").textContent = src;
  btn.querySelector(".history__result").textContent = "= " + result;
  btn.setAttribute("aria-label", src + " 결과 " + result + ", 다시 사용");
  btn.addEventListener("click", () => {
    expr = result; done = false; error = false; prevEl.textContent = "";
    render();
  });
  li.appendChild(btn);
  historyList.prepend(li);
  historyEmpty.hidden = true;
}

/* ---------- 이벤트 ---------- */
document.getElementById("keys").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const { value, action } = btn.dataset;
  if (value) input(value);
  else if (action === "clear") clearAll();
  else if (action === "back") backspace();
  else if (action === "sign") toggleSign();
  else if (action === "equals") equals();
});

document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  // 금액 나누기 화면이나 입력칸에서는 계산기 키보드 입력을 쓰지 않는다
  if (!document.getElementById("splitView").hidden || e.target.matches("input")) return;
  const k = e.key;
  const map = { "*": "×", "/": "÷", "-": "−" };
  if (/^[0-9.()%+]$/.test(k)) input(k);
  else if (map[k]) input(map[k]);
  else if (k === "Enter" || k === "=") {
    // 버튼에 포커스가 있을 때의 Enter 는 그 버튼의 기본 동작(클릭)에 맡긴다
    if (k === "Enter" && document.activeElement.tagName === "BUTTON") return;
    e.preventDefault();
    equals();
  }
  else if (k === "Backspace") backspace();
  else if (k === "Escape") clearAll();
  else return;
  if (k === "/" ) e.preventDefault();
});

/* ---------- 금액 나누기 ---------- */
const calcView = document.getElementById("calcView");
const splitView = document.getElementById("splitView");
const totalInput = document.getElementById("splitTotal");
const peopleValue = document.getElementById("peopleValue");
const splitResult = document.getElementById("splitResult");
const splitSave = document.getElementById("splitSave");
const won = (n) => n.toLocaleString("ko-KR") + "원";

let people = 2;
let unit = 1;
let split = null;   // 계산이 끝난 값 { total, people, per, collected }

function renderSplit() {
  peopleValue.textContent = people;
  const total = Number(totalInput.value.replace(/\D/g, ""));
  if (!total) {
    split = null;
    splitResult.innerHTML = '<p class="bubble__empty">금액을 입력하면 1인당 금액이 나와요.</p>';
    splitSave.disabled = true;
    return;
  }
  const per = Math.ceil(total / people / unit) * unit;
  const collected = per * people;
  split = { total, people, per, collected };

  const mk = (cls, text) => {
    const p = document.createElement("p");
    p.className = cls;
    p.textContent = text;
    return p;
  };
  splitResult.replaceChildren(
    mk("bubble__label", "1인당"),
    mk("bubble__main", won(per)),
    mk("bubble__sub", won(total) + " ÷ " + people + "명"),
    mk("bubble__sub", collected > total ? "올림해서 " + won(collected - total) + " 더 모여요" : "딱 맞게 나눠져요")
  );
  splitSave.disabled = false;
}

totalInput.addEventListener("input", () => {
  const digits = totalInput.value.replace(/\D/g, "").slice(0, 12);
  totalInput.value = digits ? Number(digits).toLocaleString("ko-KR") : "";
  renderSplit();
});
document.getElementById("peopleMinus").addEventListener("click", () => { people = Math.max(1, people - 1); renderSplit(); });
document.getElementById("peoplePlus").addEventListener("click", () => { people = Math.min(99, people + 1); renderSplit(); });
document.getElementById("chips").addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  unit = Number(chip.dataset.unit);
  document.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
  renderSplit();
});
splitSave.addEventListener("click", () => {
  if (!split) return;
  addHistory(won(split.total) + " ÷ " + split.people + "명", won(split.per) + " (1인당)");
});

document.getElementById("tabs").addEventListener("click", (e) => {
  const btn = e.target.closest(".tabs__btn");
  if (!btn) return;
  const showSplit = btn.dataset.view === "split";
  calcView.hidden = showSplit;
  splitView.hidden = !showSplit;
  document.querySelectorAll(".tabs__btn").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
  if (showSplit) totalInput.focus();
});

/* ---------- 테마 ---------- */
const themeBtn = document.getElementById("themeToggle");
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeBtn.textContent = theme === "light" ? "다크 모드" : "라이트 모드";
  try { localStorage.setItem("theme", theme); } catch (e) {}
}
themeBtn.addEventListener("click", () => {
  applyTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light");
});
applyTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");

render();
