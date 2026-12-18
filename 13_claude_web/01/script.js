const display = document.getElementById("display");
const historyEl = document.getElementById("history");

let current = "0";   // 현재 입력 중인 숫자
let prev = null;     // 이전 숫자
let operator = null; // 선택된 연산자
let justCalculated = false;

function update() {
  display.value = current;
}

function inputNumber(n) {
  if (justCalculated) {
    current = "0";
    justCalculated = false;
  }
  if (current === "0") current = n;
  else if (current.length < 15) current += n;
  update();
}

function inputDot() {
  if (justCalculated) {
    current = "0";
    justCalculated = false;
  }
  if (!current.includes(".")) current += ".";
  update();
}

function calculate(a, b, op) {
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "×": return a * b;
    case "÷": return b === 0 ? null : a / b;
  }
}

function format(num) {
  // 부동소수점 오차 제거 (0.1+0.2 등)
  return String(parseFloat(num.toPrecision(12)));
}

function setOperator(op) {
  if (operator && !justCalculated) {
    equal(true);
    if (current === "오류") return;
  }
  prev = parseFloat(current);
  operator = op;
  justCalculated = false;
  historyEl.textContent = `${format(prev)} ${op}`;
  current = "0";
}

function equal(chain = false) {
  if (operator === null) return;
  const b = parseFloat(current);
  const result = calculate(prev, b, operator);
  if (!chain) historyEl.textContent = `${format(prev)} ${operator} ${format(b)} =`;
  if (result === null) {
    current = "오류";
    reset(true);
  } else {
    current = format(result);
    prev = result;
  }
  if (!chain) {
    operator = null;
    justCalculated = true;
  }
  update();
}

function reset(keepDisplay = false) {
  prev = null;
  operator = null;
  justCalculated = false;
  if (!keepDisplay) {
    current = "0";
    historyEl.textContent = "";
  }
  update();
}

function del() {
  if (justCalculated || current === "오류") return reset();
  current = current.length > 1 ? current.slice(0, -1) : "0";
  update();
}

function percent() {
  current = format(parseFloat(current) / 100);
  update();
}

// 버튼 클릭
document.querySelector(".buttons").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  if (current === "오류") reset();

  if (btn.dataset.num !== undefined) inputNumber(btn.dataset.num);
  else if (btn.dataset.op) setOperator(btn.dataset.op);
  else if (btn.dataset.action === "dot") inputDot();
  else if (btn.dataset.action === "equal") equal();
  else if (btn.dataset.action === "clear") reset();
  else if (btn.dataset.action === "delete") del();
  else if (btn.dataset.action === "percent") percent();
});

// 키보드 지원
document.addEventListener("keydown", (e) => {
  if (current === "오류") reset();
  if (e.key >= "0" && e.key <= "9") inputNumber(e.key);
  else if (e.key === ".") inputDot();
  else if (e.key === "+" || e.key === "-") setOperator(e.key);
  else if (e.key === "*") setOperator("×");
  else if (e.key === "/") { e.preventDefault(); setOperator("÷"); }
  else if (e.key === "Enter" || e.key === "=") equal();
  else if (e.key === "Backspace") del();
  else if (e.key === "Escape") reset();
  else if (e.key === "%") percent();
});

update();
