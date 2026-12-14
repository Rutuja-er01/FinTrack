
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { depositMoney, withdrawMoney } from "./redux/actions";

function App() {
    const [amount, setAmount] = useState("");
    const [filter, setFilter] = useState("ALL");
    const [activePage, setActivePage] = useState("Dashboard");

    const balance = useSelector((state) => state.balance);
    const transactions = useSelector((state) => state.transactions);

    const dispatch = useDispatch();

    const filteredTransactions = transactions.filter((transaction) => {
        return filter === "ALL" || transaction.type === filter;
    });

    const totalDeposits = transactions
        .filter((transaction) => transaction.type === "DEPOSIT")
        .reduce((total, transaction) => total + transaction.amount, 0);

    const totalWithdrawals = transactions
        .filter((transaction) => transaction.type === "WITHDRAW")
        .reduce((total, transaction) => total + transaction.amount, 0);

    const handleDeposit = () => {
        if (!Number.isFinite(Number(amount)) || amount.trim() === "" || Number(amount) <= 0) {
            alert("Please enter a valid amount");
            return;
        }

        dispatch(depositMoney(Number(amount)));
        setAmount("");
    };

    const handleWithdraw = () => {
        if (!Number.isFinite(Number(amount)) || amount.trim() === "" || Number(amount) <= 0) {
            alert("Please enter a valid amount");
            return;
        }

        if (Number(amount) > balance) {
            alert("Insufficient balance");
            return;
        }

        dispatch(withdrawMoney(Number(amount)));
        setAmount("");
    };

    return (
        <div className="app-layout">

            <aside className="sidebar">
                <div className="brand">
                    <div className="brand-icon">R</div>
                    <h2>ReduxBank</h2>
                </div>

                <p className="sidebar-label">MENU</p>

                <nav className="sidebar-nav">
                    <button
                        className={activePage === "Dashboard" ? "nav-link active" : "nav-link"}
                        onClick={() => setActivePage("Dashboard")}
                    >
                        <span>▦</span> Dashboard
                    </button>

                    <button
                        className={activePage === "Transactions" ? "nav-link active" : "nav-link"}
                        onClick={() => setActivePage("Transactions")}
                    >
                        <span>↔</span> Transactions
                    </button>

                    <button
                        className={activePage === "Account" ? "nav-link active" : "nav-link"}
                        onClick={() => setActivePage("Account")}
                    >
                        <span>◉</span> My Account
                    </button>
                </nav>

                <div className="sidebar-bottom">
                    <div className="profile-avatar">R</div>
                    <div>
                        <strong>My Account</strong>
                        <p>Personal Banking</p>
                    </div>
                </div>
            </aside>

            <main className="main-area">

                <header className="topbar">
                    <div>
                        <h1>{activePage}</h1>
                        <p>Welcome back! Here's your financial overview.</p>
                    </div>
                    <div className="topbar-avatar">R</div>
                </header>

                {activePage === "Dashboard" && (
                    <>
                        <section className="summary-cards">

                            <div className="summary-card balance-summary">
                                <p>Available Balance</p>
                                <h2>₹{balance.toLocaleString("en-IN")}</h2>
                                <span>Current account balance</span>
                            </div>

                            <div className="summary-card">
                                <p>Total Deposits</p>
                                <h2>₹{totalDeposits.toLocaleString("en-IN")}</h2>
                                <span>Money added</span>
                            </div>

                            <div className="summary-card">
                                <p>Total Withdrawals</p>
                                <h2>₹{totalWithdrawals.toLocaleString("en-IN")}</h2>
                                <span>Money withdrawn</span>
                            </div>

                        </section>

                        <section className="transaction-box">
                            <div className="section-heading">
                                <div>
                                    <h2>Manage Your Money</h2>
                                    <p>Deposit or withdraw money from your account.</p>
                                </div>
                            </div>

                            <input
                                type="number"
                                min="1"
                                placeholder="Enter amount in ₹"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                            />

                            <div className="button-group">
                                <button className="deposit-button" onClick={handleDeposit}>
                                    + Deposit Money
                                </button>
                                <button className="withdraw-button" onClick={handleWithdraw}>
                                    − Withdraw Money
                                </button>
                            </div>
                        </section>

                        <TransactionHistory
                            transactions={filteredTransactions}
                            filter={filter}
                            setFilter={setFilter}
                        />
                    </>
                )}

                {activePage === "Transactions" && (
                    <TransactionHistory
                        transactions={filteredTransactions}
                        filter={filter}
                        setFilter={setFilter}
                    />
                )}

                {activePage === "Account" && (
                    <section className="account-card">
                        <div className="large-avatar">R</div>
                        <h2>My Account</h2>
                        <p>Personal Banking</p>
                        <div className="account-detail">
                            <span>Account type</span>
                            <strong>Savings Account (Demo)</strong>
                        </div>
                        <div className="account-detail">
                            <span>Available balance</span>
                            <strong>₹{balance.toLocaleString("en-IN")}</strong>
                        </div>
                        <div className="account-detail">
                            <span>Total transactions</span>
                            <strong>{transactions.length}</strong>
                        </div>
                    </section>
                )}

            </main>
        </div>
    );
}

function TransactionHistory({ transactions, filter, setFilter }) {
    return (
        <section className="history-box">
            <div className="section-heading">
                <div>
                    <h2>Transaction History</h2>
                    <p>Keep track of your recent transactions.</p>
                </div>
            </div>

            <div className="filter-buttons">
                <button className={filter === "ALL" ? "selected-filter" : ""}
                    onClick={() => setFilter("ALL")}>All</button>
                <button className={filter === "DEPOSIT" ? "selected-filter" : ""}
                    onClick={() => setFilter("DEPOSIT")}>Deposits</button>
                <button className={filter === "WITHDRAW" ? "selected-filter" : ""}
                    onClick={() => setFilter("WITHDRAW")}>Withdrawals</button>
            </div>

            {transactions.length === 0 ? (
                <p className="empty-message">No transactions found.</p>
            ) : (
                <div className="transaction-list">
                    {transactions.map((transaction) => (
                        <div className="transaction-item" key={transaction.id}>
                            <div className="transaction-icon">
                                {transaction.type === "DEPOSIT" ? "↓" : "↑"}
                            </div>

                            <div className="transaction-details">
                                <strong>{transaction.type === "DEPOSIT" ? "Money Deposited" : "Money Withdrawn"}</strong>
                                <p>{transaction.date}</p>
                                <small>ID: {transaction.id}</small>
                            </div>

                            <strong className={transaction.type === "DEPOSIT" ? "deposit-amount" : "withdraw-amount"}>
                                {transaction.type === "DEPOSIT" ? "+" : "-"}
                                ₹{transaction.amount.toLocaleString("en-IN")}
                            </strong>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}

export default App;
