# ENZO – COMMUNICATION ARCHITECTURE

**Dokumenttyp:** Kommunikations- och aviseringsarkitektur  
**Version:** 1.0  
**Status:** PLANERAD – IMPLEMENTERING ÅTERSTÅR  
**Tillhör:** ENZO_MASTER_PLAN.md

---

## 1. SYFTE

Enzos kommunikationssystem ska göra det möjligt för Enzo att hålla användaren informerad om pågående arbete, viktiga händelser och beslut som behöver fattas.

Kommunikationen ska fungera både när användaren aktivt använder Enzo och när användaren är borta från datorn.

## 2. GRUNDPRINCIPER

- Användaren ska alltid ha kontroll över kommunikationen.
- Enzo ska inte skicka onödiga meddelanden.
- Viktiga händelser ska kunna rapporteras snabbt.
- Känsliga meddelanden och externa kontakter kräver godkännande.
- Kommunikation ska vara tydlig och begriplig.
- Enzo får inte utge sig för att ha skickat något som inte har skickats.
- Användaren ska kunna ändra och stänga av aviseringar.

## 3. KOMMUNIKATIONSKANALER

### 3.1 Intern kommunikation

Enzo ska ha ett eget meddelandesystem i användargränssnittet.

Det ska kunna visa:

- Arbetsuppdateringar.
- Slutförda uppgifter.
- Problem och fel.
- Frågor som kräver beslut.
- Viktiga rekommendationer.
- Resultat från research och analys.

Meddelanden ska kunna sparas så att användaren kan läsa dem senare.

### 3.2 SMS

På sikt ska Enzo kunna skicka SMS vid viktiga händelser.

Exempel:

- Ett viktigt arbete är blockerat.
- Ett beslut behövs för att fortsätta.
- En kritisk uppgift har slutförts.
- Ett allvarligt tekniskt problem har uppstått.

SMS ska bara användas när användaren har godkänt tjänsten och dess behörigheter.

### 3.3 Telefonsamtal

Telefonsamtal ska vara en framtida möjlighet för verkligt brådskande situationer.

Det ska användas mycket restriktivt.

Krav:

- Användaren måste uttryckligen ha godkänt funktionen.
- Enzo ska ha tydliga regler för när samtal får initieras.
- Upprepade samtal ska förhindras.
- Användaren ska kunna stänga av funktionen.

## 4. PRIORITERING AV MEDDELANDEN

Kommunikationssystemet ska kunna klassificera meddelanden.

**Låg prioritet**

Vanliga uppdateringar som kan vänta tills användaren öppnar Enzo.

**Normal prioritet**

Viktiga arbetsuppdateringar som användaren bör få information om.

**Hög prioritet**

Problem eller beslut som påverkar ett aktivt uppdrag.

**Kritisk prioritet**

Verkligt brådskande situationer där användaren behöver uppmärksammas snabbt.

Kritisk prioritet får inte användas för vanliga arbetsuppdateringar.

## 5. MEDDELANDESTRUKTUR

Varje meddelande ska vid behov innehålla:

- Rubrik.
- Meddelandeinnehåll.
- Tidpunkt.
- Prioritet.
- Tillhörande projekt.
- Tillhörande uppgift.
- Orsak.
- Eventuell åtgärd som behövs.

## 6. KOMMUNIKATION UNDER ARBETE

Enzo ska kunna rapportera viktiga händelser medan en uppgift pågår.

Exempel:

- Uppgiften har startat.
- Research är klar.
- En deluppgift är blockerad.
- Ett fel har upptäckts.
- Ett godkännande behövs.
- Slutresultatet är färdigt.

Enzo ska undvika att skicka ett meddelande för varje litet arbetssteg.

## 7. ARBETE NÄR ANVÄNDAREN ÄR BORTA

Enzo ska på sikt kunna fortsätta tilldelade uppgifter även när användaren inte är aktiv.

Detta kräver:

- Sparad arbetsstatus.
- Återupptagning av uppgifter.
- Tillförlitlig bakgrundskörning.
- Behörighetskontroll.
- Kommunikationsmöjligheter.
- Hantering av avbrott och fel.

Enzo får endast fortsätta inom det ursprungliga uppdragets godkända gränser.

## 8. BESLUT OCH SVAR

När Enzo behöver användarens beslut ska meddelandet tydligt beskriva:

- Vad som behöver beslutas.
- Varför beslutet behövs.
- Vilka alternativ som finns.
- Vilka konsekvenser alternativen har.
- Vad Enzo rekommenderar och varför.

Enzo ska vänta när ett nödvändigt godkännande saknas.

## 9. ANVÄNDARENS KONTROLL

Användaren ska kunna:

- Aktivera och stänga av kanaler.
- Ändra prioritetsnivåer.
- Bestämma när aviseringar får skickas.
- Begränsa SMS och telefonsamtal.
- Se tidigare meddelanden.
- Stoppa pågående kommunikation.
- Återkalla kommunikationsbehörigheter.

## 10. SÄKERHET OCH INTEGRITET

Kommunikationssystemet ska skydda:

- Telefonnummer.
- Meddelandeinnehåll.
- Kontouppgifter.
- Personlig information.
- Projektinformation.

Externa meddelanden ska kontrolleras innan de skickas.

Enzo får inte kontakta personer eller företag på användarens vägnar utan separat godkännande.

## 11. SAMARBETE MED ÖVRIGA SYSTEM

Kommunikationssystemet ska integreras med:

- Agentmotorn.
- Uppgiftshanteraren.
- AI-hjärnan.
- Minnessystemet.
- Behörighetssystemet.
- Notifikationssystemet.

## 12. TESTKRAV

Systemet ska testas med:

- Vanliga arbetsuppdateringar.
- Högprioriterade meddelanden.
- Kritiska aviseringar.
- Beslut som kräver godkännande.
- Avstängda kanaler.
- Misslyckade meddelandeleveranser.
- Återupptagning efter frånvaro.
- Dubbletter och upprepade aviseringar.
- Återkallade behörigheter.

## 13. IMPLEMENTERINGSSTATUS

Detta dokument beskriver planerad funktionalitet.

Interna meddelanden, SMS och telefonsamtal ska utvecklas och verifieras separat.

Ingen kommunikationskanal får betraktas som implementerad innan den faktiskt fungerar och har testats.

**Grundprincip:** Enzo ska hålla användaren informerad när det behövs, men aldrig störa i onödan eller ta sig friheten att kontakta andra utan godkännande.
