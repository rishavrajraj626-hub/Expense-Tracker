/* =========================================
   EXPENSE TRACKER
   RISHAV
========================================= */


/* =========================================
   GET HTML ELEMENTS
========================================= */

const transactionForm =
    document.getElementById("transactionForm");

const transactionType =
    document.getElementById("transactionType");

const incomeBtn =
    document.getElementById("incomeBtn");

const expenseBtn =
    document.getElementById("expenseBtn");

const amountInput =
    document.getElementById("amount");

const descriptionInput =
    document.getElementById("description");

const categoryInput =
    document.getElementById("category");

const dateInput =
    document.getElementById("date");

const submitBtn =
    document.getElementById("submitBtn");

const cancelBtn =
    document.getElementById("cancelBtn");

const transactionList =
    document.getElementById("transactionList");

const emptyState =
    document.getElementById("emptyState");

const totalIncome =
    document.getElementById("totalIncome");

const totalExpense =
    document.getElementById("totalExpense");

const balance =
    document.getElementById("balance");

const transactionCount =
    document.getElementById("transactionCount");

const highestExpense =
    document.getElementById("highestExpense");

const highestIncome =
    document.getElementById("highestIncome");

const topCategory =
    document.getElementById("topCategory");

const moneyTip =
    document.getElementById("moneyTip");

const typeFilter =
    document.getElementById("typeFilter");

const categoryFilter =
    document.getElementById("categoryFilter");

const year =
    document.getElementById("year");


/* =========================================
   DATA
========================================= */

let transactions = [];

let editingId = null;


/* =========================================
   LOAD DATA FROM LOCAL STORAGE
========================================= */

function loadTransactions() {

    const savedData =
        localStorage.getItem(
            "rishavExpenseTransactions"
        );


    if (savedData) {

        try {

            transactions =
                JSON.parse(savedData);

        } catch (error) {

            transactions = [];

        }

    }

}


/* =========================================
   SAVE DATA
========================================= */

function saveTransactions() {

    localStorage.setItem(
        "rishavExpenseTransactions",
        JSON.stringify(transactions)
    );

}


/* =========================================
   FORMAT MONEY
========================================= */

function formatMoney(amount) {

    return "₹" + Number(amount).toLocaleString(
        "en-IN",
        {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }
    );

}


/* =========================================
   SET TODAY DATE
========================================= */

function setTodayDate() {

    const today =
        new Date();

    const yearValue =
        today.getFullYear();

    const month =
        String(
            today.getMonth() + 1
        ).padStart(2, "0");

    const day =
        String(
            today.getDate()
        ).padStart(2, "0");

    dateInput.value =
        `${yearValue}-${month}-${day}`;

}


/* =========================================
   TRANSACTION TYPE
========================================= */

incomeBtn.addEventListener(
    "click",
    function () {

        transactionType.value =
            "income";

        incomeBtn.classList.add(
            "active"
        );

        expenseBtn.classList.remove(
            "active"
        );

    }
);


expenseBtn.addEventListener(
    "click",
    function () {

        transactionType.value =
            "expense";

        expenseBtn.classList.add(
            "active"
        );

        incomeBtn.classList.remove(
            "active"
        );

    }
);


/* =========================================
   ADD / EDIT TRANSACTION
========================================= */

transactionForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const amount =
            Number(
                amountInput.value
            );


        const description =
            descriptionInput.value.trim();


        const category =
            categoryInput.value;


        const date =
            dateInput.value;


        const type =
            transactionType.value;


        /* Validation */

        if (
            !amount ||
            amount <= 0
        ) {

            alert(
                "Please enter a valid amount."
            );

            amountInput.focus();

            return;

        }


        if (
            description.length < 2
        ) {

            alert(
                "Please enter a valid description."
            );

            descriptionInput.focus();

            return;

        }


        if (!category) {

            alert(
                "Please select a category."
            );

            categoryInput.focus();

            return;

        }


        if (!date) {

            alert(
                "Please select a date."
            );

            dateInput.focus();

            return;

        }


        /* EDIT */

        if (editingId !== null) {

            const transaction =
                transactions.find(
                    function (item) {

                        return item.id === editingId;

                    }
                );


            if (transaction) {

                transaction.type =
                    type;

                transaction.amount =
                    amount;

                transaction.description =
                    description;

                transaction.category =
                    category;

                transaction.date =
                    date;

            }


            editingId = null;

            submitBtn.textContent =
                "Add Transaction";

            cancelBtn.classList.remove(
                "show"
            );

        }


        /* ADD */

        else {

            const newTransaction = {

                id: Date.now(),

                type: type,

                amount: amount,

                description: description,

                category: category,

                date: date

            };


            transactions.unshift(
                newTransaction
            );

        }


        saveTransactions();

        resetForm();

        updateEverything();

    }
);


/* =========================================
   RESET FORM
========================================= */

function resetForm() {

    transactionForm.reset();

    transactionType.value =
        "income";

    incomeBtn.classList.add(
        "active"
    );

    expenseBtn.classList.remove(
        "active"
    );

    setTodayDate();

}


/* =========================================
   EDIT TRANSACTION
========================================= */

function editTransaction(id) {

    const transaction =
        transactions.find(
            function (item) {

                return item.id === id;

            }
        );


    if (!transaction) {
        return;
    }


    editingId = id;


    transactionType.value =
        transaction.type;


    amountInput.value =
        transaction.amount;


    descriptionInput.value =
        transaction.description;


    categoryInput.value =
        transaction.category;


    dateInput.value =
        transaction.date;


    if (
        transaction.type ===
        "income"
    ) {

        incomeBtn.classList.add(
            "active"
        );

        expenseBtn.classList.remove(
            "active"
        );

    } else {

        expenseBtn.classList.add(
            "active"
        );

        incomeBtn.classList.remove(
            "active"
        );

    }


    submitBtn.textContent =
        "Update Transaction";


    cancelBtn.classList.add(
        "show"
    );


    document
        .querySelector(".form-card")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* =========================================
   CANCEL EDIT
========================================= */

cancelBtn.addEventListener(
    "click",
    function () {

        editingId = null;

        resetForm();

        submitBtn.textContent =
            "Add Transaction";

        cancelBtn.classList.remove(
            "show"
        );

    }
);


/* =========================================
   DELETE TRANSACTION
========================================= */

function deleteTransaction(id) {

    const confirmed =
        confirm(
            "Are you sure you want to delete this transaction?"
        );


    if (!confirmed) {
        return;
    }


    transactions =
        transactions.filter(
            function (item) {

                return item.id !== id;

            }
        );


    if (editingId === id) {

        editingId = null;

        resetForm();

        submitBtn.textContent =
            "Add Transaction";

        cancelBtn.classList.remove(
            "show"
        );

    }


    saveTransactions();

    updateEverything();

}


/* =========================================
   DISPLAY TRANSACTIONS
========================================= */

function displayTransactions() {

    const selectedType =
        typeFilter.value;

    const selectedCategory =
        categoryFilter.value;


    let filtered =
        transactions.filter(
            function (transaction) {

                const typeMatches =
                    selectedType === "all" ||
                    transaction.type === selectedType;


                const categoryMatches =
                    selectedCategory === "all" ||
                    transaction.category === selectedCategory;


                return (
                    typeMatches &&
                    categoryMatches
                );

            }
        );


    transactionList.innerHTML = "";


    if (filtered.length === 0) {

        emptyState.style.display =
            "block";

        return;

    }


    emptyState.style.display =
        "none";


    filtered.forEach(
        function (transaction) {

            const item =
                document.createElement(
                    "div"
                );


            item.className =
                "transaction";


            const sign =
                transaction.type ===
                "income"
                    ? "+"
                    : "-";


            const icon =
                transaction.type ===
                "income"
                    ? "↗"
                    : "↘";


            item.innerHTML = `

                <div class="transaction-left">

                    <div class="transaction-icon ${transaction.type}">
                        ${icon}
                    </div>

                    <div class="transaction-info">

                        <h3>
                            ${escapeHTML(
                                transaction.description
                            )}
                        </h3>

                        <p>
                            ${escapeHTML(
                                transaction.category
                            )}
                            •
                            ${formatDate(
                                transaction.date
                            )}
                        </p>

                    </div>

                </div>


                <div class="transaction-right">

                    <span class="transaction-amount ${transaction.type}">
                        ${sign}${formatMoney(
                            transaction.amount
                        )}
                    </span>

                    <button
                        class="action-btn"
                        data-action="edit"
                        data-id="${transaction.id}">
                        ✎
                    </button>

                    <button
                        class="action-btn delete-btn"
                        data-action="delete"
                        data-id="${transaction.id}">
                        ×
                    </button>

                </div>

            `;


            transactionList.appendChild(
                item
            );

        }
    );

}


/* =========================================
   TRANSACTION BUTTON EVENTS
========================================= */

transactionList.addEventListener(
    "click",
    function (event) {

        const button =
            event.target.closest(
                "button"
            );


        if (!button) {
            return;
        }


        const id =
            Number(
                button.dataset.id
            );


        const action =
            button.dataset.action;


        if (
            action === "edit"
        ) {

            editTransaction(id);

        }


        if (
            action === "delete"
        ) {

            deleteTransaction(id);

        }

    }
);


/* =========================================
   UPDATE SUMMARY
========================================= */

function updateSummary() {

    let income = 0;

    let expense = 0;


    transactions.forEach(
        function (transaction) {

            if (
                transaction.type ===
                "income"
            ) {

                income +=
                    Number(
                        transaction.amount
                    );

            } else {

                expense +=
                    Number(
                        transaction.amount
                    );

            }

        }
    );


    const currentBalance =
        income - expense;


    totalIncome.textContent =
        formatMoney(income);


    totalExpense.textContent =
        formatMoney(expense);


    balance.textContent =
        formatMoney(currentBalance);


    transactionCount.textContent =
        transactions.length;


    updateBalanceColor(
        currentBalance
    );

}


/* =========================================
   BALANCE COLOR
========================================= */

function updateBalanceColor(value) {

    if (value < 0) {

        balance.style.color =
            "#dc2626";

    } else {

        balance.style.color =
            "#16a34a";

    }

}


/* =========================================
   FINANCIAL INSIGHTS
========================================= */

function updateInsights() {

    let expenses =
        transactions.filter(
            function (transaction) {

                return (
                    transaction.type ===
                    "expense"
                );

            }
        );


    let incomes =
        transactions.filter(
            function (transaction) {

                return (
                    transaction.type ===
                    "income"
                );

            }
        );


    const maxExpense =
        expenses.length > 0
            ? Math.max(
                ...expenses.map(
                    function (item) {
                        return Number(
                            item.amount
                        );
                    }
                )
            )
            : 0;


    const maxIncome =
        incomes.length > 0
            ? Math.max(
                ...incomes.map(
                    function (item) {
                        return Number(
                            item.amount
                        );
                    }
                )
            )
            : 0;


    highestExpense.textContent =
        formatMoney(maxExpense);


    highestIncome.textContent =
        formatMoney(maxIncome);


    /* TOP CATEGORY */

    const categoryTotals = {};


    expenses.forEach(
        function (transaction) {

            if (
                !categoryTotals[
                    transaction.category
                ]
            ) {

                categoryTotals[
                    transaction.category
                ] = 0;

            }


            categoryTotals[
                transaction.category
            ] += Number(
                transaction.amount
            );

        }
    );


    const categories =
        Object.keys(
            categoryTotals
        );


    if (categories.length === 0) {

        topCategory.textContent =
            "—";

    } else {

        let biggestCategory =
            categories[0];


        categories.forEach(
            function (category) {

                if (
                    categoryTotals[
                        category
                    ] >
                    categoryTotals[
                        biggestCategory
                    ]
                ) {

                    biggestCategory =
                        category;

                }

            }
        );


        topCategory.textContent =
            biggestCategory;

    }


    /* TIP */

    updateMoneyTip();

}


/* =========================================
   MONEY TIP
========================================= */

function updateMoneyTip() {

    if (
        transactions.length === 0
    ) {

        moneyTip.textContent =
            "Start adding transactions to see your financial insights.";

        return;

    }


    let income = 0;

    let expense = 0;


    transactions.forEach(
        function (transaction) {

            if (
                transaction.type ===
                "income"
            ) {

                income +=
                    Number(
                        transaction.amount
                    );

            } else {

                expense +=
                    Number(
                        transaction.amount
                    );

            }

        }
    );


    if (income === 0 && expense > 0) {

        moneyTip.textContent =
            "You have expenses but no income recorded yet. Keep your income and expenses updated.";

        return;

    }


    if (expense > income) {

        moneyTip.textContent =
            "Your recorded expenses are higher than your income. Review your spending categories.";

        return;

    }


    if (income > 0) {

        const savingPercentage =
            ((income - expense) /
                income) * 100;


        if (
            savingPercentage >= 30
        ) {

            moneyTip.textContent =
                "Great job! Your recorded balance shows a healthy amount left after expenses.";

        } else {

            moneyTip.textContent =
                "Your balance is positive. Keep an eye on your biggest expense categories.";

        }

    }

}


/* =========================================
   CATEGORY FILTER
========================================= */

function updateCategoryFilter() {

    const currentValue =
        categoryFilter.value;


    const categories =
        [
            ...new Set(
                transactions.map(
                    function (item) {
                        return item.category;
                    }
                )
            )
        ];


    categoryFilter.innerHTML = `

        <option value="all">
            All Categories
        </option>

    `;


    categories.sort();


    categories.forEach(
        function (category) {

            const option =
                document.createElement(
                    "option"
                );


            option.value =
                category;


            option.textContent =
                category;


            categoryFilter.appendChild(
                option
            );

        }
    );


    if (
        categories.includes(
            currentValue
        )
    ) {

        categoryFilter.value =
            currentValue;

    } else {

        categoryFilter.value =
            "all";

    }

}


/* =========================================
   FILTER EVENTS
========================================= */

typeFilter.addEventListener(
    "change",
    displayTransactions
);


categoryFilter.addEventListener(
    "change",
    displayTransactions
);


/* =========================================
   FORMAT DATE
========================================= */

function formatDate(dateString) {

    if (!dateString) {
        return "";
    }


    const date =
        new Date(
            dateString + "T00:00:00"
        );


    return date.toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );

}


/* =========================================
   ESCAPE HTML
========================================= */

function escapeHTML(text) {

    const div =
        document.createElement(
            "div"
        );


    div.textContent =
        text;


    return div.innerHTML;

}


/* =========================================
   UPDATE EVERYTHING
========================================= */

function updateEverything() {

    updateSummary();

    updateInsights();

    updateCategoryFilter();

    displayTransactions();

}


/* =========================================
   INITIALIZE
========================================= */

year.textContent =
    new Date().getFullYear();


loadTransactions();

setTodayDate();

updateEverything();