# Paraméter `ChangeRateThreshold`
Alapérték: `2`

Tartomány: `0` .. `9`.

Küszöb a változás észleléséhez.<br>
A kis leolvasási ingadozások kiszűrésére szolgál, amelyek akkor jelentkeznek, ha a mérő sokáig nem változik (pl. éjjel), vagy kicsit visszafordul. Vízóráknál előfordul.

Csak a leolvasott érték utolsó helyiértékére vonatkozik (lásd a példát).
Ha a leolvasott érték az előző érték ± küszöb tartományban van, nem számol tovább, az érték és az előző érték marad a régi.

!!! Note "Megjegyzés"
    Ha a konfigurációs fájlt kézzel szerkeszted, a paraméter elé a számsor nevét és egy pontot kell írni (pl. `main.ChangeRateThreshold`), mert ez számsoronként külön állítható (a számsor a ROI-oldalakon megadott név).

## Példa

- A legkisebb ROI a `0.000'x` helyiértéket adja (pl. vízóra 4 mutatóval a tizedesjel után)
- ChangeRateThreshold = 2

#### `ExtendedResolution` **kikapcsolva**
Előző érték: `123.456'7` -> küszöb = `+/-0.000'2`.<br>
A `123.456'5` és `123.456'9` közötti változásokat figyelmen kívül hagyja.

#### `ExtendedResolution` **bekapcsolva**
Előző érték: `123.456'78` -> küszöb = `+/-0.000'02`.<br>
A `123.456'76` és `123.456'80` közötti változásokat figyelmen kívül hagyja.

![](img/ChangeRateThreshold.png)
