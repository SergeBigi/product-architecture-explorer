# Product & Architecture Explorer

[Portfolio öffnen](index.html) · [SILENCIA öffnen](index.html#SILENCIA%7C%7CAPD%20Cyclers%7CPD)

Die konzeptionelle SILENCIA-Architektur dient als interaktives Beispiel. Weitere Produkte verwenden das JSON-Template. Die sieben Bilder unter „Digital solutions & connectivity“ und die Abbildungen von Ultraflux EMiC 2, Novalung Oxygenator, DALI 500 / 750, MONET und GLOBAFFIN stammen aus der Portfolio-Präsentation FME_Product_Map_Digital_v6. Die übrigen Bilder und Symbole entsprechen der vorherigen Explorer-Version.

## Ein Produkt mit Bild hinzufügen

1. Entpacke die ganze ZIP. Der Ordner `Product Images` liegt neben `index.html` und `Produkte.xlsx`.
2. Kopiere das Bild als PNG, JPG oder JPEG in `Product Images`. Der Explorer zeigt das ganze Bild im ursprünglichen Seitenverhältnis. Bilder mit wenig Rand wirken in der Übersicht größer.
3. Ergänze im Blatt `Produkte` eine Zeile. Die erste freie Zeile der mitgelieferten Datei ist 58. In Spalte G gehört der Dateiname aus dem Ordner, einschließlich Endung und gleicher Groß- und Kleinschreibung. Leerzeichen und Umlaute sind möglich. Lasse Ordnernamen und URLs weg.
4. Speichere die Arbeitsmappe. Öffne `index.html` und wähle über „Excel verbinden“ die gespeicherte Datei aus. Suche das Produkt. Ein Klick auf Bild oder Name öffnet die zugehörige Architektur oder die leere Vorlage.

Für einen ersten Test kopiere `SILENCIA.png` im Bildordner, nenne die Kopie `Testgerät.png` und ergänze diese Zeile.

| B · Produkt | C · Bereich | D · Gruppe | E · Untertitel | F · Details | G · Bild |
| --- | --- | --- | --- | --- | --- |
| Testgerät | PD | APD Cyclers | | | Testgerät.png |

Die 51 mitgelieferten Dateien lassen sich unabhängig ersetzen. Einige Zubehörartikel verwenden dieselben Motive in getrennten Dateien. Du kannst dieselbe Datei auch mehreren Zeilen zuordnen. Das Ziel des Links hängt von der Produktzeile ab. Eine Änderung des Bildes lässt den Link unverändert.

„Kein Bild“ bedeutet, dass die Zelle leer ist. Bei „Bild prüfen“ kontrolliere den Dateinamen und die Endung. Bei „Bild fehlt“ kontrolliere Speicherort, Schreibweise und Dateiformat. Auch ohne Bild bleibt der Link aktiv.

## Excel verbinden und aktualisieren

Beim ersten Öffnen von `index.html` siehst du die mitgelieferte Übersicht. Klicke oben rechts auf „Excel verbinden“ und wähle deine XLSX-Datei. Der Dateiname und der Verbindungsstatus stehen unten auf der Seite. Öffne den Explorer beim nächsten Mal im selben Browserprofil und aus demselben Projektordner.

* Grün bedeutet, dass der Explorer die Datei alle zehn Sekunden prüft, solange der Tab sichtbar ist. Nach dem Neuladen liest er die verbundene Datei erneut, wenn der Browser den Zugriff weiter erlaubt.
* Bei einem gelben Punkt lies die Meldung unten. Wenn eine Freigabe fehlt, bleibt der letzte gültige Stand sichtbar. Klicke auf „Excel verbinden“, um den Zugriff zu bestätigen. Bei einer verschobenen Datei wähle sie erneut aus.
* In Browsern ohne dauerhaften Dateizugriff bleibt der zuletzt eingelesene Stand erhalten. Änderungen an der Excel-Datei werden dort nach erneuter Auswahl übernommen.
* Über „Excel verbinden“ kannst du die Arbeitsmappe wechseln. Über „Verbindung vergessen“ am Seitenende entfernst du die gespeicherte Auswahl und die lokalen Daten dieser Verbindung. Die Excel-Datei und alle Bilder bleiben erhalten.

Der Explorer speichert die eingelesenen Produktdaten und Systemlinks im Browser und, wenn möglich, den Lesezugriff auf die gewählte Datei. Er lädt die Arbeitsmappe nicht hoch. Ein gelöschter oder blockierter Browserspeicher, ein anderes Browserprofil und ein verschobener Projektordner können eine neue Auswahl erfordern. Die Bilder werden immer aus dem Ordner neben `index.html` geladen.

Auf einem Webserver liest der Explorer `Produkte.xlsx` automatisch, solange keine eigene Datei verbunden ist. Für einen lokalen Test mit installiertem Python 3 kannst du im Projektordner `python3 -m http.server 8000 --bind 127.0.0.1` ausführen und [das lokale Portfolio](http://127.0.0.1:8000/) öffnen. Unter Windows funktioniert mit dem Python Launcher auch `py -m http.server 8000 --bind 127.0.0.1`. Mit Strg+C beendest du den Server.

Wenn du nur eine Bilddatei unter demselben Namen austauschst, lade die Seite bei Bedarf neu.

## Architektur erkunden

- Tippe auf die Beschriftung oder Linie einer Verbindung, um ihren Datenfluss und einen Platzhalter für die Beschreibung zu sehen.
- Tippe auf einen Systemblock, um die zugehörige Seite zu öffnen. Über „Zurück zur Architektur“ gelangst du wieder zum Diagramm.
- Verschiebe das Diagramm mit dem Finger oder der Maus. Auf kleinen Bildschirmen kannst du mit der Übersichtskarte zu einem anderen Bereich springen.

## Excel bearbeiten

Öffne **Produkte.xlsx** und speichere Änderungen als XLSX. Die Namen der Tabellenblätter und Spalten bleiben unverändert.

- **Produkte** enthält ab Zeile 7 Produkt (B), Bereich (C), Gruppe (D), Untertitel (E), Details (F) und Bild (G). Die Kombination aus Produkt, Bereich, Gruppe und Untertitel muss eindeutig sein. Die SoS ist mit SILENCIA im Bereich PD und der Gruppe APD Cyclers verknüpft.
- **Systeme** enthält die feste ID (B), die Bezeichnung (C) und den **External Link** (D). Trage die Zieladresse als Text ein, zum Beispiel eine vollständige HTTPS-Adresse oder einen relativen Pfad im Projektordner. Die aktuelle Platzhalterseite heißt system.html. Beide LDM-Blöcke verwenden D10. Fehlt ein Ziel oder ist es ungültig, öffnet sich die Platzhalterseite.

Die lokale ZIP arbeitet unabhängig von GitHub. Das ursprüngliche Repository und die Website sind öffentlich. Verwende dort nur freigegebene Daten, Bilder und Links.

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
