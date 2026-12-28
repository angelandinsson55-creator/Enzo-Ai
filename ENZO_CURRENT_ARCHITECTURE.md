# ENZO – CURRENT TECHNICAL ARCHITECTURE

**Dokumenttyp:** Teknisk nulägesdokumentation  
**Version:** 1.0  
**Status:** UNDER GRANSKNING  
**Syfte:** Dokumentera vad som faktiskt är implementerat i Enzo just nu.

---

## 1. SYSTEMÖVERSIKT

Enzo består för närvarande av:

- **Frontend:** GitHub Pages.
- **Backend:** Cloudflare Worker.
- **AI-modell:** Google Gemma 4 26B via Cloudflare Workers AI.
- **Databas:** Cloudflare D1.
- **Extern söktjänst:** Firecrawl.

## 2. FRONTEND

Frontend ligger på:

`https://angelandinsson55-creator.github.io`

Frontend kommunicerar med backend via HTTP-förfrågningar.

Konversationshistoriken hanteras i frontend och skickas till backend vid nya meddelanden.

Konversationshistoriken återställs vid omladdning av sidan.

Frontend har även stöd för uppladdning av PDF- och TXT-filer.

## 3. BACKEND

Backend ligger på Cloudflare Workers:

`https://enzo-ai.angelandinsson55.workers.dev`

Backend ansvarar för:

- Ta emot användarens meddelanden.
- Hantera konversationshistorik.
- Hämta och använda sparade minnen.
- Skicka meddelanden till AI-modellen.
- Anropa tillgängliga verktyg.
- Returnera AI-svar till frontend.

## 4. AI-MODELL

Nuvarande modell:

`@cf/google/gemma-4-26b-a4b-it`

Modellen används för att förstå användarens meddelanden och skapa svar.

Verktygsanrop hanteras genom Cloudflare Workers AI.

## 5. DATABAS OCH MINNE

Databasen heter `enzo-memory`.

Nuvarande tabeller:

- `memories`
- `memory_settings`

Minnesfunktionerna omfattar:

- Spara information med kommandot `Kom ihåg:`.
- Kategorisera minnen.
- Hämta sparade minnen.
- Visa sparade minnen.
- Begära radering av ett specifikt minne.
- Bekräfta eller avbryta radering.

Minneskategorier:

- preference
- goal
- project
- personal

## 6. IMPLEMENTERADE VERKTYG

### 6.1 Calculate

Utför matematiska beräkningar:

- Addition
- Subtraktion
- Multiplikation
- Division

### 6.2 Get Current Time

Hämtar aktuellt datum och klockslag med tidszonen Europe/Stockholm.

### 6.3 Web Search

Söker efter information via Firecrawl.

Sökresultaten kan innehålla:

- Titel
- URL
- Beskrivning

Sökfunktionen har både manuell aktivering och stöd för AI-baserade verktygsanrop.

## 7. DOKUMENTHANTERING

Frontend kan ta emot:

- PDF
- TXT

PDF-text extraheras med PDF.js.

Nuvarande begränsningar:

- PDF: högst 10 MB och 30 sidor.
- TXT: högst 500 KB.

Dokumenttext skickas till AI:n som en del av konversationen.

Det finns ännu inget separat dokumentbibliotek med permanent dokumentindexering.

## 8. AI- OCH VERKTYGSFLÖDE

Nuvarande arbetsflöde:

1. Frontend skickar konversationen till backend.
2. Backend hämtar relevanta minnen.
3. Backend bygger AI-kontext.
4. AI-modellen får tillgång till tillgängliga verktyg.
5. Verktygsanrop kan utföras.
6. Resultaten skickas tillbaka till AI-modellen.
7. AI-modellen skapar ett slutligt svar.
8. Backend skickar svaret till frontend.

Nuvarande verktygsflöde har högst två AI-anrop per användarförfrågan.

Det finns ännu ingen fullständig autonom agentloop med upprepad planering, verktygsanvändning och kontroll.

## 9. BEGRÄNSNINGAR OCH SÄKERHET

Följande områden behöver granskas och utvecklas:

- Autentisering av användare.
- Säker behörighetskontroll.
- Skydd mot obehörig åtkomst.
- Begränsning av antal förfrågningar.
- Säker hantering av minnesradering.
- Isolering av användardata.
- Skydd mot prompt injection.
- Kontroll av externa verktygsresultat.
- Felhantering och återhämtning.

CORS är konfigurerat, men utgör inte autentisering.

## 10. UTVECKLINGSSTATUS

Följande funktioner finns i den nuvarande backendkoden:

- AI-svar.
- Konversationshistorik via frontend.
- Grundläggande långtidsminne.
- Minnessökning och minnesradering.
- Matematiska beräkningar.
- Hämtning av aktuell tid.
- Webbsökning.
- PDF- och TXT-hantering via frontend.

Följande större systemdelar är ännu inte färdigutvecklade:

- Fullständig agentmotor.
- Avancerad långtidsplanering.
- Task Manager.
- Parallell uppgiftshantering.
- Projektbaserat minnessystem.
- Permanent kunskapsbibliotek.
- Personlig preferens- och beslutsmodell.
- Avancerad felanalys och självkorrigering.
- Säker datorstyrning.

---

## 11. VIKTIG PRINCIP

Detta dokument beskriver den tekniska nulägesbilden och får inte förväxlas med Enzos framtida målarkitektur.

En funktion får endast anges som implementerad när den faktiskt finns i koden.

En funktion får endast anges som godkänd när den har testats och uttryckligen godkänts av användaren.

Alla framtida ändringar ska dokumenteras i `ENZO_DEVELOPMENT_LOG.md` och följa `ENZO_MASTER_PLAN.md`.
