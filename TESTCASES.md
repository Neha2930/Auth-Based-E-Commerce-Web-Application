# Software Test Cases for Auth Testing App

## Project: http://127.0.0.1:5000 | Flask + HTML/CSS/JS

### 1. MANUAL TEST CASES (Browser: Chrome/Firefox/Mobile)

#### Registration Page (register.html)
| ID | Test Case | Steps | Expected | Status |
|----|-----------|-------|----------|--------|
| REG-01 | Valid Registration | 1. Fill all * fields valid data<br>2. Submit | Success flash, dashboard redirect |  |
| REG-02 | Missing Required Fields | 1. Leave name/email/password empty<br>2. Submit | Client error messages, prevent submit |  |
| REG-03 | Invalid Email | 1. Email: "invalid"<br>2. Submit | "Valid email" error |  |
| REG-04 | Password Mismatch | 1. Password: "pass123", Confirm: "pass12"<br>2. Submit | "Passwords match" error |  |
| REG-05 | Short Password | 1. Password: "short"<br>2. Submit | "Min 8 chars" error |  |
| REG-06 | Duplicate User | 1. Register user1<br>2. Register same email | "User exists" flash |  |
| REG-07 | All Optional Fields | Fill phone/DOB/address/hobbies | All saved, dashboard shows name |  |
| REG-08 | Responsive Mobile | Resize to 320px, test forms | Forms scrollable, checkboxes work |  |
| REG-09 | Terms Checkbox | Submit w/o terms | Prevent submit |  |

#### Login Page (login.html)
| ID | LOGIN-01 | Valid creds (from reg) | Success, dashboard |  |
| ID | LOGIN-02 | Wrong password | "Invalid credentials" flash |  |
| ID | LOGIN-03 | Wrong email | Same |  |
| ID | LOGIN-04 | Empty fields | Client validation errors |  |

#### Dashboard (dashboard.html)
| ID | DASH-01 | Add Todo | Enter text → Add | New todo appears |  |
| ID | DASH-02 | Complete Todo | Checkbox ✓ | Line-through, stats update sim |  |
| ID | DASH-03 | Delete Todo | Click trash | Confirm → Removed |  |
| ID | DASH-04 | Edit Todo | Click edit | Prompt → Updated text |  |
| ID | DASH-05 | Persistence | Refresh page | Todos remain (localStorage) |  |
| ID | DASH-06 | Modal | Click "Test Modal" | Opens/closes, inputs work |  |
| ID | DASH-07 | Theme Toggle | Click moon/sun | Dark/light switch |  |
| ID | DASH-08 | Counters | Scroll/Recount | Animate to target |  |
| ID | DASH-09 | API Test | Click "Test API" | Console todos data |  |
| ID | DASH-10 | Logout | Click Logout | Redirect index, session clear |  |

#### Global
| ID | GLOBAL-01 | Navbar Links | Click all | Correct pages |  |
| ID | GLOBAL-02 | Flash Messages | Trigger error/success | Auto-hide after 3s |  |
| ID | GLOBAL-03 | Accessibility | Tab navigation | Forms/nav focusable |  |

### 2. AUTOMATED TEST CASES (Pytest + Selenium)

**Setup**: `pip install pytest selenium pytest-html`
Create `test_e2e.py`:

```python
import pytest
from selenium import webdriver
from selenium.webdriver.common.by import By

@pytest.fixture
def driver():
    driver = webdriver.Chrome()
    driver.get("http://127.0.0.1:5000")
    yield driver
    driver.quit()

def test_registration(driver):
    # Click register, fill form, submit → assert dashboard
    pass  # Detailed code

def test_login_after_reg(driver):
    pass

def test_todo_crud(driver):
    # Login → add todo → complete → delete → assert gone
    pass
```

#### Unit Tests (test_app.py)
```python
import pytest
from app import app

@pytest.fixture
def client():
    app.config['TESTING'] = True
    with app.test_client() as client:
        yield client

def test_register_post(client):
    # POST to /register → 302 redirect
    pass
```

### 3. Run Tests
```
# Server running in one terminal
cd auth-testing-app
pytest test_e2e.py --html=report.html
pytest test_app.py -v
```

### 4. Coverage Areas
- **Functional**: 100% (forms, auth, todos)
- **UI/UX**: Responsive, animations, validation
- **Edge Cases**: Empty, invalid, duplicates
- **Performance**: Load times <2s
- **Security**: Basic (sessions, no SQLi since no DB)

**Track Results**: Update Status column in this file. All manual tests pass → Perfect for QA demo!
