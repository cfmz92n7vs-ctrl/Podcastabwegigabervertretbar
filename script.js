/* ============================================================
   PODCAST WEBSITE — "Abwegig, aber vertretbar"
   JavaScript
   ============================================================ */

'use strict';

/* ----------------------------------------------------------
   1. Episoden-Daten
   ----------------------------------------------------------
   Neue Folgen einfach als Objekt ans Array anhängen.
   Die Liste wird automatisch auf der Startseite gerendert.
   ---------------------------------------------------------- */
const episodes = [
  {
    title: 'Folge 01 (ZR): Nutzungsausfallschaden',
    description: 'Porsche kaputt, Citroën als Ersatz – gibt es trotzdem Nutzungsausfall? 🚗⚖️\nIn dieser Folge sprechen wir über das BGH-Urteil vom 7. Oktober 2025 (VI ZR 246/24). Der BGH stellt klar: Wer ein zumutbares Ersatzfahrzeug nutzen kann, hat grundsätzlich keinen Anspruch auf Nutzungsausfall – auch wenn Fahrspaß, Prestige und Komfort deutlich geringer sind.\nEin spannender Fall zu Nutzungsausfall, Leasing und der Frage, wann der Verlust eines Fahrzeugs wirklich einen ersatzfähigen Schaden darstellt.',
    image: 'images/episode-01.jpg',
    spotify: 'https://open.spotify.com/episode/4ysiSUkQiZgsgschRZtSjY'
  },
  {
    title: 'Folge 02 (StrR): Distanzfälle',
    description: '💣 Der Täter baut eine Sprengfalle für eine ganz bestimmte Person. Doch das Paket wird von jemand anderem aufgehoben – und explodiert.\nError in persona oder aberratio ictus?\nIn Folge 2 sprechen wir über einen aktuellen BGH-Beschluss zu den Distanzdelikten und die Frage, wie es strafrechtlich zu behandeln ist, wenn bei einer aus der Hand gegebenen Tat am Ende das „falsche“ Opfer getroffen wird.\n🎙️ Folge 2: Distanzdelikte ⚖️ BGH, Beschl. v. 14.07.2025 – 4 StR 281/25',
    image: 'images/episode-02.jpg',
    spotify: 'https://open.spotify.com/episode/25RWdgNGaGcKgaJZ8vMugz'
  },
  {
    title: 'Folge 03 (ÖR): Äußerungen eines Ministers in einer Talkshow',
    description: 'In der ZDF-Talkshow „Markus Lanz“ bezeichnete Daniel Günther das Nachrichtenportal NIUS unter anderem als faktenfrei sowie als „Feind der Demokratie“. 📺 NIUS verlangte daraufhin vom Land Schleswig-Holstein die Unterlassung und den öffentlichen Widerruf dieser Äußerungen. ⚖️ Das Schleswig-Holsteinische Oberverwaltungsgericht wies die Beschwerde jedoch ab, da Günther in der Sendung als Parteipolitiker im Meinungskampf und nicht als staatlicher Amtsträger gesprochen habe. 🏛️ Seine Aussagen sind dem Land somit nicht als hoheitliches Handeln zuzurechnen, weshalb kein öffentlich-rechtlicher Anspruch besteht. ❌',
    articleLinks: [
      {
        label: '📖 Zum Beitrag auf examensgerecht.de ➔',
        url: 'https://examensgerecht.de/aeusserungsrecht-ministerpraesident-markus-lanz/'
      }
    ],
    image: 'images/episode-03.jpg',
    spotify: 'https://open.spotify.com/episode/0AfTcTdRnefC6X0lEdEC0J'
  },
  {
    title: 'Folge 04 (ZR): Rangsdorfer Hausdrama',
    description: 'In dieser Folge besprechen wir das Urteil des BGH vom 14. März 2025 – V ZR 153/23. Nach der rückwirkenden Aufhebung einer Zwangsversteigerung musste der BGH klären, was mit einem inzwischen errichteten Wohnhaus passiert. Der BGH entschied: Der Hausbau kann eine nützliche Verwendung nach § 996 BGB sein, entscheidend ist die objektive Wertsteigerung. Einen Abriss kann der Eigentümer vom gutgläubigen und unverklagten Besitzer grundsätzlich nicht verlangen.',
    articleLinks: [
      {
        label: '📄 BGH Pressemitteilung Nr. 052/2025 ➔',
        url: 'https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2025/2025052.html'
      },
      {
        label: '📖 Zum Beitrag auf examensgerecht.de ➔',
        url: 'https://examensgerecht.de/rangsdorfer-hausdrama/'
      }
    ],
    image: 'images/episode-04.jpg',
    spotify: 'https://open.spotify.com/episode/66nLNf96iUwDxa7UePw8tb'
  },
  {
    title: 'Folge 05 (StrR): Sukzessive Qualifikation',
    description: 'Der BGH befasste sich in diesem Fall mit der Frage der sukzessiven Qualifikation beim schweren Raub (§ 250 StGB) nach einem Juwelierüberfall mit Reizgaseinsatz. 💎 Nach der Rechtsprechung des BGH kann ein gefährliches Werkzeug auch noch in der Phase zwischen Vollendung und Beendigung der Tat verwendet werden, um die Beute zu sichern. 🏃‍♂️💨 Wichtig ist hierbei die Abgrenzung zum schweren räuberischen Diebstahl (§§ 252, 250 StGB) sowie das Vorliegen eines raubspezifischen Zusammenhangs. ⚖️ Der Einsatz des Nötigungsmittels zur Beutesicherung wird im Rahmen der Mittäterschaft zugerechnet, was erhebliche Relevanz für Konkurrenzen und den Aufbau in der Examensklausur hat. 🎓',
    articleLinks: [
      {
        label: '📖 Zum Beitrag auf examensgerecht.de ➔',
        url: 'https://examensgerecht.de/sukzessive-qualifiziert/#3_Tatbestand_des_250_I_Nr_1_Nr_1a_Var_2_StGB'
      }
    ],
    image: 'images/episode-05.jpg',
    spotify: 'https://open.spotify.com/episode/2uttYyFsTaMIHGPGuFt2P8'
  },
  {
    title: 'Folge 06 (EurR): Der EuGH als Gesetzlicher Richter im Sinne des Art. 101 I 2 GG',
    description: 'Kann eine Bundesbehörde wie das BVL selbst Verfassungsbeschwerde beim Bundesverfassungsgericht einreichen, wenn ein Gericht eine Frage nicht dem EuGH vorgelegt hat? \nIn dieser Folge beleuchten wir den Beschluss des BVerfG (1 BvR 1523/23):\n🏛️ Zulässigkeit & Grundrechte: Warum Behörden sich ausnahmsweise auf Justizgrundrechte wie den „gesetzlichen Richter“ (Art. 101 Abs. 1 S. 2 GG) berufen dürfen.\n 🇪🇺EU-Recht: Ist der EuGH "gesetzlicher Richter" iSd. Art. 101 GG und wenn ja warum?.\n⚖️ Keine Pflichtverletzung: Weshalb das OVG die Vorlage an den EuGH nicht willkürlich unterlassen hat und die Verfassungsbeschwerde letztlich scheiterte.\nEine kompakte Jura-Dosis zu den Grenzen der Verfassungsbeschwerde und der Vorlagepflicht an den EuGH! 🎧✨',
    articleLinks: [
      {
        label: '📖 Zum Beitrag auf examensgerecht.de ➔',
        url: 'https://examensgerecht.de/bverfg-1-bvr-1523-23-entzug-des-gesetzlichen-richters-einer-bundesbehoerde-bei-verletzung-der-vorlagepflicht-vorm-eugh-examensfall/'
      }
    ],
    image: 'images/episode-06.jpg',
    spotify: 'https://open.spotify.com/episode/0aU84l6MJVaSlyoGDFJI3R'
  },
  {
    title: 'Folge 07 (ZR): Abzug "Neu für Alt" im Kauf- und Werkvertragsrecht',
    description: 'Was passiert eigentlich, wenn ein Mangel erst Jahre später beseitigt wird – und der Käufer oder Besteller dadurch am Ende etwas „Neueres" bekommt, als ursprünglich geschuldet war? \nIn dieser Folge schauen wir uns zwei Fälle aus dem Gewährleistungsrecht an: einmal aus dem Kaufrecht, einmal aus dem Werkvertragsrecht. \nIm Mittelpunkt stehen ein feuchter Keller, ein mangelhaft errichtetes Fahrsilo und die Frage, wer die Kosten einer vollständigen Erneuerung tragen muss.\nDabei geht es unter anderem um Schadensersatz statt der Leistung, Selbstvornahme und Kostenvorschuss, Arglist und Haftungsausschluss, die Entbehrlichkeit einer Fristsetzung und natürlich um den examensrelevanten Vorteilsausgleich „neu für alt". \nWie immer: zwei Fälle, eine zentrale Wertungsfrage – und jede Menge Stoff für die mündliche Prüfung und Examensklausur.',
    articleLinks: [
      {
        label: '📖 Zum Urteil: Werkvertragsrecht: ➔',
        url: 'https://examensgerecht.de/vorteilsausgleich-im-werkvertragsrecht/'
      },
      {
        label: '📖 Zum Urteil: Kaufrecht: ➔',
        url: 'https://examensgerecht.de/alte-sache-neues-teil-abzug-neu-fuer-alt/'
      }
    ],
    image: 'images/episode-07.jpg',
    spotify: 'https://open.spotify.com/episode/4yXJaOzrXdUCFpPO4QyYyO'
  },
  {
    title: 'Folge 08 (StrR): Scheinwaffen, Luftpumpen und Labellos',
    description: '🥷 In dieser Folge geht es um einen scheinbar einfachen Raub mit einer ungewöhnlichen „Waffe": einer <strong>Luftpumpe</strong>.\nDoch kann ein objektiv ungefährlicher Gegenstand einen <strong>schweren Raub nach § 250 I Nr. 1 lit. b StGB</strong> begründen?\n🔍 Wir schauen uns den Streit um sogenannte <strong>Scheinwaffen</strong> an und klären, wann ein Gegenstand als „sonstiges Werkzeug oder Mittel" gilt. Außerdem geht es um die spannende Abgrenzung zu bloß schein-untauglichen Gegenständen und die Frage, ob eine Drohung gegenüber Dritten genügt. ⚖️\n\n📄 Beschluss vom 28.03.2023 – 4 StR 61/23, NStZ-RR 2023, 204',
    articleLinks: [
      {
        label: '📖 Zum Beitrag auf examensgerecht.de ➔',
        url: 'https://examensgerecht.de/die-scheinbar-gefahrliche-luftpumpe/'
      }
    ],
    image: 'images/episode-08.jpg',
    spotify: 'https://open.spotify.com/episode/0HJGr3FNsKsXuckjE5UC2n'
  },
  {
    title: 'Folge 09 (ÖR): Informationshandeln des Staates',
    description: '🎙️ <strong>Wann wird staatliche Information zum Grundrechtseingriff?</strong> Anhand eines konkreten Falls schauen wir uns den modernen Eingriffsbegriff an und klären, wann staatliches Informationshandeln einen Gesetzesvorbehalt auslöst. ⚖️📚 Ideal, um das Prüfungsschema direkt am Fall zu verstehen und einzuprägen.',
    image: 'images/episode-09.jpg',
    infographic: 'images/episode-09-schema.jpg',
    sources: [
      'BVerwGE 87, 37, 44, 90, 112, 120',
      'Schoch, DVBl. 1991, 667, 670',
      'Di Fabio, JuS 1997, 1, 5',
      'BVerfG, NJW 2002, 2621 – die im Schaubild verwendete Entscheidung zur staatlichen Verbraucherinformation („Glykol“); die Entscheidung ist auch als BVerfGE 105, 252 veröffentlicht.'
    ],
    spotify: 'https://open.spotify.com/episode/0yoCF8aa6TYEhjKCh4JmuR'
  },
  {
    title: 'Folge 10 (ZR): Mangelfolgeschaden',
    description: 'In dieser Folge geht es um einen undichten Fahrsilo, eine vorschnell verkaufte Maisernte und Mehrkosten von fast 67.000 Euro. Im Mittelpunkt steht die Frage, ob diese Kosten als Schadensersatz neben oder statt der Leistung einzuordnen sind, ob ein Verzugs- oder Mangelfolgeschaden vorliegt und welche Rolle ein mögliches Mitverschulden des Bestellers spielt.',
    articleLinks: [
      {
        label: '📖 Zum Beitrag auf examensgerecht.de ➔',
        url: 'https://examensgerecht.de/mangelbedingte-nutzungsbeeintraechtigung/'
      }
    ],
    image: 'images/episode-10.jpg',
    spotify: 'https://open.spotify.com/episode/14rpr47NQSrgmPVn3GfC0Y'
  },
  {
    title: 'Folge 11 (StrR): Katzenkönig',
    description: 'Ein angeblicher Katzenkönig, ein tödlicher Auftrag und die Macht der Manipulation. 🐈‍⬛👑 \nWas passiert, wenn jemand glaubt, einen Menschen opfern zu müssen, um die Welt zu retten? Kann dieser Glaube die Tat entschuldigen – und welche Rolle spielt dabei der Verbotsirrtum? \nWer trägt die Verantwortung, wenn im Hintergrund andere die Fäden ziehen? \nWir sprechen über mittelbare Täterschaft und die Frage nach dem „Täter hinter dem Täter“. Der Katzenkönig-Fall: bizarrer Sachverhalt, zentrale Fragen des Strafrechts. Jetzt reinhören! 🎧',
    articleLinks: [
      {
        label: '📖 Zum Beitrag auf JuraOnline ➔',
        url: 'https://jura-online.de/blog/2016/09/18/katzenkoenig-fall/'
      }
    ],
    image: 'images/episode-11.jpg',
    spotify: 'https://open.spotify.com/episode/7tpf8g8mqwBDXM7wh7RcNv'
  },
  {
    title: 'Folge 12 (ÖR): Die "Essentials" des § 80 V VwGO',
    description: 'Ein belastender Bescheid, sofortige Vollziehung und keine Zeit für ein langes Verfahren. ⚖️⏳\nWann hilft ein Antrag nach § 80 Abs. 5 VwGO – und wann ist § 123 VwGO der richtige Weg?\nWiederherstellung oder Anordnung der aufschiebenden Wirkung: Worauf kommt es an?\nWelche Rolle spielen die Begründung der Vollziehungsanordnung und die Erfolgsaussichten in der Hauptsache?\nWir nehmen Zulässigkeit, Interessenabwägung und die typischen Klausurprobleme unter die Lupe.\nEinstweiliger Rechtsschutz Schritt für Schritt – jetzt reinhören! 🎧',
    image: 'images/episode-12.jpg',
    spotify: 'https://open.spotify.com/episode/7tpf8g8mqwBDXM7wh7RcNv'
  },
  {
    title: 'Folge 13 (ZR): § 771 oder doch § 805 ZPO?',
    description: 'Eine gepfändete Sache, fremde Rechte und die Frage: Wer darf auf den Erlös zugreifen? ⚖️💸\nWann ist die Drittwiderspruchsklage nach § 771 ZPO der richtige Weg – und wann hilft § 805 ZPO?\nEntscheidend ist das Ziel: die Verwertung verhindern oder vorzugsweise befriedigt werden?\nWelche Rechte tragen welche Klage – und welche Rolle spielt dabei die InsO?\nWir schauen auf die Unterschiede, typische Klausurkonstellationen und die Fallstricke bei der Abgrenzung.\nZwei Rechtsbehelfe, zwei verschiedene Ziele – jetzt reinhören! 🎧',
    image: 'images/episode-13.jpg',
    spotify: 'https://open.spotify.com/show/033GThtixDop3Eiz8R932n'
  },
  {
    title: 'Folge 14 (StrR): § 28 StGB zwischen Mord und Totschlag',
    description: '🎙️ Mord oder Totschlag – und was hat § 28 StGB damit zu tun? ⚖️🔪 In dieser Folge schauen wir uns das Verhältnis zwischen §§ 211 und 212 StGB genauer an. Dabei geht’s vor allem um die Frage, ob Mord ein eigenständiges Delikt oder eine Qualifikation des Totschlags ist. 🧐 Wir klären, warum diese Unterscheidung bei der Teilnahme und der Anwendung von § 28 StGB so entscheidend ist. Natürlich dürfen auch die unterschiedlichen Ansichten von Rechtsprechung und Literatur nicht fehlen! 📚🔥 Perfekt, um einen echten Strafrechtsklassiker endlich zu durchblicken! 🎧',
    image: 'images/episode-14.jpg',
    spotify: 'https://open.spotify.com/show/033GThtixDop3Eiz8R932n'
  },
  {
    title: 'Folge 15 (ÖR): Die "Essentials" des § 123 I VwGO',
    shortDescription: '⚖️ Folge 15 – Öffentliches Recht: § 123 VwGO – Einstweiliger Rechtsschutz\nWenn die Hauptsache zu lange dauert: Wie kommt man im Verwaltungsrecht schnell zu seinem Recht? ⏳⚖️\nIn unserer 15. Folge von „Abwegig, aber vertretbar“ beschäftigen wir uns mit dem einstweiligen Rechtsschutz nach § 123 VwGO.\nWann ist ein Antrag auf Erlass einer einstweiligen Anordnung zulässig? Welche Voraussetzungen müssen vorliegen, damit das Verwaltungsgericht dem Antrag stattgibt? Und worin liegt eigentlich der Unterschied zwischen Anordnungsanspruch und Anordnungsgrund?',
    description: '⚖️ Folge 15 – Öffentliches Recht: § 123 VwGO – Einstweiliger Rechtsschutz\nWenn die Hauptsache zu lange dauert: Wie kommt man im Verwaltungsrecht schnell zu seinem Recht? ⏳⚖️\nIn unserer 15. Folge von „Abwegig, aber vertretbar“ beschäftigen wir uns mit dem einstweiligen Rechtsschutz nach § 123 VwGO.\nWann ist ein Antrag auf Erlass einer einstweiligen Anordnung zulässig? Welche Voraussetzungen müssen vorliegen, damit das Verwaltungsgericht dem Antrag stattgibt? Und worin liegt eigentlich der Unterschied zwischen Anordnungsanspruch und Anordnungsgrund?\nWir gehen das Prüfungsschema des § 123 VwGO Schritt für Schritt durch und erklären die entscheidenden Voraussetzungen:\n🔹 Statthaftigkeit: Wann ist § 123 VwGO einschlägig und wie erfolgt die Abgrenzung zu §§ 80, 80a VwGO?\n🔹 Zulässigkeit: Welche weiteren Sachentscheidungsvoraussetzungen müssen erfüllt sein?\n🔹 Anordnungsanspruch: Besteht ein materiell-rechtlicher Anspruch auf die begehrte Sicherung oder Regelung?\n🔹 Anordnungsgrund: Wann liegt die besondere Eilbedürftigkeit vor?\n🔹 Glaubhaftmachung: Wie müssen Anordnungsanspruch und Anordnungsgrund glaubhaft gemacht werden?\n🔹 Vorwegnahme der Hauptsache: Warum ist sie grundsätzlich unzulässig und unter welchen Voraussetzungen ausnahmsweise möglich?\n🎓 Unser Ziel: Ihr sollt § 123 VwGO in der Klausur sicher prüfen können, die Voraussetzungen verstehen und typische Fehler vermeiden.\nEin examensrelevantes Thema, kompakt und verständlich aufbereitet – für Studium, Klausur und mündliche Prüfung.\n🎧 Jetzt reinhören – Folge 15: § 123 VwGO – Einstweiliger Rechtsschutz!\n#AbwegigAberVertretbar #JuraPodcast #JuraStudium #ÖffentlichesRecht #VwGO #123VwGO #Eilrechtsschutz #EinstweiligeAnordnung #Jurastudium #Staatsexamen #Examensvorbereitung #JuraLernen',
    image: 'images/episode-15.jpg',
    spotify: 'https://open.spotify.com/show/033GThtixDop3Eiz8R932n'
  },
  {
    title: 'Folge 16 (ZR): Gefährdungshaftung, § 840 III BGB analog',
    description: 'Ein Tierischer Schaden und die Frage: Wer trägt am Ende das Risiko? 🐾⚖️\nWann verwirklicht sich eine tierspezifische Gefahr – und wie ist das bei Eigenschädigungen?\nWelche Rolle spielt die eigene Tiergefahr bei einer analogen Anwendung von § 254 BGB?\nUnd wie wirkt sich § 840 Abs. 3 BGB analog auf die Haftungsverteilung aus?\nWir nehmen die Tierhalterhaftung unter die Lupe und bringen Struktur in das Zusammenspiel der Normen.\nEin tierischer Fall mit kniffligen Abgrenzungen – jetzt reinhören! 🎧',
    image: 'images/episode-16.jpg',
    spotify: 'https://open.spotify.com/show/033GThtixDop3Eiz8R932n'
  },
  {
    title: 'Folge 17 (StrR): Jauchegrubenfall',
    shortDescription: 'Kann sich jemand wegen eines vollendeten vorsätzlichen Tötungsdelikts strafbar machen, obwohl der Tod anders eintritt als ursprünglich beabsichtigt?\nIn dieser Folge beschäftigen wir uns mit dem Jauchegrubenfall – einem der bekanntesten Klassiker des Strafrechts. Im Mittelpunkt steht die Frage, welche Auswirkungen eine Abweichung vom vorgestellten Kausalverlauf auf die Strafbarkeit des Täters hat.',
    description: 'Kann sich jemand wegen eines vollendeten vorsätzlichen Tötungsdelikts strafbar machen, obwohl der Tod anders eintritt als ursprünglich beabsichtigt?\nIn dieser Folge beschäftigen wir uns mit dem Jauchegrubenfall – einem der bekanntesten Klassiker des Strafrechts. Im Mittelpunkt steht die Frage, welche Auswirkungen eine Abweichung vom vorgestellten Kausalverlauf auf die Strafbarkeit des Täters hat.\nDabei besprechen wir insbesondere:\nDie Abweichung vom vorgestellten Kausalverlauf\nDie Rechtsfigur des dolus generalis\nDas Koinzidenzprinzip\nDie Abgrenzung zwischen vollendetem Tötungsdelikt und versuchter Tötung in Verbindung mit fahrlässiger Tötung\nEin examensrelevanter Klassiker, der zeigt, wie eng Vorsatz, Kausalität und objektive Zurechnung miteinander verbunden sind.\n🎙️ Abwegig, aber vertretbar – Dein Podcast für juristische Probleme und examensrelevante Entscheidungen.',
    image: 'images/episode-17.jpg',
    spotify: 'https://open.spotify.com/show/033GThtixDop3Eiz8R932n'
  },
  {
    title: 'Folge 18 (ÖR): FBA & UA',
    shortDescription: 'Folge 18 – Der öffentlich-rechtliche Unterlassungsanspruch und Folgenbeseitigungsanspruch\nWas passiert, wenn der Staat rechtswidrig in die Rechte eines Bürgers eingreift? Welche Möglichkeiten hat der Bürger, staatliches Handeln zu unterbinden oder dessen Folgen rückgängig zu machen?\nIn dieser Folge von „Abwegig, aber vertretbar“ beschäftigen wir uns mit zwei examensrelevanten Ansprüchen des allgemeinen Verwaltungsrechts:\n- Rechtsgrundlagen und dogmatische Herleitung beider Ansprüche\n- Anspruchsvoraussetzungen und Rechtsfolgen\n- Abgrenzung zwischen Unterlassungs- und Folgenbeseitigungsanspruch\n- Prozessuale Durchsetzung und statthafte Klageart\n- Typische Klausurprobleme und Prüfungsaufbau',
    description: 'Folge 18 – Der öffentlich-rechtliche Unterlassungsanspruch und Folgenbeseitigungsanspruch\nWas passiert, wenn der Staat rechtswidrig in die Rechte eines Bürgers eingreift? Welche Möglichkeiten hat der Bürger, staatliches Handeln zu unterbinden oder dessen Folgen rückgängig zu machen?\nIn dieser Folge von „Abwegig, aber vertretbar“ beschäftigen wir uns mit zwei examensrelevanten Ansprüchen des allgemeinen Verwaltungsrechts:\n- Rechtsgrundlagen und dogmatische Herleitung beider Ansprüche\n- Anspruchsvoraussetzungen und Rechtsfolgen\n- Abgrenzung zwischen Unterlassungs- und Folgenbeseitigungsanspruch\n- Prozessuale Durchsetzung und statthafte Klageart\n- Typische Klausurprobleme und Prüfungsaufbau\nDabei erklären wir anhand von Beispielen, wann der Bürger die Unterlassung staatlichen Handelns und wann er die Wiederherstellung des ursprünglichen rechtmäßigen Zustands verlangen kann.\nWie immer praxisnah, verständlich und examensorientiert.\n🎙️ Abwegig, aber vertretbar – Dein Podcast fürs Jurastudium und Staatsexamen.',
    image: 'images/episode-18.jpg',
    spotify: 'https://open.spotify.com/show/033GThtixDop3Eiz8R932n'
  },
  {
    title: 'Folge 19 (ZR): Die Kohl-Protokolle',
    shortDescription: '🎙️ Folge 19 – Die Kohl-Protokolle: Der Schatz von Oggersheim\n630 Stunden vertrauliche Gespräche, ein ehemaliger Bundeskanzler und ein Bestseller, der niemals hätte erscheinen sollen. Doch wem steht eigentlich der Gewinn aus einer vertragswidrigen Veröffentlichung zu?\nIn dieser Folge von „Abwegig, aber vertretbar“ nehmen wir das brandaktuelle BGH-Urteil vom 23.04.2026 (I ZR 41/24) auseinander. Eine Entscheidung, die einmal quer durch das Zivilrecht führt und enormes Examenspotenzial besitzt.',
    description: '🎙️ Folge 19 – Die Kohl-Protokolle: Der Schatz von Oggersheim\n630 Stunden vertrauliche Gespräche, ein ehemaliger Bundeskanzler und ein Bestseller, der niemals hätte erscheinen sollen. Doch wem steht eigentlich der Gewinn aus einer vertragswidrigen Veröffentlichung zu?\nIn dieser Folge von „Abwegig, aber vertretbar“ nehmen wir das brandaktuelle BGH-Urteil vom 23.04.2026 (I ZR 41/24) auseinander. Eine Entscheidung, die einmal quer durch das Zivilrecht führt und enormes Examenspotenzial besitzt.\n⚖️ Das erwartet euch:\nVertragliche Schadensersatzansprüche und Gewinnabschöpfung\nDas stellvertretende Commodum nach § 285 BGB\nDie angemaßte Eigengeschäftsführung nach § 687 Abs. 2 BGB\nDie vermögenswerten Bestandteile des allgemeinen Persönlichkeitsrechts\nDas Zusammenspiel verschiedener zivilrechtlicher Anspruchsgrundlagen\nWir arbeiten die entscheidenden Rechtsprobleme heraus, diskutieren die Argumentation des BGH und zeigen euch, worauf es in einer Examensklausur ankommt.\nEin politisch brisanter Sachverhalt, eine zivilrechtlich anspruchsvolle Entscheidung und jede Menge Stoff fürs Examen.\nReinhören, mitdenken und weiterdiskutieren – denn abwegig ist nicht immer unvertretbar. 🎧',
    image: 'images/episode-19.jpg',
    spotify: 'https://open.spotify.com/episode/1VHnaThRcUCW43BGcZx7Fy'
  },
  {
    title: 'Folge 20 (StrR): Ziegenhaare, Radfahrer und die Probleme um die Obj. Zurechnung',
    shortDescription: 'Folge 20 – Radfahrerfall & Ziegenhaarfall: Risiko erhöht, Schuld bewiesen?\nEin Lkw überholt einen Radfahrer mit zu geringem Sicherheitsabstand. Ein Fabrikinhaber lässt seine Mitarbeiter mit nicht desinfizierten Ziegenhaaren arbeiten. In beiden Fällen sterben Menschen. Doch was, wenn der Tod auch bei rechtmäßigem Verhalten eingetreten wäre?',
    description: 'Folge 20 – Radfahrerfall & Ziegenhaarfall: Risiko erhöht, Schuld bewiesen?\nEin Lkw überholt einen Radfahrer mit zu geringem Sicherheitsabstand. Ein Fabrikinhaber lässt seine Mitarbeiter mit nicht desinfizierten Ziegenhaaren arbeiten. In beiden Fällen sterben Menschen. Doch was, wenn der Tod auch bei rechtmäßigem Verhalten eingetreten wäre?\nIn dieser Folge von „Abwegig, aber vertretbar“ beschäftigen wir uns mit zwei absoluten Klassikern des Strafrechts und einem der wichtigsten Streitstände der objektiven Zurechnung: dem Pflichtwidrigkeitszusammenhang.\nDabei diskutieren wir die Risikoerhöhungslehre, die herrschende Vermeidbarkeitstheorie und die Bedeutung des Grundsatzes in dubio pro reo. Genügt es für eine Strafbarkeit, das Risiko eines Erfolgseintritts erhöht zu haben, oder muss die Vermeidbarkeit des Erfolgs nachgewiesen werden?\nZwei Fälle, ein dogmatisches Kernproblem und jede Menge Diskussionsstoff – examensrelevant, verständlich und wie immer mit der nötigen Portion juristischen Wahnsinns.\n🎙️ Reinhören, mitdenken und selbst entscheiden, was noch vertretbar ist.',
    image: 'images/episode-20.jpg',
    spotify: null,
    comingSoon: true
  }
];


/* ----------------------------------------------------------
   2. DOM-Elemente
   ---------------------------------------------------------- */
const hamburgerBtn   = document.getElementById('hamburger-btn');
const offCanvasNav   = document.getElementById('off-canvas-nav');
const navOverlay     = document.getElementById('nav-overlay');
const navCloseBtn    = document.getElementById('nav-close-btn');
const episodesList   = document.getElementById('episodes-list');
const episodeModal   = document.getElementById('episode-modal');
const modalCloseBtn  = document.getElementById('modal-close-btn');
const modalBody      = document.getElementById('modal-body');


/* ----------------------------------------------------------
   3. Off-Canvas-Menü
   ---------------------------------------------------------- */

/**
 * Öffnet das seitliche Navigationsmenü.
 */
function openNav() {
  offCanvasNav.classList.add('open');
  navOverlay.classList.add('visible');
  hamburgerBtn.classList.add('active');
  hamburgerBtn.setAttribute('aria-expanded', 'true');
  navOverlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden'; // Scroll sperren
}

/**
 * Schließt das seitliche Navigationsmenü.
 */
function closeNav() {
  offCanvasNav.classList.remove('open');
  navOverlay.classList.remove('visible');
  hamburgerBtn.classList.remove('active');
  hamburgerBtn.setAttribute('aria-expanded', 'false');
  navOverlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = ''; // Scroll freigeben
}

// Event-Listener
hamburgerBtn.addEventListener('click', function () {
  const isOpen = offCanvasNav.classList.contains('open');
  isOpen ? closeNav() : openNav();
});

navCloseBtn.addEventListener('click', closeNav);
navOverlay.addEventListener('click', closeNav);

// Escape-Taste schließt das Menü
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && offCanvasNav.classList.contains('open')) {
    closeNav();
  }
});


/* ----------------------------------------------------------
   4. Episoden-Modal & Liste rendern
   ---------------------------------------------------------- */

// Spotify Icon SVG für den Button im Modal
const spotifySVG = `
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.48.66.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141 4.32-1.32 9.72-.66 13.44 1.621.42.24.54.84.301 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.18-1.2-.18-1.38-.72-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.72 1.62.54.3.72 1.02.42 1.56-.3.42-1.02.6-1.56.3z"/>
  </svg>
`;

/**
 * Öffnet das Episoden-Detail-Modal
 */
function openEpisodeModal(episode, index) {
  if (!episodeModal || !modalBody) return;

  // Beschreibung formatieren
  let descriptionHTML = episode.description;

  // Markdown **bold** in <strong> umwandeln
  descriptionHTML = descriptionHTML.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

  // Web-URLs in klickbare Links umwandeln
  descriptionHTML = descriptionHTML.replace(/(https?:\/\/[^\s]+)/g, function(url) {
    return `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`;
  });

  // Falls eine Infografik / Schema vorhanden ist
  let infographicHTML = '';
  if (episode.infographic) {
    infographicHTML = `
      <div class="modal-infographic-wrap">
        <div class="modal-infographic-title">📊 Übersichtsgrafik / Prüfungsschema:</div>
        <a href="${episode.infographic}" target="_blank" rel="noopener noreferrer" class="modal-infographic-link" title="Grafik in voller Auflösung öffnen">
          <img src="${episode.infographic}" alt="Schema: ${episode.title}" class="modal-infographic-img" loading="lazy">
        </a>
        <span class="modal-infographic-hint">🔍 Klicke auf die Grafik, um sie in voller Auflösung im neuen Tab zu öffnen</span>
      </div>
    `;
  }

  // Falls Quellen vorhanden sind
  let sourcesHTML = '';
  if (episode.sources && episode.sources.length > 0) {
    const listItems = episode.sources.map(function(source) {
      return `<li>${source}</li>`;
    }).join('');

    sourcesHTML = `
      <div class="modal-sources-wrap">
        <div class="modal-sources-title">📚 Quellen & Rechtsprechung:</div>
        <ul class="modal-sources-list">
          ${listItems}
        </ul>
      </div>
    `;
  }

  // Falls Artikel-Links vorhanden sind, als Buttons am Ende anfügen
  let articleLinksHTML = '';
  if (episode.articleLinks && episode.articleLinks.length > 0) {
    const buttons = episode.articleLinks.map(function(linkObj) {
      return `
        <a href="${linkObj.url}" target="_blank" rel="noopener noreferrer" class="modal-article-link">
          ${linkObj.label}
        </a>
      `;
    }).join('');

    articleLinksHTML = `
      <div style="margin-top: var(--sp-lg); display: flex; flex-direction: column; gap: var(--sp-xs); align-items: center;">
        ${buttons}
      </div>
    `;
  }

  let spotifyButtonHTML = '';
  if (episode.comingSoon) {
    spotifyButtonHTML = `<span class="btn-spotify btn-spotify--disabled" aria-disabled="true">
        ${spotifySVG}
        Demnächst auf Spotify
      </span>`;
  } else if (episode.spotify) {
    spotifyButtonHTML = `<a href="${episode.spotify}" target="_blank" rel="noopener noreferrer" class="btn-spotify">
        ${spotifySVG}
        Auf Spotify anhören
      </a>`;
  }

  modalBody.innerHTML = `
    <img
      src="${episode.image}"
      alt="Cover: ${episode.title}"
      class="modal-hero-cover"
      width="220"
      height="220"
    >
    <h2 class="modal-episode-title" id="modal-episode-title">${episode.title}</h2>
    ${spotifyButtonHTML}
    <div class="modal-description">
      ${descriptionHTML}
      ${infographicHTML}
      ${sourcesHTML}
      ${articleLinksHTML}
    </div>
  `;

  episodeModal.classList.add('visible');
  episodeModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

/**
 * Schließt das Episoden-Detail-Modal
 */
function closeEpisodeModal() {
  if (!episodeModal) return;
  episodeModal.classList.remove('visible');
  episodeModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// Modal Event Listener
if (modalCloseBtn) {
  modalCloseBtn.addEventListener('click', closeEpisodeModal);
}

if (episodeModal) {
  episodeModal.addEventListener('click', function (e) {
    if (e.target === episodeModal) {
      closeEpisodeModal();
    }
  });
}

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && episodeModal && episodeModal.classList.contains('visible')) {
    closeEpisodeModal();
  }
});

/**
 * Erzeugt das HTML für eine einzelne Episode in der Übersicht.
 * @param {Object} episode  – Objekt mit title, description, image, spotify
 * @param {number} index    – Laufender Index (0-basiert)
 * @returns {HTMLElement}
 */
function createEpisodeCard(episode, index) {
  const card = document.createElement('div');
  card.className = 'episode-card' + (episode.comingSoon ? ' episode-card--coming-soon' : '');
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');
  card.setAttribute('aria-label', episode.title + (episode.comingSoon ? ' – Demnächst verfügbar' : ' – Details anzeigen'));

  // SVG-Icon: Play oder Uhr für Coming Soon
  const iconSVG = episode.comingSoon
    ? `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/></svg>`
    : `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>`;

  const comingSoonBadge = episode.comingSoon
    ? `<span class="episode-coming-soon-badge">Coming Soon</span>`
    : '';

  card.innerHTML = `
    <img
      src="${episode.image}"
      alt="Cover: ${episode.title}"
      class="episode-cover"
      width="90"
      height="90"
      loading="lazy"
    >
    <div class="episode-info">
      <span class="episode-number">Episode ${index + 1} ${comingSoonBadge}</span>
      <h3 class="episode-title">${episode.title}</h3>
      <p class="episode-desc">${episode.shortDescription || episode.description}</p>
    </div>
    <div class="episode-play-icon" aria-hidden="true">
      ${iconSVG}
    </div>
  `;

  card.addEventListener('click', function () {
    openEpisodeModal(episode, index);
  });

  card.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openEpisodeModal(episode, index);
    }
  });

  return card;
}

/**
 * Rendert alle Episoden in die Liste (antichronologisch: neueste Folge zuerst).
 */
function renderEpisodes() {
  if (!episodesList) return; // Seite hat keinen Episoden-Bereich

  // Container leeren (falls erneut aufgerufen)
  episodesList.innerHTML = '';

  // Antichronologisch: Neueste Folge ganz oben anzeigen
  for (let i = episodes.length - 1; i >= 0; i--) {
    const card = createEpisodeCard(episodes[i], i);
    episodesList.appendChild(card);
  }
}

// Initial rendern
renderEpisodes();


/* ----------------------------------------------------------
   5. Scroll-Animationen (Fade-In)
   ---------------------------------------------------------- */

/**
 * Beobachtet Elemente mit .fade-in und blendet sie ein,
 * sobald sie im Viewport sichtbar werden.
 */
function initScrollAnimations() {
  const fadeElements = document.querySelectorAll('.fade-in');
  const staggerContainers = document.querySelectorAll('.fade-in-stagger');

  // IntersectionObserver für einzelne Elemente
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // nur einmal
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  fadeElements.forEach(function (el) {
    observer.observe(el);
  });

  // Staggered children: jedes Kind einzeln beobachten + verzögern
  staggerContainers.forEach(function (container) {
    const staggerObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // Alle Kinder nacheinander einblenden
          const children = Array.from(entry.target.children);
          children.forEach(function (child, i) {
            setTimeout(function () {
              child.classList.add('visible');
            }, i * 100); // 100ms Versatz pro Kind
          });
          staggerObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -20px 0px'
    });

    staggerObserver.observe(container);
  });
}

initScrollAnimations();


/* ----------------------------------------------------------
   6. Kontaktformular
   (Entfällt, da direkter E-Mail-Link verwendet wird)
   ---------------------------------------------------------- */


/* ----------------------------------------------------------
   7. Aktive Navigation markieren
   ---------------------------------------------------------- */

/**
 * Setzt den .active-Zustand im Off-Canvas-Menü
 * basierend auf dem aktuellen Dateinamen.
 */
function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-links a');

  navLinks.forEach(function (link) {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === currentPage);
  });
}

setActiveNavLink();
