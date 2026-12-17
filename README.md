# Liftlog – Trainingsapp V1

## Lokal testen
`index.html` im Browser öffnen. Für Installierbarkeit/Offline-Funktion bitte über HTTPS hosten (z. B. GitHub Pages).

## Kostenlos veröffentlichen mit GitHub Pages
1. Auf https://github.com einloggen und ein neues **Public** Repository erstellen, z. B. `liftlog`.
2. Alle Dateien aus diesem Ordner (`index.html`, `manifest.webmanifest`, `sw.js`, `icon.svg`, `icon-512.png`) in das Repository hochladen.
3. Im Repository: **Settings → Pages**.
4. Bei **Build and deployment** `Deploy from a branch` wählen, Branch `main`, Ordner `/ (root)`, dann **Save**.
5. Nach der Veröffentlichung ist die App unter `https://DEIN-BENUTZERNAME.github.io/liftlog/` erreichbar. Diesen Link kannst du teilen.

## Auf dem Handy installieren
- iPhone: Link in Safari öffnen → Teilen → „Zum Home-Bildschirm“.
- Android: Link in Chrome öffnen → Menü → „App installieren“ oder „Zum Startbildschirm hinzufügen“.

## Datenspeicherung / Datenschutz
V1 speichert alles lokal im Browser (localStorage). Es gibt kein Konto und keinen Server, der Trainingsdaten erhält. Freunde haben getrennte Daten auf ihren eigenen Geräten. Browserdaten löschen oder Geräte wechseln kann Daten löschen/verwaisen lassen. Vor einem Gerätewechsel die Daten daher exportieren – Export/Import ist für ein Folgeupdate vorgesehen.

## V1-Funktionen
- Übungen hinzufügen, bearbeiten und löschen
- Trainingseinheit mit mehreren Übungen starten
- Sätze mit Gewicht und Wiederholungen speichern
- Letzte Leistung je Übung anzeigen
- Trainingshistorie
- einfacher Gewichtsverlauf je Übung
- PWA-Grundgerüst für Homescreen und Offline-Nutzung

Hinweis: Das ist ein erster funktionsfähiger Prototyp. Vor breiter Nutzung sollten wir insbesondere Datenexport/-import und robustere Offline-/Update-Tests ergänzen.
