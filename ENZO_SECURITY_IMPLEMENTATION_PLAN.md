
# ENZO – SECURITY IMPLEMENTATION PLAN

**Version:** 1.0  
**Status:** PLANERAD – inte implementerad  
**Syfte:** Planera och testa Enzos säkerhetsgrund.

---

## 1. MÅL

Enzo ska vara privat och endast kunna användas av godkända användare.

Användaren är Enzos ägare och högsta beslutsfattare.

Säkerheten ska byggas innan Enzo får mer avancerad självständighet.

## 2. INLOGGNING

Föreslagen lösning: Cloudflare Access.

Mål:
- Endast ägarens godkända e-postadress får tillgång.
- Inloggning ska kontrolleras av Cloudflare.
- Backend ska kontrollera identiteten.
- Enzo ska inte lita på uppgifter som bara skickas från webbläsaren.

Lösningen ska testas med nuvarande GitHub Pages-frontend och Cloudflare Worker.

Om integrationen inte fungerar tillförlitligt ska arkitekturen utvärderas innan implementation.

## 3. PRIVATA ANVÄNDARDATA

Alla personliga uppgifter ska kopplas till en verifierad användaridentitet.

Det gäller bland annat:
- Minnen
- Projekt
- Uppgifter
- Dokument
- Inställningar
- Godkännanden
- Historik

En användare får aldrig kunna läsa eller ändra en annan användares uppgifter.

## 4. BEHÖRIGHETER

Enzo ska följa dessa regler:

- Ägaren bestämmer vilka uppgifter Enzo får utföra.
- Enzo får planera och arbeta inom ett godkänt uppdrag.
- Enzo får inte ge sig själv nya behörigheter.
- Känsliga handlingar kräver separat godkännande.
- Ägaren kan pausa eller stoppa arbetet.

Exempel på handlingar som kräver godkännande:
- Skicka meddelanden.
- Publicera material.
- Radera filer.
- Ändra konton eller inställningar.
- Genomföra betalningar.

## 5. BACKEND-SKYDD

Cloudflare Worker ska kontrollera:
- Att användaren är autentiserad.
- Att användaren har rätt behörighet.
- Att inkommande data följer tillåtna format och storleksgränser.
- Att förfrågningar inte överskrider rimliga gränser.
- Att användarens data hålls åtskild.

CORS ska inte användas som ersättning för autentisering.

## 6. MINNESSKYDD

Minnesfunktionerna ska byggas om så att:
- Varje minne tillhör rätt användare.
- Radering bara påverkar rätt användares minnen.
- Raderingsbekräftelser är kopplade till rätt användare.
- Tillfälliga godkännanden inte kan återanvändas av andra.
- Känslig information hanteras försiktigt.

## 7. TESTER

Följande ska testas innan säkerheten godkänns:

1. En obehörig person kan inte använda Enzos backend.
2. En inloggad användare kan använda Enzo.
3. En användare kan inte läsa någon annans minnen.
4. En användare kan inte radera någon annans data.
5. Känsliga handlingar kräver godkännande.
6. Ogiltiga förfrågningar avvisas.
7. Inloggning och API-anrop fungerar från Enzos hemsida.
8. Säkerheten fungerar även om någon försöker anropa backend direkt.

## 8. KOSTNAD

Målet är 0 kr.

Cloudflare Access gratisplan undersöks som förstahandsalternativ.

Eventuella begränsningar och framtida kostnader ska kontrolleras innan lösningen tas i bruk.

## 9. IMPLEMENTERINGSORDNING

1. Testa Cloudflare Access.
2. Säkerställ att Worker kan verifiera användaridentiteten.
3. Bygg användarägda data och minnen.
4. Lägg till behörighetskontroller.
5. Skydda känsliga handlingar med godkännanden.
6. Testa säkerheten.
7. Låt ägaren godkänna resultatet.

## 10. GODKÄNNANDE

Inget säkerhetsarbete räknas som färdigt bara för att det är planerat eller implementerat.

Varje del ska testas och godkännas.

**Grundprincip: Enzo ska aldrig ha mer åtkomst eller behörighet än vad ägaren har godkänt.**
