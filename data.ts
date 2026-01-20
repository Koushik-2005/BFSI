
export const TRANSACTIONS_JSON = [
    { "id": 1, "amount": 1200.00, "status": "Legit", "date": "2025-01-12", "merchant": "Apple Store", "category": "Electronics", "type": "debit" },
    { "id": 2, "amount": 980.00, "status": "Fraud", "date": "2025-01-13", "merchant": "Unknown Vendor", "category": "Misc", "type": "debit" },
    { "id": 3, "amount": 45.50, "status": "Legit", "date": "2025-01-14", "merchant": "Starbucks", "category": "Dining", "type": "debit" },
    { "id": 4, "amount": 3500.00, "status": "Legit", "date": "2025-01-10", "merchant": "Salary Deposit", "category": "Income", "type": "credit" },
    { "id": 5, "amount": 125.00, "status": "Legit", "date": "2025-01-09", "merchant": "Whole Foods", "category": "Groceries", "type": "debit" }
];

export const PREDICTIONS_JSON = { 
    "fraud_risk": "23%", 
    "accuracy": "92%",
    "next_month_forecast": 4200.00,
    "rising_categories": ["Dining", "Travel"]
};

export const ALERTS_JSON = [
    { "id": 4, "risk": "High", "message": "Suspicious login from new device (Lagos, Nigeria)", "date": "2025-01-13" },
    { "id": 5, "risk": "Medium", "message": "Duplicate transaction detected at Shell Station", "date": "2025-01-11" }
];

export const INSIGHTS_JSON = { 
    "top_categories": ["Groceries", "Bills", "Online Shopping"],
    "weekly_trend": [1200, 980, 760, 1500, 500, 600, 850],
    "persona": "The Balanced Spender",
    "tips": [
        "Reduce online shopping frequency on weekends.",
        "Consider a high-yield savings account for your surplus.",
        "Monitor recurring subscriptions."
    ]
};

export const USER_PROFILE = {
    name: "John Doe",
    email: "john.doe@example.com",
    accountType: "Premium Savings",
    balance: 12450.00
};
