/**
 * Website copy: en / de / gsw.
 *
 */
(function () {
  const STORAGE_KEY = 'knippi-lang';
  const LANGS = ['en', 'de', 'gsw'];

  const catalogs = {
    de: {
      menu: { open: 'Menü öffnen', close: 'Menü schließen' },
      lang: {
        group: 'Sprache',
        en: 'English',
        de: 'Deutsch',
        gsw: 'Schwiizerdütsch',
      },
      nav: {
        overview: 'Allgemein',
        examples: 'Beispiele',
        terms: 'Nutzung',
        privacy: 'Datenschutz',
        contact: 'Kontakt / Impressum',
      },
      hero: {
        headline: 'Weniger ist mehr.',
        lead: 'Knïppi bringt dir die Nostalgie analoger Fotografie auf dein Smartphone: Filmrolle einlegen, fotografieren, drucken. Fast wie früher.',
        shotAlt: 'Ablauf: Filmrolle erstellen, Fotos knipsen, online drucken, analog genießen',
        featuresTitle: 'Features',
        feat1: 'Zeit- und Ortsstempel für deine Bilder',
        feat2: 'Individuelle Hashtags auf jedem Foto',
        feat3: 'Direkter Upload fürs online drucken',
        ctaIos: 'App Store (iOS)',
      },
      android: {
        label: 'Android-Test',
        hint: 'Zuerst der Google-Gruppe beitreten, danach die App über den Play-Testlink laden.',
        title: 'Android-Test: zuerst Gruppe, dann App',
        join: 'Gruppe beitreten',
        load: 'App laden',
      },
      shots: {
        place: 'Ort & Zeitstempel',
        hashtag: 'Hashtag-Funktion',
        vintage: 'Vintage-Modus',
        alt1: 'knïppi App: Sucher mit Filmrolle Sommerurlaub und Zeitstempel',
        alt2: 'Ort- und Zeitstempel auf dem Foto im Sucher',
        alt3: 'Hashtag-Funktion im Sucher',
        alt4: 'Vintage-Modus: Sucher mit Grain, Kratzern und Lichtreflex',
        effects: 'Analog-Effekte',
        alt5: 'Analog-Effekte: dasselbe Foto mit verschiedenen Retrofiltern',
      },
      privacy: {
        heading: 'Datenschutzerklärung',
        asOf: 'Stand: 31. Oktober 2026',
        controller: 'Verantwortlicher',
        contact: 'Kontaktaufnahme',
        contactBody:
          'Wenn du mich per E-Mail kontaktierst, verarbeite ich deine Angaben (E-Mail-Adresse, Inhalt der Nachricht) nur zur Bearbeitung deiner Anfrage.',
        app: 'App',
        appBody1:
          'Knïppi speichert Fotos und Einstellungen nur lokal auf deinem Gerät. Es gibt kein Backend, keine Konten. An mich werden keine personenbezogenen Daten aus der App übermittelt.',
        appBody2:
          'Die App fragt nach Kamera, Mediathek und optional Standort, jeweils nur für die jeweilige Funktion (Fotos aufnehmen, in der Galerie speichern, Ort aufs Foto). Ist GPS an, enthält jedes Foto den genauen Standort in seinen Bilddaten, wie bei der normalen Handykamera. Für den Ortsnamen auf dem Foto schickt die App die Koordinaten an den Ortsdienst deines Geräts (Apple bzw. Google).',
        appBody3:
          'Optionaler Druck-Upload: Fotos gehen nur an dm-Foto (DE) oder Coop Fotoservice (CH), wenn du den Upload selbst startest, und nur die Fotos der gewählten Rollen, samt Bilddaten wie Aufnahmezeit und Standort. Die App öffnet dafür die Webseite des Dienstes und füllt dort das Upload-Formular aus. Anmeldedaten speichert oder überträgt sie nicht, an mich geht nichts. Mit dm und Coop besteht keine Partnerschaft und keine kommerzielle Zusammenarbeit. Es gelten die Datenschutzbestimmungen von <a href="https://www.foto.dm.de/datenschutz" target="_blank" rel="noreferrer">dm-Foto</a> und <a href="https://photo.coop.ch/datenschutz.html" target="_blank" rel="noreferrer">Coop Fotoservice</a>.',
        appStore: 'App-Store',
        appStoreBody:
          'Der Download der App erfolgt über den Apple App Store oder den Google Play Store. Dabei verarbeiten Apple bzw. Google eigene Daten (z. B. Kontodaten, Zahlungsdaten, Geräteinformationen), auf die ich keinen Einfluss habe. Es gelten die Datenschutzbestimmungen des jeweiligen Anbieters:',
        apple: 'Apple',
        google: 'Google',
        appleHref: 'https://www.apple.com/legal/privacy/de-ww/',
        googleHref: 'https://policies.google.com/privacy?hl=de',
        website: 'Website (GitHub Pages)',
        websiteBody:
          'Diese Seite wird bei <strong>GitHub Pages</strong> (GitHub Inc. / Microsoft, USA) gehostet. Beim Aufruf speichert GitHub technisch bedingt Server-Logs (u. a. IP-Adresse). Diese Logs werden nach Angaben von GitHub für einen begrenzten Zeitraum gespeichert und dienen ausschließlich der technischen Bereitstellung sowie Sicherheit der Seite. Details: <a href="https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement" target="_blank" rel="noreferrer">GitHub Privacy Statement</a>.',
        rights: 'Rechte',
        rightsBody:
          'Du hast die Rechte nach der DSGVO (u. a. Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch, Datenübertragbarkeit) sowie das Recht, dich bei einer Aufsichtsbehörde zu beschweren (z. B. BayLDA). Da ich keine App-Daten speichere, gibt es bei mir dazu nichts zu löschen oder auszuhändigen.',
      },
      terms: {
        heading: 'Nutzungsbedingungen',
        asOf: 'Stand: 2. September 2026',
        p1: 'Knïppi ist eine Kamera-App. Mit der Nutzung der App akzeptierst du diese Bedingungen.',
        p2: 'Du nutzt Knïppi auf eigene Gefahr. Ich übernehme keine Verantwortung für verlorene Fotos, kaputte Dateien, Probleme mit Drittanbieter-Diensten oder wenn die App einen schlechten Tag hat.',
        p3: 'Beim Druck-Upload kann die Datei an dm-Foto oder Coop Fotoservice gehen, je nach Land — nicht an mich. Mit dm und Coop gibt es keine Partnerschaft und keine kommerzielle Zusammenarbeit.',
        p4: 'Fotos und Einstellungen bleiben auf deinem Gerät. Wenn du zum Druck hochlädst, gelten die Regeln des Anbieters.',
        p5: 'Fragen: <a href="mailto:knippi.analogkamera@outlook.com">knippi.analogkamera@outlook.com</a>',
      },
      imprint: {
        heading: 'Impressum',
        legal: 'Angaben gemäß § 5 DDG',
        contact: 'Kontakt',
        responsible: 'Verantwortlich für den Inhalt',
        responsibleBody: 'Sebastian Rosenzweig, Anschrift wie oben',
      },
      footer: { made: 'Entwickelt mit ❤️ in Erlangen.', licenses: 'Lizenzen' },
    },
    en: {
      menu: { open: 'Open menu', close: 'Close menu' },
      lang: {
        group: 'Language',
        en: 'English',
        de: 'Deutsch',
        gsw: 'Schwiizerdütsch',
      },
      nav: {
        overview: 'Overview',
        examples: 'Examples',
        terms: 'Terms',
        privacy: 'Privacy',
        contact: 'Contact / Imprint',
      },
      hero: {
        headline: 'Less is more.',
        lead: 'Knïppi brings analog photography nostalgia to your phone: load a film roll, shoot, print. Almost like it used to be.',
        shotAlt: 'Flow: create a film roll, take photos, print online, enjoy analog',
        featuresTitle: 'Features',
        feat1: 'Date and place stamps on your photos',
        feat2: 'Custom hashtags on every photo',
        feat3: 'Direct upload for online printing',
        ctaIos: 'App Store (iOS)',
      },
      android: {
        label: 'Android test',
        hint: 'Join the Google Group first, then load the app from the Play testing link.',
        title: 'Android test: group first, then the app',
        join: 'Join the group',
        load: 'Get the app',
      },
      shots: {
        place: 'Place & date stamp',
        hashtag: 'Hashtag',
        vintage: 'Vintage mode',
        alt1: 'knïppi app: viewfinder with Summer Holidays film roll and date stamp',
        alt2: 'Place and date stamp on the photo in the viewfinder',
        alt3: 'Hashtag in the viewfinder',
        alt4: 'Vintage mode: viewfinder with grain, scratches and light leak',
        effects: 'Analog effects',
        alt5: 'Analog effects: the same photo with different retro filters',
      },
      privacy: {
        heading: 'Privacy policy',
        asOf: 'As of: 31 October 2026',
        controller: 'Controller',
        contact: 'Getting in touch',
        contactBody:
          'If you email me, I only use your details (email address, message) to handle your request.',
        app: 'App',
        appBody1:
          'Knïppi stores photos and settings only locally on your device. There is no backend, no accounts. No personal data from the app is sent to me.',
        appBody2:
          'The app asks for camera, photo library and optionally location, each only for that feature (taking photos, saving to the gallery, place on the photo). With GPS on, every photo contains the exact location in its image data, as with the normal phone camera. For the place name on the photo, the app sends the coordinates to your device\'s location service (Apple or Google).',
        appBody3:
          'Optional print upload: photos only go to dm-Foto (DE) or Coop Fotoservice (CH) when you start the upload yourself, and only the photos of the selected rolls, including image data such as capture time and location. For this, the app opens the service\'s website and fills in its upload form. It does not store or transmit any login data, and nothing goes to me. There is no partnership or commercial cooperation with dm or Coop. The privacy policies of <a href="https://www.foto.dm.de/datenschutz" target="_blank" rel="noreferrer">dm-Foto</a> and <a href="https://photo.coop.ch/datenschutz.html" target="_blank" rel="noreferrer">Coop Fotoservice</a> apply.',
        appStore: 'App Store',
        appStoreBody:
          'The app is downloaded through the Apple App Store or Google Play Store. Apple or Google process their own data (e.g. account data, payment data, device information), which I have no control over. The privacy policy of the respective provider applies:',
        apple: 'Apple',
        google: 'Google',
        appleHref: 'https://www.apple.com/legal/privacy/',
        googleHref: 'https://policies.google.com/privacy?hl=en',
        website: 'Website (GitHub Pages)',
        websiteBody:
          'This site is hosted on <strong>GitHub Pages</strong> (GitHub Inc. / Microsoft, USA). When you visit, GitHub stores server logs for technical reasons (including IP address). According to GitHub these logs are kept for a limited time and are used only to serve and secure the site. Details: <a href="https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement" target="_blank" rel="noreferrer">GitHub Privacy Statement</a>.',
        rights: 'Rights',
        rightsBody:
          'You have rights under the GDPR (including access, rectification, erasure, restriction, objection, data portability) and the right to lodge a complaint with a supervisory authority (e.g. BayLDA). Because I do not store app data, there is nothing for me to erase or hand over.',
      },
      terms: {
        heading: 'Terms of Service',
        asOf: 'As of: 2 September 2026',
        p1: 'Knïppi is a camera app. By using it you accept these terms.',
        p2: 'You use Knïppi at your own risk. I don’t take responsibility for lost photos, broken files, problems with third-party services, or the app having a bad day.',
        p3: 'If you upload for print, the file may go to dm-Foto or Coop Fotoservice, depending on country — not to me. No partnership or commercial cooperation with dm or Coop.',
        p4: 'Photos and settings stay on your device. If you upload for print, that provider’s rules apply.',
        p5: 'Questions: <a href="mailto:knippi.analogkamera@outlook.com">knippi.analogkamera@outlook.com</a>',
      },
      imprint: {
        heading: 'Imprint',
        legal: 'Angaben gemäß § 5 DDG',
        contact: 'Contact',
        responsible: 'Responsible for the content',
        responsibleBody: 'Sebastian Rosenzweig, address as above',
      },
      footer: { made: 'Made with ❤️ in Erlangen.', licenses: 'Licenses' },
    },
    gsw: {
      menu: { open: 'Menü uufmache', close: 'Menü zue' },
      lang: {
        group: 'Spraach',
        en: 'English',
        de: 'Deutsch',
        gsw: 'Schwiizerdütsch',
      },
      nav: {
        overview: 'Allgmein',
        examples: 'Biispiil',
        terms: 'Nutzig',
        privacy: 'Dateschutz',
        contact: 'Kontakt / Impressum',
      },
      hero: {
        headline: 'Weniger isch meh.',
        lead: 'Knïppi bringt der d Nostalgi vo analoge Fotografii uf dis Smartphone: Filmrolle iileege, fotografiere, drucke. Fast wie früener.',
        shotAlt: 'Ablauf: Filmrolle erstelle, Fotos knipse, online drucke, analog gniesse',
        featuresTitle: 'Features',
        feat1: 'Ziit- und Ortsstämpel für dini Bilder',
        feat2: 'Individuelli Hashtags uf jedem Foto',
        feat3: 'Direkt ufelade zum online drucke',
        ctaIos: 'App Store (iOS)',
      },
      android: {
        label: 'Android-Test',
        hint: 'Zerscht de Google-Gruppe biitrete, denn d App über de Play-Testlink lade.',
        title: 'Android-Test: zerscht Gruppe, denn d App',
        join: 'Gruppe biitrete',
        load: 'App lade',
      },
      shots: {
        place: 'Ort & Ziitstämpel',
        hashtag: 'Hashtag-Funkzion',
        vintage: 'Vintage-Modus',
        alt1: 'knïppi App: Suecher mit Filmrolle Summerferie und Ziitstämpel',
        alt2: 'Ort- und Ziitstämpel uf em Foto im Suecher',
        alt3: 'Hashtag-Funkzion im Suecher',
        alt4: 'Vintage-Modus: Suecher mit Grain, Chratzer und Liechtreflex',
        effects: 'Analog-Effekt',
        alt5: 'Analog-Effekt: s gliiche Foto mit verschiedene Retrofilter',
      },
      privacy: {
        heading: 'Dateschutzerklärig',
        asOf: 'Stand: 31. Oktober 2026',
        controller: 'Verantwortliche',
        contact: 'Kontaktufnaam',
        contactBody:
          'Wänn du mich per E-Mail kontaktierst, verarbeit i dini Aagabe (E-Mail-Adrässe, Inhalt vo de Nachricht) nur zum dini Aafrog bearbeite.',
        app: 'App',
        appBody1:
          'Knïppi spycheret Fotos und Iistellige nur lokal uf dim Grät. Es git keis Backend, kei Konte. A mich wärded kei persönlichi Date us de App übermittlet.',
        appBody2:
          'D App fröget nach Kamera, Mediathek und optional Standort, jewiils nur für d Funkzion (Fotos ufnee, i de Galerie spychere, Ort ufs Foto). Isch GPS aa, het jedes Foto de gnaui Standort i sine Bilddate, wie bi de normale Handykamera. Für de Ortsname uf em Foto schickt d App d Koordinate a de Ortsdienscht vo dim Gerät (Apple bzw. Google).',
        appBody3:
          'Optionals Druck-Ufelade: Fotos gönd nur a dm-Foto (DE) oder Coop Fotoservice (CH), wenn du s Ufelade sälber startisch, und nur d Fotos vo de gwählte Rolle, mitsamt Bilddate wie Ufnahmeziit und Standort. D App öffnet defür d Websiite vom Dienscht und füllt det s Ufelade-Formular us. Aamäldedate spycheret oder überträit si nöd, a mich gaht nüt. Mit dm und Coop git s kei Partnerschaft und kei kommerzielli Zämearbet. Es gälted d Dateschutzbestimmige vo <a href="https://www.foto.dm.de/datenschutz" target="_blank" rel="noreferrer">dm-Foto</a> und <a href="https://photo.coop.ch/datenschutz.html" target="_blank" rel="noreferrer">Coop Fotoservice</a>.',
        appStore: 'App-Store',
        appStoreBody:
          'De Download vo de App lauft über de Apple App Store oder de Google Play Store. Debii verarbeited Apple bzw. Google eigeni Date (z. B. Kontodate, Zaaligsdate, Grätinformatione), uf die ich kei Iifluss ha. Es gälted d Dateschutzbestimmige vom jewiilige Aabieter:',
        apple: 'Apple',
        google: 'Google',
        appleHref: 'https://www.apple.com/legal/privacy/de-ww/',
        googleHref: 'https://policies.google.com/privacy?hl=de',
        website: 'Website (GitHub Pages)',
        websiteBody:
          'Die Siite wird bi <strong>GitHub Pages</strong> (GitHub Inc. / Microsoft, USA) ghoschtet. Bim Ufruef spycheret GitHub us technische Gründ Server-Logs (u. a. IP-Adrässe). Die Logs wärded nach Aagabe vo GitHub für e begränzti Ziit gspycheret und diened nur de technische Bereitstellig und de Sicherheit vo de Siite. Details: <a href="https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement" target="_blank" rel="noreferrer">GitHub Privacy Statement</a>.',
        rights: 'Rächt',
        rightsBody:
          'Du hesch d Rächt nach de DSGVO (u. a. Uuskunft, Berichtigig, Löschig, Iischränkig, Widerspruch, Dateüberträitbarkeit) und s Rächt, dich bi ere Uufsichtsbehörd z beschwäre (z. B. BayLDA). Wil ich kei App-Date spychere, git s bi mir nüt zum lösche oder aashändige.',
      },
      terms: {
        heading: 'Nutzigsbedingige',
        asOf: 'Stand: 2. Septämber 2026',
        p1: 'Knïppi isch e Kamera-App. Wänn du si bruchsch, akzeptierst du die Bedingige.',
        p2: 'Du bruchsch Knïppi uf eigeni Gfahr. Ich übernimm kei Verantwortig für verloreni Fotos, kaputti Dateie, Problem mit Drittaabieter-Dienscht oder wänn d App en schlechte Tag hät.',
        p3: 'Bim Druck-Ufelade cha d Datei a dm-Foto oder Coop Fotoservice goh, je nach Land — nöd a mich. Mit dm und Coop git s kei Partnerschaft und kei kommerzielli Zämearbet.',
        p4: 'Fotos und Iistellige bliibed uf dim Grät. Wänn du zum Druck ufeladisch, gälted d Regle vom Aabieter.',
        p5: 'Frooge: <a href="mailto:knippi.analogkamera@outlook.com">knippi.analogkamera@outlook.com</a>',
      },
      imprint: {
        heading: 'Impressum',
        legal: 'Angaben gemäß § 5 DDG',
        contact: 'Kontakt',
        responsible: 'Verantwortlich für den Inhalt',
        responsibleBody: 'Sebastian Rosenzweig, Anschrift wie oben',
      },
      footer: { made: 'Mit ❤️ entwicklet z Erlange.', licenses: 'Lizänze' },
    },
  };

  function lookup(obj, path) {
    return path.split('.').reduce(function (cur, key) {
      return cur == null ? cur : cur[key];
    }, obj);
  }

  function isLang(value) {
    return LANGS.indexOf(value) !== -1;
  }

  /** Same mapping as the app: de-CH → gsw, other de → de, en → en, else en. */
  function mapLanguageTag(tag) {
    if (!tag) return 'en';
    var lower = String(tag).replace(/_/g, '-').toLowerCase();
    if (lower === 'gsw' || lower.indexOf('gsw-') === 0) return 'gsw';
    if (lower === 'de-ch' || lower.indexOf('de-ch-') === 0) return 'gsw';
    if (lower === 'de' || lower.indexOf('de-') === 0) return 'de';
    if (lower === 'en' || lower.indexOf('en-') === 0) return 'en';
    return 'en';
  }

  function detectLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (isLang(saved)) return saved;
    } catch (e) { /* ignore */ }
    var nav = navigator.languages && navigator.languages.length
      ? navigator.languages[0]
      : navigator.language;
    return mapLanguageTag(nav);
  }

  var current = detectLang();
  var listeners = [];

  function t(key) {
    var val = lookup(catalogs[current], key);
    if (val == null) val = lookup(catalogs.de, key);
    return val == null ? key : val;
  }

  function apply(lang) {
    if (!isLang(lang)) return;
    current = lang;
    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = lookup(catalogs[lang], el.getAttribute('data-i18n'));
      if (val != null) el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var val = lookup(catalogs[lang], el.getAttribute('data-i18n-html'));
      if (val != null) el.innerHTML = val;
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var val = lookup(catalogs[lang], el.getAttribute('data-i18n-alt'));
      if (val != null) el.setAttribute('alt', val);
    });
    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      var val = lookup(catalogs[lang], el.getAttribute('data-i18n-title'));
      if (val != null) el.setAttribute('title', val);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var val = lookup(catalogs[lang], el.getAttribute('data-i18n-aria'));
      if (val != null) el.setAttribute('aria-label', val);
    });
    // Videos exist in German and English only: video/<name>-<de|en>.mp4 (+ .jpg poster); Swiss German gets German
    document.querySelectorAll('[data-i18n-video]').forEach(function (el) {
      var base = 'video/' + el.getAttribute('data-i18n-video') + '-' + (lang === 'en' ? 'en' : 'de');
      if (el.getAttribute('src') === base + '.mp4') return;
      el.setAttribute('poster', base + '.jpg');
      el.setAttribute('src', base + '.mp4');
    });
    // Screenshots exist once per language: imgs/<lang>/<file>
    document.querySelectorAll('[data-i18n-img]').forEach(function (el) {
      el.setAttribute('src', 'imgs/' + lang + '/' + el.getAttribute('data-i18n-img'));
    });
    document.querySelectorAll('[data-i18n-href]').forEach(function (el) {
      var val = lookup(catalogs[lang], el.getAttribute('data-i18n-href'));
      if (val != null) {
        el.setAttribute('href', val);
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      var on = btn.getAttribute('data-lang-btn') === lang;
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.classList.toggle('is-active', on);
    });

    var menuToggle = document.getElementById('menu-toggle');
    if (menuToggle) {
      var open = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-label', t(open ? 'menu.close' : 'menu.open'));
    }

    listeners.forEach(function (fn) {
      fn(lang);
    });
  }

  function setLang(lang) {
    if (!isLang(lang) || lang === current) {
      apply(lang);
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) { /* ignore */ }
    apply(lang);
  }

  function onChange(fn) {
    listeners.push(fn);
  }

  document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setLang(btn.getAttribute('data-lang-btn'));
    });
  });

  apply(current);

  window.knippiI18n = { t: t, setLang: setLang, getLang: function () { return current; }, onChange: onChange };
})();
