
# ENZO – PASSWORD AND SESSION SECURITY

**Version:** 1.0  
**Status:** PLANERAD – inte implementerad  
**Syfte:** Bestämma hur lösenord och inloggningssessioner ska skyddas.

---

## 1. LÖSENORDSHASHNING

Enzo ska använda PBKDF2 med SHA-256 via Web Crypto API.

Krav:
- Varje lösenord får ett unikt, kryptografiskt slumpmässigt salt.
- Lösenord sparas aldrig i klartext.
- Hashningsinställningar ska dokumenteras.
- Antalet iterationer ska väljas enligt aktuella säkerhetsrekommendationer och prestandatestas.
- Hashning ska ske i backend, aldrig i frontend.

## 2. SLUMPGENERERING

Kryptografiskt säkra slumpvärden ska skapas med Web Crypto API.

Math.random får inte användas för:
- Lösenordssalt.
- Sessionstoken.
- Säkerhetskoder.
- Andra autentiseringshemligheter.

## 3. SESSIONSTOKEN

Vid godkänd inloggning ska Enzo skapa en slumpmässig sessionstoken.

Krav:
- Token ska vara tillräckligt lång och oförutsägbar.
- Endast en hash av token ska sparas i D1.
- Originaltoken ska aldrig sparas i databasen.
- Sessionen ska kopplas till ett användar-ID.
- Sessionen ska ha en begränsad livslängd.

## 4. COOKIE-SKYDD

Sessionen ska helst hanteras genom en säker cookie.

Cookie-inställningar:
- HttpOnly.
- Secure.
- SameSite.
- Begränsad livslängd.

Cookie-konfigurationen ska testas tillsammans med GitHub Pages och Cloudflare Worker.

Om en cookie-lösning inte fungerar säkert med den nuvarande domänstrukturen ska arkitekturen omprövas innan implementation.

## 5. SESSIONENS LIVSCYKEL

1. Användaren loggar in.
2. Backend kontrollerar lösenordet.
3. En ny session skapas.
4. Sessionstoken skickas säkert till webbläsaren.
5. Backend kontrollerar sessionen vid skyddade anrop.
6. Utgångna eller återkallade sessioner avvisas.
7. Vid utloggning återkallas sessionen.

## 6. SKYDD MOT MISSBRUK

Systemet ska ha:
- Begränsning av upprepade inloggningsförsök.
- Generiska felmeddelanden vid felaktiga inloggningar.
- Skydd mot återanvändning av gamla sessioner.
- Begränsad livslängd på sessioner.
- Säker hantering av autentiseringsfel.

## 7. HEMLIGHETER

Hemliga värden ska lagras i Cloudflare Secrets.

De får aldrig:
- Skrivas direkt i koden.
- Laddas upp till GitHub.
- Visas i felmeddelanden.
- Sparas i vanliga loggar.
- Skickas till AI-modellen.

## 8. TESTER

Följande ska testas:

1. Samma lösenord får olika salt.
2. Fel lösenord avvisas.
3. Sessionstoken är oförutsägbara.
4. Endast hashade sessionstoken lagras.
5. Utgångna sessioner avvisas.
6. Återkallade sessioner avvisas.
7. Utloggning avslutar sessionen.
8. Cookies har rätt säkerhetsinställningar.
9. Upprepade inloggningsförsök begränsas.
10. Hemligheter exponeras inte i frontend eller loggar.

## 9. KOSTNAD

Lösningen ska använda Web Crypto API och befintliga Cloudflare-tjänster.

Målet är 0 kr i extra kostnader.

Eventuella begränsningar i gratisplanen ska kontrolleras innan implementation.

## 10. GODKÄNNANDE

Dokumentet beskriver planerad säkerhet.

Ingenting räknas som implementerat förrän det har byggts och testats.

**Grundprincip: Lösenord och sessioner ska skyddas redan från första inloggningen.**
