
# ENZO – LOGIN INTERFACE ARCHITECTURE

**Version:** 1.0  
**Status:** PLANERAD – inte implementerad

## 1. MÅL

Enzo ska ha ett enkelt och säkert inloggningsgränssnitt.

Endast ägaren ska kunna logga in.

## 2. INLOGGNINGSSIDAN

Gränssnittet ska innehålla:
- Enzo AI-logotyp.
- Fält för användarnamn eller e-post.
- Fält för lösenord.
- Inloggningsknapp.
- Tydligt felmeddelande vid misslyckad inloggning.

Ingen offentlig registrering ska finnas.

## 3. EFTER INLOGGNING

När inloggningen lyckas:
- Användaren kommer till Enzos chatt.
- Enzo visar att användaren är inloggad.
- En utloggningsknapp blir tillgänglig.
- Sessionen hanteras säkert.

## 4. UTLOGGNING

När användaren loggar ut:
- Sessionen återkallas av backend.
- Användaren återgår till inloggningssidan.
- Skyddade funktioner blir otillgängliga.

## 5. SESSION

- Sessionen ska ha en begränsad livslängd.
- Backend kontrollerar sessionen.
- Utgångna sessioner ska avvisas.
- Inloggning ska krävas igen när sessionen inte längre är giltig.

## 6. DESIGN

Gränssnittet ska följa Enzos befintliga design:
- Mörkgrön bakgrund.
- Diskreta gröna detaljer.
- Enkel och professionell layout.
- Tydliga knappar och fält.
- Anpassat för dator och mobil.

## 7. SÄKERHET

- Lösenord ska aldrig visas i klartext efter inloggning.
- Inloggningsuppgifter får inte sparas i webbläsarens vanliga lagring.
- Felmeddelanden får inte avslöja om ett konto finns.
- Backend ska kontrollera alla skyddade anrop.

## 8. TESTER

1. Inloggningssidan visas när användaren är utloggad.
2. Rätt lösenord ger tillgång.
3. Fel lösenord nekas.
4. Utloggning fungerar.
5. Utgången session nekas.
6. Skyddade funktioner kan inte användas utan inloggning.
7. Layouten fungerar på dator och mobil.

## 9. GODKÄNNANDE

Gränssnittet räknas inte som färdigt förrän det är implementerat, testat och godkänt av ägaren.
