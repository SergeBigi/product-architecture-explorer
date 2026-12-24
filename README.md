# Product & Architecture Explorer

[Portfolio öffnen](https://sergebigi.github.io/product-architecture-explorer/) · [SILENCIA öffnen](https://sergebigi.github.io/product-architecture-explorer/#SILENCIA%7C%7CAPD%20Cyclers%7CPD) · [Projekt als ZIP herunterladen](https://github.com/SergeBigi/product-architecture-explorer/archive/refs/heads/main.zip)

Die konzeptionelle SILENCIA-Architektur dient als interaktives Beispiel. Die übrigen Produkte haben noch keine SoS-Ansicht. Produktabbildungen und Systemsymbole sind Illustrationen.

## Architektur erkunden

- Tippe auf die Beschriftung oder Linie einer Verbindung, um ihren Datenfluss und einen Platzhalter für die Beschreibung zu sehen.
- Tippe auf einen Systemblock, um die zugehörige Seite zu öffnen. Über „Zurück zur Architektur“ gelangst du wieder zum Diagramm.
- Verschiebe das Diagramm mit dem Finger oder der Maus. Auf kleinen Bildschirmen kannst du mit der Übersichtskarte zu einem anderen Bereich springen.

## Excel bearbeiten

Öffne **Produkte.xlsx** und speichere Änderungen als XLSX. Die Namen der Tabellenblätter und Spalten bleiben unverändert.

- **Produkte** enthält ab Zeile 7 Produkt (B), Bereich (C), Gruppe (D), Untertitel (E), Details (F) und Bildkennung (G). Die Kombination aus Produkt, Bereich, Gruppe und Untertitel muss eindeutig sein. Die SoS ist mit SILENCIA im Bereich PD und der Gruppe APD Cyclers verknüpft.
- **Systeme** enthält die feste ID (B), die Bezeichnung (C) und den **External Link** (D). Trage die Zieladresse als Text ein, zum Beispiel eine vollständige HTTPS-Adresse oder einen relativen Pfad im Projektordner. Die aktuelle Platzhalterseite heißt system.html. Beide LDM-Blöcke verwenden D10. Fehlt ein Ziel oder ist es ungültig, öffnet sich die Platzhalterseite.

Über „Excel laden“ testest du eine lokale Kopie im Browser. Der manuelle Import pausiert die automatische Aktualisierung bis zum Neuladen. Für dauerhafte Änderungen ersetze die Arbeitsmappe im Hauptverzeichnis auf GitHub. Nach der Veröffentlichung prüft die geöffnete Seite alle zehn Sekunden auf Änderungen. GitHub Pages kann Änderungen verzögert ausliefern.

Das Repository und die Website sind öffentlich. Verwende nur freigegebene Daten und Links.
