
# ENZO – SECURITY IMPLEMENTATION PLAN

**Version:** 2.0  
**Status:** PLANERAD – inte implementerad  
**Syfte:** Bygga en säker inloggning och behörighetsstruktur utan extra betaltjänster.

---

## 1. MÅL

Enzo ska vara privat och endast kunna användas av ägaren.

Ägaren är Enzos högsta beslutsfattare.

Säkerheten ska vara på plats innan Enzo får mer avancerad självständighet.

## 2. EGEN INLOGGNING

Enzo ska använda ett eget inloggningssystem.

Teknik:
- Cloudflare Worker
- Cloudflare D1
- Enzos befintliga frontend

Krav:
- Ägaren ska kunna logga in med lösenord.
- Lösenord ska lagras med säker lösenordshashning, aldrig i klartext.
- Backend ska verifiera varje skyddat API-anrop.
- Inloggade sessioner ska ha utgångstid.
- Utloggning ska avsluta sessionen.
- Hemliga nycklar ska aldrig placeras i frontend eller GitHub.

## 3. PRIVATA ANVÄNDARDATA

Alla personliga uppgifter ska kopplas till rätt användarkonto.

Det gäller:
- Minnen
- Projekt
- Uppgifter
- Dokument
- Inställningar
- Godkännanden
- Historik

En användare får aldrig kunna läsa eller ändra någon annans uppgifter.

## 4. BEHÖRIGHETER

Enzo ska följa dessa regler:

- Ägaren bestämmer vilka uppgifter Enzo får utföra.
- Enzo får arbeta inom ett godkänt uppdrag.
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
- Att användaren är inloggad.
- Att sessionen är giltig.
- Att användaren har rätt behörighet.
- Att inkommande data följer tillåtna format och storleksgränser.
- Att förfrågningar begränsas för att motverka missbruk.
- Att användarens data hålls åtskild.

CORS är inte autentisering och får inte användas som enda säkerhetsskydd.

## 6. MINNESSKYDD

Minnesfunktionerna ska byggas om så att:
- Varje minne tillhör rätt användare.
- Radering bara påverkar rätt användares minnen.
- Raderingsbekräftelser är kopplade till rätt session och användare.
- Tillfälliga godkännanden har utgångstid.
- Känslig information hanteras försiktigt.

## 7. TESTER

Följande ska testas innan säkerheten godkänns:

1. En utloggad person kan inte använda skyddade funktioner.
2. Ägaren kan logga in.
3. Fel lösenord avvisas.
4. Utgångna sessioner avvisas.
5. Utloggning avslutar sessionen.
6. Minnen kan inte läsas av obehöriga.
7. En användare kan inte radera någon annans data.
8. Känsliga handlingar kräver godkännande.
9. Backend avvisar ogiltiga förfrågningar.
10. Säkerheten fungerar även vid direkta API-anrop.

## 8. KOSTNAD

Målet är 0 kr i extra tjänstekostnader.

Befintliga Cloudflare-tjänster ska användas inom deras kostnadsfria gränser.

Ingen betalningsmetod eller automatisk betalning ska krävas för den planerade lösningen.

Eventuella kostnadsrisker ska undersökas innan nya tjänster aktiveras.

## 9. IMPLEMENTERINGSORDNING

1. Planera databasstruktur för användarkonto och sessioner.
2. Bygga säker lösenordshantering.
3. Bygga inloggning och utloggning.
4. Skydda Cloudflare Worker.
5. Koppla minnen till användarkontot.
6. Bygga behörighetskontroller.
7. Testa säkerheten.
8. Låta ägaren godkänna resultatet.

## 10. GODKÄNNANDE

Inget säkerhetsarbete räknas som färdigt bara för att det är planerat eller implementerat.

Varje del ska testas och godkännas.

**Grundprincip: Enzo ska aldrig ha mer åtkomst eller behörighet än vad ägaren har godkänt.**
