# Paraméter `IO0`
Alapérték: `input disabled 10 false false`

!!! Warning "Figyelem"
    Ez **haladó paraméter**! Csak akkor módosítsd, ha érted, mit csinál!

A GPIO `IO0` láb beállítása.

!!! Warning "Figyelem"
    Ez a láb csak korlátozásokkal használható!
    Kamera használatakor ki kell kapcsolni.
    Emellett ezzel lehet bootloader módba lépni, ezért újraindítás után MAGAS szinten kell lennie!

Részei:

- `GPIO 0 state` (állapot): `input`, `input pullup`, `input pulldown` vagy `output`
- `GPIO 0 use interrupt`: megszakítás (interrupt) engedélyezése
- `GPIO 0 PWM duty resolution`: a LEDC PWM felbontása bitben
- `GPIO 0 enable MQTT`: MQTT küldés/fogadás engedélyezése
- `GPIO 0 enable HTTP`: HTTP írás/olvasás engedélyezése
- `GPIO 0 name`: MQTT téma neve (üresen: `GPIO0`). Megengedett karakterek: `a-z, A-Z, 0-9, _, -`.
