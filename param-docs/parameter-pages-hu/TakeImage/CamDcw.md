# Paraméter `CamDcw`

**Kicsinyítés**

- Bekapcsolva a kép a kért méretű (VGA, QQVGA stb.).
- Kikapcsolva a kép UXGA, SVGA vagy CIF méretű lesz.

Alapérték: `true`

Adatlapok: [OV2640](../datasheets/Camera.ov2640_ds_1.8_.pdf), [OV5640](../datasheets/OV5640_datasheet.pdf).

!!! Warning "Figyelem"
    Ez **haladó paraméter**! Csak akkor módosítsd, ha érted, mit csinál!

    Módosítás után frissíteni kell a referenciaképet és az igazítási jelölőket!

    Ha a **CamZoom** be van kapcsolva, ennek is bekapcsolva kell lennie.

!!! Note "Megjegyzés"
    Ha a **CamDcw** ki van kapcsolva, és más képméretet választasz, az automatikusan visszakapcsolja.
