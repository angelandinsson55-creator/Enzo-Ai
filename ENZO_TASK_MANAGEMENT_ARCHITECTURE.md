# ENZO – TASK MANAGEMENT ARCHITECTURE

**Dokumenttyp:** Uppgiftshantering och arbetsplanering  
**Version:** 1.0  
**Status:** PLANERAD – IMPLEMENTERING ÅTERSTÅR  
**Tillhör:** ENZO_MASTER_PLAN.md

---

## 1. SYFTE

Uppgiftshanteraren ska ge Enzo möjlighet att organisera, prioritera och följa upp allt arbete som användaren tilldelar.

Den ska fungera som ett centralt system för aktiva uppgifter, deluppgifter, deadlines, framsteg och historik.

## 2. GRUNDPRINCIPER

- Användaren bestämmer vilka uppgifter som ska utföras.
- Enzo får själv organisera arbetet.
- Uppgifter ska ha tydliga mål och resultat.
- Större uppgifter ska kunna delas upp.
- Flera uppgifter ska kunna hanteras samtidigt.
- Framsteg ska sparas.
- Användaren ska kunna pausa, återuppta eller avbryta arbete.
- Enzo får inte ändra användarens godkända mål på eget initiativ.

## 3. UPPGIFTSSTRUKTUR

Varje uppgift ska kunna innehålla:

- Unikt ID.
- Namn.
- Beskrivning.
- Tillhörande projekt.
- Prioritet.
- Status.
- Skapandedatum.
- Deadline om sådan finns.
- Deluppgifter.
- Beroenden.
- Resultat.
- Felhistorik.

## 4. DELUPPGIFTER

Större uppgifter ska kunna delas upp i mindre delar.

Varje deluppgift ska ha:

- Eget ID.
- Beskrivning.
- Status.
- Prioritet.
- Beroenden.
- Förväntat resultat.
- Kontrollkrav.

Enzo ska kunna avgöra vilka deluppgifter som kan genomföras parallellt och vilka som måste vänta på andra.

## 5. PRIORITERING

Uppgifter ska kunna prioriteras utifrån:

- Användarens uttryckliga prioritet.
- Deadline.
- Betydelse.
- Beroenden.
- Risker.
- Tillgängliga resurser.

Enzo ska kunna föreslå en bättre prioriteringsordning men inte ändra viktiga användarbeslut utan godkännande.

## 6. STATUSAR

Följande statusar ska användas:

- PLANERAD
- REDO
- PÅGÅR
- VÄNTAR
- BLOCKERAD
- PAUSAD
- GRANSKAS
- GODKÄND
- MISSLYCKAD
- AVBRUTEN

Status ska alltid spegla uppgiftens faktiska tillstånd.

## 7. FLERA SAMTIDIGA PROJEKT

Uppgiftshanteraren ska kunna hålla flera projekt aktiva samtidigt.

Den ska:

- Hålla projektens uppgifter separerade.
- Identifiera gemensamma resurser.
- Upptäcka beroenden mellan projekt.
- Undvika konflikter.
- Prioritera arbete enligt användarens instruktioner.

Information från ett projekt får inte automatiskt användas i ett annat om det inte är relevant och tillåtet.

## 8. PAUS OCH ÅTERUPPTAGNING

Användaren ska kunna pausa en enskild uppgift eller allt aktivt arbete.

När en uppgift återupptas ska Enzo kunna återställa:

- Ursprungligt uppdrag.
- Aktuell status.
- Arbetsplan.
- Avslutade deluppgifter.
- Kvarvarande arbete.
- Tidigare problem.
- Viktiga beslut.

Redan verifierade resultat ska inte behöva göras om i onödan.

## 9. DEADLINES OCH PÅMINNELSER

Systemet ska kunna hantera deadlines och viktiga tidpunkter.

Enzo ska kunna:

- Registrera deadlines.
- Identifiera risk för försening.
- Uppskatta återstående arbete.
- Informera användaren om viktiga förseningar.
- Föreslå ändrad arbetsordning.

Enzo får inte hitta på deadlines som användaren inte har angett eller godkänt.

## 10. FELHANTERING

Om en uppgift blockeras ska Enzo:

1. Registrera problemet.
2. Identifiera orsaken.
3. Bedöma möjliga lösningar.
4. Försöka lösa problemet inom behörigheterna.
5. Uppdatera status.
6. Informera användaren om problemet kvarstår.

## 11. HISTORIK OCH RAPPORTERING

Uppgiftshanteraren ska kunna visa:

- Aktiva uppgifter.
- Avslutade uppgifter.
- Kvarvarande arbete.
- Genomförda deluppgifter.
- Tidigare fel.
- Viktiga beslut.
- Resultat.
- Tidslinje.

Användaren ska enkelt kunna förstå vad Enzo arbetar med och vad som återstår.

## 12. SAMARBETE MED ÖVRIGA SYSTEM

Uppgiftshanteraren ska integreras med:

- AI-hjärnan.
- Agentmotorn.
- Minnessystemet.
- Projektstyrningen.
- Verktygssystemet.
- Kommunikationssystemet.
- Säkerhetssystemet.

## 13. TESTKRAV

Systemet ska testas med:

- Enkla uppgifter.
- Stora uppgifter med många delmoment.
- Flera samtidiga projekt.
- Beroenden mellan uppgifter.
- Ändrade prioriteringar.
- Missade deadlines.
- Paus och återupptagning.
- Avbrutna uppgifter.
- Verktygsfel.
- Blockerade uppgifter.
- Återställning efter systemavbrott.

## 14. IMPLEMENTERINGSSTATUS

Detta dokument beskriver planerad funktionalitet.

Uppgiftshanteraren ska inte betraktas som implementerad innan den finns i systemet och har klarat relevanta tester.

**Grundprincip:** Enzo ska alltid ha kontroll över sitt tilldelade arbete, kunna redovisa sina framsteg och aldrig tappa bort användarens ursprungliga mål.
