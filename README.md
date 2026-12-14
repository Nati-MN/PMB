# 🔧 Installateur-Lernapp

Persönliche Lern-App für die Installations- und Gebäudetechnik (Österreich) – Schwerpunkt Gas/Sanitär und Heizung,
mit Ziel außerordentliche Lehrabschlussprüfung.

- Lehrplan mit 66 Lektionen in 3 Phasen (+ Selbstständigkeit später)
- Status pro Lektion: **Offen → Angeschaut → Bearbeitet → Abgeschlossen** (mit Zeitstempel)
- Verständnisfragen: eigene Antwort schreiben, dann Musterlösung aufdecken und selbst bewerten
- Notizen pro Lektion, Lerntage und Serie 🔥
- Export/Import des Fortschritts als JSON
- Keine Abhängigkeiten, kein Build – reines HTML/CSS/JS

## Auf GitHub Pages veröffentlichen

1. Neues Repository auf GitHub anlegen, z. B. `installateur-lernapp`.
2. Alle Dateien (`index.html`, `style.css`, `app.js`, `lessons.js`, `README.md`) hochladen
   („Add file → Upload files“ oder per `git push`).
3. Im Repo: **Settings → Pages → Build and deployment → Source: „Deploy from a branch“**,
   Branch `main`, Ordner `/ (root)` → **Save**.
4. Nach 1–2 Minuten ist die App erreichbar unter
   `https://<dein-github-name>.github.io/installateur-lernapp/`

Per Git:

```bash
git init
git add .
git commit -m "Installateur-Lernapp: Lehrplan + Lektion 1"
git branch -M main
git remote add origin https://github.com/<dein-github-name>/installateur-lernapp.git
git push -u origin main
```

## Wo wird der Fortschritt gespeichert?

Im `localStorage` des Browsers – also **pro Gerät und pro Browser**. Nichts landet auf GitHub.
Für einen Gerätewechsel: „Fortschritt sichern“ → exportieren → auf dem anderen Gerät importieren.

## Neue Lektion hinzufügen

In `lessons.js` im Objekt `LESSON_CONTENT` einen Eintrag mit der Lektions-ID ergänzen:

```js
2: {
  intro: `<p>…</p>`,
  sections: [ { title: "1. …", html: `<p>…</p>` } ],
  questions: [ { q: "Frage?", a: "Musterlösung" } ],
  task: `<p>Aufgabe …</p>`,
  sources: [ ["Titel", "https://…"] ]
},
```

Committen, pushen – fertig. Bestehender Fortschritt bleibt erhalten.

## Lokal testen

`index.html` einfach im Browser öffnen, oder:

```bash
python3 -m http.server 8000
# → http://localhost:8000
```
