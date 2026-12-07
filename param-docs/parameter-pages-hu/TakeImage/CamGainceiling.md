# Paraméter `CamGainceiling`

**Erősítési plafon**

Lehetséges értékek:

- `x2`
- `x4`
- `x8`
- `x16`
- `x32`
- `x64`
- `x128`

Alapérték: OV2640: `x4`<br>
OV5640: `x8`

Adatlapok: [OV2640](../datasheets/Camera.ov2640_ds_1.8_.pdf), [OV5640](../datasheets/OV5640_datasheet.pdf).

!!! Warning "Figyelem"
    Ez **haladó paraméter**! Csak akkor módosítsd, ha érted, mit csinál!

    Módosítás után frissíteni kell a referenciaképet és az igazítási jelölőket!

!!! Note "Megjegyzés"
    Nagyobb erősítésnél a szenzor érzékenyebb a fényre, de a képzaj is jobban látszik.
    
    Akkor érvényes, ha a **CamAgc** be van kapcsolva.

!!! Note "Megjegyzés"
    Az **erősítés** a nyers szenzoradatokra alkalmazott analóg szorzó.<br>
    A **plafon** a szenzor által használt legnagyobb erősítés.
