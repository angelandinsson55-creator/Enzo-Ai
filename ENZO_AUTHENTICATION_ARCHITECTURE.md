
# ENZO – AUTHENTICATION ARCHITECTURE

**Version:** 1.0  
**Status:** PLANERAD – inte implementerad  
**Syfte:** Definiera hur Enzos inloggning och användarsessioner ska fungera.

---

## 1. MÅL

Enzo ska ha ett eget säkert inloggningssystem.

Till en början ska endast ägaren kunna skapa och använda ett konto.

Systemet ska byggas med befintliga tjänster och målet är 0 kr i extra kostnader.

## 2. ANVÄNDARKONTON

Enzo ska ha en användartabell.

Föreslagen tabell: `users`

Den ska innehålla:
- Unikt användar-ID.
- Användarnamn eller e-postadress.
- Säker lösenordshash.
- Datum då kontot skapades.
- Kontostatus.

Lösenord får aldrig sparas i klartext.

Ingen offentlig registrering ska finnas.

## 3. LÖSENORDSSÄKERHET

Lösenord ska:
- Hashas med en modern lösenordshashningsmetod.
- Ha unika kryptografiskt säkra salter.
- Aldrig skickas tillbaka till frontend.
- Aldrig skrivas ut i loggar.
- Aldrig lagras i GitHub.

Hashningsmetoden ska väljas och säkerhetstestas innan implementation.

## 4. SESSIONER

Föreslagen tabell: `sessions`

Den ska innehålla:
- Unikt sessions-ID.
- Användar-ID.
- Säker token-hash.
- Skapandedatum.
- Utgångstid.

Krav:
- Sessioner ska ha begränsad livslängd.
- Utloggning ska återkalla sessionen.
- Utgångna sessioner ska avvisas.
- Nya sessioner ska skapas efter godkänd inloggning.
- Sessionstoken ska hanteras säkert.

## 5. BACKEND-VERIFIERING

Cloudflare Worker ska kontrollera sessionen vid varje skyddat API-anrop.

Backend ska:
1. Ta emot sessionen.
2. Kontrollera att den finns och är giltig.
3. Kontrollera vilket användarkonto den tillhör.
4. Avvisa ogiltiga eller utgångna sessioner.
5. Använda det verifierade användar-ID:t för alla databasfrågor.

Frontend får aldrig själv bestämma vilket användar-ID som ska användas för att komma åt privata uppgifter.

## 6. DATASKYDD

Följande data ska kopplas till användar-ID:
- Minnen.
- Inställningar.
- Uppgifter.
- Projekt.
- Dokument.
- Historik.
- Godkännanden.

Databasfrågor ska alltid begränsas till rätt användare.

Befintliga minnen ska hanteras försiktigt vid övergången till det nya systemet.

## 7. INLOGGNING OCH UTLOGGNING

Inloggning:
- Användaren anger sina inloggningsuppgifter.
- Backend kontrollerar lösenordet.
- Vid godkänd inloggning skapas en session.

Utloggning:
- Sessionen återkallas.
- Den gamla sessionen ska inte längre kunna användas.

## 8. ÅTERSTÄLLNING

Systemet ska ha en säker plan för att återställa kontoåtkomst.

Ingen osäker offentlig återställningsfunktion ska byggas.

## 9. TESTER

Följande ska testas:
1. Rätt lösenord fungerar.
2. Fel lösenord avvisas.
3. Sessionen fungerar efter inloggning.
4. Utgången session avvisas.
5. Utloggad användare nekas åtkomst.
6. Återkallad session avvisas.
7. Lösenord finns aldrig i klartext i databasen.
8. En användare kan inte läsa en annan användares data.
9. Direkt anrop till backend utan giltig session avvisas.

## 10. IMPLEMENTERINGSORDNING

1. Fastställa säker lösenordshashning.
2. Fastställa sessionshantering.
3. Planera databasändringar.
4. Implementera kontoskapande för ägaren.
5. Implementera inloggning.
6. Implementera utloggning.
7. Skydda backend.
8. Koppla befintliga minnen till användarkontot.
9. Genomföra säkerhetstester.

## 11. GODKÄNNANDE

Arkitekturen är inte färdig bara för att dokumentet är skapat.

Varje funktion ska implementeras, testas och godkännas innan den räknas som färdig.

**Grundprincip: Endast verifierade användare får komma åt Enzos privata funktioner.**
