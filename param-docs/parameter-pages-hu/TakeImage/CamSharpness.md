# Paraméter `CamSharpness`

**Élesség**

Tartomány (`-2` .. `2`)

Alapérték: `0`

Adatlapok: [OV2640](../datasheets/Camera.ov2640_ds_1.8_.pdf), [OV5640](../datasheets/OV5640_datasheet.pdf).

!!! Warning "Figyelem"
    Ez **haladó paraméter**! Csak akkor módosítsd, ha érted, mit csinál!

    Módosítás után frissíteni kell a referenciaképet és az igazítási jelölőket!

!!! Note "Megjegyzés"
    Az OV2640 hivatalosan nem támogatja az élesség állítását, ez kísérleti paraméter!

!!! Note "Megjegyzés"
    Pozitív érték élesebb, negatív lágyabb éleket ad.
    
    Akkor érvényes, ha a **CamAutoSharpness** ki van kapcsolva.

!!! Note "Megjegyzés"
    Ez a paraméter a Referenciakép oldalon is beállítható!
