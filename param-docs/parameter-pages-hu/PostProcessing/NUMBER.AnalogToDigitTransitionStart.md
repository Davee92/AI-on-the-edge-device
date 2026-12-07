# Paraméter `AnalogToDigitTransitionStart`
Alapérték: `9.2`

Akkor hasznos, ha az egyes területeket jól ismeri fel a rendszer, a végeredmény mégis hibás (jellemzően az utolsó számjegy ±1-gyel téved).
Figyeld meg, hogy az utolsó számjegy a mutató melyik állásánál kezd átfordulni, és ezt az értéket add meg itt.
Csak számjegyek és mutatók együttes használatakor számít.
Részletek [itt](../Watermeter-specific-analog---digit-transition) (angol).

Tartomány: `6.0` .. `9.9`.

!!! Note "Megjegyzés"
    Ha a konfigurációs fájlt kézzel szerkeszted, a paraméter elé a számsor nevét és egy pontot kell írni (pl. `main.AnalogToDigitTransitionStart`), mert ez számsoronként külön állítható (a számsor a ROI-oldalakon megadott név).
