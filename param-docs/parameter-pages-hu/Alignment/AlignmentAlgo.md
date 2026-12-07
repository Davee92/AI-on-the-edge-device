# Paraméter `AlignmentAlgo`
Alapérték: `Default`

!!! Warning "Figyelem"
    Ez **haladó paraméter**! Csak akkor módosítsd, ha érted, mit csinál!

Az igazítási lépés algoritmusa.

Lehetséges értékek:

- `Default`: csak a vörös színcsatornát használja
- `HighAccuracy`: mindhárom színcsatornát használja (3× lassabb)
- `Fast`: első alkalommal `HighAccuracy`, utána csak azt ellenőrzi, hogy elmozdult-e a kép
- `Off`: igazítás kikapcsolva
