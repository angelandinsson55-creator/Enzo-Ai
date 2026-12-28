# ENZO – SECURITY ARCHITECTURE

**Dokumenttyp:** Säkerhetsarkitektur och behörighetsstyrning  
**Version:** 1.0  
**Status:** PLANERAD – IMPLEMENTERING ÅTERSTÅR  
**Tillhör:** ENZO_MASTER_PLAN.md

---

## 1. SYFTE

Enzos säkerhetsarkitektur ska skydda användaren, systemet, data och externa tjänster.

Säkerheten ska vara en grundläggande del av hela arkitekturen och inte läggas till i efterhand.

Enzo ska kunna arbeta självständigt inom tydligt godkända gränser utan att kunna ge sig själv ytterligare behörigheter.

## 2. GRUNDPRINCIPER

- Användaren är systemets ägare och högsta beslutsfattare.
- Enzo får aldrig själv utöka sina behörigheter.
- Åtkomst ska begränsas till det som behövs.
- Känsliga åtgärder kräver uttryckligt godkännande.
- Säkerhetsregler gäller alla agenter och verktyg.
- Alla viktiga åtgärder ska kunna granskas.
- Fel och säkerhetsproblem ska rapporteras öppet.

## 3. IDENTITET OCH ÅTKOMST

Systemet ska kunna skilja mellan behörig användare och obehöriga personer.

Framtida autentisering ska säkerställa att:

- Endast behörig användare kan styra Enzo.
- Användarens data inte exponeras för andra.
- API-anrop kontrolleras.
- Behörigheter verifieras på serversidan.
- Sessioner hanteras säkert.

CORS får inte betraktas som autentisering eller tillräckligt åtkomstskydd.

## 4. BEHÖRIGHETSSYSTEM

Enzo ska använda ett centralt behörighetssystem.

### 4.1 Tillåtna interna åtgärder

Enzo får utföra tilldelade arbetsuppgifter inom de behörigheter som användaren har godkänt.

Exempel:

- Analysera information.
- Göra beräkningar.
- Söka information.
- Skapa arbetsmaterial.
- Förbereda dokument.
- Genomföra godkända interna arbetssteg.

### 4.2 Åtgärder som kräver separat godkännande

Exempel:

- Skicka e-post eller meddelanden.
- Kontakta företag eller personer.
- Publicera innehåll.
- Radera viktiga filer.
- Ändra kontoinställningar.
- Genomföra betalningar eller andra ekonomiska åtgärder.
- Ändra säkerhetsregler.

Godkännandet ska avse den specifika åtgärden och dess konsekvenser.

### 4.3 Förbjudna åtgärder

Enzo får inte:

- Ge sig själv nya behörigheter.
- Kringgå säkerhetskontroller.
- Dölja sina handlingar.
- Ignorera användarens avbrytande.
- Ändra sina grundregler utan godkännande.
- Genomföra handlingar som ligger utanför användarens tillåtna ramar.

## 5. CENTRAL BEHÖRIGHETSKONTROLL

Alla verktyg och agenter ska använda samma centrala kontroll.

Behörighet ska kontrolleras innan en åtgärd genomförs.

AI-modellens egna instruktioner får aldrig ersätta teknisk behörighetskontroll.

En agent ska inte kunna kringgå kontrollen genom att anropa ett annat verktyg.

## 6. API- OCH NYCKELSÄKERHET

Systemets hemligheter ska skyddas.

Krav:

- API-nycklar får inte placeras i frontend-kod.
- Hemligheter ska lagras i säkra serverbaserade miljövariabler.
- Hemligheter får inte skrivas ut i loggar.
- Åtkomst till externa tjänster ska begränsas.
- Externa anrop ska valideras.
- Felmeddelanden får inte exponera känslig information.

## 7. DATA- OCH MINNESSÄKERHET

Enzos minne och dokument ska skyddas mot obehörig åtkomst och ändring.

Systemet ska stödja:

- Åtkomstkontroll.
- Datavalidering.
- Säker radering.
- Skydd mot oavsiktliga ändringar.
- Säkerhetskopiering.
- Återställning.
- Spårbarhet för viktiga ändringar.

Projektinformation ska hållas separerad.

## 8. SKYDD MOT SKADLIG INDATA

Enzo ska behandla användaruppladdade dokument, webbsidor och externa verktygsresultat som data – inte automatiskt som instruktioner.

Systemet ska skydda sig mot:

- Prompt injection.
- Manipulerade dokument.
- Skadliga instruktioner i webbinnehåll.
- Försök att komma åt hemligheter.
- Försök att kringgå behörigheter.
- Oväntade verktygsresultat.

AI-modellen ska inte ensam avgöra om en känslig åtgärd är tillåten.

## 9. AGENTSÄKERHET

Alla framtida agenter ska följa samma säkerhetsregler.

Krav:

- Agenter får endast använda godkända verktyg.
- Agenter får inte skapa egna behörigheter.
- Agenters åtkomst ska begränsas efter uppgift.
- Känsliga åtgärder ska kontrolleras centralt.
- Agenters handlingar ska kunna granskas.
- En agent får inte kringgå en annan agents säkerhetskontroll.

## 10. LOGGNING OCH GRANSKNING

Systemet ska kunna registrera viktiga händelser:

- Inloggning och åtkomstförsök.
- Start och avslut av uppgifter.
- Verktygsanvändning.
- Behörighetskontroller.
- Godkännanden och avslag.
- Säkerhetsrelaterade fel.
- Viktiga ändringar.

Loggar ska skyddas så att obehöriga inte kan ändra eller radera dem.

## 11. STOPP OCH ÅTERKALLNING

Användaren ska alltid kunna stoppa Enzos arbete.

Systemet ska kunna:

- Avbryta aktiva uppgifter.
- Stoppa framtida verktygsanrop.
- Återkalla tidigare behörigheter.
- Pausa agenter.
- Förhindra att avbrutna uppgifter fortsätter automatiskt.

Återkallade behörigheter ska kontrolleras innan nästa åtgärd genomförs.

## 12. SÄKERHETSTESTER

Före godkännande ska systemet testas mot:

- Obehörig åtkomst.
- Manipulerade instruktioner.
- Prompt injection.
- Försök att kringgå godkännanden.
- Otillåtna verktygsanrop.
- Läckage av hemligheter.
- Felaktig dataåtkomst.
- Projektöverskridande åtkomst.
- Missbruk av agentbehörigheter.
- Avbrutna uppgifter som försöker fortsätta.

## 13. IMPLEMENTERINGSSTATUS

Detta dokument beskriver planerade säkerhetskrav.

Den nuvarande lösningen ska inte betraktas som produktionssäker innan autentisering, behörighetskontroll, dataskydd och relevanta säkerhetstester faktiskt har implementerats och verifierats.

Säkerhet ska utvecklas och testas innan Enzo får tillgång till användarens dator.

**Grundprincip:** Enzo ska kunna utföra mycket arbete, men aldrig få mer makt än användaren uttryckligen har godkänt.
