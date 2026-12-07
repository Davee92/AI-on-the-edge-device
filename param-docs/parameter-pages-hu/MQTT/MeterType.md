# Paraméter `MeterType`
Alapérték: `other`

A mérő típusa, hogy a Home Assistantben a szenzorok mértékegysége helyes legyen. Az új Áttekintés oldal is ebből veszi a mértékegységet.

Ügyelj arra, hogy a típus egyezzen azzal, amit a mérő ténylegesen mutat!
Pl. ha a mérő `m³`-t mutat, itt is `m³`-t válassz.
Másik lehetőség, hogy a `DecimalShift` paramétert `3`-ra állítod, így az érték literben jelenik meg.

Támogatott értékek:

- `other`
- `water_m3` (változás: `m^3/h`)
- `water_l` (változás: `l/h`) **⚠️ A Home Assistant 2025.7-től nem támogatja! ⚠️**
- `water_gal` (változás: `gal/h`) **⚠️ A Home Assistant 2025.7-től nem támogatja! ⚠️**
- `water_gal_min` (változás: `gal/min`)
- `water_ft3` (változás: `ft^3/min`)
- `gas_m3` (változás: `m^3/h`)
- `gas_ft3` (változás: `ft^3/min`)
- `energy_wh` (teljesítmény: `W`)
- `energy_kwh` (teljesítmény: `kW`)
- `energy_mwh` (teljesítmény: `MW`)
- `energy_gj` (változás: `GJ/h`) **⚠️ A Home Assistant 2025.7-től nem támogatja! ⚠️**
- `temperature_c` (változás: `°C/min`)
- `temperature_f` (változás: `°F/min`)
- `temperature_k` (változás: `K/min`)

!!! Note "Megjegyzés"
    Nem minden érték támogatott a Home Assistantben, lásd a `SensorDeviceClass.VOLUME_FLOW_RATE` részt: [https://developers.home-assistant.io/docs/core/entity/sensor/#available-device-classes](https://developers.home-assistant.io/docs/core/entity/sensor/#available-device-classes)!

!!! Warning "Figyelem"
    A Home Assistant 2025.7-től a nem támogatott értékek nem működnek, lásd: [Ensure MQTT sensor has a valid native unit of measurement](https://github.com/home-assistant/core/pull/146722).
