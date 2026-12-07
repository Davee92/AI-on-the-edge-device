# Paraméter `LogLevel`
Alapérték: `1` (`ERROR`)

Az SD-kártyára írt napló részletessége.

Lehetséges értékek:

- `1`: `ERROR` (csak hibák)
- `2`: `WARNING` (figyelmeztetések is)
- `3`: `INFO` (információk is)
- `4`: `DEBUG` (minden részlet)

Minél magasabb a szint, annál több bejegyzés kerül az SD-kártyára.

!!! Warning "Figyelem"
    A `DEBUG` vagy `INFO` szint tartósan bekapcsolva a sok írás miatt tönkreteheti az SD-kártyát!
    Az SD-kártya írási ciklusai korlátozottak, és az eszköz nem végez [kopáskiegyenlítést](https://en.wikipedia.org/wiki/Wear_leveling).
