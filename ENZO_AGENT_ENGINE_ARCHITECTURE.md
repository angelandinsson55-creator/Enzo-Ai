# ENZO – AGENT ENGINE ARCHITECTURE

**Dokumenttyp:** Agentmotor och autonom arbetsarkitektur  
**Version:** 1.0  
**Status:** PLANERAD – IMPLEMENTERING ÅTERSTÅR  
**Tillhör:** ENZO_MASTER_PLAN.md

---

## 1. SYFTE

Agentmotorn ska göra det möjligt för Enzo att genomföra större uppgifter självständigt genom att planera, utföra, kontrollera och följa upp flera arbetssteg.

AI-hjärnan ansvarar för förståelse och resonemang. Agentmotorn ansvarar för att omvandla dessa beslut till faktisk handling.

## 2. GRUNDPRINCIPER

- Användaren bestämmer vilka uppgifter Enzo ska utföra.
- Enzo får själv planera hur uppgiften genomförs.
- Alla åtgärder måste följa användarens behörigheter.
- Känsliga åtgärder kräver separat godkännande.
- Arbete ska kunna pausas och återupptas.
- Fel ska hanteras öppet.
- Resultat ska kontrolleras innan de rapporteras som färdiga.

## 3. AGENTMOTORENS HUVUDDELAR

### 3.1 Uppgiftsmottagare

Tar emot uppdrag från användaren och identifierar:

- Uppgiftens mål.
- Krav och begränsningar.
- Prioritet.
- Eventuell deadline.
- Nödvändiga behörigheter.
- Förväntat slutresultat.

### 3.2 Uppgiftsplanerare

Delar upp större uppgifter i mindre deluppgifter.

Varje deluppgift ska kunna innehålla:

- Beskrivning.
- Ansvarig agent eller process.
- Prioritet.
- Beroenden.
- Status.
- Förväntat resultat.
- Kontrollkrav.

### 3.3 Arbetsutförare

Utför planerade deluppgifter med hjälp av AI-hjärnan och tillgängliga verktyg.

Den ska kunna:

- Söka information.
- Analysera material.
- Skapa och redigera filer.
- Skriva och kontrollera kod.
- Hantera projekt.
- Genomföra godkända automatiseringar.

### 3.4 Kontrollansvarig

Granskar resultat från arbetsutföraren.

Kontrollen ska jämföra resultatet med uppgiftens ursprungliga krav och upptäcka fel, saknade delar och avvikelser.

### 3.5 Samordnare

Håller ihop hela uppgiften och ser till att deluppgifterna genomförs i rätt ordning.

---

## 4. ARBETSPROCESS

En normal agentuppgift ska följa denna process:

1. Ta emot uppdrag.
2. Förstå och analysera målet.
3. Kontrollera behörigheter.
4. Skapa arbetsplan.
5. Dela upp arbetet i deluppgifter.
6. Identifiera beroenden.
7. Utföra möjliga deluppgifter.
8. Kontrollera varje viktigt resultat.
9. Hantera problem och omplanering.
10. Sammanställa slutresultatet.
11. Rapportera till användaren.

## 5. FLERA SAMTIDIGA UPPGIFTER

Agentmotorn ska stödja flera aktiva uppgifter samtidigt.

Den ska kunna:

- Hålla uppgifter separerade.
- Bevara respektive projekts sammanhang.
- Prioritera mellan uppgifter.
- Identifiera gemensamma beroenden.
- Köra oberoende deluppgifter parallellt när det är lämpligt.
- Undvika konflikter när flera processer behöver ändra samma resurs.

Parallellt arbete får inte orsaka att information blandas mellan olika projekt.

## 6. UPPGIFTSSTATUS

Varje uppgift ska ha en tydlig status.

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

Status ska uppdateras när uppgiftens tillstånd förändras.

## 7. FEL OCH ÅTERHÄMTNING

När ett arbetssteg misslyckas ska agentmotorn:

1. Registrera felet.
2. Undersöka orsaken.
3. Bedöma om arbetet kan fortsätta säkert.
4. Försöka en alternativ metod inom uppdragets ramar.
5. Kontrollera resultatet.
6. Informera användaren om problemet kvarstår.

Agentmotorn ska ha begränsningar för antal försök så att den inte fastnar i oändliga upprepningar.

## 8. PAUS OCH ÅTERUPPTAGNING

Användaren ska kunna pausa en uppgift när som helst.

När arbetet återupptas ska Enzo kunna hämta:

- Ursprungligt uppdrag.
- Aktuell plan.
- Avslutade deluppgifter.
- Pågående deluppgifter.
- Kvarvarande arbete.
- Tidigare fel.
- Nödvändiga beslut och godkännanden.

Enzo ska inte upprepa redan slutfört arbete i onödan.

## 9. AGENTSAMARBETE

Arkitekturen ska på sikt kunna stödja flera specialiserade agenter.

Exempel på möjliga roller:

- Research-agent.
- Kodningsagent.
- Analysagent.
- Dokumentagent.
- Projektledaragent.
- Kontrollagent.

Specialiserade agenter ska arbeta under samma grundregler och behörighetssystem.

De får inte själva skapa nya behörigheter eller ändra användarens beslut.

## 10. EXTERNA ÅTGÄRDER

Agentmotorn får inte automatiskt genomföra känsliga externa handlingar.

Exempel som kräver separat godkännande:

- Skicka e-post.
- Publicera webbplatser.
- Kontakta företag eller personer.
- Radera viktiga filer.
- Ändra säkerhetsinställningar.
- Genomföra andra åtgärder med betydande konsekvenser.

Godkännandet ska avse den konkreta åtgärden.

## 11. HISTORIK OCH SPÅRBARHET

Agentmotorn ska registrera:

- Ursprungligt uppdrag.
- Arbetsplan.
- Genomförda steg.
- Verktygsanvändning.
- Viktiga beslut.
- Godkännanden.
- Fel och återförsök.
- Slutresultat.

Det ska gå att förstå vad Enzo har gjort och varför.

## 12. KOMMUNIKATION

Enzo ska kunna rapportera:

- När ett viktigt arbete har startat.
- När användarens beslut behövs.
- När arbetet är blockerat.
- När ett större delmål är klart.
- När uppgiften är färdig.

Kommunikationen ska vara relevant och inte skapa onödiga meddelanden.

## 13. TESTKRAV

Agentmotorn ska testas med:

- Enkla uppgifter.
- Stora uppgifter med många delmoment.
- Flera samtidiga projekt.
- Beroenden mellan deluppgifter.
- Verktygsfel.
- Avbrutna processer.
- Paus och återupptagning.
- Motstridiga instruktioner.
- Saknade behörigheter.
- Känsliga externa handlingar.
- Misslyckade återförsök.

## 14. IMPLEMENTERINGSSTATUS

Detta dokument beskriver planerad funktionalitet.

Det är inte ett bevis på att agentmotorn redan är implementerad.

Varje funktion ska utvecklas, testas och godkännas separat.

**Grundprincip:** Agentmotorn ska göra Enzo kapabel att genomföra komplexa uppdrag, men aldrig ge den rätt att bestämma vilka uppdrag den själv ska utföra.
