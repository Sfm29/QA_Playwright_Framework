# QA Playwright Framework

Automation testing framework developed with **Playwright** and **TypeScript**, following the **Page Object Model (POM)** design pattern.

## 🚀 Technologies

- Playwright
- TypeScript
- Node.js
- Git
- GitHub

---

## 📁 Project Structure

```text
QA_Playwright/
│
├── data/
│   ├── users.ts
│   └── checkoutData.ts
│
├── pages/
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
│
├── tests/
│   ├── login.spec.ts
│   ├── remove-product.spec.ts
│   └── checkout.spec.ts
│
├── playwright.config.ts
├── package.json
└── README.md
```

---

## ✅ Automated Tests

- Login
- Remove Product from Cart
- Complete Checkout Flow

---

## ▶️ Running the Project

Install dependencies:

```bash
npm install
```

Run all tests:

```bash
npx playwright test
```

Run a specific test:

```bash
npx playwright test tests/checkout.spec.ts
```

Run with browser visible:

```bash
npx playwright test --headed
```

---

## 🏗 Design Pattern

This project follows the **Page Object Model (POM)** to improve:

- Code organization
- Readability
- Reusability
- Maintenance

---

## 📌 Future Improvements

- Logout test
- Negative login tests
- Screenshot on failure
- GitHub Actions (CI/CD)
- API Testing

---

## 👨‍💻 Author

Steve