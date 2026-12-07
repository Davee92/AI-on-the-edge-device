# Paraméter `CACert`
Alapérték: `""`

Példa: `/config/certs/RootCA.crt`.

!!! Warning "Figyelem"
    Ez **haladó paraméter**! Csak akkor módosítsd, ha érted, mit csinál!

A CA-tanúsítvány fájl útvonala.

Ez a TLS 1.2-es MQTT-kapcsolat beállításának része.<br>

A kliens a CA-tanúsítvánnyal ellenőrzi, hogy a bróker valóban az, akinek mondja magát. Ez a kölcsönös TLS (MTLS) kézfogás első része.

Általában egy közös RootCA-tanúsítvány tartozik az MQTT brókerhez.
Bővebben [itt](https://jomjol.github.io/AI-on-the-edge-device-docs/MQTT-API/#mqtt-tls) (angol).

Saját tanúsítvány készítéséről: [mosquitto.org](https://mosquitto.org/man/mosquitto-tls-7.html) vagy [emqx.com](https://www.emqx.com/en/blog/emqx-server-ssl-tls-secure-connection-configuration-guide) (angol).

!!! Note "Megjegyzés"
    Ilyenkor valószínűleg az [uri](https://jomjol.github.io/AI-on-the-edge-device-docs/Parameters/#parameter-uri) paraméterben a protokollt és a portot is át kell állítani, pl. `mqtts://example.com:8883`!

    Legfeljebb 4096 bites tanúsítványok támogatottak!
