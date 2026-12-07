# Paraméter `CamZoomOffsetX`

**Nagyítás eltolás X**

Tartomány OV2640-en: (`-480` .. `480`)<br>
OV3660-on: (`-704` .. `704`)<br>
OV5640-en: (`-960` .. `960`)

Alapérték: `0`

Adatlapok: [OV2640](../datasheets/Camera.ov2640_ds_1.8_.pdf), [OV5640](../datasheets/OV5640_datasheet.pdf).

!!! Warning "Figyelem"
    Ez **haladó paraméter**! Csak akkor módosítsd, ha érted, mit csinál!

    Módosítás után frissíteni kell a referenciaképet és az igazítási jelölőket!

!!! Note "Megjegyzés"
    A kép vízszintes eltolása a középhez képest.<br>
    Pozitív érték jobbra, negatív balra tolja.<br>
    A legnagyobb eltolás a **CamZoomSize** értékétől függ.

!!! Note "Megjegyzés"
    Ez a paraméter a Referenciakép oldalon is beállítható!
