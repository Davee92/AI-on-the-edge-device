# Paraméter `TimeServer`
Alapérték: `pool.ntp.org`

!!! Warning "Figyelem"
    Ez **haladó paraméter**! Csak akkor módosítsd, ha érted, mit csinál!

Az idő szinkronizálásához használt időszerver. Ha ki van kapcsolva vagy `undefined`, a `pool.ntp.org` lesz használva.
Megadhatod a routered IP-címét is, sok router helyi NTP-szerverként is működik.
Az NTP kikapcsolásához kapcsold be a paramétert, de hagyd üresen (`""`).
Ilyenkor minden áramtalanítás után az idő `1970.01.01`-ről indul!
