# Paraméter `IO4`
Alapérték: `built-in-led disabled 10 false false`

!!! Warning "Figyelem"
    Ez **haladó paraméter**! Csak akkor módosítsd, ha érted, mit csinál!

A GPIO `IO4` láb beállítása.

!!! Warning "Figyelem"
    Ez a láb csak korlátozásokkal használható!
    Alapból a beépített vaku (LED) vezérlésére szolgál.

Részei:

- `GPIO 4 state` (állapot): `built-in-led`, `input`, `input pullup`, `input pulldown` vagy `output`
- `GPIO 4 use interrupt`: megszakítás (interrupt) engedélyezése
- `GPIO 4 PWM duty resolution`: a LEDC PWM felbontása bitben
- `GPIO 4 enable MQTT`: MQTT küldés/fogadás engedélyezése
- `GPIO 4 enable HTTP`: HTTP írás/olvasás engedélyezése
- `GPIO 4 name`: MQTT téma neve (üresen: `GPIO4`). Megengedett karakterek: `a-z, A-Z, 0-9, _, -`.
