# Paraméter `Interval`
Alapérték: `5`

Mértékegység: perc

Milyen időközönként fusson a leolvasási kör.
Induláskor azonnal lefut, utána a megadott időközönként.
Ha egy kör tovább tart ennél, a következő kör az aktuális befejezéséig vár.

Ha a kört MQTT-üzenet vagy REST API-hívás indítja, az időzítés újraindul.

!!! Note "Megjegyzés"
    Ha a leolvasást ki szeretnéd kapcsolni, adj meg elég nagy időközt (pl. 1440 = 24 óra).
