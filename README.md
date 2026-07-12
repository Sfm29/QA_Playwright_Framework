# QA Playwright Framework

A UI automation testing framework built with **Playwright** and **TypeScript**, following the **Page Object Model (POM)** design pattern.

This project was created to practice modern QA Automation techniques, improve test maintainability and build a scalable automation framework.

---

# 🚀 Technologies

- Playwright
- TypeScript
- Node.js
- Git
- GitHub

---

# 📁 Project Structure

```text
QA_Playwright_Framework/
│
├── data/
│   ├── checkoutData.ts
│   └── users.ts
│
├── pages/
│   ├── CartPage.ts
│   ├── CheckoutPage.ts
│   ├── InventoryPage.ts
│   └── LoginPage.ts
│
├── tests/
│   ├── checkout.spec.ts
│   ├── login.spec.ts
│   ├── logout.spec.ts
│   ├── negative-login.spec.ts
│   └── remove-product.spec.ts
│
├── README.md
├── playwright.config.ts
├── package.json
└── package-lock.json
```

---

# ✅ Automated Tests

- Login
- Invalid Login
- Logout
- Add Product
- Remove Product
- Complete Checkout Flow

---

# 🏗 Design Pattern

This framework follows the **Page Object Model (POM)**.

Benefits:

- Better code organization
- Easy maintenance
- Reusable methods
- Cleaner test cases
- Separation between page logic and test logic

---

# 📂 Test Data

Test data is stored separately from the test logic.

Examples:

- Users
- Checkout Information

This makes the framework easier to maintain and reuse.

---

# ▶️ Running the Project

Install dependencies:

```bash
npm install
```

Run all tests:

```bash
npx playwright test
```

Run a single test:

```bash
npx playwright test tests/checkout.spec.ts
```

Run tests with the browser visible:

```bash
npx playwright test --headed
```

---

# 📸 Test Reports

Playwright automatically generates HTML reports.

Open the latest report with:

```bash
npx playwright show-report
```

Screenshots are automatically captured when a test fails.

---

# 🔮 Future Improvements

- API Testing
- GitHub Actions (CI/CD)
- Fixtures
- Environment Configuration
- Dynamic Product Selection
- Cross-browser execution in CI
- Docker support

---

# 👨‍💻 Author

**Steve**

GitHub:
https://github.com/Sfm29

---

# 📌 Learning Goals

This project was developed to improve practical knowledge of:

- Playwright
- TypeScript
- Page Object Model
- UI Test Automation
- Git
- GitHub
- Test Organization
- Automation Framework Design