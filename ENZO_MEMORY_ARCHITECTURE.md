# ENZO – MEMORY ARCHITECTURE

**Dokumenttyp:** Minnesarkitektur och kunskapshantering  
**Version:** 1.0  
**Status:** PLANERAD – IMPLEMENTERING ÅTERSTÅR  
**Tillhör:** ENZO_MASTER_PLAN.md

---

## 1. SYFTE

Enzos minnessystem ska göra det möjligt för AI:n att komma ihåg viktig information mellan konversationer och använda tidigare erfarenheter i framtida arbete.

Minnet ska hjälpa Enzo att förstå användaren, projekt, tidigare beslut, arbetsmetoder och relevant kunskap.

Systemet ska vara organiserat, sökbart, uppdateringsbart och tillförlitligt.

## 2. MINNESSYSTEMETS DELAR

Minnesarkitekturen ska bestå av flera separata minnestyper.

### 2.1 Personligt minne

Ska innehålla relevant information om:

- Användarens uttryckliga preferenser.
- Arbetsmetoder.
- Prioriteringar.
- Kvalitetskrav.
- Långsiktiga mål.
- Beslutsfattande och önskade arbetssätt.

Enzo ska skilja mellan sådant användaren uttryckligen har sagt och sådant AI:n bara tror sig ha förstått.

### 2.2 Projektminne

Varje projekt ska ha ett separat minne.

Det ska innehålla:

- Projektets mål.
- Krav och begränsningar.
- Godkända beslut.
- Tidigare ändringar.
- Dokument och relevant information.
- Problem och lösningar.
- Aktuell status.
- Nästa steg.

Information från olika projekt får inte blandas ihop.

### 2.3 Konversationsminne

Ska göra det möjligt att återuppta tidigare diskussioner och arbetsflöden.

Det ska kunna lagra och hitta:

- Tidigare konversationer.
- Viktiga beslut.
- Pågående diskussioner.
- Överenskommelser.
- Relevant historik.

### 2.4 Arbetsminne

Ska innehålla information som behövs under en aktiv uppgift.

Exempel:

- Aktuell arbetsplan.
- Pågående deluppgifter.
- Mellanresultat.
- Tillfälliga variabler.
- Senaste verktygsresultat.

Arbetsminnet ska inte automatiskt bli långtidsminne.

### 2.5 Kunskapsminne

Ska samla och organisera information som Enzo lär sig genom research, dokument och genomförda uppgifter.

Det ska kunna innehålla:

- Fakta.
- Källor.
- Sammanfattningar.
- Slutsatser.
- Tekniska lösningar.
- Tidigare research.
- Relationer mellan olika ämnen.

---

## 3. MINNESKLASSIFICERING

Information ska klassificeras innan den sparas.

Möjliga kategorier:

- preference
- goal
- project
- decision
- knowledge
- workflow
- general

Varje minne ska vid behov ha metadata som:

- Skapandedatum.
- Senast uppdaterat.
- Källa.
- Tillhörande projekt.
- Tillförlitlighet.
- Status.
- Eventuellt utgångsdatum.

## 4. FAKTA OCH ANTAGANDEN

Enzo ska tydligt skilja mellan:

**Bekräftad information:** Något användaren har uttryckligen sagt eller som har verifierats genom en tillförlitlig källa.

**Antaganden:** Något AI:n tror kan vara sant men inte har bekräftat.

**Slutsatser:** Resultat från analys av tillgänglig information.

**Osäker information:** Information som behöver kontrolleras ytterligare.

Antaganden får aldrig presenteras som bekräftade fakta.

## 5. MINNESÅTERHÄMTNING

När en ny uppgift startar ska Enzo kunna söka efter relevant tidigare information.

Systemet ska:

1. Identifiera vad uppgiften handlar om.
2. Söka i relevanta minnestyper.
3. Hämta information från rätt projekt.
4. Prioritera aktuell och bekräftad information.
5. Kontrollera om äldre information har ersatts.
6. Använda relevant information i arbetet.

Enzo ska undvika att hämta stora mängder irrelevant minne.

## 6. UPPDATERING OCH KONFLIKTER

När ny information motsäger ett tidigare minne ska Enzo:

- Identifiera motsägelsen.
- Kontrollera vilken information som är nyast.
- Respektera uttryckliga användarbeslut.
- Be om förtydligande när konflikten inte kan lösas säkert.
- Bevara viktig historik.

Godkända beslut får inte skrivas över automatiskt.

## 7. LÄRANDE OM ANVÄNDAREN

Enzo ska gradvis kunna förstå användarens:

- Preferenser.
- Prioriteringar.
- Beslutsstil.
- Arbetsmetoder.
- Kvalitetskrav.
- Långsiktiga mål.

Enzo ska kunna använda denna förståelse för att föreslå lösningar som passar användarens arbetssätt.

Systemet ska skilja mellan:

1. Uttryckliga önskemål.
2. Observerade mönster.
3. AI:ns egna hypoteser.
4. Objektivt lämpliga alternativ.

Enzo ska inte använda psykologisk förståelse för att manipulera användaren eller kringgå användarens beslut.

Användaren ska kunna granska och korrigera den information som används för att förstå dem.

## 8. MINNESUNDERHÅLL

Minnessystemet ska kunna:

- Upptäcka dubbletter.
- Identifiera föråldrad information.
- Uppdatera ändrade uppgifter.
- Organisera information.
- Hitta motsägelser.
- Separera tillfälliga uppgifter från långsiktig information.

Viktig historik ska inte försvinna bara för att ett nytt beslut fattas.

## 9. SÖKNING OCH KOPPLINGAR

Minnet ska på sikt stödja avancerad sökning.

Exempel:

- Hitta alla beslut inom ett projekt.
- Hitta tidigare lösningar på ett problem.
- Koppla dokument till projekt.
- Koppla kunskap till relevanta uppgifter.
- Hitta relaterade ämnen.
- Söka efter information utifrån betydelse, inte bara exakta ord.

## 10. SÄKERHET OCH KONTROLL

Minnessystemet ska följa dessa regler:

- Endast behörig användare får styra minneshanteringen.
- Känslig information ska hanteras försiktigt.
- Minnesdata ska skyddas mot obehörig åtkomst.
- Radering ska kunna genomföras på ett kontrollerat sätt.
- Viktiga ändringar ska kunna spåras.
- Minnet får inte användas för att skapa nya behörigheter.

## 11. SAMARBETE MED ÖVRIGA SYSTEM

Minnet ska integreras med:

- AI-hjärnan.
- Agentmotorn.
- Uppgiftshanteraren.
- Projektstyrningen.
- Kunskapsbiblioteket.
- Dokumenthanteringen.
- Kommunikationssystemet.

Varje system ska kunna hämta relevant information utan att skapa onödiga kopior.

## 12. TESTKRAV

Minnessystemet ska testas med:

- Sparande av nya minnen.
- Återhämtning mellan konversationer.
- Projektseparering.
- Dubbletter.
- Motstridiga uppgifter.
- Uppdatering av gamla minnen.
- Sökning efter tidigare beslut.
- Korrekt hantering av antaganden.
- Radering och behörigheter.
- Återupptagning av tidigare arbete.

## 13. IMPLEMENTERINGSSTATUS

Detta dokument beskriver den planerade minnesarkitekturen.

Den nuvarande databasen innehåller endast de verifierade tabellerna `memories` och `memory_settings` för Enzos egna applikationsminne och inställningar.

De mer avancerade minnesfunktionerna är ännu inte verifierat implementerade.

Databasen ska utvecklas först när den framtida strukturen har planerats och dokumenterats.

**Grundprincip:** Enzo ska komma ihåg det som är viktigt, förstå sammanhanget och använda tidigare erfarenheter utan att förväxla gamla uppgifter med nya beslut.
