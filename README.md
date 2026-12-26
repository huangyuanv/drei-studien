# Drei Studien

[Drei interaktive Beispiele ansehen](https://huangyuanv.github.io/drei-studien/)

Responsive Weblayouts für drei fiktive Marken. Alle Beispiele wurden als freie Studien mit OpenAI Codex erstellt. Es gibt keine echten Kursbuchungen, Kundenstimmen oder Auftragsverhältnisse.

- **Waldsaum.** Die Angebotsübersicht wechselt vom Dreispalter zu einer Liste mit vorn stehenden Piktogrammen.
- **Kursfalter.** Auf schmalen Bildschirmen stehen Frage und Handlung vor dem Bild.
- **Lehmlicht.** Über fünf Wochentage lässt sich der Kursplan auf eine Veranstaltung eingrenzen.

## Technischer Aufbau

Astro generiert vier statische HTML-Dateien aus einer gemeinsamen Projektliste und lokalen, geprüften HTML-Fragmenten. Der Browser lädt Schriftarten und Vektorgrafiken vom selben Ursprung. Keine Analyse- oder Buchungsdienste.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm run build
```

Getestet mit Node 26.13.1. Die lokale Ausgabe liegt im Verzeichnis `dist`. Der geprüfte Stand für GitHub Pages liegt in `docs`.

## Schriftlizenzen

Die Schriftdateien Archivo, DM Sans, Instrument Serif und Newsreader liegen mit den jeweiligen SIL-Open-Font-Lizenztexten unter [public/fonts](public/fonts/). Die Darstellung der Grafiken und Marken ist Teil dieser unabhängigen Studien.
