# Paraméter `CamRawGma`

**Nyers gamma**

- A nyers gamma mód be- vagy kikapcsolása.

Alapérték: `true`

Adatlapok: [OV2640](../datasheets/Camera.ov2640_ds_1.8_.pdf), [OV5640](../datasheets/OV5640_datasheet.pdf).

!!! Warning "Figyelem"
    Ez **haladó paraméter**! Csak akkor módosítsd, ha érted, mit csinál!

    Módosítás után frissíteni kell a referenciaképet és az igazítási jelölőket!

!!! Note "Megjegyzés"
    A gamma (GMA) funkció fő célja a szenzor nemlineáris viselkedésének kiegyenlítése: a pixelértékeket a gamma-görbe szerint alakítja át, hogy különböző fényviszonyok mellett is egyenletes legyen a kép. A görbét több lineáris szakasz közelíti; a nyers gamma a RAW tartományban korrigál.
