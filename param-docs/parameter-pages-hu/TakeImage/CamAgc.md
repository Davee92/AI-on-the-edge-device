# Paraméter `CamAgc`

**Automatikus erősítés**

- **true**: a kamera automatikusan szabályozza a szenzor erősítését, legfeljebb a **CamGainceiling** értékéig.
- **false**: a **CamAgcGain** érték lesz érvényes.

Alapérték: `true`

Adatlapok: [OV2640](../datasheets/Camera.ov2640_ds_1.8_.pdf), [OV5640](../datasheets/OV5640_datasheet.pdf).

!!! Warning "Figyelem"
    Ez **haladó paraméter**! Csak akkor módosítsd, ha érted, mit csinál!

    Módosítás után frissíteni kell a referenciaképet és az igazítási jelölőket!
