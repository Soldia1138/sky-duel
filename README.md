# Sky Duel – 2v2 Luftkampf-Liga

Lokales 2-gegen-2-Browserspiel für bis zu 4 Controller (Xbox/Edge oder PC), mit eingebauter Liga-Verwaltung (Spielplan jeder gegen jeden, Tabelle).

Starten: `index.html` im Browser öffnen oder über GitHub Pages aufrufen.

Musik: Die Rock-Stücke in `musik/` wurden mit Eleven Music (ElevenLabs) erstellt. Alle anderen Stücke erzeugt das Spiel selbst.

## Online spielen (Prototyp, Branch `online-multiplayer`)

Ein Gerät erstellt unter „Online spielen“ einen Raum, bis zu drei weitere treten mit dem sechsstelligen Raumcode oder über `?raum=CODE` bei. Der Host rechnet das Spiel, die Gäste schicken ihre Eingaben. Die Geräte verbinden sich direkt (WebRTC, [PeerJS](https://peerjs.com), MIT-Lizenz, in `lib/`). Nur die Vermittlung läuft über den kostenlosen PeerJS-Server. Online geht nur über einen Webserver oder GitHub Pages, nicht mit der lokal geöffneten Datei.
