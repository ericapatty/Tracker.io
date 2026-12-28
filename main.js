let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
let editId = null;

const incomeList = document.getElementById("incomeList");
const expenseList = document.getElementById("expenseList");
const form = document.getElementById("transactionForm");
const titleInput = document.getElementById("transactionFormTitleInput");
const amountInput = document.getElementById("transactionFormAmountInput");
const dateInput = document.getElementById("transactionFormDateInput");
const typeInput = document.getElementById("transactionFormTypeSelect");
const searchInput = document.getElementById("searchTransactionFormTitleInput");
const balanceElement = document.querySelector(".tracker-summary__balance-amount");
const incomeElement = document.querySelector(".tracker-summary__stat-amount--income");
const expenseElement = document.querySelector(".tracker-summary__stat-amount--expense");


function saveData() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0
  }).format(value);
}

function updateDashboard() {
  const income = transactions
    .filter(item => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);
  const expense = transactions
    .filter(item => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);
  balanceElement.textContent = formatRupiah(income - expense);
  incomeElement.textContent = formatRupiah(income);
  expenseElement.textContent = formatRupiah(expense);
}

function renderTransactions(keyword = "") {
  incomeList.innerHTML = "";
  expenseList.innerHTML = "";
  const filtered = transactions.filter(item =>
    item.title.toLowerCase().includes(keyword.toLowerCase())
  );

  filtered.forEach(item => {
    const card = document.createElement("div");
    card.classList.add("tracker-transaction-item");
    card.setAttribute("data-testid", "transactionItem");
    const title = document.createElement("h3");
    title.setAttribute("data-testid", "transactionItemTitle");
    title.textContent = item.title;
    const amount = document.createElement("p");
    amount.setAttribute("data-testid", "transactionItemAmount");
    amount.textContent = "Nominal: " + formatRupiah(item.amount);
    const date = document.createElement("p");
    date.setAttribute("data-testid", "transactionItemDate");
    date.textContent = "Tanggal: " + item.date;
    const type = document.createElement("p");
    type.setAttribute("data-testid", "transactionItemType");
    type.textContent = "Tipe: " + (item.type === "income" ? "Pemasukan" : "Pengeluaran");
    const buttonArea = document.createElement("div");
    buttonArea.classList.add("tracker-transaction-item__actions");
    const editButton = document.createElement("button");
    editButton.classList.add("tracker-transaction-item__btn");
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => {
      titleInput.value = item.title;
      amountInput.value = item.amount;
      dateInput.value = item.date;
      typeInput.value = item.type;
      editId = item.id;
      document.querySelector("#form-heading").textContent =
        "Edit Pencatatan";
    });

    const changeButton = document.createElement("button");
    changeButton.classList.add("tracker-transaction-item__btn");
    changeButton.setAttribute(
      "data-testid",
      "transactionItemEditTypeButton"
    );
    changeButton.textContent = "Ubah Tipe";
    changeButton.addEventListener("click", () => {
      item.type = item.type === "income" ? "expense" : "income";
      document.dispatchEvent(new Event("transaction:updated"));
    });

    const deleteButton = document.createElement("button");
    deleteButton.classList.add("tracker-transaction-item__btn");
    deleteButton.setAttribute(
      "data-testid",
      "transactionItemDeleteButton"
    );
    deleteButton.textContent = "Hapus";

    deleteButton.addEventListener("click", () => {
      transactions = transactions.filter(
        transaction => transaction.id !== item.id
      );

      document.dispatchEvent(new Event("transaction:updated"));
    });

    buttonArea.append(editButton, changeButton, deleteButton);

    card.append(title, amount, date, type, buttonArea);

    if (item.type === "income") {
      incomeList.appendChild(card);
    } else {
      expenseList.appendChild(card);
    }
  });
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const title = titleInput.value.trim();
  const amount = Number(amountInput.value);
  const date = dateInput.value;
  const type = typeInput.value;
  if (!title) {
    alert("Judul transaksi tidak boleh kosong");
    return;
  }
  if (amount < 1) {
    alert("Nominal harus lebih dari 0");
    return;
  }
  if (editId !== null) { 
    transactions = transactions.map(item => item.id === editId ? {...item, title, amount, date, type} : item
    );
    editId = null;
    document.querySelector("#form-heading").textContent = "Tambah Pencatatan Baru";
  } else {
    transactions.push({id: +new Date(), title, amount, date,type
    });
  }
  form.reset();
  document.dispatchEvent(new Event("transaction:updated"));
});

searchInput.addEventListener("input", () => {
  renderTransactions(searchInput.value);
});

document.addEventListener(
  "transaction:updated",
  () => {
    saveData();
    renderTransactions();
    updateDashboard();
  }
);

renderTransactions();
updateDashboard();