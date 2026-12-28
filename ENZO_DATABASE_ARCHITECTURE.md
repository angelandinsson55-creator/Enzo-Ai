# ENZO – DATABASE ARCHITECTURE

**Dokumenttyp:** Teknisk datab asdokumentation  
**Version:** 1.0  
**Status:** UNDER GRANSKNING  
**Databas:** enzo-memory  
**Plattform:** Cloudflare D1 (SQLite)

---

## 1. ÖVERSIKT

Enzo använder en Cloudflare D1-databas för att lagra information som ska finnas kvar mellan konversationer.

Den verifierade databasen innehåller fyra tabeller:

- `memories`
- `memory_settings`
- `_cf_KV`
- `sqlite_sequence`

## 2. TABELL: MEMORIES

Används för Enzos långtidsminne.

| Kolumn | Datatyp | Funktion |
|---|---|---|
| id | INTEGER | Unikt ID, automatiskt |
| content | TEXT | Själva minnesinnehållet |
| category | TEXT | Minneskategori |
| created_at | DATETIME | Tidpunkt då minnet skapades |

Nuvarande kategorier:

- preference
- goal
- project
- personal
- general (standardvärde)

Nuvarande funktioner:

- Spara nya minnen.
- Förhindra exakta dubbletter.
- Hämta de 30 senast skapade minnena.
- Kategorisera minnen.
- Söka efter specifika minnen.
- Begära och bekräfta radering.

## 3. TABELL: MEMORY_SETTINGS

Används för enklare systeminställningar.

| Kolumn | Datatyp | Funktion |
|---|---|---|
| key | TEXT | Inställningens namn |
| value | TEXT | Inställningens värde |

Nuvarande användning:

- `pending_delete`: lagrar ID för ett minne som väntar på raderingsbekräftelse.

## 4. TABELL: _CF_KV

En intern Cloudflare-tabell.

Den ska inte betraktas som Enzos eget minnessystem eller användas för egna funktioner utan att dess syfte och ägarskap först har verifierats.

## 5. TABELL: SQLITE_SEQUENCE

SQLite använder tabellen för att hålla reda på automatiskt genererade ID-värden.

Den hanteras av databassystemet.

## 6. NUVARANDE BEGRÄNSNINGAR

Databasen saknar för närvarande separata tabeller för:

- Konversationer.
- Projekt.
- Uppgifter och deluppgifter.
- Dokument och dokumentmetadata.
- Kunskapsbibliotek.
- Användarinställningar.
- Behörigheter och godkännanden.
- Uppgiftshistorik.
- Agenternas arbetsstatus.

Det betyder inte att dessa funktioner är omöjliga, utan att de ännu inte har ett verifierat separat datalager i den nuvarande databasen.

## 7. FRAMTIDA DATABASARKITEKTUR

Databasen ska på sikt stödja:

- Separata projekt och projektminnen.
- Flera samtidiga uppgifter.
- Uppgiftshistorik och återupptagning.
- Permanent konversationshistorik.
- Dokumentindexering och kunskapslagring.
- Behörigheter och godkännanden.
- Spårbarhet för känsliga åtgärder.
- Relationer mellan projekt, uppgifter, dokument och kunskap.

Databasschemat ska utformas utifrån `ENZO_MASTER_PLAN.md`.

## 8. SÄKERHET OCH DATASKYDD

Framtida databasarbete måste ta hänsyn till:

- Åtkomstkontroll.
- Användarisolering.
- Validering av data.
- Säker radering.
- Skydd mot obehöriga ändringar.
- Säkerhetskopiering och återställning.
- Spårbarhet för viktiga ändringar.

Nuvarande databasstruktur ska inte betraktas som ett färdigt produktionssäkert system.

## 9. VIKTIG PRINCIP

Detta dokument beskriver den verifierade databasstrukturen den 28 december 2026.

Framtida ändringar ska dokumenteras i `ENZO_DEVELOPMENT_LOG.md`.

Inga databastabeller eller kolumner får betraktas som implementerade innan de faktiskt har skapats och verifierats.
