# Product & Architecture Explorer

[Portfolio öffnen](https://sergebigi.github.io/product-architecture-explorer/) · [SILENCIA öffnen](https://sergebigi.github.io/product-architecture-explorer/#SILENCIA%7C%7CAPD%20Cyclers%7CPD) · [Projekt als ZIP herunterladen](https://github.com/SergeBigi/product-architecture-explorer/archive/refs/heads/main.zip)

Die konzeptionelle SILENCIA-Architektur dient als interaktives Beispiel. Weitere Produkte verwenden das JSON-Template. Produktabbildungen und Systemsymbole sind Illustrationen.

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

## Ein weiteres Gerät mit Copilot ergänzen

1. Wähle im Portfolio ein Produkt ohne eigene Architektur aus. Für ein neues Produkt ergänze zuerst die Produktzeile in Excel und lade die Arbeitsmappe.
2. Öffne „Architektur mit Copilot ergänzen“. Kopiere den vorbereiteten Prompt in die freigegebene KI. Ergänze eine freigegebene Systembeschreibung. Falls deine Lizenz Bilder unterstützt, kannst du dort eine Abbildung als Quelle hinzufügen. Der Explorer verarbeitet ausschließlich die JSON-Antwort.
3. Füge die Antwort im Explorer ein und wähle „Vorschau prüfen“. Alternativ kannst du eine JSON-Datei laden. Prüfe jede Richtung, jeden Endpunkt und alle offenen Fragen anhand der Quelle. Bei einer Fehlermeldung gib Copilot den Fehler zur Korrektur.
4. Über „JSON speichern“ erhältst du eine Datei mit dem passenden Namen. Die Vorschau gilt nur für die aktuelle Seite. Zum dauerhaften Bereitstellen die Datei nach Freigabe unter architectures/ ablegen und die Website neu laden. Im Offline-Modus über file:// die Datei über „JSON laden“ öffnen. Eine Vorschau lädt nichts zu GitHub hoch.
5. Die Beispiel- und Promptdateien findest du in templates/. Ersetze in Copilot.txt alle Vorkommen von PRODUKTNAME. Die integrierte Kopierfunktion erledigt das automatisch.

Systemspezifische Zielseiten sind optional. Ergänze auf dem Blatt Systeme eine Zeile mit der ID aus dem Platzhalterdialog in B, dem Namen in C und der Adresse in D. Alternativ ist im JSON pro System das Feld link mit einer vollständigen HTTPS-Adresse möglich. Die Excel-Zuordnung hat Vorrang.

Das automatische Layout gruppiert Verbindungen nach Ausgangssystem. Ein System kann deshalb mehrfach im Bild vorkommen. Vorwärts bedeutet links nach rechts, ein Doppelpfeil bedeutet beide Richtungen. Ein Fragezeichen kennzeichnet eine ungeklärte Richtung. SILENCIA behält sein individuelles Layout in silencia.js. Für neue Geräte genügen JSON und die Produktzeile. Der Explorer rekonstruiert keine Folienpositionen. Die Prüfung kontrolliert die Datenstruktur und ersetzt keine technische Freigabe.

Für interne Dokumentation ausschließlich eine freigegebene interne Kopie verwenden. Keine internen Daten in das öffentliche Repository oder die öffentliche Demo übernehmen.

Als Formatbeispiel enthält [SILENCIA.json](templates/SILENCIA.json) eine vereinfachte Übertragung der Referenzzeichnung. Die gemeinsame Benutzerschnittstelle ist für Patient und HCP getrennt aufgeführt. Für einfache Aufgaben genügt [example.json](templates/example.json).

## SAF-Arbeitsmodell für SILENCIA

Das System of Interest ist der SILENCIA PD Cycler. Die drei Domänen folgen der bereitgestellten SAF-Kurzbeschreibung. Das Modell ist ein Entwurf, keine freigegebene Spezifikation und kein vollständiges SAF-Metamodell.

- Operational zeigt die interaktive SoS-Architektur, Rollen, Einsatzumgebung und Nutzung.
- Conceptual formuliert Anforderungsvorschläge und offene Fragen.
- Physical verbindet die Entwürfe mit den Systemen und Interfaces der vorhandenen SoS-Zeichnung.

Wähle ein Thema, um den Zusammenhang über alle drei Ansichten zu verfolgen. OP, REQ und PHY mit derselben Nummer gehören zusammen. „Im SoS anzeigen“ wechselt zur Operational Domain und springt zum zugehörigen Interface. Die Systemstruktur unterscheidet Cycler und Umfeld. In saf.js enthält safCases die verknüpften Entwürfe, safStructure die gemeinsame Struktur und safOwners die Zuständigkeiten je System-ID. Nicht bestätigte Zuordnungen bleiben leer. Rollen und externe Systeme sind keine Bestandteile des Cyclers. Die übrigen Produkte verwenden unverändert das Copilot-Template.
