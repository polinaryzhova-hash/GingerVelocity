# GingerVelocity — project handoff scope

## Project overview

GingerVelocity is a bilingual website prototype for Pauline Ryzhova’s personal hospitality (HoReCa) consulting practice. Pauline works from Vietnam with founders planning cafés, bars, restaurants, and boutique hotels, as well as owners improving existing venues.

Core positioning: **Find the idea. Validate it. Build it.** / **Найдём идею. Проверим и построим.** The service is personal consulting: prospective clients contact Pauline through WhatsApp. The site does not use an AI chatbot or appointment calendar. The project is a local prototype; no domain, hosting, or public production deployment is configured.

## Repository and how to run

- GitHub: `https://github.com/polinaryzhova-hash/GingerVelocity`
- Current branch: `main`
- Main page: `index.html`
- Calculator page: `calculator.html`, embedded by the main page in an iframe
- Static assets: `images/`
- Stack: plain HTML, CSS, and JavaScript; no build system or framework
- Open `index.html` in a browser. The Codex in-app browser has previously opened the local `file:///.../index.html` address when the user entered it manually.

## Audience, markets, and positioning facts

The supplied project brief describes Pauline as having 15+ years in hospitality, roughly 10 years in Vietnam, and experience in Russia, Vietnam, Kazakhstan, and Tajikistan. It cites 20+ venue launches, 30+ trained teams, eight personally funded and operated venues (six in Vietnam, two in Russia), and project budgets up to $1.5 million. Consultations are available in Russian and English. Vietnamese documentation can be prepared with a translator.

The copy emphasizes both the guest experience and the owner’s capital protection. Larger or requested engagements can include a financial partner (“Financial Defender”).

## Main site sections

1. Hero and idea-check call to action.
2. About Pauline and professional background.
3. Results and experience metrics.
4. Consulting services for new and existing venues.
5. Ready-made concept cards.
6. Investment calculator.
7. Selected project carousel with six project marks/logos.
8. WhatsApp contact flow.

The contact modal collects a name, project type, city, and note, then prepares a WhatsApp message. Keep the direct, personal-contact model intact.

## Services and current displayed prices

### New venue

1. **The First Chapter / Первая глава** — idea assessment, location and risk review, and next step. It has a detailed bilingual scope. Current localized consultation price copy: English `$100 / hour · 2,500,000 VND in Vietnam`; Russian `8 500 ₽ / час · 2 500 000 ₫ во Вьетнаме`.
2. **Market Odyssey / Рыночная одиссея** — market and competitor research. Displayed from `$7,000`, around 1.5 months. Detailed bilingual scope exists.
3. **Brand Codex / Кодекс бренда** — concept and brand platform. Displayed from `$10,000`, scoped separately. Detailed bilingual scope exists.
4. **Curtain Up! / Поднять занавес!** — end-to-end execution and launch. Current price: `from $3,500 / month · scoped by timeline` / `от $3,500 / мес · срок зависит от масштаба проекта`. A detailed Russian and English scope is in the expandable panel.

### Existing venue

1. **The Three Leaks / Три утечки** — operational, guest-experience, and financial review. Displayed at `$1,250 for 7 days`.
2. **SOP of the Order / Операционный порядок** — SOPs, responsibilities, and controls. Current displayed price differs by language: `$2,000` English and `от $2,500` Russian; confirm the intended price with Pauline before harmonizing.
3. **Menuscript / Менюскрипт** — menu structure, recipes, costing, food pairing, and menu engineering. Displayed from `$2,500`.
4. **Method Hospitality / Метод гостеприимства** — team training. Scope and price are agreed individually.

All eight service cards have a “Read the full scope / Подробнее” interaction. The first three have authored scopes; Curtain Up! has its supplied scope; scopes for the four existing-venue services remain placeholders pending Pauline’s copy.

**Handoff caution:** the Curtain Up! expand control previously changed to “Collapse” without showing its text in the browser. The most recent source change moves pending panels after the final service card inside each `.service-grid` and explicitly toggles display. JavaScript syntax was checked, but browser interaction could not be verified through the agent because the local `file://` page is blocked to browser automation. Retest the fourth service and all existing-venue cards manually after reload before treating this UI as confirmed.

## Ready-made concepts

The concept grid contains: Rumpel, G.O.A.T., Old Fashioned Jazz Bar, Bartenders Market, Hanoi Draft Beer, Чехов, Modern Russian Food, Geography Short List, and Always Sunday.

These concept images have been added:

- `images/concept-rumpel.png`
- `images/concept-goat.png`
- `images/concept-old-fashioned-jazz.png`
- `images/concept-geography-short-list.png`
- `images/concept-always-sunday.png`

They use a shared 16:9 image treatment. The other concept cards still need imagery or finished concept materials if Pauline supplies them.

## Selected project carousel

The portfolio currently uses six project logos: Old Fashioned, SKYL, Shake It Up, Flamel, Dostyq, and Community. The project brief describes three Vietnam projects and three international projects. The carousel includes arrows, dots, swipe, and keyboard-arrow navigation. Logos use a dark CSS treatment; verify responsive spacing and market details if the carousel is changed.

## Calculator

The calculator is based on the supplied “Will your venue make money” model. Preserve its detailed revenue, cost, tax, break-even, and payback calculations unless Pauline explicitly requests a model change.

- Venue types: bar, café, restaurant, boutique hotel.
- Vietnamese city selection plus an “other city” option.
- Two modes: “I have numbers” and “I only have a budget”.
- Main inputs include guest traffic, average check, operating days, food and drink cost, labor, rent, other monthly expenses, and construction/equipment budget.
- Expanded inputs include launch marketing, consultants, pre-opening rent, construction contingency, payback target, profit tax, and VAT treatment.
- Optional reserve for the first three months of operations.
- Hotel mode includes room occupancy and rate, restaurant guests and check, plus a 10% property-damage reserve on sales.
- Results include revenue, costs, operating profit, break-even, payback estimate, and working-capital estimates where enabled.
- Budget mode shows an indicative investment allocation; hotel budgets below $80,000 are flagged as insufficient in the original model.
- Display currencies: USD, VND, and RUB. Internal calculation currency is USD. VND and RUB use daily reference rates from Frankfurter, cached in the browser. These are not live trading rates.
- Main page defaults to English. The RU/EN switch also changes calculator language.

The model is an estimate, not a full feasibility study; seasonality, payment fees, tax specifics, and actual operating costs need project-specific validation.

## Pricing and currency decision

Current project fees are shown in USD in both languages. The First Chapter shows localized hourly fees in RUB and VND on the Russian page, and USD plus VND on the English page. A general currency selector in the site header has not been added. The strategic recommendation was to keep language and currency separate, use USD as the project-fee anchor, and label local consultation fees by payment market/currency. This remains a recommendation, not a completed pricing redesign. Confirm inconsistent service fees before changing them.

## Recent local changes

- Replaced `images/financial-defender.jpg` with the supplied portrait.
- Removed the grayscale filter from the Financial Defender portrait.
- Added bilingual scope expansion controls to remaining service cards; placeholders remain for services 5–8.
- Added the Curtain Up! bilingual scope and corrected its displayed price to $3,500/month with scope by timeline.
- Centered the selected-projects heading and explanatory text.
- Added concept images for Rumpel, G.O.A.T., Old Fashioned Jazz Bar, Geography Short List, and Always Sunday.

## Open decisions and follow-up

1. Verify expand/collapse behavior and panel placement for all eight service cards in a browser.
2. Add the four remaining service scopes when Pauline supplies them.
3. Confirm the SOP of the Order price discrepancy between Russian and English copy.
4. Decide whether local consultation fees should be listed by payment market on both language versions; do not infer currency from page language.
5. Confirm service descriptions and fees, especially services still marked “scoped separately” or “agreed individually”.
6. Decide whether to translate the site into Vietnamese; currently the site supports English and Russian only.
7. Finish concept-card materials/images as they become available.
8. Recheck project carousel at desktop and mobile widths.
9. Domain, hosting, and publication are not configured.

## Working principles for the next GPT

- Treat this document as project context, not as permission to publish, change prices, or make business commitments.
- Preserve the calculator’s underlying model; prioritize interface and localization changes unless the owner requests otherwise.
- Do not publish or push future changes without the owner’s explicit request.
- Before reporting an interaction as complete, verify it in the rendered page where possible. If browser access is blocked, state that limitation clearly.