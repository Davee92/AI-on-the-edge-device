# Paraméter `IO1`
Alapérték: `input disabled 10 false false`

!!! Warning "Figyelem"
    Ez **haladó paraméter**! Csak akkor módosítsd, ha érted, mit csinál!

A GPIO `IO1` láb beállítása.

!!! Warning "Figyelem"
    Ez a láb alapból a soros kommunikáció TX lába (USB-s naplózás)!

Részei:

- `GPIO 1 state` (állapot): `input`, `input pullup`, `input pulldown` vagy `output`
- `GPIO 1 use interrupt`: megszakítás (interrupt) engedélyezése
- `GPIO 1 PWM duty resolution`: a LEDC PWM felbontása bitben
- `GPIO 1 enable MQTT`: MQTT küldés/fogadás engedélyezése
- `GPIO 1 enable HTTP`: HTTP írás/olvasás engedélyezése
- `GPIO 1 name`: MQTT téma neve (üresen: `GPIO1`). Megengedett karakterek: `a-z, A-Z, 0-9, _, -`.
