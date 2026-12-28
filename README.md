# 🎭 Playwright Test Automation

**Software Test Automation Portfolio | Playwright & TypeScript**

![Playwright](https://img.shields.io/badge/Playwright-Automation-green) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6) ![Test Cases](https://img.shields.io/badge/Test_Cases-46-blue) ![POM](https://img.shields.io/badge/Design_Pattern-POM-orange) ![Browsers](https://img.shields.io/badge/Browsers-Chromium_%26_Firefox-purple)

This repository showcases my test automation skills developed through professional software testing training and independent practice. It focuses on functional and end-to-end testing, reusable components, structured test architecture and maintainable test code.

## 📊 Portfolio Overview

| Metric | Value |
|---|---|
| Automated test cases | 46 |
| Test specification files | 19 |
| Application groups | 8 |
| POM implementations | 2 |
| Configured browsers | Chromium, Firefox |
| Programming languages | TypeScript, JavaScript |

## 🛠️ Technologies & Tools

- Playwright, TypeScript, JavaScript (ES6+)
- Node.js, npm, dotenv
- Git & GitHub
- Visual Studio Code

## 🧩 Programming & Design Principles

- Object-Oriented Programming (OOP)
- Page Object Model (POM)
- Class inheritance and encapsulation
- Modular architecture and reusable components
- Asynchronous programming (async/await)
- Higher-order functions
- Separation of concerns and DRY (Don't Repeat Yourself)

## 🏗️ Project Structure

```text
tests/
├── demoqa/
├── high-flyer/
├── hotel-app/
├── pom/
│   ├── BasePage.ts
│   ├── duckduckgo/
│   │   ├── pages/
│   │   │   └── duckduckgo-search.page.ts
│   │   └── tests/
│   │       └── duckduckgo.spec.ts
│   └── login-app/
│       ├── pages/
│       │   ├── login.page.ts
│       │   ├── registration.page.ts
│       │   └── logged-in.page.ts
│       ├── testdata/
│       │   └── registration-data.json
│       └── tests/
│           └── registration.spec.ts
├── practice-test-automation/
├── techstep-academy/
└── the-internet/
```

## 📐 Page Object Model (POM)

The [POM directory](tests/pom/) contains two implementations of the Page Object Model design pattern. Page objects encapsulate locators and user actions, while test specifications define workflows and assertions.

| Component | Implementation |
|---|---|
| [BasePage](tests/pom/BasePage.ts) | Shared parent class with navigation, title, URL and refresh methods |
| [DuckDuckGo](tests/pom/duckduckgo/) | Reusable search page object and search URL verification |
| [Login Application](tests/pom/login-app/) | Registration, authentication, account deletion and logout workflow; three page objects and JSON test data |

The page classes use inheritance, constructor-based locator initialization and readonly properties. Page objects are initialized in `beforeEach` hooks.

## 🧪 Test Coverage

| Application | Cases | Coverage |
|---|---:|---|
| The Internet | 24 | Authentication, cookies, dropdowns, checkboxes, images, dynamic loading |
| Hotel Application | 7 | Navigation, filtering, hotel details, authentication |
| DemoQA | 6 | Dynamic properties, element states, timing |
| High Flyer | 5 | Form validation, multi-step forms, memory game, coin flip |
| Practice Test Automation | 1 | Authentication and logout |
| TechStep Academy | 1 | Multi-step challenge automation |
| DuckDuckGo | 1 | POM-based search automation |
| Login Application | 1 | POM-based E2E user workflow |
| **Total** | **46** | |

## 🧪 Test Automation Skills

- End-to-end (E2E), functional and UI test automation
- Cross-browser testing
- Positive and negative testing
- Form validation and authentication workflows
- Dynamic web application testing
- Data-driven testing fundamentals and JSON-based test data management
- Environment variable management
- HTTP response verification
- Test configuration, reporting and debugging

## 🚀 Getting Started

Clone the repository and install dependencies:

```bash
git clone https://github.com/DNASHkee/playwright-automation.git
cd playwright-automation
npm ci
npx playwright install chromium firefox
```

The hotel authentication test requires valid test credentials. Create a local `.env` file with the following variables:

```dotenv
HOTEL_EMAIL=
HOTEL_PASSWORD=
```

Never commit the `.env` file or real credentials to version control.

## ▶️ Running Tests

| Purpose | Command |
|---|---|
| All configured tests | `npx playwright test` |
| Chromium | `npx playwright test --project=chromium` |
| Firefox | `npx playwright test --project=firefox` |
| POM tests | `npx playwright test --grep "@pom"` |
| Tagged E2E tests | `npx playwright test --grep "@e2e"` |
| Headed mode | `npx playwright test --headed` |
| Interactive UI mode | `npx playwright test --ui` |
| List test cases | `npx playwright test --list --project=chromium` |
| TypeScript type checking | `npx tsc --noEmit` |
| HTML report | `npx playwright show-report` |

## 📋 Additional QA Knowledge

- Manual software testing, test case design and execution
- Regression testing and defect reporting
- Equivalence Partitioning (EP), Boundary Value Analysis (BVA)
- Decision Table Testing and State Transition Testing
- Jira & Zephyr, SQL & MySQL, Linux
- REST API fundamentals, HTML & CSS

## ⚠️ Known Limitations

- External demo applications may change or become temporarily unavailable.
- DuckDuckGo has occasionally redirected automated requests to a 418 error page.
- Broken Images TC003 currently fails on intentionally broken image resources. TC004 requires stronger verification of actual image loading.
- WebKit is excluded due to a browser compatibility issue observed in the local environment.
- The Login Application workflow performs account deletion, but does not yet independently verify that the deleted account can no longer authenticate. Fixed test credentials may also cause collisions depending on the application's storage behavior.

The test count describes discovered test cases, not a guaranteed pass rate.

## 🎯 Project Objectives & Status

Actively maintained and continuously expanding with new test scenarios and automation solutions. The goal is to develop reliable, maintainable tests, apply test design techniques and improve reusable test architecture.

---

<details>
<summary>🇭🇺 Magyar dokumentáció</summary>

# 🎭 Playwright tesztautomatizálás

**Szoftvertesztelői portfólió | Playwright és TypeScript**

A repository a szoftvertesztelői képzés és az önálló gyakorlás során megszerzett tesztautomatizálási ismereteimet mutatja be. A projekt középpontjában a funkcionális és end-to-end tesztelés, a strukturált tesztarchitektúra, az újrahasználható komponensek és a karbantartható tesztkód áll.

## 📊 A portfólió áttekintése

| Mutató | Érték |
|---|---|
| Automatizált tesztesetek | 46 |
| Tesztfájlok | 19 |
| Alkalmazáscsoportok | 8 |
| POM-megvalósítások | 2 |
| Konfigurált böngészők | Chromium, Firefox |
| Programozási nyelvek | TypeScript, JavaScript |

## 🛠️ Technológiák és eszközök

- Playwright, TypeScript, JavaScript (ES6+)
- Node.js, npm, dotenv
- Git & GitHub
- Visual Studio Code

## 🧩 Programozási elvek és tervezési minták

- Objektumorientált programozás (OOP)
- Page Object Model (POM)
- Öröklődés és egységbezárás
- Moduláris kódszervezés, újrahasználható komponensek
- Aszinkron programozás (async/await)
- Magasabb rendű függvények (HOF)
- Felelősségi körök elkülönítése és DRY-elv

## 📐 Page Object Model (POM)

A [POM mappa](tests/pom/) két alkalmazás Page Object Model alapú automatizálását tartalmazza. A page object osztályokban találhatók a locatorok és a felhasználói műveletek, a tesztfájlokban pedig a tesztfolyamatok és az ellenőrzések.

| Komponens | Megvalósítás |
|---|---|
| [BasePage](tests/pom/BasePage.ts) | Közös ősosztály navigációs, URL-, címlekérdezési és frissítési metódusokkal |
| [DuckDuckGo](tests/pom/duckduckgo/) | Újrahasználható keresési page object és a keresési URL ellenőrzése |
| [Login Application](tests/pom/login-app/) | Regisztráció, bejelentkezés, fióktörlés és kijelentkezés; három page object és JSON-alapú tesztadatok |

Az osztályok öröklődést, konstruktorban inicializált locatorokat és readonly tulajdonságokat használnak. A page object példányok a `beforeEach` hookban jönnek létre.

## 🧪 Tesztlefedettség

| Alkalmazás | Tesztesetek | Lefedettség |
|---|---:|---|
| The Internet | 24 | Bejelentkezés, sütik, legördülő listák, jelölőnégyzetek, képek, dinamikus betöltés |
| Hotel Application | 7 | Navigáció, szűrés, hoteladatok, bejelentkezés |
| DemoQA | 6 | Dinamikus tulajdonságok, elemállapotok, időzítés |
| High Flyer | 5 | Űrlapok, többlépéses űrlap, memóriajáték, pénzfeldobás |
| Practice Test Automation | 1 | Bejelentkezés és kijelentkezés |
| TechStep Academy | 1 | Többlépéses feladat automatizálása |
| DuckDuckGo | 1 | POM-alapú keresés |
| Login Application | 1 | POM-alapú E2E felhasználói folyamat |
| **Összesen** | **46** | |

## 🧪 Tesztautomatizálási ismeretek

- End-to-end (E2E), funkcionális és UI-tesztautomatizálás
- Böngészők közötti tesztelés
- Pozitív és negatív tesztelés
- Űrlapvalidáció és bejelentkezési folyamatok
- Dinamikus webalkalmazások tesztelése
- Adatvezérelt tesztelés alapjai és JSON-alapú tesztadatkezelés
- Környezeti változók kezelése
- HTTP-válaszok ellenőrzése
- Tesztkonfiguráció, riportok és hibakeresés

## 🚀 Telepítés és futtatás

```bash
git clone https://github.com/DNASHkee/playwright-automation.git
cd playwright-automation
npm ci
npx playwright install chromium firefox
```

A hotelalkalmazás bejelentkezési tesztjéhez helyi `.env` fájl szükséges, érvényes tesztadatokkal:

```dotenv
HOTEL_EMAIL=
HOTEL_PASSWORD=
```

A `.env` fájlt és a valódi bejelentkezési adatokat nem szabad commitolni.

| Művelet | Parancs |
|---|---|
| Összes konfigurált teszt | `npx playwright test` |
| Chromium | `npx playwright test --project=chromium` |
| Firefox | `npx playwright test --project=firefox` |
| POM-tesztek | `npx playwright test --grep "@pom"` |
| E2E taggel jelölt tesztek | `npx playwright test --grep "@e2e"` |
| Látható böngésző | `npx playwright test --headed` |
| Interaktív felület | `npx playwright test --ui` |
| Tesztlista | `npx playwright test --list --project=chromium` |
| TypeScript-típusellenőrzés | `npx tsc --noEmit` |
| HTML-riport | `npx playwright show-report` |

## 📋 További szoftvertesztelési ismeretek

- Manuális szoftvertesztelés, tesztesetek tervezése és végrehajtása
- Regressziós tesztelés, hibajegyek dokumentálása
- Ekvivalenciaparticionálás (EP), határérték-elemzés (BVA)
- Döntési tábla, állapotátmenet-tesztelés
- Jira & Zephyr, SQL & MySQL, Linux
- REST API-alapismeretek, HTML & CSS

## ⚠️ Ismert korlátozások

- A külső gyakorlóoldalak elérhetősége és működése változhat.
- A DuckDuckGo időnként 418-as hibaoldalra irányította az automatizált kéréseket.
- A Broken Images TC003 szándékosan hibás képforrások miatt jelenleg hibát jelez. A TC004 tényleges képbetöltési ellenőrzése pontosításra szorul.
- A WebKit helyi kompatibilitási probléma miatt jelenleg nincs konfigurálva.
- A Login Application teszt végrehajtja a fióktörlést, de külön nem ellenőrzi, hogy a törölt fiókkal már nem lehet bejelentkezni. A fix tesztadatok az alkalmazás adattárolásától függően ütközést okozhatnak.

A tesztesetek száma a felismert teszteket jelenti, nem garantált sikerességi arányt.

## 🎯 A projekt céljai és állapota

Aktív fejlesztés alatt, folyamatosan bővülő tesztesetekkel és automatizálási megoldásokkal. A cél megbízható, karbantartható tesztek fejlesztése, teszttervezési technikák alkalmazása és az újrahasználható tesztarchitektúra fejlesztése.

</details>
