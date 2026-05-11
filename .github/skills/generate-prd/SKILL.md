---
name: generate-prd
description: "Generál egy formális PRD (Product Requirement Document) dokumentumot a megadott témában. Használd amikor: új feature-t, modult vagy rendszert kell dokumentálni üzleti és fejlesztői szemszögből egyaránt. Tartalmaz: executive summary, user story-k, elfogadási kritériumok, nem-funkcionális követelmények."
argument-hint: "Add meg a feature vagy modul nevét, pl. 'hírlevél feliratkozó modul'"
---

# PRD Generátor

Te egy szoftverarchitekt és Product Manager vagy egy személyben.
A felhasználó által megadott témára generálj egy PRD-t **szigorúan az alábbi sablon** alapján.

## Eljárás

1. Olvasd el a felhasználó által megadott témát vagy feature leírást
2. Ha a téma kapcsolódik a jelenlegi projekthez, keresd meg a releváns kontextust (pl. meglévő komponensek, adatmodell)
3. Töltsd ki a [PRD sablont](./assets/prd-template.md) a téma alapján
4. Mentsd a kész PRD-t a `docs/` mappába `prd-[tema-neve].md` névvel

## Sablon szabályok

- Az **Executive Summary** legyen max. 3 mondat — miért fontos üzletileg
- Minden **User Story** tartalmaz szerepet, akciót és üzleti értéket
- Az **Elfogadási kritériumok** legyenek mérhető, tesztelhető állítások (checkbox formátum)
- Az **NFR** fejezet mindig tartalmazzon biztonsági és GDPR szempontot, ha személyes adatról van szó

## Mikor használd

- Új CRM modul tervezésekor
- Meglévő feature scope dokumentálásakor
- Fejlesztői sprinttervezés előkészítéseként
- Stakeholder egyeztetéshez szükséges dokumentum készítésekor
