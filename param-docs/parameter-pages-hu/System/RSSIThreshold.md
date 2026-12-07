# Paraméter `RSSIThreshold`
Alapérték: `0`

Lehetséges értékek: `-100` .. `0` (`0` = kikapcsolva).

!!! Warning "Figyelem"
    Ez **haladó paraméter**! Csak akkor módosítsd, ha érted, mit csinál!

Egyszerűsített roaming: ha az aktuális jelerősség (RSSI) ennél gyengébb (negatívabb), az eszköz minden WiFi-csatornán megkeresi a beállított hálózatot.
Ha talál olyan hozzáférési pontot, amelynek jele legalább 5 dBm-mel erősebb a jelenleginél, átcsatlakozik rá.

!!! Note "Megjegyzés"
    Az ellenőrzés csak a kör végén fut, hogy ne zavarja a feldolgozást.

!!! Note "Megjegyzés"
    A következő induláskor automatikusan bekerül az SD-kártya `/wlan.ini` fájljába.
