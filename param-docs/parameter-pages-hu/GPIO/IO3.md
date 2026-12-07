# Paraméter `IO3`
Alapérték: `input disabled 10 false false`

!!! Warning "Figyelem"
    Ez **haladó paraméter**! Csak akkor módosítsd, ha érted, mit csinál!

A GPIO `IO3` láb beállítása.

!!! Warning "Figyelem"
    Ez a láb alapból a soros kommunikáció RX lába (USB-s naplózás)!

Részei:

- `GPIO 3 state` (állapot): `input`, `input pullup`, `input pulldown` vagy `output`
- `GPIO 3 use interrupt`: megszakítás (interrupt) engedélyezése
- `GPIO 3 PWM duty resolution`: a LEDC PWM felbontása bitben
- `GPIO 3 enable MQTT`: MQTT küldés/fogadás engedélyezése
- `GPIO 3 enable HTTP`: HTTP írás/olvasás engedélyezése
- `GPIO 3 name`: MQTT téma neve (üresen: `GPIO3`). Megengedett karakterek: `a-z, A-Z, 0-9, _, -`.
