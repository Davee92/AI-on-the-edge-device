# Paraméter `CamZoomOffsetY`

**Nagyítás eltolás Y**

Tartomány OV2640-en: (`-360` .. `360`)<br>
OV3660-on: (`-528` .. `528`)<br>
OV5640-en: (`-720` .. `720`)

Alapérték: `0`

Adatlapok: [OV2640](../datasheets/Camera.ov2640_ds_1.8_.pdf), [OV5640](../datasheets/OV5640_datasheet.pdf).

!!! Warning "Figyelem"
    Ez **haladó paraméter**! Csak akkor módosítsd, ha érted, mit csinál!

    Módosítás után frissíteni kell a referenciaképet és az igazítási jelölőket!

!!! Note "Megjegyzés"
    A kép függőleges eltolása a középhez képest.<br>
    Pozitív érték felfelé, negatív lefelé tolja.<br>
    A legnagyobb eltolás a **CamZoomSize** értékétől függ.

!!! Note "Megjegyzés"
    Ez a paraméter a Referenciakép oldalon is beállítható!
