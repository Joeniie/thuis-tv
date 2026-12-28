<p align="center"><img src="docs/icon.png" width="128" alt="Thuis TV"></p>

# Thuis TV

Een ambient TV-dashboard voor Home Assistant: een Hollandse polder die meekleurt met de zon, tien scènes die in elkaar overvloeien, een grote klok en een lichtkrant met wat er thuis speelt. Gemaakt om op een Nest Hub, Chromecast of Google TV te casten.

**Scènes:** overzicht met NOS-koppen, weer, afval & beveiliging · wie is er thuis · comfort (pelletkachel/airco, warmteprijs) · weer (KNMI, 7 dagen) · buienradar · thuisbatterij · stroom & kosten · prijzen vandaag & morgen (Nord Pool) · zon & verbruik per uur · zon · huishouden (afval, robotstofzuiger, gas, water).

## Thuis Bediening

Een tweede dashboard in dezelfde stijl om je huis te bedienen, gemaakt voor iPad en Nest Hub. Bovenaan staan vijf tabbladen:

- **Overzicht:** begroeting, weer, *Wie is er thuis* (een verlicht huisje met wie thuis is, en wie weg is op het pad met zone en sinds wanneer, met KNMI-waarschuwingen (bij code geel, oranje of rood een duidelijk blok met wat er aan de hand is en hoe lang, en een gekleurde rand; bij oranje en rood springt de TV naar deze scène) en de energie eromheen: zon van het dak, stroom van of naar het net, de thuisbatterij en het verbruik nu; uit te zetten in Instellingen → Bediening, op de TV via de scènelijst). Het huisje gaat mee met het seizoen en de feestdagen: kerstlichtjes en sneeuw, vuurwerk met oud en nieuw, vlaggetjes op Koningsdag, eieren met Pasen, pompoenen met Halloween, oliebollen en vuurwerk met oud en nieuw, een kerstboom, en tulpen, zonnebloemen of vallende bladeren. Voorvertonen (eventueel met `&hour=21`): `?house=kerst|oudnieuw|koningsdag|pasen|halloween|winter|lente|zomer|herfst`, snelle acties, NOS-koppen en statustegels. Tik op een tegel om naar het bijbehorende tabblad te gaan.
- **Licht:** je lampen per ruimte, met de scènes van die ruimte. Tik om aan of uit te zetten, veeg over een lamp om te dimmen. Onder *Ruimtes op Licht* bepaal je zelf welke ruimtes en lampen erop staan, met één regel per ruimte, bijvoorbeeld `Keuken: light.keuken`. Wil je de andere HA-ruimtes er automatisch bij, zet dan *Overige ruimtes automatisch toevoegen* aan. Tik op de klok rechtsboven om naar de instellingen te gaan.
- **Klimaat:** gewenste temperatuur, pelletkachel, airco, radiatoren en je schakelaars voor de verwarming.
- **Energie:** live stromen, de modus van de thuisbatterij, de stroomprijs van vandaag en morgen, en de dagtotalen.
- **Beveiliging:** voordeur (ontgrendelen vraagt een tweede tik), alarm, camera's, screens, robotstofzuiger, deuren en ramen.

Op een telefoon (staand) past het dashboard zich vanzelf aan: alles in één kolom, met de tabbladen als balk onderin. Je gebruikt dus overal dezelfde link.

Welke snelle acties, schakelaars, camera's en screens erop staan, kies je onder **Configureren → Bedieningsdashboard**.

## Installatie (HACS)

1. HACS → ⋮ → **Aangepaste repositories** → `https://github.com/Joeniie/thuis-tv`, type **Integratie**.
2. Installeer **Thuis TV** en herstart Home Assistant.
3. Instellingen → Apparaten & diensten → **Integratie toevoegen** → *Thuis TV*.

Daarna staan **Thuis TV** en **Thuis Bediening** in de zijbalk. Dat dashboard wordt door de integratie zelf aangemaakt, en de kaart wordt automatisch als resource toegevoegd. Je hebt geen token nodig.

## Instellen

Via **Configureren** op de integratie kies je per sectie de entities: algemeen, casten, beveiliging, klimaat, weer, thuisbatterij, energie en zon & huishouden. Laat je een veld leeg, dan verdwijnt dat onderdeel. Scènes zet je aan of uit onder *Algemeen*.

## Casten

```yaml
action: thuis_tv.cast
data:
  entity_id: media_player.hub_huiskamer   # optioneel als je een apparaat in de opties kiest
```

- Met **Opnieuw casten** aan, cast de integratie het dashboard opnieuw als de speler terugvalt naar uit, stand-by of fotolijst. Speelt er iets anders (muziek, YouTube), dan blijft hij eraf.
- Met **Alleen actief als deze entity aan is** (bijvoorbeeld `schedule.schema_woonkamer`) houdt hij het beeld alleen vast binnen dat schema. Gaat het schema uit, dan zet hij de speler uit.
- `thuis_tv.stop` zet de speler uit en pauzeert het opnieuw casten tot de volgende `thuis_tv.cast`.

Casten vereist dat Home Assistant via **HTTPS** bereikbaar is (Nabu Casa, Cloudflare-tunnel of eigen domein).

## Overzicht dat meedenkt met de tijd

- **Ochtend (06:00–10:00):** weer, *Vandaag* (afval en goedkoopste stroom) en drie nieuwskoppen bovenaan.
- **Overdag:** de gewone indeling.
- **Avond (vanaf 17:00):** licht met je scènes en muziek met je radiozenders bovenaan, vanaf 21:00 met de knop Welterusten daarboven.

Uitzetten of een ander uur kiezen kan onder **Instellingen → Bediening**.

## Goedkoopste moment voor apparaten

Bovenaan het tabblad **Energie** zie je per apparaat wanneer aanzetten het goedkoopst is. Heeft het startuitstel, dan staat erbij hoeveel uur je instelt. Met **Herinner me** krijg je een kwartier van tevoren een bericht, of om 21:00 als het moment later op de avond of in de nacht valt. Het gaat naar de telefoons die ook de aandachtsmeldingen krijgen. Komt er daarna een goedkoper moment, dan staat er een uitroepteken bij en kun je de herinnering met één tik verzetten.

Apparaten stel je in onder **Instellingen → Bediening**, één per regel, bijvoorbeeld `Droger: 2.5 uur, 2 kWh, klaar voor 23:00`. Een apparaat met *klaar voor* krijgt alleen tijden vanaf 07:00. Thuis TV zet de apparaten niet zelf aan. De bedragen zijn een schatting en houden geen rekening met een thuisbatterij of zonnepanelen.

## Maandoverzicht

De eerste drie dagen van de maand staat op het Overzicht wat de vorige maand kostte; tik erop voor de hele pagina. De rest van de maand open je hem op het tabblad **Energie**. Je ziet kosten van stroom, gas en water, kosten per dag, stroom van net en dak, de opbrengst van de batterij en waarmee er verwarmd is.

Bij elke post staan het bedrag en de hoeveelheid (kWh, m³). Tik op een dag voor de details van die dag. Elke regel wordt vergeleken met dezelfde maand vorig jaar, of met de vorige maand; bovenaan wissel je. Is vorig jaar niet bewaard, dan begint hij met de vorige maand. Een lopende maand wordt vergeleken met dezelfde dagen van toen.

De cijfers komen uit de langetermijnstatistieken van Home Assistant, met de kostensensoren van het Energie-dashboard. Ze zijn verbruik maal prijs: vaste kosten, belastingteruggave en pellets tellen niet mee. Pelletzakken telt Thuis TV zelf, vanaf versie 0.13.0, en rekent met een vaste prijs per zak (standaard € 6,50). De airco wordt vanaf versie 0.13.3 gerekend met de stroomprijs op het moment van verbruik; voor wat daarvoor is verbruikt, geldt de gemiddelde stroomprijs van die maand. Sensoren kies je onder **Instellingen → Energie**.

## Het huisje

Het huisje bij *Wie is er thuis* (en op de TV) laat zien wat er in huis gebeurt:

- **Ramen:** een raam per kamer gloeit als er licht brandt, helderder bij een fellere lamp en in de kleur van een gekleurde lamp. Wie thuis is, staat voor het grote raam.
- **Voordeur:** het lampje bij de klink is groen op slot, oranje van het slot.
- **Rook** uit de schoorsteen als de pelletkachel brandt; de ventilator van de **buitenunit** draait als de airco aan is.
- **Kliko** buiten vanaf 16:00 op de dag voor het ophalen, met de soort erbij.

De kamers stel je in onder **Instellingen → Bediening → Ramen in het huisje** (maximaal 3 boven en 4 beneden), bijvoorbeeld `Keuken: light.keuken`. Laat je beide leeg, dan krijg je het huisje zonder kamers.

## Welterusten

Vanaf 21:00 staat bovenaan het Overzicht de knop **Welterusten**. Eén tik zet alle lampen en de muziek uit, doet de voordeur op slot en zet het alarm op nacht. Daarna zie je per onderdeel of het echt gelukt is.

- Staat er nog een deur of raam open, dan wacht het alarm tot alles 10 seconden dicht is (maximaal een uur, daarna krijg je een melding). Met **Toch alarm aan** wacht je niet.
- **Lampen weer aan** zet de lampen terug zoals ze stonden.
- Een deursensor die niets doorgeeft, wordt gemeld als *onbekend* en niet als dicht.

Instellen onder **Instellingen → Bediening**: aan/uit, vanaf welk uur, en welke lampen aan mogen blijven. Zelf starten (automatisering, spraak) kan met de actie `thuis_tv.goodnight`.

## Nieuws

Het overzicht toont de laatste koppen uit een RSS-feed, standaard NOS Nieuws Algemeen. Tik in Thuis Bediening op een kop (ook in de lichtbalk) om het artikel te lezen: de tekst en foto die de uitgever in de feed meestuurt, ongewijzigd, met een knop naar het origineel. Gebruik dit alleen privé: de NOS staat haar feeds toe voor particulier, niet-commercieel gebruik met bronvermelding. Een andere feed of geen nieuws stel je in onder **Nieuws**.

## Weer en feestdagen op de achtergrond

De polder volgt de zon (dag, schemering, nacht met sterren) en de bewolking. Daarnaast toont de achtergrond:

- **Weer:** regen, harde regen, sneeuw (met een sneeuwdek op het land), mist en onweer met flitsen, op basis van je weer-entity.
- **Kerst (20–26 dec):** een verlichte kerstmolen, een kerstboom met twinkelende lichtjes, wat sneeuw en een aftelling in de lichtkrant.
- **Oud & Nieuw (31 dec vanaf 17:00 tot 1 jan 03:00):** vuurwerk, rond middernacht veel meer, plus een aftelling.
- **Koningsdag:** vlaggetjes.

Vooraf bekijken kan door `?fx=` achter de URL te zetten, bijvoorbeeld `?fx=oudnieuw`. Mogelijke waarden: `rain`, `pouring`, `snow`, `fog`, `storm`, `kerst`, `oudnieuw` en `koningsdag`, ook gecombineerd met komma's.

## Media

Het tabblad **Media** speelt radio via [Music Assistant](https://www.music-assistant.io/): favoriete zenders, wat er nu te horen is, volume en wat er laatst gespeeld is. Speelt er iets, dan staat er ook een klein balkje op het Overzicht.

Instellen onder **Instellingen → Media**: de zenders (één per regel, maximaal 6), de speakers uit Music Assistant (de eerste is de standaard) en of recent afgespeeld getoond wordt. Zenders worden op naam opgezocht in Music Assistant, en anders in de openbare lijst van radio-browser.info. Wordt een zender niet of verkeerd gevonden, zet er dan zelf een link achter:

```
Sky Radio
Radio Eska: https://voorbeeld.pl/eska.mp3
```

**Soundbar:** kies je onder **Instellingen → Media** ook de speler van de soundbar zelf (bijvoorbeeld uit *Samsung Soundbar Local*), dan lopen volume, bron en aan/uit daarlangs. Welke bronnen er staan en hoe ze heten, stel je in met één regel per bron, zoals `E_ARC: TV`.

## Aandacht-meldingen

Wat op het Overzicht onder **Aandacht** staat, kan ook als melding komen: voordeur niet op slot, deuren of ramen open, een deursensor die niets doorgeeft (na een uur), lampen of verwarming aan terwijl niemand thuis is, thuisbatterij of camera niet bereikbaar, en direct bij alarm of een storing van de pelletkachel. Een punt wordt pas gemeld als het een tijdje speelt (standaard 10 minuten, batterij/camera 30 minuten) en één keer; is het opgelost, dan verdwijnt de melding vanzelf van je telefoon. Waar het kan staat er een knop in de melding (**Op slot doen**, **Alles uit**, **Uitzetten**). Tik op de melding om naar Aandacht te gaan.

Instellen onder **Instellingen → Beveiliging**: aan/uit, naar wie en hoe lang eerst wachten.

**Pellets bijna op:** met de integratie *Smart house heating Nordic Fire* waarschuwt Thuis TV als de geschatte voorraad laag is: bij het aantal zakken dat je in die integratie instelt, of als er nog maar 3 dagen over zijn (aan te passen onder **Instellingen → Klimaat**). De voorraad vul je in op het tabblad Klimaat, bij de pelletkachel. De melding komt alleen overdag.

## KNMI-meldingen

Bij een nieuwe KNMI-waarschuwing (code geel, oranje of rood) stuurt Thuis TV een melding met de code, waar het om gaat, de uitleg en hoe lang het geldt; bij oranje en rood als *tijdgevoelige* melding. Wordt de code hoger of lager, dan komt er een nieuwe melding; is het weer groen, dan ook. Dezelfde waarschuwing wordt niet herhaald, ook niet na een herstart. Tik op de melding om Thuis Bediening te openen.

Instellen onder **Instellingen → Weer**: aan/uit, naar wie (`notify.`-diensten, meerdere mogelijk) en welke KNMI-entiteiten gebruikt worden (weercode, waarschuwing, weersverwachting). Heb je al een eigen KNMI-automatisering, zet die dan uit om dubbele meldingen te voorkomen.

**Testen:** druk op de knop `button.knmi_testmelding` (stuurt een voorbeeld van code oranje), of gebruik de actie `thuis_tv.knmi_test` en kies een code (groen, geel, oranje, rood). Een testmelding gaat altijd naar de ingestelde ontvangers, ook als de meldingen uit staan.

## RTSP-camera's

Camera's die alleen een RTSP-link hebben, voeg je toe onder **Instellingen → Bediening → RTSP-camera's**, één per regel:

```
Ivy: rtsp://gebruiker:wachtwoord@192.168.1.20:554/stream1
Liam: rtsp://gebruiker:wachtwoord@192.168.1.21:554/stream1
```

Thuis TV maakt daar gewone camera-entiteiten van (`camera.ivy`, `camera.liam`), met stilstaande beelden via ffmpeg en live beeld via de stream-integratie. Ze verschijnen vanzelf op het tabblad Beveiliging en zijn ook elders in Home Assistant te gebruiken. De links (met wachtwoord) blijven in Home Assistant en gaan niet naar de browser.

## Kopregel verbergen

Beide dashboards verbergen zelf de kopregel van HA. Je hebt daar geen plugin voor nodig, en als je Kiosk Mode hebt, werkt dat ook. Het dashboard ligt dan als volledig scherm over HA heen. Tik op het huisje linksboven voor een menu met je dashboards en Instellingen. Wil je de kopregel even terug, zet dan `?disable_km` achter de URL. Je kunt dit uitzetten onder *Algemeen*.

## Bediening

←/→ (afstandsbediening of toetsenbord) wisselt van scène, OK/spatie pauzeert. Klik links of rechts op het beeld voor de vorige of volgende scène.

## Kaart los gebruiken

De kaart werkt ook in je eigen dashboards: `type: custom:thuis-tv-card`. Met `demo: true` toont hij voorbeelddata. Met `options:` kun je per kaart instellingen overschrijven, bijvoorbeeld `options: {scene_seconds: 30}`.

## Ontwikkelen

De kaarten worden gebouwd uit `src/` met `python3 tools/build.py`. Bewerk `frontend/thuis-tv.js` dus niet met de hand.
