# VWO Login Page - Invalid Scenarios Test Cases

**Application URL:** [https://app.vwo.com/#/login](https://app.vwo.com/#/login)

Based on the exploration using the Playwright MCP server, here are 5 invalid test case scenarios for the VWO login page. The application commonly displays a generic security-focused error message `Your email, password, IP address or location did not match` for authentication failures to prevent user enumeration.

| TC ID | Scenario | Pre-conditions | Test Steps | Expected Result |
| :--- | :--- | :--- | :--- | :--- |
| **TC_INV_01** | Empty Email and Empty Password | User is on the VWO login page. | 1. Leave the "Email address" field blank.<br>2. Leave the "Password" field blank.<br>3. Click the "Sign in" button. | The system should reject the login attempt and display the error message: `"Your email, password, IP address or location did not match"`. |
| **TC_INV_02** | Invalid Email Format | User is on the VWO login page. | 1. Enter an invalidly formatted email in the "Email address" field (e.g., `invalid-email-format`).<br>2. Enter any password (e.g., `password123`).<br>3. Click the "Sign in" button. | The system should reject the login attempt and display the error message: `"Your email, password, IP address or location did not match"`. |
| **TC_INV_03** | Unregistered Email Address | User is on the VWO login page. | 1. Enter an email address that is structurally valid but not registered (e.g., `testing12345nonexistent@example.com`).<br>2. Enter any validly formatted password.<br>3. Click the "Sign in" button. | The system should reject the login attempt and display the error message: `"Your email, password, IP address or location did not match"`. |
| **TC_INV_04** | Valid Email with Empty Password | User is on the VWO login page. | 1. Enter a valid registered "Email address".<br>2. Leave the "Password" field blank.<br>3. Click the "Sign in" button. | The system should reject the login attempt and display the error message: `"Your email, password, IP address or location did not match"`. |
| **TC_INV_05** | Valid Email with Incorrect Password | User is on the VWO login page. | 1. Enter a valid registered "Email address".<br>2. Enter an incorrect "Password" for that account.<br>3. Click the "Sign in" button. | The system should reject the login attempt and display the error message: `"Your email, password, IP address or location did not match"`. |

### Locators Identified (via Playwright)
If you are automating these test cases, you can use the following locators identified during the traversal:
- **Email Input Field**: `getByRole('textbox', { name: 'Email address' })`
- **Password Input Field**: `getByRole('textbox', { name: 'Password' })`
- **Sign In Button**: `getByRole('button', { name: 'Sign in', exact: true })`
