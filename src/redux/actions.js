
export const depositMoney = (amount) => {
    return {
        type: "DEPOSIT",
        payload: amount,
        id: crypto.randomUUID(),
        date: new Date().toLocaleString()
    };
};

export const withdrawMoney = (amount) => {
    return {
        type: "WITHDRAW",
        payload: amount,
        id: crypto.randomUUID(),
        date: new Date().toLocaleString()
    };
};
