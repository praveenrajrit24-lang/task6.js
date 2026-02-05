let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function addTransaction() {
    const description = document.getElementById("description").value;
    const amount = +document.getElementById("amount").value;
    const type = document.getElementById("type").value;

    if (!description || !amount) return;

    transactions.push({ description, amount, type });
    localStorage.setItem("transactions", JSON.stringify(transactions));

    document.getElementById("description").value = "";
    document.getElementById("amount").value = "";

    renderTransactions();
}

function deleteTransaction(index) {
    transactions.splice(index, 1);
    localStorage.setItem("transactions", JSON.stringify(transactions));
    renderTransactions();
}

function renderTransactions() {
    const list = document.getElementById("transactionList");
    const filter = document.getElementById("filter").value;
    list.innerHTML = "";

    let income = 0, expense = 0;

    transactions.forEach((t, index) => {
        if (filter !== "all" && t.type !== filter) return;

        const li = document.createElement("li");
        li.className = t.type;
        li.innerHTML = `
            ${t.description} - ₹${t.amount}
            <button onclick="deleteTransaction(${index})">X</button>
        `;
        list.appendChild(li);

        t.type === "income" ? income += t.amount : expense += t.amount;
    });

    document.getElementById("income").innerText = income;
    document.getElementById("expense").innerText = expense;
    document.getElementById("balance").innerText = income - expense;

    drawChart(income, expense);
}

function drawChart(income, expense) {
    const canvas = document.getElementById("chart");
    const ctx = canvas.getContext("2d");
    const total = income + expense;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (total === 0) return;

    const incomeAngle = (income / total) * Math.PI * 2;

    ctx.beginPath();
    ctx.moveTo(150, 150);
    ctx.arc(150, 150, 100, 0, incomeAngle);
    ctx.fillStyle = "green";
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(150, 150);
    ctx.arc(150, 150, 100, incomeAngle, Math.PI * 2);
    ctx.fillStyle = "red";
    ctx.fill();
}

renderTransactions();
