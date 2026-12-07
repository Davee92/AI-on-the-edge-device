# Paraméter `RetainMessages`
Alapérték: `true`

A [Retain jelző](https://www.hivemq.com/blog/mqtt-essentials-part-8-retained-messages/) be- vagy kikapcsolása minden MQTT-üzenetnél.

!!! Warning "Figyelem"
    Kikapcsolásakor (`false`) a brókeren megőrzött utolsó érték nem törlődik! Ezt kézzel kell megtenni, lásd: [How to Delete Retained Messages in MQTT?](https://www.hivemq.com/blog/mqtt-essentials-part-8-retained-messages/#heading-how-to-delete-retained-messages-in-mqtt) és ezt a [beszélgetést](https://github.com/jomjol/AI-on-the-edge-device/discussions/3534#discussioncomment-12199543)!
