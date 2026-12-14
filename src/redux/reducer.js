
const savedState = localStorage.getItem("bankState");

const initialState = savedState
    ? JSON.parse(savedState)
    : {
        balance: 1000,
        transactions: []
    };

const bankReducer = (state = initialState, action) => {
    switch (action.type) {

        case "DEPOSIT":
            if (!Number.isFinite(action.payload) || action.payload <= 0) {
                return state;
            }

            return {
                ...state,
                balance: state.balance + action.payload,
                transactions: [
                    ...state.transactions,
                    {
                        id: action.id,
                        type: "DEPOSIT",
                        amount: action.payload,
                        date: action.date
                    }
                ]
            };

        case "WITHDRAW":
            if (
                !Number.isFinite(action.payload) ||
                action.payload <= 0 ||
                action.payload > state.balance
            ) {
                return state;
            }

            return {
                ...state,
                balance: state.balance - action.payload,
                transactions: [
                    ...state.transactions,
                    {
                        id: action.id,
                        type: "WITHDRAW",
                        amount: action.payload,
                        date: action.date
                    }
                ]
            };

        default:
            return state;
    }
};

export default bankReducer;
