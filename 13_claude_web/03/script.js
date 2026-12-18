const $ = (id) => document.getElementById(id);

const form = $("loan-form");
const principalInput = $("principal");
const rateInput = $("rate");
const monthsInput = $("months");
const methodSelect = $("method");
const errorEl = $("error");
const resultEl = $("result");

const won = (n) => Math.round(n).toLocaleString("ko-KR") + "원";

// 원금 입력 칸: 입력 중 천 단위 쉼표
principalInput.addEventListener("input", () => {
  const digits = principalInput.value.replace(/\D/g, "");
  principalInput.value = digits ? Number(digits).toLocaleString("ko-KR") : "";
});

// 개월 수 칸: 숫자만
monthsInput.addEventListener("input", () => {
  monthsInput.value = monthsInput.value.replace(/\D/g, "");
});

// 이율 칸: 숫자와 소수점 하나만
rateInput.addEventListener("input", () => {
  let v = rateInput.value.replace(/[^\d.]/g, "");
  const i = v.indexOf(".");
  if (i !== -1) v = v.slice(0, i + 1) + v.slice(i + 1).replace(/\./g, "");
  rateInput.value = v;
});

// 상환표 행 만들기: { payment, principal, interest, balance }
function annuity(P, annualRate, n) {
  const r = annualRate / 100 / 12;
  const pay = r === 0 ? P / n : (P * r) / (1 - Math.pow(1 + r, -n));
  const rows = [];
  let balance = P;
  for (let i = 1; i <= n; i++) {
    const interest = Math.round(balance * r);
    let principal = Math.round(pay) - interest;
    if (i === n) principal = balance; // 마지막 회차 보정
    const payment = principal + interest;
    balance -= principal;
    rows.push({ payment, principal, interest, balance });
  }
  return rows;
}

function equalPrincipal(P, annualRate, n) {
  const r = annualRate / 100 / 12;
  const base = Math.round(P / n);
  const rows = [];
  let balance = P;
  for (let i = 1; i <= n; i++) {
    const interest = Math.round(balance * r);
    const principal = i === n ? balance : base; // 마지막 회차 보정
    balance -= principal;
    rows.push({ payment: principal + interest, principal, interest, balance });
  }
  return rows;
}

function bullet(P, annualRate, n) {
  const r = annualRate / 100 / 12;
  const interest = Math.round(P * r);
  const rows = [];
  for (let i = 1; i <= n; i++) {
    const principal = i === n ? P : 0;
    rows.push({
      payment: principal + interest,
      principal,
      interest,
      balance: i === n ? 0 : P,
    });
  }
  return rows;
}

const methods = { annuity, principal: equalPrincipal, bullet };

function render(rows, method) {
  const totalInterest = rows.reduce((s, r) => s + r.interest, 0);
  const totalPayment = rows.reduce((s, r) => s + r.payment, 0);

  $("first-label").textContent = method === "annuity" ? "월 납입액" : "첫 달 납입액";
  $("first-payment").textContent = won(rows[0].payment);
  $("total-interest").textContent = won(totalInterest);
  $("total-payment").textContent = won(totalPayment);

  const tbody = $("schedule");
  tbody.innerHTML = "";
  rows.forEach((r, i) => {
    const tr = document.createElement("tr");
    [i + 1, r.payment, r.principal, r.interest, r.balance].forEach((v, col) => {
      const td = document.createElement("td");
      td.textContent = col === 0 ? v : Math.round(v).toLocaleString("ko-KR");
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });

  resultEl.hidden = false;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  errorEl.textContent = "";

  const P = Number(principalInput.value.replace(/,/g, ""));
  const rate = rateInput.value === "" ? NaN : Number(rateInput.value);
  const n = Number(monthsInput.value);

  let msg = "";
  if (!(P > 0)) msg = "대출 원금을 입력해 주세요.";
  else if (!(rate >= 0)) msg = "연 이자율을 0 이상으로 입력해 주세요.";
  else if (!(n >= 1)) msg = "대출 기간을 1개월 이상으로 입력해 주세요.";
  else if (n > 600) msg = "대출 기간은 600개월 이하로 입력해 주세요.";

  if (msg) {
    errorEl.textContent = msg;
    resultEl.hidden = true;
    return;
  }

  const method = methodSelect.value;
  render(methods[method](P, rate, n), method);
});
