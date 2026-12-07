# Paraméter `MainTopic`
Alapérték: `watermeter`

Az MQTT fő téma, amely alatt a számlálók értékei megjelennek.

Az egyes értékek témája: `MAINTOPIC/NUMBER/RESULT_TOPIC`

Ahol:

- `NUMBER`: az érték (számsor) neve – egy órának több értéke is lehet.
  A neveket a számjegy- és mutató-területek oldalán adod meg (alapból `main`).
- `RESULT_TOPIC`: automatikusan kitöltődik, pl. `value`, `rate`, `timestamp`, `error`, ...

Az általános kapcsolatállapot a `MAINTOPIC/CONNECTION` témában található.
A témák teljes listája: [MQTT Result Topics](../MQTT-API#result) (angol).

!!! Note "Megjegyzés"
    A fő témában lehet `/`, így több szintre bontható, pl. `/pince/merok/vizora/1/`, ha több vízórád van a pincében.

A Home Assistant felderítés témája `<discovery_prefix>/<component>/[<node_id>/]<object_id>/config` formájú. A node_id nem állítható, hanem a `MainTopic` utolsó szintje lesz: a `home/basement/watermeter` fő témából `watermeter` node_id lesz, így az aktuális érték felderítési témája `homeassistant/sensor/watermeter/value/config`.
