# Playwright tesztautomatizálási portfólió

[![Playwright Tests](https://github.com/DNASHkee/playwright-automation/actions/workflows/playwright.yml/badge.svg?branch=master)](https://github.com/DNASHkee/playwright-automation/actions/workflows/playwright.yml)

[English documentation](README.md)

Junior szoftvertesztelői portfólió, amely a képzés és az önálló gyakorlás során megszerzett tesztautomatizálási tudásomat mutatja be. Webfejlesztői háttérrel a funkcionális és end-to-end tesztelésre, az újrahasználható komponensekre és a karbantartható kódra összpontosítok.

## Technológiák és ismeretek

- Adatvezérelt tesztelés JSON- és Excel-fájlokkal (SheetJS), környezeti változók, HTTP-státuszkódok és soft assertionök
- Playwright, TypeScript, JavaScript, Node.js, npm
- Page Object Model (POM), OOP, öröklődés, async/await, újrahasználható helper függvények
- Funkcionális, E2E, cross-browser, pozitív és negatív tesztelés
- JSON-alapú tesztadatok, környezeti változók, HTTP-státuszkódok és soft assertionök
- Git, GitHub Actions (CI), GitHub Secrets, HTML-riportok és hibakeresés

## Kiemelt tesztek

| Projekt                                                             | Bemutatott ismeretek                                                                 |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| [Tricky Forms](tests/high-flyer/trickyForm.spec.ts)                 | Adatvezérelt űrlapkitöltés Excelből, dinamikus lokátorok és soft assertionök         |
| [Login Application](tests/pom/login-app/tests/registration.spec.ts) | POM-alapú regisztráció, bejelentkezés, fióktörlés, kijelentkezés és JSON-tesztadatok |
| [Hotel Application](tests/hotel-app/hotel-tasks.spec.ts)            | Navigáció, szűrés, bejelentkezés és helper függvények                                |
| [Broken Images](tests/the-internet/broken-images.spec.js)           | HTTP-státuszkódok, soft assertionök és várt sikertelenség                            |
| [DuckDuckGo](tests/pom/duckduckgo/tests/duckduckgo.spec.ts)         | Keresés automatizálása újrahasználható page objecttel                                |

A [POM mappában](tests/pom/) a locatorok és felhasználói műveletek elkülönülnek a tesztfolyamatoktól. A közös [BasePage](tests/pom/BasePage.ts) alapvető böngészőműveleteket biztosít. További tesztek a [tests mappában](tests/) találhatók.

## Telepítés és futtatás

```bash
git clone https://github.com/DNASHkee/playwright-automation.git
cd playwright-automation
npm ci
npx playwright install chromium firefox
```

Másold az `.env.example` fájlt `.env` néven, és add meg az érvényes HotelApp tesztadatokat:

```dotenv
HOTEL_EMAIL=
HOTEL_PASSWORD=
```

A `.env` fájlt és a valódi bejelentkezési adatokat ne commitold.

| Művelet               | Parancs                                         |
| --------------------- | ----------------------------------------------- |
| Összes teszt          | `npx playwright test`                           |
| Chromium              | `npx playwright test --project=chromium`        |
| Firefox               | `npx playwright test --project=firefox`         |
| UI mód                | `npx playwright test --ui`                      |
| Tesztlista            | `npx playwright test --list --project=chromium` |
| TypeScript-ellenőrzés | `npx tsc --noEmit`                              |
| HTML-riport           | `npx playwright show-report`                    |

## Continuous Integration (CI)

A [GitHub Actions workflow](.github/workflows/playwright.yml) a master ágat érintő push és pull request eseményekre, illetve kézi indításra fut. Ubuntu környezetben telepíti a függőségeket és a böngészőket, ellenőrzi a TypeScript-kódot, futtatja a Chromium és Firefox teszteket, majd 30 napig megőrzi a HTML-riportot artifactként. A HotelApp adatait GitHub Secrets biztosítja, a headed futtatáshoz az Xvfb virtuális kijelzőt ad.

Az első CI-futtatás sikeres volt. Az aktuális eredmények az [Actions fülön](https://github.com/DNASHkee/playwright-automation/actions) érhetők el.

## Ismert korlátozások

- A Tricky Forms gyakorlóoldal időnként felcseréli a telefonszám (Phone Number) és a beosztás (Role in Company) értékeit az eredménytáblázatban. A teszt soft assertionök segítségével jelzi az eltéréseket, miközben folytatja a többi adatsor ellenőrzését.
- A külső gyakorlóoldalak működése és elérhetősége változhat.
- A DuckDuckGo headed módban fut a korábban tapasztalt headless 418-as átirányítás miatt.
- A Broken Images TC003 `test.fail()` annotációval kezeli a szándékosan hibás képforrásokat; a soft assertionök folytatják az ellenőrzéseket.
- A WebKit helyi kompatibilitási probléma miatt nincs konfigurálva.
- A Login Application fix tesztadatokat használ; a fióktörlést nem ellenőrzi külön újabb bejelentkezési kísérlettel.
- A HotelApp tesztjéhez érvényes adatok szükségesek; forkból érkező pull request esetén a GitHub Secrets nem érhetők el.

## További QA-ismeretek

Manuális tesztelés, teszttervezés (EP, BVA, döntési tábla, állapotátmenet), regressziós tesztelés, hibajegyek, Jira, Zephyr, SQL, Linux és REST API-alapok.
