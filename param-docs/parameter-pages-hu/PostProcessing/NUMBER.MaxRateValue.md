# Paraméter `MaxRateValue`
Alapérték: `0,05`

Két leolvasás között megengedett legnagyobb változás; ha nagyobb, a leolvasást elveti. A `<NUMBER>.MaxRateType` beállítástól függően ez vagy a két mérés különbsége (`AbsoluteChange`, az eltelt időtől függetlenül), vagy az időközre vetített változás (`RateChange` = változás percenként).

Ha a negatív változás tiltva van és nincs maximális változás beállítva, egyetlen tévesen magas leolvasás után addig nem lesz érvényes mérés, amíg a mérő el nem éri azt a téves értéket. Pl. ha a mérő `600,00`-n áll, és tévesen `610,00`-t olvas, minden mérést elvet, amíg a mérő el nem éri a `610,00`-t. `0,05`-ös MaxRateValue mellett minden `0,05`-nél nagyobb változást elvet, így a `610,00`-t is. Ez a helyes, de `0,05`-nél nagyobb változásokra is vonatkozik!

!!! Note "hu-mod"
    A számjegy-javítás (amikor egy felső számjegyet a modell félrenéz, pl. 6 helyett 5-öt lát, miközben a mögötte lévő számjegyek nem fordultak át) csak akkor működik, ha ez a paraméter be van állítva, mert felső korlát nélkül bármelyik nagyobb jelölt elfogadhatónak tűnne.

!!! Tip "Tipp"
    Ha az eszköz sokáig nem tudott érvényes értéket olvasni, az előző érték „beragadhat”. Ilyenkor az Előző érték oldalon állítsd be kézzel a valós állást.

!!! Note "Megjegyzés"
    Ha a konfigurációs fájlt kézzel szerkeszted, a paraméter elé a számsor nevét és egy pontot kell írni (pl. `main.MaxRateValue`), mert ez számsoronként külön állítható (a számsor a ROI-oldalakon megadott név).
