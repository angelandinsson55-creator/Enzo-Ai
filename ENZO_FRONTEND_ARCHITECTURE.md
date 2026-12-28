# ENZO – FRONTEND ARCHITECTURE

**Dokumenttyp:** Teknisk frontend-dokumentation  
**Version:** 1.0  
**Status:** UNDER GRANSKNING

---

## 1. ÖVERSIKT

Enzos frontend är byggd med:

- HTML
- CSS
- JavaScript
- PDF.js 3.11.174

Frontend publiceras via GitHub Pages.

Webbadress:

`https://angelandinsson55-creator.github.io`

## 2. GRÄNSSNITT

Nuvarande gränssnitt innehåller:

- Enzo-logotyp och sidhuvud.
- Välkomstmeddelande.
- Meddelandeområde.
- Textfält för användarens meddelanden.
- Skicka-knapp.
- Filuppladdning.
- Kopieringsfunktion för AI-svar.
- Felmeddelanden.

Designen använder en mörk färgpalett med dämpade gröna detaljer.

## 3. KONVERSATIONSHANTERING

Konversationen lagras i en JavaScript-array:

`conversation`

Meddelanden sparas med rollerna:

- user
- assistant

Konversationshistoriken skickas till backend vid varje meddelande.

Historiken finns endast i frontendens minne och försvinner när sidan laddas om.

Det finns ännu inget permanent konversationsarkiv.

## 4. BACKENDKOMMUNIKATION

Frontend skickar HTTP POST-förfrågningar till:

`https://enzo-ai.angelandinsson55.workers.dev`

Meddelanden skickas som JSON.

Backend returnerar ett svar som frontend visar i meddelandeområdet.

## 5. FILHANTERING

Frontend stöder uppladdning av:

- TXT
- PDF

Flera filer kan väljas samtidigt.

### TXT

Textinnehållet läses med:

`file.text()`

Maximal filstorlek är 500 KB.

### PDF

PDF-filer läses med PDF.js.

Frontend hämtar text från varje sida och sammanställer innehållet.

Begränsningar:

- Maximal filstorlek: 10 MB.
- Maximalt antal sidor: 30.
- Skannade PDF-filer utan läsbar text stöds inte.

Filinnehållet skickas till backend som en del av användarens meddelande.

## 6. SVAR OCH FELHANTERING

Frontend:

- Visar ett arbetsmeddelande medan Enzo behandlar frågan.
- Visar AI-svaret när det kommer tillbaka.
- Visar fel om kommunikationen misslyckas.
- Tillåter kopiering av AI-svar.
- Inaktiverar skicka-knappen medan en förfrågan behandlas.

## 7. NUVARANDE BEGRÄNSNINGAR

Följande funktioner saknas i den nuvarande frontendkoden:

- Permanent konversationshistorik.
- Flera separata konversationer.
- Projektöversikt.
- Task Manager.
- Uppgiftsstatus och prioritering.
- Pausa och återuppta uppgifter.
- Kontrollpanel.
- Användarinställningar.
- Behörighetsöversikt.
- Godkännandeflöde för känsliga åtgärder.
- Visuell översikt över Enzos verktyg och funktioner.
- Dokumentbibliotek.

## 8. FRAMTIDA UTVECKLING

Frontend ska på sikt kunna fungera som en komplett kontrollpanel för Enzo.

Den ska ge användaren möjlighet att:

- Starta och hantera konversationer.
- Följa aktiva uppgifter.
- Se projekt och framsteg.
- Granska resultat.
- Godkänna känsliga åtgärder.
- Hantera behörigheter.
- Arbeta med dokument och kunskap.
- Se rapporter och felmeddelanden.
- Styra Enzos inställningar.

Utvecklingen ska följa `ENZO_MASTER_PLAN.md`.

## 9. VIKTIG PRINCIP

Detta dokument beskriver frontendens faktiska nuläge.

Framtida funktioner får inte beskrivas som implementerade innan de finns i koden, har testats och fått rätt status enligt `ENZO_DEVELOPMENT_LOG.md`.
