# Paraméter `ValidateServerCert`

Alapérték: `true`

!!! Warning "Figyelem"
    Ez **haladó paraméter**! Csak akkor módosítsd, ha érted, mit csinál!

A szervertanúsítvány CN mezőjének ellenőrzése.<br>

Ha `bekapcsolva (true)`, a szerver tanúsítványát a megadott [Root CA tanúsítvánnyal](https://jomjol.github.io/AI-on-the-edge-device-docs/Parameters/#parameter-cacert) ellenőrzi.<br>
Az [uri](https://jomjol.github.io/AI-on-the-edge-device-docs/Parameters/#parameter-uri) szervernevét összeveti a tanúsítvány CN mezőjével,<br>
és csak egyezés esetén csatlakozik. Így biztos, hogy a valódi szerverhez kapcsolódik.

Ha `kikapcsolva (false)`, az ESP32 nem ellenőrzi a CN mezőt.<br>
Ez gyengíti a TLS biztonságát, és a kliens kitettebb lesz a közbeékelődéses (MITM) támadásoknak.

!!! Note "Megjegyzés"
    Ilyenkor valószínűleg a protokollt és a portot is át kell állítani, pl. `mqtts://example.com:8883`!

    Nyilvános bróker használatakor ajánlott bekapcsolva hagyni.
