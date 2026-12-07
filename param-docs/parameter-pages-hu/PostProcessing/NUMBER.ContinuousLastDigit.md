# Paraméter `ContinuousLastDigit`
Alapérték: `false`

Akkor kapcsold be, ha az utolsó számjegy (közvetlenül a mutatók előtti) nem ugrik, hanem folyamatosan forog az első mutatóval együtt:
amikor a mutató 5-ön áll, a számjegy félúton van a következő felé, és már a következőt mutatja, mielőtt a mutató elérné a 0-t.

Ilyen számjegynél a normál átfordulási logika egy egységgel nagyobb értéket ad, amíg a mutató kb. 9,5 és 0 között van
(ezt jellemzően `Rate too high` hibával elveti a rendszer). Ezzel az opcióval a számjegy értéke `számjegy - mutató / 10` kerekítve,
ami nem igényel hangolást. Bekapcsolva az [`AnalogToDigitTransitionStart`](NUMBER.AnalogToDigitTransitionStart) nincs használva.

!!! Warning "Figyelem"
    Csak valóban folyamatosan forgó számjegynél kapcsold be. Ugró számjegynél (akkor is, ha korán vagy későn ugrik) hibás eredményt ad.

Csak számjegyek és mutatók együttes használatakor, tizedes kimenetű számjegymodellel (pl. `dig-cont`) működik.

!!! Note "Megjegyzés"
    Ha a konfigurációs fájlt kézzel szerkeszted, a paraméter elé a számsor nevét és egy pontot kell írni (pl. `main.ContinuousLastDigit`), mert ez számsoronként külön állítható (a számsor a ROI-oldalakon megadott név).
