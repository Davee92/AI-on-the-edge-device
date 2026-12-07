# Paraméter `CNNGoodThreshold`
Alapérték: `0.5`

!!! Warning "Figyelem"
    Ez **haladó paraméter**! Csak akkor módosítsd, ha érted, mit csinál!

Elfogadási küszöb: ha a modell a számjegyet ennél kisebb megbízhatósággal ismeri fel, az értéket elveti (N lesz belőle), és az előző érték alapján pótolja.

!!! Note "Megjegyzés"
    A firmware ezt a `dig-cont` modelleknél használja (az eredeti angol leírás tévesen a `dig-class100` modelleket említi).
