import type { PrivacyPolicy } from "../../policy";

export const de: PrivacyPolicy = {
  title: "Datenschutzerklärung",
  updated: "1. Januar 2027",
  intro:
    "Diese Erklärung beschreibt, was das Spiel Museumspuzzle von SaturnWave mit Ihren Daten macht. Sie gilt für die aktuelle Version des Spiels auf Android und, sobald es dort erscheint, auf iPhone und iPad.",
  sections: [
    {
      heading: "Kurz gesagt",
      paragraphs: [
        "Das Spiel speichert Ihren Spielstand auf Ihrem Handy und, solange der Cloud-Speicher eingeschaltet ist, eine Kopie Ihres Fortschritts und Ihrer Geldbörse in einem Konto auf den Servern von Unity Gaming Services. Käufe laufen über Google Play oder den App Store und werden von unserem Servercode bei Unity geprüft. Auf Android liefert AdMob, ein Dienst von Google, die Werbung; eine Anzeige öffnet sich nur, wenn Sie es möchten. Damit eine Anzeige bereitsteht, erhält Google unter anderem Ihre IP-Adresse und die Werbe-ID Ihres Handys. Wenn Sie es erlauben, sendet das Spiel kurze Statistiken ohne jede Kennung an Aptabase. Das Spiel fragt nie nach Ihrem Namen, Ihrer E-Mail-Adresse oder einem Passwort.",
      ],
    },
    {
      heading: "Wer verantwortlich ist",
      paragraphs: [
        "Verantwortlich für die hier beschriebenen Daten ist SaturnWave (Arcan Caglayan), Edmonton, Alberta, Kanada. Sie erreichen uns unter saturnwave.apps@gmail.com.",
      ],
    },
    {
      heading: "Was auf Ihrem Handy bleibt",
      paragraphs: [
        "Das Spiel speichert auf Ihrem Handy Ihren Fortschritt, Ihre Geldbörse (Münzen, Leben und Booster, auch gekaufte Münzen), Ihre Einstellungen und die Protokolle der Levelversuche, die Sie spielen.",
        "Ein Versuchsprotokoll enthält die Nummer des Levels, die Züge, das Ergebnis und die eingesetzten Booster. Es enthält weder einen Namen noch Angaben zu Ihrem Handy, nur eine zufällige Kennung, die das Spiel diesem Handy gegeben hat. Versuchsprotokolle verlassen das Handy nie.",
      ],
    },
    {
      heading: "Cloud-Speicher und Ihr Spielerkonto",
      paragraphs: [
        "Das Spiel legt für Sie ein unsichtbares Spielerkonto an. Es fragt nicht nach Namen, E-Mail-Adresse oder Passwort; eine zufällige Spieler-ID kennzeichnet das Konto. Ihr Fortschritt, Ihre Geldbörse und die Liste Ihrer Käufe werden in diesem Konto auf den Servern von Unity Gaming Services gespeichert, die Unity Technologies in unserem Auftrag betreibt.",
        "Ohne Internet spielt sich das Spiel genauso; der Spielstand wird abgeglichen, sobald Sie wieder online sind. Ihre Einstellungen, Ihre Entscheidung zur Statistik und Ihre Versuchsprotokolle gehören nicht zum Cloud-Speicher. Sie können den Cloud-Speicher mit dem Schalter „Cloud-Speicher“ unter Einstellungen > Konto und Cloud-Speicher ausschalten; dann verbindet sich das Spiel mit keinem Konto und gleicht nichts ab.",
      ],
    },
    {
      heading: "Google Play Games und Game Center",
      paragraphs: [
        "Wenn Google Play Games (auf iPhone und iPad Game Center) auf Ihrem Handy eingeschaltet ist, kann Ihr Konto damit verbunden werden, damit Ihr Spielstand auf einem neuen Handy zurückkommt. Dafür bestätigt Google oder Apple gegenüber Unity Ihre Spieler-ID in diesem Spiel; Ihr Name, Ihre E-Mail-Adresse und Ihre Freundesliste erreichen das Spiel nie.",
      ],
    },
    {
      heading: "Käufe",
      paragraphs: [
        "Käufe wickeln Google Play oder der App Store ab; Ihre Karten- und Zahlungsdaten erreichen weder das Spiel noch uns.",
        "Um zu erkennen, ob ein Kauf echt ist, sendet das Spiel den Kaufbeleg des Stores (das Produkt, die Bestellnummer und den signierten Beleg des Stores) an unseren Servercode bei Unity. Der Server fragt bei Google Play oder Apple nach und speichert das Ergebnis in Ihrem Konto. Erstattete Käufe werden in dieser Liste markiert. Zur Betrugsabwehr bleibt eine anonyme Spur Ihrer Käufe 36 Monate gespeichert, auch nachdem Sie Ihre Daten gelöscht haben.",
      ],
    },
    {
      heading: "Werbung",
      paragraphs: [
        "Auf Android zeigt das Spiel Werbung von AdMob, einem Dienst von Google; Versionen, die vor 2027 erschienen sind, zeigen keine. Eine Anzeige öffnet sich nur, wenn Sie es möchten, für zusätzliche Züge oder für Münzen, und das Spiel spielt sich genauso, wenn Sie nie eine ansehen. Auf iPhone und iPad zeigt das Spiel keine Werbung.",
        "Damit eine Anzeige bereitsteht, wenn Sie eine möchten, fordert das Spiel bei Google eine an, wenn Sie ein Level beginnen und wenn Sie den Shop öffnen. Google erhält dann Ihre IP-Adresse (die Ihren ungefähren Standort verraten kann), die Werbe-ID Ihres Handys, die ID, die Google unseren Spielen auf diesem Handy gibt, Angaben zu Ihrem Handy und zum Spiel, das Öffnen des Spiels, Ihre Berührungen und die angesehenen Anzeigen sowie Diagnosedaten dazu, wie die App läuft. Google nutzt sie, um Werbung zu zeigen und zu messen, um Betrug zu verhindern und, wo das erlaubt ist, um Werbung nach Ihren Interessen auszuwählen. So nutzt Google Daten aus Apps wie dieser: https://policies.google.com/technologies/partner-sites",
        "Sie entscheiden, ob die Werbung nach Ihren Interessen ausgewählt wird. Im Europäischen Wirtschaftsraum, im Vereinigten Königreich und in der Schweiz fragt Sie das Formular von Google, bevor Werbung geladen wird; Einstellungen > Werbeeinstellungen öffnet es erneut. In US-Bundesstaaten, deren Gesetz Ihnen das Recht gibt, personalisierter Werbung zu widersprechen, öffnet Einstellungen > Werbeeinstellungen das dafür vorgesehene Formular von Google. Bei jedem Start fragt das Spiel bei Google nach, ob das Formular dort nötig ist, wo Sie sich befinden; mit dieser Anfrage erhält Google Ihre IP-Adresse und Angaben zu Ihrem Handy und zum Spiel, nicht aber die Werbe-ID. In der Türkei und in Kanada sowie dann, wenn Ihr Land nicht bekannt ist, ist personalisierte Werbung ausgeschaltet, bis Sie sie in den Einstellungen einschalten; in anderen Ländern ist sie anfangs eingeschaltet, und Sie können sie jederzeit in den Einstellungen ausschalten. Google Play teilt dem Spiel das Land Ihres Kontos mit; das Spiel sendet es nirgendwohin. Die Werbe-ID können Sie in den Einstellungen Ihres Handys zurücksetzen oder löschen.",
      ],
    },
    {
      heading: "Was Unity erhält",
      paragraphs: [
        "Die Kaufbibliothek des Spiels stammt von Unity. Bei jedem Kaufversuch erhält Unity das Produkt, den Preis, den Beleg des Stores, Modell und Sprache Ihres Handys und auf iPhone und iPad die App-Kennung, die Apple Ihrem Gerät gibt; Unity nutzt sie für die eigene Buchhaltung, für gesetzliche Pflichten und zur Betrugsabwehr.",
        "Solange der Cloud-Speicher eingeschaltet ist, fragt dieselbe Bibliothek Unity nach ihren Einstellungen, wenn sich das Spiel mit Unity verbindet (mit der ID, die Unity dieser Installation gibt, und der Version des Spiels), und sendet Unity bei jeder Anmeldung in Ihrem Konto eine Anmeldemeldung: Ihren Spielercode, die IDs, die Unity dieser Installation gibt, Modell, Systemversion, Sprache und Regionseinstellungen Ihres Handys, die Größe seines Speichers und den Zeitpunkt, zu dem es eingeschaltet wurde, die Version des Spiels, wann es installiert wurde und ob es aus einem Store stammt. Eine Werbe-ID wird nicht gesendet. Diese Übertragungen lassen sich nicht abschalten; ist der Cloud-Speicher ausgeschaltet, wird nur gesendet, was zu Kaufversuchen gehört. Für das, was Unity mit diesen Daten macht, gilt die Datenschutzerklärung von Unity: https://unity.com/legal/privacy-policy",
      ],
    },
    {
      heading: "Spielstatistik (nur wenn Sie es erlauben)",
      paragraphs: [
        "Das Spiel fragt Sie einmal, ob es zählen darf, wie es gespielt wird. Wenn Sie es erlauben, sendet es kurze Notizen an den Analysedienst Aptabase: das Öffnen des Spiels, das Level, das Sie spielen, ob Sie gewonnen haben und wie viele Züge übrig waren, das fertige Gemälde und den fertigen Raum, das Öffnen des Shops und was Sie dort gekauft haben (ohne Zahlungsdaten). Jede Notiz enthält ihre Uhrzeit und eine Zufallszahl nur für diese Sitzung, dazu die Version des Spiels sowie Betriebssystem und Sprache Ihres Handys. Aptabase zählt sie in der Europäischen Union; aus der IP-Adresse Ihrer Verbindung ermittelt es Ihren ungefähren Standort (Land und Region), und es speichert Ihre IP-Adresse nicht.",
        "Die Notizen enthalten keinen Namen, keine E-Mail-Adresse, keine Werbe-ID und keine Kennung, die Ihr Handy erkennt, und sie werden nie für Werbung verwendet. Wenn Sie Nein sagen, funktioniert das Spiel genauso. Ihre Entscheidung können Sie jederzeit mit dem Schalter „Spielstatistik“ in den Einstellungen ändern.",
      ],
    },
    {
      heading: "Sicherungen, Neuinstallation und neues Handy",
      paragraphs: [
        "Wenn die Sicherung Ihres Handys eingeschaltet ist, kann Android die Dateien des Spiels und die Sitzung Ihres Spielkontos in die eigene Sicherung in Ihrem Google-Konto aufnehmen. Für diese Sicherung gelten die Bedingungen von Google.",
        "Wenn Sie das Spiel löschen und neu installieren oder das Handy wechseln, kommen Ihr Fortschritt und Ihre Münzen nur auf zwei Wegen zurück: aus Ihrem Cloud-Speicher, wenn Ihr Konto mit Google Play Games oder Game Center verbunden ist, sonst aus der Sicherung Ihres Handys (wenn die Sicherung eingeschaltet ist und eine erstellt wurde). Ohne beides beginnt das Spiel von vorn, und der alte Spielstand ist nicht zu finden. Erstattungen beantragen Sie bei Google Play oder Apple.",
      ],
    },
    {
      heading: "Ihre Daten löschen",
      paragraphs: [
        "Im Spiel: Mit Einstellungen > Konto und Cloud-Speicher > Daten löschen entfernen Sie Ihr Konto und Ihren Spielstand in der Cloud sofort; ob auch der Fortschritt auf dem Handy gelöscht wird, entscheiden Sie. Die Versuchsprotokolle können Sie unter Einstellungen > Datenschutz löschen. Wenn Sie das Spiel deinstallieren, werden alle seine Daten vom Handy gelöscht.",
        "Wenn Sie das Spiel nicht mehr haben, schreiben Sie an saturnwave.apps@gmail.com und nennen Sie Ihren Spielercode (er steht unter Einstellungen > Konto und Cloud-Speicher); wir löschen dann Ihr Konto und Ihren Cloud-Spielstand. Nur die oben beschriebene anonyme Spur der Käufe bleibt 36 Monate gespeichert.",
        "Was Google für die Werbung erhalten hat, bewahrt Google nach seinen eigenen Richtlinien auf. Die Werbe-ID Ihres Handys können Sie in den Einstellungen des Handys zurücksetzen oder löschen.",
      ],
    },
    {
      heading: "Dienste, die wir nutzen",
      paragraphs: [
        "Unity Technologies (Unity Gaming Services: Spielerkonto, Cloud-Speicher, Einstellungen und unser Servercode; die Kaufbibliothek), Google (Google Play, Google Play Games, AdMob für Werbung auf Android), Apple (App Store, Game Center) und Aptabase (Spielstatistik, nur mit Ihrer Erlaubnis). Unity, Google und die Stores können Daten außerhalb Ihres Landes verarbeiten, auch in den Vereinigten Staaten; Aptabase verarbeitet die Statistik in der Europäischen Union. Wir verkaufen Ihre Daten nicht für Geld. Manche Gesetze, etwa die einiger US-Bundesstaaten, nennen es auch dann Verkauf oder Weitergabe, wenn eine Werbe-ID für personalisierte Werbung übermittelt wird; personalisierte Werbung können Sie ausschalten, wie im Abschnitt „Werbung“ beschrieben. Sonst geben wir Ihre Daten an niemanden weiter.",
      ],
    },
    {
      heading: "Rechtsgrundlage und Ihre Rechte",
      paragraphs: [
        "Wo die DSGVO oder ein ähnliches Gesetz gilt: Spielerkonto, Cloud-Speicher und Kaufprüfung sind nötig, um das Spiel bereitzustellen, das Sie angefordert haben; die anonyme Spur der Käufe dient der Betrugsabwehr und unseren gesetzlichen Pflichten; die Spielstatistik wird nur mit Ihrer Einwilligung gesendet, die Sie jederzeit widerrufen können.",
        "Werbung: Im Europäischen Wirtschaftsraum, im Vereinigten Königreich und in der Schweiz wird Werbung erst nach Ihrer Auswahl im Formular von Google angefordert. Personalisierte Werbung wird dort, in der Türkei und in Kanada nur mit Ihrer Einwilligung gezeigt, die Sie jederzeit widerrufen können. Andere Werbung beruht auf unserem berechtigten Interesse, das Spiel kostenlos zu halten.",
        "Sie können von uns eine Kopie Ihrer Daten verlangen, sie berichtigen oder löschen lassen oder ihrer Nutzung widersprechen; schreiben Sie dazu an saturnwave.apps@gmail.com. Sie können sich auch bei Ihrer Datenschutzbehörde beschweren.",
      ],
    },
    {
      heading: "Kinder",
      paragraphs: [
        "Das Spiel richtet sich nicht an Kinder unter 13 Jahren, und wir erheben wissentlich keine personenbezogenen Daten von ihnen. Wenn Sie glauben, dass ein Kind unter 13 Jahren uns Daten gegeben hat, schreiben Sie uns, und wir löschen sie. Das Spiel fordert bei Google nur Werbung an, die höchstens mit PG (elterliche Begleitung empfohlen) eingestuft ist.",
      ],
    },
    {
      heading: "Änderungen",
      paragraphs: [
        "Wenn weitere Dienste ins Spiel kommen, wird diese Erklärung vorher aktualisiert, und das Spiel fragt nach jeder Einwilligung, die sie brauchen. Das Datum oben zeigt die letzte Änderung.",
      ],
    },
  ],
};
