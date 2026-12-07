# Paraméter `ClientCert`
Alapérték: `""`

Példa: `/config/certs/client.crt`.

!!! Warning "Figyelem"
    Ez **haladó paraméter**! Csak akkor módosítsd, ha érted, mit csinál!

A kliens-tanúsítvány fájl útvonala.

Ez a TLS 1.2-es MQTT-kapcsolat beállításának része.<br>

A kliens ezzel (a kliens-kulccsal együtt) igazolja magát a szerver felé. Ez az MTLS kézfogás második része.

Általában minden brókerhez csatlakozó kliensnek saját tanúsítvány–kulcs párja van.
Bővebben [itt](https://jomjol.github.io/AI-on-the-edge-device-docs/MQTT-API/#mqtt-tls) (angol).

Saját tanúsítvány készítéséről: [mosquitto.org](https://mosquitto.org/man/mosquitto-tls-7.html) vagy [emqx.com](https://www.emqx.com/en/blog/emqx-server-ssl-tls-secure-connection-configuration-guide) (angol).

!!! Note "Megjegyzés"
    Ha megadod, a `ClientKey` paramétert is meg kell adni.
    Ilyenkor valószínűleg az [uri](https://jomjol.github.io/AI-on-the-edge-device-docs/Parameters/#parameter-uri) paraméterben a protokollt és a portot is át kell állítani, pl. `mqtts://example.com:8883`!
