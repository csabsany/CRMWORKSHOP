# PRD: Kéttényezős Hitelesítés (2FA) a Login képernyőhöz

## 1. Célkitűzés (Executive Summary)

A CRM rendszer jelenleg kizárólag e-mail + jelszó kombinációval védi az ügyféladatokat, ami egyetlen kompromittált jelszó esetén teljes adatszivárgást tesz lehetővé. A kéttényezős hitelesítés (2FA) bevezetésével egy második védelmi réteget adunk a meglévő `LoginForm` komponens mögé, jelentősen csökkentve az illetéktelen hozzáférés kockázatát. Ez közvetlen GDPR-megfelelőségi és ügyfélbizalmi értéket képvisel.

## 2. User Story-k

- As a **CRM felhasználó**, I want to **receive a one-time code after successful password entry**, so that **my account remains protected even if my password is stolen**.
- As a **CRM adminisztrátor**, I want to **enforce 2FA for all users**, so that **the organisation meets security compliance requirements**.
- As a **CRM felhasználó**, I want to **choose between e-mail vagy authenticator app (TOTP) módszer**, so that **I can use the 2FA method that fits my workflow**.
- As a **CRM felhasználó**, I want to **see a clear error message if the code is wrong or expired**, so that **I know exactly what to do next without calling support**.

## 3. Elfogadási kritériumok (Acceptance Criteria)

- [ ] A sikeres e-mail + jelszó belépés után megjelenik egy második lépés: 6 jegyű kód beviteli mező
- [ ] A kód 5 percig érvényes; lejárat után hibaüzenet jelenik meg: "A kód lejárt, kérjen újat"
- [ ] Helytelen kód esetén: "Érvénytelen kód. X próbálkozás maradt." üzenet jelenik meg
- [ ] 5 sikertelen próbálkozás után a fiók 15 percre zárolódik
- [ ] A 2FA kód soha nem kerül `console.log`-ba vagy más naplóba
- [ ] A meglévő `LoginForm.jsx` komponens érintetlen marad; a 2FA egy külön lépésként (új komponens) jelenik meg
- [ ] Az e-mail küldési hibáról a felhasználó értesítést kap ("Nem sikerült elküldeni a kódot, próbálja újra")
- [ ] A folyamat mobilon is használható (responsive, Tailwind CSS)

## 4. Nem-funkcionális követelmények (NFR)

| Kategória | Követelmény |
|---|---|
| Biztonság | A 2FA kód kizárólag szerver oldalon generálódik és tárolódik; soha nem kerül a frontend state-be plain text formában |
| Biztonság | Brute-force védelem: 5 sikertelen kísérlet után 15 perces zárolás |
| GDPR | A 2FA kód elküldéséhez használt e-mail cím kezelése megfelel a GDPR 5. cikk adatminimalizálási elvének |
| GDPR | A kódok és zárolási logok maximális megőrzési ideje 24 óra |
| Teljesítmény | A kód elküldésének visszaigazolása 3 másodpercen belül megjelenik |
| Skálázhatóság | A megoldás 500 egyidejű bejelentkezési kísérletet kiszolgál |
| Akadálymentesség | A kód beviteli mező rendelkezik `aria-label` attribútummal; WCAG 2.1 AA |

## 5. Kizárások (Out of Scope)

- SMS alapú 2FA (GDPR és SIM-swap kockázat miatt nem prioritás ebben az iterációban)
- Authenticator app (TOTP, pl. Google Authenticator) — következő iteráció
- "Megbízható eszköz megjegyzése" funkció — következő iteráció
- Admin felület a 2FA kezeléshez — következő iteráció

## 6. Függőségek

- Meglévő `LoginForm.jsx` komponens (e-mail + jelszó lépés) — nem módosítandó
- Backend API: kód generálás, tárolás, validálás végpontok szükségesek
- E-mail küldési szolgáltatás (pl. SMTP vagy SendGrid integráció)
- `customers` tábla bővítése: `two_fa_enabled`, `two_fa_secret` mezők

## 7. Definition of Done

- [ ] Kód review elvégezve
- [ ] Unit tesztek megírva a kód validációs logikára
- [ ] UI szövegek magyarul (hibaüzenetek, gombok, placeholderek)
- [ ] GDPR szempontok ellenőrizve (kód tárolás, megőrzési idő)
- [ ] Jelszó és 2FA kód soha nem kerül `console.log`-ba (biztonsági review)
- [ ] Brute-force zárolás tesztelve
- [ ] Stakeholder elfogadta
