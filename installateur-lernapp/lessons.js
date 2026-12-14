/* =========================================================================
   Lehrplan & Lektionsinhalte
   -------------------------------------------------------------------------
   Neue Lektion hinzufügen: im Objekt LESSON_CONTENT einen Eintrag mit der
   Lektions-ID anlegen (z. B. 2: { intro, sections, questions, task, sources }).
   Lektionen ohne Inhalt werden im Plan als "Inhalt folgt" angezeigt.
   ========================================================================= */

const PHASES = {
  1: { name: "Phase 1 – Vor dem Jobwechsel", hint: "Theorie-Grundlagen neben dem IT-Job (30–60 min/Tag)" },
  2: { name: "Phase 2 – Während der Berufspraxis", hint: "Vertiefung parallel zur Arbeit im Installationsbetrieb" },
  3: { name: "Phase 3 – Prüfungsvorbereitung", hint: "Gezielt auf die außerordentliche LAP hinarbeiten" },
  4: { name: "Später – Selbstständigkeit", hint: "Wird nach der LAP vertieft" }
};

const MODULES = [
  { id: "M1", name: "Modul 1 – Grundlagen" },
  { id: "M6", name: "Modul 6 – Fachrechnen & Physik" },
  { id: "M2", name: "Modul 2 – Rohrbearbeitung & Verbindungstechnik" },
  { id: "M7", name: "Modul 7 – Technisches Zeichnen" },
  { id: "M3", name: "Modul 3 – Sanitärtechnik" },
  { id: "M4", name: "Modul 4 – Heizungstechnik" },
  { id: "M5", name: "Modul 5 – Gastechnik" },
  { id: "M8", name: "Modul 8 – Österreichische Vorschriften" },
  { id: "M9", name: "Modul 9 – Lehrabschlussprüfung" },
  { id: "M10", name: "Modul 10 – Spätere Selbstständigkeit" }
];

// id, Modul, Phase, Titel, geschätzte Lerneinheiten (à 30–60 min)
const LESSONS = [
  [1, "M1", 1, "Berufsbild Installateur & dein Weg zur LAP", 2],
  [2, "M1", 1, "Arbeitssicherheit & persönliche Schutzausrüstung", 2],
  [3, "M1", 1, "Maßeinheiten & das SI-System", 1],
  [4, "M1", 1, "Technische Fachbegriffe – Grundwortschatz", 2],
  [5, "M1", 1, "Handwerkzeuge des Installateurs", 2],
  [6, "M1", 1, "Maschinen & Elektrowerkzeuge", 2],
  [7, "M1", 1, "Materialkunde I: Metalle (Stahl, Kupfer, Edelstahl, Guss)", 2],
  [8, "M1", 1, "Materialkunde II: Kunststoffe & Verbundwerkstoffe", 2],
  [9, "M1", 1, "Rohrarten & Rohrdimensionen (DN, Zoll, Außendurchmesser)", 2],
  [10, "M1", 1, "Gewinde & Fittings", 2],
  [11, "M1", 1, "Wiederholung & Test Modul 1", 1],

  [12, "M6", 1, "Rechengrundlagen: Formeln umstellen, Prozent, Einheiten", 2],
  [13, "M6", 1, "Flächen & Rohrquerschnitte", 1],
  [14, "M6", 1, "Volumen & Rohrinhalt", 1],
  [15, "M6", 1, "Druck: bar, Pascal, Wassersäule", 2],
  [16, "M6", 1, "Temperatur & Wärmemenge", 2],
  [17, "M6", 1, "Durchfluss & Fließgeschwindigkeit", 2],

  [18, "M2", 1, "Rohre zuschneiden & entgraten", 1],
  [19, "M2", 1, "Rohrbiegen", 1],
  [20, "M2", 1, "Pressverbindungen", 2],
  [21, "M2", 1, "Schraub- & Klemmverbindungen, Dichtmittel", 2],
  [22, "M2", 1, "Weich- und Hartlöten", 2],
  [23, "M2", 1, "Grundlagen des Schweißens", 1],
  [24, "M2", 1, "Kunststoffrohrsysteme (PE, PP-R, PE-X, Verbundrohr)", 2],
  [25, "M2", 1, "Rohrbefestigung & Längenausdehnung", 2],
  [26, "M2", 1, "Rohrisolierung (Wärme-, Kälte-, Schallschutz)", 1],
  [27, "M2", 1, "Wiederholung & Test Modul 2", 1],

  [28, "M7", 1, "Technische Symbole & Pläne lesen", 2],
  [29, "M7", 1, "Grundrisse, Strangschema & Materiallisten", 2],

  [30, "M3", 1, "Trinkwasser-Hausanschluss: Zähler, Filter, Druckminderer", 2],
  [31, "M3", 1, "Kalt- & Warmwasserverteilung, Zirkulation", 2],
  [32, "M3", 1, "Trinkwasserhygiene (Stagnation, Legionellen)", 2],
  [33, "M3", 1, "Abwasser: Grundlagen, Gefälle, Lüftung", 2],
  [34, "M3", 1, "Siphons & Geruchverschlüsse", 1],
  [35, "M3", 1, "WC-Installation & Vorwandsysteme", 2],
  [36, "M3", 1, "Waschtisch, Dusche, Badewanne & Armaturen", 2],
  [37, "M3", 1, "Fehlersuche in der Sanitärtechnik", 2],

  [38, "M4", 1, "Wie eine Heizung funktioniert: Erzeugung, Verteilung, Übergabe", 2],
  [39, "M4", 1, "Heizkreis, Vorlauf & Rücklauf", 2],
  [40, "M4", 1, "Heizkörper & Fußbodenheizung", 2],
  [41, "M4", 1, "Umwälzpumpen", 1],
  [42, "M4", 1, "Ausdehnungsgefäß & Sicherheitseinrichtungen", 2],
  [43, "M4", 1, "Puffer- & Warmwasserspeicher", 2],

  [44, "M4", 2, "Hydraulischer Abgleich", 2],
  [45, "M4", 2, "Wärmepumpen", 3],
  [46, "M4", 2, "Gasbrennwert, Fernwärme & Biomasse", 2],
  [47, "M4", 2, "Regelungstechnik", 2],
  [48, "M4", 2, "Wartung & Fehlersuche Heizung", 2],

  [49, "M6", 2, "Wärmeleistung & Grundlagen der Heizlast", 2],
  [50, "M6", 2, "Wärmeübertragung", 1],
  [51, "M6", 2, "Hydraulik-Rechnen (Druckverlust, Pumpenförderhöhe)", 2],
  [52, "M6", 2, "Energieverbrauch & Kostenvergleich", 1],

  [53, "M5", 2, "Gasversorgung & Eigenschaften der Gase", 2],
  [54, "M5", 2, "Verbrennung & Abgasführung", 2],
  [55, "M5", 2, "Gasleitungen, Materialien & Gasgeräte", 2],
  [56, "M5", 2, "Sicherheit, Gefahren & Grundlagen der Dichtheitsprüfung", 2],

  [57, "M8", 2, "ÖNORMEN & ÖVGW-Richtlinien im Überblick", 2],
  [58, "M8", 2, "Arbeitsschutz & Berufsrecht", 1],
  [59, "M8", 2, "Gewerbeberechtigungen in der Installationstechnik", 1],

  [60, "M9", 3, "Aufbau der Lehrabschlussprüfung", 1],
  [61, "M9", 3, "Theorie-Fragenkatalog & Wissenslücken", 3],
  [62, "M9", 3, "Fachrechnen-Training", 3],
  [63, "M9", 3, "Fachgespräch üben", 3],
  [64, "M9", 3, "Praktische Prüfungsarbeit vorbereiten", 2],
  [65, "M9", 3, "Prüfungssimulation", 2],

  [66, "M10", 4, "Meister- & Befähigungsprüfung, Unternehmensgründung", 0]
].map(([id, module, phase, title, units]) => ({ id, module, phase, title, units }));


/* =========================================================================
   Inhalte der Lektionen
   ========================================================================= */

const LESSON_CONTENT = {
  1: {
    intro: `
      <p>In dieser ersten Lektion geht es noch nicht um Rohre und Werkzeug, sondern um das <strong>große Bild</strong>:
      Was macht ein Installateur eigentlich, wie ist der Lehrberuf in Österreich aufgebaut – und was bedeutet das konkret für
      deinen Weg über die außerordentliche Lehrabschlussprüfung?</p>
      <p><strong>Lernziele:</strong></p>
      <ul>
        <li>Du kannst die Arbeitsbereiche der Installations- und Gebäudetechnik benennen und voneinander abgrenzen.</li>
        <li>Du kennst die wichtigsten Grundbegriffe (Rohinstallation, Fertigmontage, HKLS …).</li>
        <li>Du verstehst den modularen Lehrberuf – und die <strong>Neuordnung ab 1. Jänner 2027</strong>.</li>
        <li>Du weißt, welche Fragen du der WKO NÖ noch stellen musst.</li>
        <li>Du weißt, was du zu Hause lernen kannst und was nur im Betrieb geht.</li>
      </ul>`,
    sections: [
      {
        title: "1. Was macht ein Installateur?",
        html: `
          <p>Ganz einfach gesagt: Ein Installateur sorgt dafür, dass ein Gebäude <strong>versorgt</strong> und <strong>entsorgt</strong> wird.
          Versorgt mit Trinkwasser, Wärme, Gas (und Luft), entsorgt von Abwasser und Abgas.</p>
          <p>Denk an ein Gebäude wie an einen Körper: Die IT, die du kennst, ist das Nervensystem. Die Installationstechnik ist
          der <strong>Blutkreislauf, die Verdauung und die Atmung</strong>. Ohne sie ist ein Gebäude nicht bewohnbar.</p>
          <div class="grid-cards">
            <div class="mini-card"><h4>💧 Sanitärtechnik</h4><p>Trinkwasser (kalt/warm) zu den Entnahmestellen bringen, Abwasser sicher ableiten, Sanitärgegenstände (WC, Waschtisch, Dusche …) montieren.</p></div>
            <div class="mini-card"><h4>🔥 Heizungstechnik</h4><p>Wärme erzeugen (Wärmepumpe, Gas, Fernwärme, Biomasse), verteilen (Rohrnetz, Pumpen) und an die Räume abgeben (Heizkörper, Fußbodenheizung).</p></div>
            <div class="mini-card"><h4>⚠️ Gastechnik</h4><p>Gasleitungen und Gasgeräte errichten, in Betrieb nehmen und warten. Sicherheitskritisch – dazu später mehr.</p></div>
            <div class="mini-card"><h4>🌬️ Lüftungstechnik</h4><p>Wohnraumlüftung, Lüftungsanlagen. Eigenes Hauptmodul – nicht dein Schwerpunkt, aber du wirst Berührungspunkte haben.</p></div>
          </div>
          <p>In der Branche hörst du oft die Abkürzung <strong>HKLS</strong> = Heizung, Klima, Lüftung, Sanitär.</p>`
      },
      {
        title: "2. Wie sieht der Arbeitsalltag aus?",
        html: `
          <p>Die Arbeit eines Installateurs fällt grob in vier Bereiche. Die meisten Betriebe machen mehrere davon:</p>
          <table>
            <thead><tr><th>Bereich</th><th>Was passiert da?</th><th>Typisch für …</th></tr></thead>
            <tbody>
              <tr><td><strong>Rohinstallation</strong></td><td>Leitungen werden verlegt, <em>bevor</em> Wände verputzt und Böden verlegt sind. Danach ist alles „unsichtbar“.</td><td>Neubau, Komplettsanierung</td></tr>
              <tr><td><strong>Fertigmontage</strong></td><td>Wenn Fliesen und Böden fertig sind: WC, Waschtisch, Armaturen, Heizkörper montieren und anschließen.</td><td>Neubau, Badsanierung</td></tr>
              <tr><td><strong>Service / Wartung</strong></td><td>Regelmäßige Überprüfung von Heizungen, Thermen, Wärmepumpen.</td><td>Kundendienst</td></tr>
              <tr><td><strong>Störungsbehebung</strong></td><td>Heizung kalt, Rohr undicht, Abfluss verstopft – Fehler finden und beheben.</td><td>Kundendienst, Notdienst</td></tr>
            </tbody>
          </table>
          <p><strong>Warum ist diese Unterscheidung wichtig?</strong> Weil die Fehler aus der Rohinstallation später teuer werden.
          Eine undichte Pressverbindung hinter Fliesen bedeutet: Fliesen runter, Wand auf, Wasserschaden. Deshalb wird nach der
          Rohinstallation <strong>geprüft</strong> (Druckprobe), bevor zugemacht wird. Das ist dieselbe Denkweise wie bei dir in der IT:
          Ein Netzwerkkabel wird gemessen, <em>bevor</em> die Kabeltrasse zugemacht wird.</p>`
      },
      {
        title: "3. Der Lehrberuf in Österreich – und was sich 2027 ändert",
        html: `
          <div class="callout warn">
            <strong>Wichtige Neuigkeit für deine Planung:</strong> Ab <strong>1. Jänner 2027</strong> gibt es einen neuen Lehrberuf
            <strong>„Installations- und Energietechnik“</strong> (Verordnung BGBl. II Nr. 200/2026). Er ersetzt schrittweise den bisherigen
            Lehrberuf „Installations- und Gebäudetechnik“. Die bisher getrennten Hauptmodule <em>Gas- und Sanitärtechnik</em> und
            <em>Heizungstechnik</em> werden im neuen <strong>Hauptmodul „Wasser und Wärme“</strong> zusammengelegt.
          </div>
          <h4>Bisheriger Lehrberuf: Installations- und Gebäudetechnik (alt)</h4>
          <ul>
            <li><strong>Grundmodul</strong> Installations- und Gebäudetechnik: 2 Jahre (für alle verpflichtend)</li>
            <li><strong>Hauptmodul</strong>, eines davon: Gas- und Sanitärtechnik, Heizungstechnik oder Lüftungstechnik: 1 Jahr</li>
            <li>Grundmodul + 1 Hauptmodul = <strong>3 Jahre</strong>; mit einem weiteren Hauptmodul oder Spezialmodul = <strong>4 Jahre</strong></li>
            <li>Laut WKO kann die alte Lehre noch bis <strong>31.12.2026</strong> begonnen werden, Lehrabschlussprüfungen nach altem Recht sind bis <strong>31.12.2029</strong> möglich.</li>
          </ul>
          <h4>Neuer Lehrberuf: Installations- und Energietechnik (ab 2027)</h4>
          <ul>
            <li><strong>Grundmodul</strong>: 2 Jahre</li>
            <li><strong>Hauptmodul Wasser und Wärme</strong>: 1,5 Jahre → gesamt <strong>3,5 Jahre</strong></li>
            <li><strong>Hauptmodul Lüftung</strong>: 1 Jahr → gesamt 3 Jahre</li>
            <li>Optionales <strong>Spezialmodul</strong> Klima- und Automatisierungstechnik: ½ Jahr</li>
            <li>LAPs nach neuem Recht laut WKO ab <strong>1.1.2030</strong>.</li>
          </ul>
          <h4>Was heißt das für deine außerordentliche LAP?</h4>
          <p>Die außerordentliche Zulassung (§ 23 Abs. 5 lit. a Berufsausbildungsgesetz, „zweiter Bildungsweg“) setzt voraus:
          Du bist mindestens 18 und weist einschlägige Praxis- bzw. Kurszeiten über <strong>mindestens die Hälfte der Lehrzeit</strong> nach.</p>
          <p>Damit erklären sich die Zahlen, die dir die WKO NÖ genannt hat – sie beziehen sich auf den <em>alten</em> Lehrberuf:</p>
          <ul>
            <li>1 Hauptmodul: 3 Jahre Lehrzeit → Hälfte = <strong>1,5 Jahre</strong> Praxis</li>
            <li>2 Hauptmodule: 4 Jahre Lehrzeit → Hälfte = <strong>2 Jahre</strong> Praxis</li>
          </ul>
          <p>Beim neuen Lehrberuf (Wasser und Wärme, 3,5 Jahre) wäre die Hälfte rechnerisch <strong>1,75 Jahre</strong> –
          <em>das ist nur meine Rechnung, keine Auskunft der WKO.</em></p>
          <div class="callout info">
            <strong>Offene Fragen an die Lehrlingsstelle der WKO NÖ</strong> (am besten schriftlich stellen):
            <ol>
              <li>Wenn ich meine Praxis 2027 beginne: Trete ich nach dem <em>alten</em> Lehrberuf (Gas- und Sanitärtechnik + Heizungstechnik) oder nach dem <em>neuen</em> (Wasser und Wärme) an?</li>
              <li>Bis wann genau kann ich als außerordentlicher Prüfungswerber noch nach altem Recht antreten?</li>
              <li>Welche Nachweise brauche ich (Dienstzeugnis mit Tätigkeitsbeschreibung, Arbeitgeberbestätigung …)?</li>
              <li>Werden Kurse (z. B. WIFI) auf die Praxiszeit angerechnet?</li>
              <li>Gibt es Vorbereitungskurse in der Region Wiener Neustadt?</li>
            </ol>
          </div>
          <p><strong>Gute Nachricht:</strong> Inhaltlich ändert sich für dich wenig. Ob alt oder neu – du lernst Sanitär, Heizung und Gas. Der Lehrplan dieser App deckt beides ab.</p>`
      },
      {
        title: "4. Theorie vs. Praxis – was du wo lernst",
        html: `
          <p>Du bist technisch fit und lernst schnell. Trotzdem: Ein Handwerk lernt man mit den Händen. Ehrliche Aufteilung:</p>
          <table>
            <thead><tr><th>Zu Hause / im Kurs lernbar</th><th>Nur im Betrieb wirklich lernbar</th></tr></thead>
            <tbody>
              <tr><td>Fachbegriffe, Materialien, Normen-Überblick</td><td>Sauberes Pressen, Löten, Gewindeschneiden unter Zeitdruck</td></tr>
              <tr><td>Funktion von Heizung, Sanitär, Gas verstehen</td><td>Leitungsführung auf echten Baustellen planen</td></tr>
              <tr><td>Fachrechnen (Druck, Volumen, Wärme)</td><td>Fehlersuche an echten Anlagen beim Kunden</td></tr>
              <tr><td>Pläne und Schemata lesen</td><td>Arbeiten an Gasanlagen (nur unter Anleitung!)</td></tr>
              <tr><td>Prüfungsfragen & Fachgespräch üben</td><td>Inbetriebnahme, Druckproben, Kundenkontakt</td></tr>
            </tbody>
          </table>
          <p><strong>Warum dann überhaupt vorher Theorie?</strong> Weil du im Betrieb dann nicht fragst „Was ist ein Fitting?“, sondern
          „Warum nehmen wir hier Pressfitting statt Gewinde?“. Das macht dich vom ersten Tag an wertvoller – und beim Bewerbungsgespräch
          merkt man das sofort.</p>`
      },
      {
        title: "5. Sicherheit & Berechtigungen – von Anfang an",
        html: `
          <div class="callout danger">
            <strong>Grundregel ab heute:</strong> Arbeiten an <strong>Gasleitungen und Gasgeräten</strong> führst du nie privat und nie
            eigenständig durch. Gas- und Sanitärtechnik ist in Österreich ein <strong>reglementiertes Gewerbe</strong>. Als Arbeitnehmer
            arbeitest du im Rahmen der Gewerbeberechtigung deines Betriebs und unter Anleitung von Fachkräften.
          </div>
          <p>Ähnlich gilt:</p>
          <ul>
            <li><strong>Elektrische Anschlüsse</strong> (z. B. Pumpe, Heizstab, Wärmepumpe ans Netz) gehören in die Elektrotechnik – das bleibt, wie du es willst, Sache des Elektrikers.</li>
            <li><strong>Trinkwasser</strong> ist ein Lebensmittel. Falsche Materialien oder Stagnation können gesundheitsschädlich sein.</li>
            <li><strong>Heizungsanlagen</strong> stehen unter Druck und Temperatur – Sicherheitseinrichtungen (Sicherheitsventil, Ausdehnungsgefäß) niemals überbrücken.</li>
          </ul>
          <p>Die genauen Vorschriften (ÖVGW-Richtlinien, ÖNORMEN) lernst du in Modul 5 und 8. Für den Moment reicht:
          <em>Was du nicht sicher kannst, machst du nicht allein.</em></p>`
      },
      {
        title: "6. Was du aus der IT mitbringst",
        html: `
          <p>Unterschätz deine Erfahrung nicht. Vieles lässt sich direkt übertragen:</p>
          <ul>
            <li><strong>CAT-6-Verlegung</strong> → Leitungsführung, Befestigung, Durchbrüche, saubere Trassen</li>
            <li><strong>Netzwerkinfrastruktur planen</strong> → Rohrnetze sind auch „Topologien“ mit Verteilern und Strängen</li>
            <li><strong>Fehlersuche bei PCs/Netzwerken</strong> → systematisch eingrenzen, das gleiche Prinzip bei Heizungsstörungen</li>
            <li><strong>Kameras/NVR einrichten</strong> → moderne Wärmepumpen und Regelungen werden per App/Web konfiguriert</li>
            <li><strong>Lagerumbau & Projekte</strong> → Materialplanung, Baustellenorganisation</li>
            <li><strong>Arbeit bei −17 °C</strong> → du hast keine Angst vor körperlicher Arbeit unter schwierigen Bedingungen</li>
          </ul>
          <p>Gerade im Bereich <strong>Wärmepumpen und Regelungstechnik</strong> ist IT-Verständnis ein echter Vorteil, weil die Anlagen immer stärker digital gesteuert werden.</p>`
      },
      {
        title: "7. Fachbegriffe dieser Lektion",
        html: `
          <dl class="glossary">
            <dt>Installations- und Gebäudetechnik</dt><dd>Bisheriger Name des Lehrberufs; umfasst Sanitär, Heizung, Gas, Lüftung.</dd>
            <dt>Installations- und Energietechnik</dt><dd>Neuer Lehrberuf ab 1.1.2027.</dd>
            <dt>HKLS</dt><dd>Heizung, Klima, Lüftung, Sanitär – Sammelbegriff der Branche.</dd>
            <dt>Rohinstallation</dt><dd>Verlegen der Leitungen vor Verputz und Bodenaufbau.</dd>
            <dt>Fertigmontage</dt><dd>Montage der sichtbaren Teile (WC, Armaturen, Heizkörper) nach Fliesen/Boden.</dd>
            <dt>Druckprobe</dt><dd>Prüfung einer Leitung auf Dichtheit, bevor sie verschlossen wird.</dd>
            <dt>Reglementiertes Gewerbe</dt><dd>Gewerbe, für das ein Befähigungsnachweis nötig ist (z. B. Meister- oder Befähigungsprüfung).</dd>
            <dt>LAP</dt><dd>Lehrabschlussprüfung.</dd>
            <dt>Außerordentliche LAP</dt><dd>Zulassung zur LAP ohne Lehrverhältnis, über Praxisnachweis (§ 23 Abs. 5 lit. a BAG).</dd>
          </dl>`
      }
    ],
    questions: [
      {
        q: "Nenne die vier Arbeitsbereiche eines Installateurs im Arbeitsalltag und erkläre in einem Satz, worin sich Rohinstallation und Fertigmontage unterscheiden.",
        a: "Rohinstallation, Fertigmontage, Service/Wartung und Störungsbehebung. Bei der Rohinstallation werden Leitungen verlegt, bevor Wände und Böden fertig sind; bei der Fertigmontage werden danach die sichtbaren Teile wie WC, Armaturen und Heizkörper montiert."
      },
      {
        q: "Warum wird nach der Rohinstallation eine Druckprobe gemacht, bevor die Wand zugemacht wird?",
        a: "Weil man Undichtheiten später nur mit großem Aufwand findet und behebt (Fliesen und Wand öffnen, Wasserschaden). Die Druckprobe stellt die Dichtheit sicher, solange die Leitung noch zugänglich ist."
      },
      {
        q: "Wie viel Praxiszeit brauchst du laut WKO für die außerordentliche LAP mit beiden Hauptmodulen – und woraus ergibt sich diese Zahl?",
        a: "2 Jahre. Grundlage ist: mindestens die Hälfte der Lehrzeit. Grundmodul (2 J.) + zwei Hauptmodule (alt) = 4 Jahre Lehrzeit → die Hälfte sind 2 Jahre."
      },
      {
        q: "Was ändert sich ab 1. Jänner 2027 für die Hauptmodule Gas- und Sanitärtechnik bzw. Heizungstechnik?",
        a: "Im neuen Lehrberuf „Installations- und Energietechnik“ werden beide im Hauptmodul „Wasser und Wärme“ (1,5 Jahre) zusammengelegt. Grundmodul + Wasser und Wärme dauern 3,5 Jahre."
      },
      {
        q: "Ein Freund bittet dich, am Wochenende seinen Gasherd anzuschließen – „du lernst das ja jetzt“. Wie reagierst du und warum?",
        a: "Ablehnen. Arbeiten an Gasanlagen dürfen nur im Rahmen eines befugten Gewerbebetriebs von entsprechend qualifizierten Personen durchgeführt werden. Fehler können zu Gasaustritt, Explosion oder Vergiftung führen. Er soll einen konzessionierten Installateur beauftragen."
      }
    ],
    task: `
      <p><strong>Praxisaufgabe „Haus-Detektiv“ (ca. 20 min):</strong> Erkunde deine Wohnung bzw. dein Elternhaus – <em>nur schauen, nichts aufdrehen oder zerlegen</em>.
      Notiere im Notizfeld unten:</p>
      <ol>
        <li>Wo ist der <strong>Wasserzähler</strong> und das <strong>Hauptabsperrventil</strong>?</li>
        <li>Welche Art von <strong>Heizung</strong> gibt es (Gastherme, Wärmepumpe, Fernwärme, Öl, Pellets …)? Wo steht der Wärmeerzeuger?</li>
        <li>Gibt es <strong>Heizkörper</strong> oder <strong>Fußbodenheizung</strong>?</li>
        <li>Wie wird <strong>Warmwasser</strong> erzeugt (Speicher, Durchlauferhitzer, Therme)?</li>
        <li>Siehst du irgendwo sichtbare <strong>Rohre</strong>? Welche Farbe/welches Material vermutest du?</li>
      </ol>
      <p><strong>Denkaufgabe Zeitplan:</strong> Angenommen, du beginnst am <strong>1. März 2027</strong> bei einem Installateur. Wann hast du frühestens
      2 Jahre Praxis? Reicht das zeitlich für eine LAP nach altem Recht (bis 31.12.2029)? Und welche Frage an die WKO folgt daraus?</p>`,
    sources: [
      ["WKO – Ausnahmsweise Zulassung zur Lehrabschlussprüfung", "https://www.wko.at/service/bildung-lehre/Zulassung_LAP_ausnahmsweise.html"],
      ["WKO NÖ – Ausnahmsweise Zulassung zur LAP (PDF)", "https://wko.at/noe/bildung-lehre/noe-ausnahmsweise-zulassung-lap.pdf"],
      ["WKO Steiermark – Infos zum neuen Lehrberuf Installations- und Energietechnik (PDF)", "https://www.wko.at/stmk/gewerbe-handwerk/sanitaer-heizung-lueftung/infos-installations-energietechnik.pdf"],
      ["BMWET – Lehrberufsliste: Installations- und Energietechnik", "https://www.bmwet.gv.at/Themen/Lehre-und-Berufsausbildung/lexicon/I/installations-energietechnik.html"],
      ["BMWET – Lehrberufsliste: Installations- und Gebäudetechnik (alt)", "https://www.bmwet.gv.at/Themen/Lehre-und-Berufsausbildung/lexicon/I/Installations-undGebaeudetechnik.html"],
      ["RIS – BGBl. II Nr. 200/2026 (Ausbildungsordnung neu)", "https://ris.bka.gv.at/Dokumente/BgblAuth/BGBLA_2026_II_200/BGBLA_2026_II_200.pdf"],
      ["WKO OÖ – Prüfungsvorbereitung Fachgespräch Installations- und Gebäudetechnik (PDF)", "https://www.wko.at/ooe/bildung-lehre/pruefungsvorbereitung-installations-gebaeudetechnik.pdf"]
    ]
  }
};
