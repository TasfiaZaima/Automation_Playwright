# Playwright Automation Testing 

## 📌 Overview  
This repository contains a **Playwright-based automation testing suite** for validating web functionalities across multiple websites, including:  
- [demo.nopcommerce.com](https://demo.nopcommerce.com)  
- [testautomationpractice.blogspot.com](https://testautomationpractice.blogspot.com)  
- [demoblaze.com](https://www.demoblaze.com)  
- [playwright.dev](https://playwright.dev)  
- [the-internet.herokuapp.com](https://the-internet.herokuapp.com)  

The tests are written in **JavaScript** and cover a wide range of scenarios such as:  
✔️ URL & title verification  
✔️ Checkbox & radio button interactions  
✔️ Input field handling  
✔️ File uploads  
✔️ Login & logout processes  

## 📂 Project Structure  

All test cases are located inside the `Automation_Playwright/tests` directory:  

- **Assertions.spec.js** → Verifies URL and checkbox states on the registration page.  
- **Checkboxes.spec.js** → Tests single and multiple checkbox interactions.  
- **Grouping.spec.js** → Groups related test cases.  
- **HomePageTest.spec.js** → Validates homepage title and URL.  
- **Locators.spec.js** → Tests login functionality using various locators.  
- **RadioButtons.spec.js** → Verifies radio button selections.  
- **Softassertions.spec.js** → Implements non-blocking soft assertions.  
- **UploadFiles.spec.js** → Tests file upload functionality.  
- **example.spec.js** → Verifies title and navigation on Playwright’s website.  
- **inputbox.spec.js** → Tests input field visibility, emptiness, editability, and value entry.  
- **mytest.spec.js** → Tests login and logout processes.  

---

## ⚙️ Prerequisites  

Before running the tests, make sure you have:  
- [Node.js](https://nodejs.org) (v14 or higher)  
- [Playwright](https://playwright.dev) (installed via npm)  
- A modern browser (Chromium, Firefox, WebKit)  
- A code editor (e.g., VS Code)  
- *(Optional)* Git for version control  

---

## 🚀 Setup Instructions  

1. **Clone the repository**  
    git clone https://github.com/TasfiaZaima/Automation_Playwright.git  
    cd Automation_Playwright  

2. **Install Dependencies**  
    npm install  
    npm install @playwright/test  

3. **Install Playwright Browsers**  
    npx playwright install  

4. **(Optional) Test Files**  
    Ensure test files (e.g., for uploads) are available in the project directory.  

---

## ▶️ Running Tests  

5. **Run all tests**  
    npx playwright test  

6. **Run a specific test**  
    npx playwright test tests/inputbox.spec.js  

7. **Run in a specific browser**  
    npx playwright test --project=chromium  

8. **Generate an HTML report**  
    npx playwright test --reporter=html  

---

## 📊 Reporting  

9. **View the HTML report**  
    npx playwright show-report  
