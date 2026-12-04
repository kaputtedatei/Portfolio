class Carousel {
 constructor(element, imagePrefix, totalImages, startIndex = 1) {
   this.element = element;
   this.imagePrefix = imagePrefix;
   this.totalImages = totalImages;
   this.currentIndex = startIndex;
   this.startIndex = startIndex;
   this.img = element.querySelector('img');
   this.element.addEventListener('click', (e) => this.handleClick(e));
 }

 handleClick(e) {
   const rect = this.element.getBoundingClientRect();
   const clickX = e.clientX - rect.left;
   if (clickX < rect.width / 2) {
     this.prev();
   } else {
     this.next();
   }
 }

 next() {
   this.currentIndex++;
   if (this.currentIndex > this.startIndex + this.totalImages - 1) {
     this.currentIndex = this.startIndex;
   }
   this.img.src = `${this.imagePrefix}${this.currentIndex}.jpg`;
 }

 prev() {
   this.currentIndex--;
   if (this.currentIndex < this.startIndex) {
     this.currentIndex = this.startIndex + this.totalImages - 1;
   }
   this.img.src = `${this.imagePrefix}${this.currentIndex}.jpg`;
 }
}

const DETAILS = {
      'BA': {
        title: 'Bachelorarbeit',
        html: `<div class="index-detail">

              <img src="bilder/work/ba2.jpg">
              <figcaption>
              Fertiges Magazin  „Wie überlebe ich mit Smartphone? Ein postdigitaler Survival-Guide"<br>  
              <a href="https://www.diploma-ac.de/projekte/wie-ueberlebe-ich-mit-smartphone/" target="_blank" rel="noopener noreferrer"> → Website der FH Werkschau </a>
              </figcaption>
              
              <div class="image-3">
              <div> 
                <img src="bilder/work/ba_hand.jpg">
                <figcaption>
                Cover der Publikation mit Spiegelfolie <br>
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/ba_hand3.jpg">
              </div>
              <div> 
                <img src="bilder/work/ba_hand2.jpg">
                </div>
              </div>

                            <h2>
              Dieses Magazin ist im Rahmen meiner Bachelorarbeit entstanden und setzt sich mit zentralen Fragestellungen des Digitalzeitalters auseinander. 
              Es beleuchtet unsere alltägliche Smartphone-Nutzung auf spielerische und zugleich kritische Weise, wobei die sozialen Medien im Fokus stehen. 
              </h2>
              <h2 style="text-indent: 5em;">
              Durch suchtförderndes Design ziehen uns TikTok, Instagram und Co. oft in endlose Scroll-Schleifen und rauben uns wertvolle Zeit. 
              Außerdem erschweren die Verbreitung von Desinformation und der wachsende Einfluss von KI es uns, online Fakten zu erkennen.
              Die Publikation dient hierbei als Hilfestellung, um den digitalen Raum sicher und reflektiert zu navigieren, und bietet praxisnahe Tipps 
              in den Bereichen Medienkompetenz, Gewohnheitsbildung und Achtsamkeit. Durch Quizze und Persönlichkeitstests werden die Lesenden aktiv 
              eingebunden und interaktive Elemente digitaler Plattformen aufgegriffen.
              </h2>



              <img src="bilder/work/ba_heart.jpg">
              <figcaption>
              Einblicke in Einzelseiten des Magazins <br>
              </figcaption>

              <div class="image-2">
              <div> 
                <img src="bilder/work/ba_hand5.jpg">
                <figcaption>
                eine der fünf Kapitelseiten <br>
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/ba_hand4.jpg">
                <figcaption>
                Zwischenseite mit typografischem Experiment <br>
                </figcaption>
              </div>
              </div>


              <img src="bilder/work/ba_product.jpg">
              <figcaption>
              Typografische Zwischenseiten mit persönlichen Gedanken und Kommentaren zu zuvor verwendeten Artikeln <br>
              </figcaption>


              <div class="image-2">
              <div> 
                <img src="bilder/work/ba3.jpg">
                <figcaption>
                Ausschnitt im Cover erinnert an spiegelndes Smartphone <br>
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/ba4.jpg">
                <figcaption>
                verschiedenfarbige Ränder unterteilen die fünf Kapitel <br>
                </figcaption>
              </div>
              </div>


              <div class="image-3">
              <div> 
                <img src="bilder/work/ba_ausstellung3.jpg">
                <figcaption>
                Ausgestelltes Magazin auf der Diploma-Ausstellung der FH Aachen, 2025 <br>
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/ba_ausstellung2.jpg">
              </div>
              <div> 
                <img src="bilder/work/ba_ausstellung1.jpg">
                </div>
              </div>


              <h2>
              „Reel: weiterscrollen. Tinder-Profil: wegswipen. Song: skippen. Trendy Kleidung: bestellen und nach einem Jahr wegwerfen. Job: wechseln. Beziehung: beenden, um neue Erfahrungen zu machen. Planeten: zerstören und abwarten, ob er wie durch ein Wunder gerettet wird.
              Scrollen wir durch unser Leben wie durch einen endlosen Feed, ständig auf der Suche nach dem nächsten kleinen Dopaminschub? Leiden wir alle an einer postdigitalen, universellen Bindungsstörung?
              Wir wissen, dass unsere Bildschirmzeiten zu hoch sind und wir Freunde, Familie, Hobbys und letztlich uns selbst vernachlässigen. 
              </h2>
              <h2 style="text-indent: 5em;">
              Warum ändern wir dann nichts? Warum fällt es uns so schwer, aus diesem digitalen Labyrinth von Bildern, Videos, Likes und Nachrichten zu entkommen? Treffen wir nur noch triviale Entscheidungen – scroll, like, save – um relevanten Entscheidungen aus dem Weg zu gehen? Sind wir zu impulsgesteuerten Hedonisten geworden? Richten wir unser ganzes Leben auf das Konsumieren von Waren und Medieninhalten aus? Wählen wir unsere Vorlieben bloß aus einem Pool an Online-Trends aus?
              Ist es uns zu anstrengend, uns mit uns selbst auseinanderzusetzen? Sind wir schlichtweg zu faul geworden, Vereinen oder Gemeinden beizutreten? Woran glauben wir noch? Haben wir überhaupt noch die Kontrolle über unsere Smartphone-Nutzung? Oder liegt es in der Verantwortung von Tech-Konzernen wie Meta, Abläufe in den sozialen Medien ethischer und weniger suchtfördernd zu gestalten?
              Wie können wir die Kontrolle zurückerlangen?
              Was können wir tun?"
              </h2>


              <img src="bilder/work/ba_doppelseiten.jpg">
              <figcaption>
              Meine Lieblings-Doppelseiten des Magazins :) <br>
              </figcaption>




              <img src="bilder/work/ba_text.jpg">     
              <figcaption>
              Einblicke in Einzelseiten des Magazins <br>
              </figcaption>

              

              <h2 style="color: #00f !important;">
              Hier kannst du dich durch die Inhalte des Hefts klicken. :) <br>
              Klick auf rechte Bildhälfte: nächste Seite, linke Bildhälfte: vorherige Seite.
              </h2>


              <div class="carousel">
                  <img src="bilder/work/14Mag3.jpg">
              </div>



              </div>`,
        
    init: function() {
        new Carousel(document.querySelector('.carousel'), 'bilder/work/14Mag', 119, 3);
    }
      },

      'SMI': {
        title: 'Social Media Index',
        html: `<div class="index-detail">

              <h2> <a href="https://kaputtedatei.github.io/SMI/" target="_blank" rel="noopener noreferrer"> → Social Media Index </a> </h2>


              <h2 style="margin-top: 2em;">
              Der SMI (Social Media Index) ist eine Sammlung von Social Media
              Plattformen, die sortiert und gefiltert werden können. Er verfügt über die experimentell gecodeten Seiten index.html, hof.html und glossar.hmtl.
              Mein Ziel für dieses Projekt war es, die Grundlagen von HTML und CSS zu erlernen. Parallel habe ich erprobt, inwiefern man als Designer*in Webdesign neu interpretieren und mit Fehlern im Code arbeiten kann.
              </h2>


              <img src="bilder/work/smi_index.jpg">
              <figcaption>
              Startseite des Social Media Index <br>
              </figcaption>

              <img src="bilder/work/smi_index_read.jpg">
              <figcaption>
              Startseite Index mit vergrößerter #col1 <br>
              </figcaption>
              
              <img src="bilder/work/smi_hof.jpg">
              <figcaption>
              Unterseite „Hall of Fame“ <br>
              </figcaption>

              <img src="bilder/work/smi_glossar.jpg">
              <figcaption>
              Unterseite „Glossar“ <br>
              </figcaption>


              <h2 style="margin-top: 2em;">
              Was ich durch den SMI gelernt habe, habe ich in einem Begleitheft festgehalten. Es lässt sich als eine grundlegende Anleitung zur Erstellung von Websites mithilfe von Code lesen. Durch das Erstellen des Hefts habe ich mich deutlich mehr mit HTML und CSS auseinandergesetzt, als ich es sonst getan hätte. Auch die Stellen des Codes, die KI für mich geschrieben hat, habe ich versucht nachzuvollziehen.
              </h2>


              <img src="bilder/work/smi_buch4.jpg">


              <div class="image-2">
              <div> 
                <img src="bilder/work/smi_buch2.jpg">
                <figcaption>
                Bund des Anleitunghefts zu „Social Media Index“ <br>
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/smi_buch3.jpg">
                <figcaption>
                Rückseite des Anleitungshefts <br>
                </figcaption>
              </div>
              </div>


              <img src="bilder/work/smi_buch6.jpg">


              <img src="bilder/work/smi_buch7.jpg">
              <figcaption>
              Inhalte des Glossars, Zuordnung zu HTML, CSS oder JavaScript <br>
              </figcaption>


              <div class="image-2">
              <div> 
                <img src="bilder/work/smi_code2.jpg">
                <figcaption>
                Experiment mit Ausschnitt des Codes auf Transparentpapier <br>
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/smi_code3.jpg">
                <figcaption>
                Ausschnitte aus glossar.css und style.css <br>
                </figcaption>
              </div>
              </div>



              <h2 style="color: #00f !important;">
              Hier kannst du dich durch die Inhalte des Hefts klicken. :) <br>
              Klick auf rechte Bildhälfte: nächste Seite, linke Bildhälfte: vorherige Seite.
              </h2>

              <div class="carousel">
                  <img src="bilder/work/SMI_Heft_Doppelseiten2.jpg">
              </div>


              </div>`,
        init: function() {
          new Carousel(
            document.querySelector('.carousel'),
            'bilder/work/SMI_Heft_Doppelseiten',
            55,
            2
          );
        }
      },
    
      'M': {
        title: 'Mañana',
        html: `<div class="index-detail">

              <img src="bilder/work/m_versalien.jpg">
              <figcaption>
              Versalien von Mañana
              </figcaption>


              <h2>
              Eine eigene Font entwerfen? Hat jede*r Designer*in mal versucht. Mañana is noch ein Work-in-Progress. 
              Sie zeichnet sich vor allem durch den starken Kontrast zwischen Kantigkeit und Rundung aus. 
              Auch wenn Mañana groß skaliert schick und erfrischend wirkt, eignet sie sich durch fehlendes Kerning noch nicht als Font für Fließtexte.
              Wer Lust hat, mir beim Fertigstellen von Mañana zu helfen, kann sich gerne melden. :))
              </h2>




              <section class="font-tester">
                      <div class="ft-controls">
                      <div class="ft-preview" contenteditable="true" spellcheck="false">
                        Jinxed wizards pluck ivy from the big quilt.
                      </div>

                        <label>
                          Schriftgröße
                          <input type="range" class="ft-size" min="40" max="200" value="80">
                          <output>80 px</output>
                        </label>

                        <label class="ft-check">
                          <input type="checkbox" class="ft-caps">
                          All Caps
                        </label>
                      </div>


                    </section>

              

              <img src="bilder/work/m_collage.jpg">
              <figcaption>
              Zusammemgesetzte Buchstaben und Schriftzeichen von Mañana, <br> einer mal abgerundeten, mal eckigen Groteskschrift
              </figcaption>


              <div class="image-2">
              <div> 
                <img src="bilder/work/m_q.jpg">
                <figcaption>
                Sexy „Q“ <3
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/m_minuskeln.jpg">
                <figcaption>
                Minuskeln von Mañana <br>
                </figcaption>
              </div>
              </div>


              <h2>
              Wie wiegt man geometrische Richtigkeit gegen optische Korrektheit ab? Ohne viel Erfahrung im Type-Design fällt es mir schwer, eine Balance zu finden.
              Welche Buchstaben müssen optisch breiter oder schmaler sein als andere, damit das Gesamtbild stimmt? Hoffentlich kann ich hier bald noch Vieles dazulernen. :))
              </h2>

              <img src="bilder/work/m_test.jpg">
              <figcaption>
              Ligaturen und Sonderzeichen
              </figcaption>


              <img src="bilder/work/m_fliesstext.jpg">
              <figcaption>
              Mañana verwendet in einem Fließtext, sichtbare Unstimmigkeit durch Kerning <br>
              </figcaption>

              </div>`
      },
      
      'KM': {
        title: 'København og Malmø',
        html: `<div class="index-detail">

              <img src="bilder/work/km_fahrrad.jpg">
              <figcaption>
              Fahrradfahrerin in Kopenhagen
              </figcaption>


              <h2>
              Bei einem kurzen Trip nach Kopenhagen und Malmö sind mir vor allem die Farbwelten der beiden Städte aufgefallen. 
              Während in der modernen skandinavischen Architektur vor allem Grautöne verwendet werden, 
              weisen Gebäude in skandinavischen Altstädten eine hellbeige Farbe auf. So ergab sich in der tiefstehenden Herbstsonne ein harmonisches 
              Gesamtbild aus kühlen und warmen Tönen.
              </h2>



              <img src="bilder/work/km_turm.jpg">
              <figcaption>
              Turning Torso in Malmö, Schweden 
              </figcaption>


              <div class="image-2">
              <div> 
                <img src="bilder/work/km_kanu.jpg">
                <figcaption>
                Kanufahrerinnen im einem Kanal, Kopenhagen <br>
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/km_hafen.jpg">
                <figcaption>
                Nyhaven, Kopenhagen <br>
                </figcaption>
              </div>
              </div>


              <img src="bilder/work/km_linien.jpg">
              <figcaption>
              Park in Kopenhagen, beliebter Selfie-Hotspot für Touristen, <br> gleichzeitig aber auch Spielplatz für einheimische Kinder
              </figcaption>


              <div class="image-2">
              <div> 
                <img src="bilder/work/km_mast.jpg">
              </div>
              <div> 
                <img src="bilder/work/km_theater.jpg">
                <figcaption>
                Theater, Kopenhagen <br>
                </figcaption>
              </div>
              </div>
              

              <img src="bilder/work/km_flohmarkt.jpg">
              <figcaption>
              Sonntagsflohmarkt, Kopenhagen <br>
              </figcaption>

              <div class="image-3">
                <div> 
                    <img src="bilder/work/km_wasser.jpg">
                </div>
                <div> 
                    <img src="bilder/work/km_fenster.jpg">
                </div>
                <img src="bilder/work/km_spiegelung.jpg">
                </div>
              </div>

              </div>`
      },
      
      'NR': {
        title: 'Napoli e Roma',
        html: `<div class="index-detail">

              <img src="bilder/work/nr_skyline.jpg">
              <figcaption>
              Skyline von Rom, gesehen vom Vittoriano, Italien
              </figcaption>


              <h2>
              Neue Orte erkunde ich gerne durch meine Kamera. Indem ich alltägliche Situationen festhalte, 
              versuche ich mich einer Stadt und deren Bewohnern zu nähern. Dabei faszinieren mich vor allem Verkehr, 
              Architektur und andere Faktoren, die den Rahmen des Zusammenlebens bilden.
              </h2>

              
              <div class="image-2">
              <div> 
                <img src="bilder/work/nr_ruinen.jpg">
                <figcaption>
                Ruinen des Forum Romanum, Rom <br>
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/nr_ausgrabung.jpg">
                <figcaption>
                <br>
                </figcaption>
              </div>
              </div>


              <img src="bilder/work/nr_treppe.jpg">
              <figcaption>
              Blick von den Spanischen Treppen, Rom
              </figcaption>


              <div class="image-3">
                <div> 
                    <img src="bilder/work/nr_kirche.jpg">
                </div>
                <div> 
                    <img src="bilder/work/nr_schatten.jpg">
                </div>
                <div>
                    <img src="bilder/work/nr_flagge.jpg">
                    <figcaption>
                    Aussicht vom Vittoriano, Rom
                    </figcaption>
                </div>
              </div>


              <div class="image-3">
                <div> 
                    <img src="bilder/work/nr_statue.jpg">
                </div>
                <div> 
                    <img src="bilder/work/nr_ausblick.jpg">
                </div>
                <div>
                    <img src="bilder/work/nr_paar.jpg">
                </div>
              </div>


              <h2>
              Während Neapel für mich authentisches italienisches Chaos repräsentiert, 
              so überzeugt Italiens Hauptstadt vor allem durch ihr Kulturerbe. Doch vermisste ich dort die selbst 
              gemachten Schreine an Hausfassaden, die im Wind wehende Wäsche und die energetischen, gesprächigen Neapolitaner.
              Anders als in Neapel faszinierten mich in Rom nicht die Einheimischen, sondern die Architektur. 
              Und die Touristen, die das Kolosseum, die Spanische Treppe und den Trevibrunnen überschwemmen. 
              Was macht das mit einer Stadt? 
              </h2>             


              <div class="image-2">
              <div> 
                <img src="bilder/work/nr_brunnen.jpg" >
                <figcaption >
                Romantik am Trevibrunnen, Rom <br>
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/nr_touristin.jpg" >
                <figcaption >
                Urlaubsfotos auf den Spanischen Treppen, Rom
                </figcaption>
              </div>
              </div>


              <img src="bilder/work/nr_motorrad.jpg">
              <figcaption>
              Paar auf Motorrad, Neapel
              </figcaption>


              <div class="image-3" >
                <div> 
                    <img src="bilder/work/nr_rost.jpg" >
                </div>
                <div> 
                    <img src="bilder/work/nr_stadt.jpg">
                </div>
                <div>
                <img src="bilder/work/nr_wand.jpg" >
                </div>
              </div>


              <img src="bilder/work/nr_hafen.jpg">
              <figcaption>
              Nächtlicher Hafen mit dem Schatten des Vesuv, Neapel <br>
              </figcaption>

              </div>`
      },
      
      'SR': {
        title: 'Schall und Rauch',
        html: `<div class="index-detail">



              <h2>
              Muss für Technoparties immer mit schwarz-roten Mustern, zackigen Tribals und futuristischen Animationen geworben werden? 
              Nö. Es gibt einige Veranstaltungen, bei denen eine offene, warme Atmosphäre, der Austausch zwischen 
              Musiker*innen und Experimentierfreudigkeit im Vordergrund stehen. Es geht darum, zusammenzufinden und Spaß zu haben.
              </h2>
              <h2>
              Die geschwungene Wortmarke leitet sich von der wellenartigen Bewegung von Rauchschwaden und Tonwellen ab. 
              Währenddessen wird durch die Farbigkeit betont, dass es sich um eine verspielte, bunte Veranstaltung handelt, 
              bei der jede*r willkommen ist.
              </h2>


              <div class="image-2">
              <div> 
                <video class="dynamic-image" style="width: 100%; margin-top: 0em;" autoplay muted loop> <source src="bilder/work/sr_reel1.mp4" type="video/mp4">
                </video>
                <figcaption>
                Veranstaltungsreel 1 <br> Portraits von Paaradox by Daniel Méndez Partida
                </figcaption>
              </div>
              <div> 
                <video class="dynamic-image" style="width: 100%; margin-top: 0em;" autoplay muted loop> <source src="bilder/work/sr_reel2.mp4" type="video/mp4">
                </video>
                <figcaption>
                Veranstaltungsreel 2 <br>
                </figcaption>
              </div>
              </div>

              <img src="bilder/work/sr_logo.png" style="margin-top: 4em; margin-bottom: 2em;">

              <img src="bilder/work/sr_entwuerfe.jpg">
              <figcaption>
              Scribbles und erste Logo-Entwürfe <br>
              </figcaption>




              <img src="bilder/work/sr_poster.jpg">
              <figcaption>
              Poster der nächsten Veranstaltungen, Aachen <br>
              </figcaption>

              </div>`
      },
          
      'VR': {
        title: 'Vintage Revivals',
        html: `<div class="index-detail">

              <img src="bilder/work/vr_logo.png">

              <h2>
              Mode inspiriert und verbindet uns. Dafür muss sie an keinen Ort, kein Geschlecht und vor allem an keinen Zeitpunkt 
              gebunden sein. Und das ist auch gut so: Während Fashion-Trends alle 30 Jahre wiederkommen, tun unsere Ressourcen das nicht. 
              </h2>
              <h2 style="text-indent: 5em;">
              Vintage Revivals ist eine deutsche Einzelhandelskette im Bereich Secondhand-Fashion, die sich durch eine vielfältige 
              Auswahl und hohe Qualität der Produkte auszeichnet. Um sich von Erscheinungsbildern vergleichbarer Marken abzuheben, 
              werden in diesem Gestaltungskonzept die Aspekte der Kultur und des Zusammenkommens hervorgehoben. Es wird vermittelt, 
              dass der Kauf von gebrauchter Kleidung nicht nur nachhaltig ist, sondern jedes einzelne Kleidungsstück auch etwas 
              sehr Persönliches, eine eigene Geschichte mit sich bringt.
              </h2>


              <img src="bilder/work/vr_farben.png">
              <figcaption>
              Farbigkeit in Kombination mit Logos des fiktiven Rebrandings
              </figcaption>


              <img src="bilder/work/vr_gedrucktes.jpg">
              <figcaption>
              Visitenkarten
              </figcaption>


              <div class="image-2">
              <div> 
                <img src="bilder/work/vr_preisschild.jpg">
                <figcaption>
                Preisschild
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/vr_visitenkarte2.jpg">
                <figcaption>
                <br>
                </figcaption>
              </div>
              </div>


              <h2>
              Warum sollten wir uns durch Fast-Fashion spalten lassen und unsere Umwelt und Mitmenschen ausbeuten, 
              wenn wir Secondhand kaufen können? Mit dieser Frage habe ich mich gestalterisch beim Rebranding beschäftigt, welches im Rahmen eines Kurses der Uni erfolgte. 
              </h2>
              <h2 style="text-indent: 5em;">
              Um die Website, Preisschilder, 
              Geschenkkarten und anderes mit Bildern bestücken zu können, habe ich mir ein paar Freunde geschnappt und sie fotografiert.
              In Kombination mit den selbstgeschossenen Porträts habe ich Fotos aus den 80-Jahren verwendet, die ich vor 
              einigen Semestern für ein Uniprojekt über E-Bay gekauft hatte. Dadurch zeige ich, dass gebrauchte Kleidung 
              auch abgesehen vom Beitrag zur Nachhaltigkeit vieles zu bieten hat. Sie bringt Geschichten mit sich.
              </h2>


              <img src="bilder/work/vr_plakate.png">
              <figcaption>
              Plakate für ein fiktives Festival der Brand <br>
              </figcaption>
              

              <img src="bilder/work/vr_kataloge.png">
              <figcaption>
              Covers möglicher Kataloge, Mischung aus „neuen“ und „alten“ Fotos 
              </figcaption>

              <video class="dynamic-image" autoplay muted loop> <source src="bilder/work/vr_website.mp4" type="video/mp4">
              </video>
              <figcaption>
              Ansichten der fiktiven App
              </figcaption>



              <div class="image-2">
              <div> 
                <img src="bilder/work/vr_ausstellung.jpg">
                <figcaption>
                Präsentation des Rebrandings während der Semesterausstellung, FH Aachen 
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/vr_ich.jpg">
              </div>
              </div>



              
              <img src="bilder/work/vr_preisschilder.png">
              <figcaption>
              Verschiedene Preisschilder
              </figcaption>



              <h2>
              Hast du dich schon mal gefragt, ob deine gethriftete Trainingsjacke in der DDR getragen wurde, 
              in deinem Glitzertop vielleicht auf der Love-Parade getanzt wurde und ob der Verein deines Sporttrikots 
              noch existiert? Kann ich es mit meinem Gewissen vereinbaren, Fast-Fashion zu kaufen? Wir haben doch 
              eigentlich schon alles, was wir brauchen. Jetzt müssen wir nur noch lernen, wie wir es am besten 
              wiederverwenden und aufwerten können. 
              </h2>


              
              <img src="bilder/work/vr_logo.gif" >

              </div>`
      },
    
      'PP': {
        title: 'Pure Porcelain',
        html: `<div class="index-detail">


              <h2> <a href="https://pureporcelain.de" target="_blank" rel="noopener noreferrer"> → Website </a>
              <a href="https://www.instagram.com/atelier.pureporcelain/" target="_blank" rel="noopener noreferrer"> → Instagram </a> <br> </h2>

              <h2 style="margin-top: 2em;">
              Die Aachener Künstlerin Barbara Brouwers schafft mit Porzellan einzigartige Kunstobjekte, die gleichzeitig als Alltagsgegenstände dienen können.
              Ich unterstütze sie im Bereich Marketing (Social Media Strategie und Gestalten von Content), in der fotografischen Dokumentation ihrer Ausstellungen und betreue außerdem ihre WordPress-Website.</h2>


              <img src="bilder/work/pp_schalen.jpg">
              <figcaption>
              Präsentation der Kunstobjekte von Pure Porcelain <br> in der Annahalle, Aachen
              </figcaption>
              

              <img src="bilder/work/pp_insta_posts.jpg">
              <figcaption>
              Instagram-Profil von Pure Porcelain, alle Posts sind in Zusammenarbeit <br>
              von Barbara Brouwers und mir entstanden :)
              </figcaption>
              

              <div class="image-2">
                <div> 
                    <img src="bilder/work/pp_blume.jpg">
                    <figcaption>
                    Produkt der Serie „Flower Towers“
                    </figcaption>
                </div>
                <div> 
                    <img src="bilder/work/pp_cup.jpg">
                    <figcaption>
                    Produkt der Serie „Cup Variations“
                    </figcaption>
                </div>
              </div>


              <img src="bilder/work/pp_serenity.jpg">
              <figcaption>
              Schalen der Serie „Serenity“
              </figcaption>

              <img src="bilder/work/pp_insta_mockup.jpg" style="margin-top: 3em">
              <figcaption>
              aus den Materialien der Künstlerin ergibt sich ein Farbschema, <br> das auch auf die grafischen Elemente Social Medias angewendet wird
              </figcaption>

              
              <div class="image-2">
              <div> 
                <img src="bilder/work/pp_haende.jpg">
              </div>
               <div> 
                <img src="bilder/work/pp_fruitshell.jpg">
              </div>
              </div>

              <img src="bilder/work/pp_leuchte1.jpg">
              <figcaption>
              Produkte der Serie „Caterpillar“
              </figcaption>

              </div>`
      },
    
      'P': {
        title: 'Paphos kai Limassol',
        html: `<div class="index-detail">


              <div class="image-3">
              <div> 
                <img src="bilder/work/p_sterne.jpg">
                <figcaption>
                Sterne in den Bergen von Paphos
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/p_blur.jpg">
              </div>
              <div> 
                <img src="bilder/work/p_mauer.jpg">
                <figcaption>
                Ausblick von Kap bei Paphos
                </figcaption>
              </div>
              </div>



              <img src="bilder/work/p_sonnenuntergang.jpg">
                <figcaption>
              Sonnenuntergang bei Paphos, Westzypern
              </figcaption>


              <h2>
              Neue Orte erkunde ich gerne durch meine Kamera. Indem ich alltägliche Situationen festhalte, 
              versuche ich mich einer Stadt und deren Bewohnern zu nähern. Normalerweise faszinieren mich vor allem Verkehr und
              Architektur, die in Städten häufig den Rahmen des Zusammenlebens bilden. Im ländlich geprägten
              Zypern jedoch spielen die Natur und das Zusammenleben mit Tieren eine deutlich größere Rolle.
              </h2>


              <div class="image-3">
              <div> 
                <img src="bilder/work/p_maedchen.jpg">
                <figcaption>
                Mädchen am Strand, Limassol
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/p_esel.jpg">
                <figcaption>
                Esel, bei Limassol
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/p_katzeoben.jpg">
                <figcaption>
                Meine Lieblingskatze, hihi
                </figcaption>
              </div>
              </div>

              <img src="bilder/work/pl_orangenekatze.jpg">
                <figcaption>
              Süße Straßenkatze, Paphos <br>
              </figcaption>

              </div>`
      },
      
      'PX': {
        title: 'Pixie',
        html: `<div class="index-detail">

              <img src="bilder/work/px1.jpg">
              <figcaption>
              Versalien von Pixie
              </figcaption>

              <div class="image-2">
              <div> 
                <img src="bilder/work/px4.jpg">
                <figcaption>
                Pixie kann pixelig und hart,
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/px4.2.jpg">
                <figcaption>
                aber auch sanft und fließend wirken
                </figcaption>
              </div>
              </div>

              <h2>
              Eine eigene Font entwerfen? Hat jede*r Designer*in mal versucht. Genauso wie Mañana is auch Pixie noch ein Work-in-Progress. 
              Pixie zeichnet sich vor allem durch die aus Quadraten bestehenden Buchstaben aus, die je nach erwünschter Wirkung aber auch abgerundet werden können. Pixie kann zwar als Displayschrift bereits verwendet werden, jedoch ist die Leserlichkeit noch nicht optimal. Wer Lust hat, mir beim Fertigstellen zu helfen, kann sich gerne melden. :))
              </h2>


              <img src="bilder/work/px_weiß.jpg">
              <figcaption>
              Pixie in Outlines, unfarbig und abgerundet <br> mit einer deutlich veränderten Wirkung
              </figcaption>

              <img src="bilder/work/px2.jpg">
              <figcaption>
              Ich liebe einfach Gs
              </figcaption>





              </div>`
      },
      
      'WTP': {
        title: 'Way Too Phony',
        html: `<div class="index-detail">



              <h2>
              Wie viele Stunden, Tage oder Jahre deines Lebens wirst du am Smartphone verbringen? 
              In diesem Projekt habe ich mich auf humorvolle Weise damit auseinandergesetzt, inwiefern unsere Handynutzung uns 
              beeinflusst und möglicherweise auch schadet. Es diente als Vorarbeit und gestalterische Recherche meiner Bachelorarbeit.
              </h2>


              <img src="bilder/work/wtp.png">
              <figcaption>
              „Zwischen Situationships, Triple Air Signs, Bombastic Side Eye und Awareness“
              </figcaption>


              <h2>
              Wie viele Stunden, Tage oder Jahre deines Lebens wirst du am Smartphone verbringen? In diesem Projekt habe 
              ich mich auf humorvolle Weise damit auseinandergesetzt, inwiefern unsere Handynutzung uns beeinflusst und 
              möglicherweise auch schadet. Es diente als Vorarbeit und gestalterische Recherche meiner Bachelorarbeit.
              </h2>

              <h2 style="text-indent: 5em;">
              Sind wir alle „way too phony“? Wie gut tut uns Smartphone-Nutzung und ab wann wird sie übermäßig? Wie stehe ich selbst dazu? 
              So wie der Innenteil regt auch das Cover zum Nachdenken an. Auf ihm befindet sich ein runder Ausschnitt Spiegelfolie, in dem man 
              als Betrachter sein verzerrtes Spiegelbild sieht. Mit den Innenseiten spreche ich kontroverse Themen wie Ghosting, Onlinedating 
              oder auch KI-Pornographie an. Um das Chaos und die Sinnlosigkeit vieler Inhalte des Internets und vor allem der sozialen Medien 
              zu zitieren, sind die gewählten Kombinationen von Farbe, Form und Typografie experimentell und schrill.
              </h2>


              <img src="bilder/work/wtp_druck.jpg">
              <figcaption>
              Fertiges Magazin und zugehörige Drucksachen
              </figcaption>


              <h2>
              Das Adjektiv „phony“ kommt aus dem Englischen und bedeutet so viel wie unecht, künstlich oder falsch. 
              Mir ist der Begriff beim Lesen von „The Catcher in the Rye“ in die Hände gefallen, in dem er genutzt wird, 
              um die aufgesetzte Art der New Yorker Oberschicht zu beschreiben. 
              </h2>
      

              <img src="bilder/work/wtp6.png">
              <figcaption>
              „Mensch oder Maschine?“
              </figcaption>

              <img src="bilder/work/wtp5.jpg">
              <figcaption>
              „Social Media Role Models“
              </figcaption>

              <img src="bilder/work/wtp_artprints.jpg">
              <figcaption>
              Artprints meiner Lieblingsseiten
              </figcaption>
              
              <img src="bilder/work/wtp3.png">
              <figcaption>
              „WhatsApp oder Baby?“
              </figcaption>

              </div>`
      },
    
      'S': {
        title: 'Split',
        html: `<div class="index-detail">


              <img src="bilder/work/s_wasser.jpg">
              <figcaption>
              Farbenspiel im glasklaren Wasser, leider keine Fische
              </figcaption>


              <h2>
              Split ist eine wundervolle Stadt, wird leider aber im Sommer von Touristen überflutet. Ich habe versucht, mich nicht 
              von der Schönheit der Natur und Stadt selbst ablenken zu lassen, war mir aber gleichzeitig meines eigenen
              Touristen-Daseins bewusst.
              </h2>


              <div class="image-3">
              <div> 
                <img src="bilder/work/s_nonne.jpg">
              <figcaption>
                Eine Nonne auf der Straße
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/s_ich.jpg">
                <figcaption>
                Mein Schatten, am Meer
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/s_katze.jpg">
              </div>
              </div>

              <img src="bilder/work/s_schatten.jpg">
              <figcaption>
              Schattenspiele
              </figcaption>


              <div class="image-3">
              <div> 
                <img src="bilder/work/s_waesche.jpg">
                <figcaption>
                Wäsche
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/s_ufer.jpg">
              </div>
              <div> 
                <img src="bilder/work/s_muell.jpg">
                <figcaption>
                Mülltrennung am Ufer
                </figcaption>
              </div>
              </div>

              </div>`
      },
      
      'RWTH': {
        title: 'RWTH Aachen',
        html: `<div class="index-detail">


              <img src="bilder/work/rwth_icons3.jpg" >


              <h2>
              Während meiner fast zweijährigen Anstellung als HiWine im Bereich Grafikdesign an einem Lehrstuhl 
              der RWTH Aachen habe ich besonders im Bereich Informationsdesign viel gelernt. Durch die Zusammenarbeit
              mit den angestellten Forschenden habe ich außerdem erste Erfahrungen mit professionellen Briefings gesammelt.
              Ich konnte nicht nur meine Kenntnisse im Umgang mit Adobe Illustrator erweitern, sondern auch im Social 
              Media Team mithelfen, den Großteil der <a href="https://www.ltt.rwth-aachen.de/cms/LTT/Der-Lehrstuhl/~ivnu/Team/" target="_blank" rel="noopener noreferrer"> → Teamfotos </a> anfertigen und die Website des Instituts anhand eines CMS updaten.
              </h2>

              



              <img src="bilder/work/rwth_mockup.jpg" style="margin-top: 4em;">
              <figcaption>
              Posts für den Instagram-Kanal des Instituts
              </figcaption>


              <img src="bilder/work/rwth_icons2.png" style="margin-top: 4em; margin-bottom: 4em;">
              

              <img src="bilder/work/rwth_schaubild2.png" >
              <figcaption>
              Grafik zum Verfahren DACCS, CO2-Abscheidung aus der Luft
              </figcaption>



              <img src="bilder/work/rwth_diversity.jpg" >
              <figcaption>
              Grafik, die zu mehr Diversität in der Forschung aufruft
              </figcaption>

              <img src="bilder/work/rwth_ernaehrung.jpg" >
              <figcaption>
              Illustrationen zum Thema Ernährung, erstellt für die Dissertation von Simon Völker (LTT)
              </figcaption>

              </div>`
      },
     
      'I': {
        title: 'Innsbruck',
        html: `<div class="index-detail">



              <div class="image-2">
              <div> 
                <img src="bilder/work/i_gipfel.jpg">
                <figcaption>
                Aussicht auf benachbarten Berg
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/i_vegetationsschichten.jpg">
              </div>
              </div>



              <img src="bilder/work/i_regenbogen.jpg">
              <figcaption>
              Patsch, mit Blick auf Berge um Innsbruck
              </figcaption>


              <h2>
              Wenn man in Innsbruck den richtigen Ausstieg im Bus verpasst, kann es schnell dramatisch werden. Eigentlich
              wollte ich am Innsbrucker Tivoli aussteigen, war aber zu abgelenkt. Schon landete ich in den Bergen, konnte
              dadurch aber den wunderschönen Regenbogen genießen, während ich auf den nächsten Bus zurück in Richtung Stadt wartete.
              Hat zum Glück auch nur 15 Minuten gedauert, hehe.
              </h2>


              <div class="image-3" style="margin-top: 6em;">
              <div> 
                <img src="bilder/work/i_wanderer.jpg">
                <figcaption>
                Wanderer am Patscherkofel, Innsbruck
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/i_turm.jpg">
              </div>
              <div> 
                <img src="bilder/work/i_schild.jpg">
              </div>
              </div>



              <img src="bilder/work/i_bank.jpg">
              <figcaption>
              Bank mit Blick auf Innsbruck <br>
              </figcaption>


              <div class="image-2">
              <div> 
                <img src="bilder/work/i_aussicht.jpg">
                <figcaption>
                Sicht in Richtung der weit entfernten Schweiz
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/i_alm.jpg">
                <figcaption>
                Beleuchtete Alm
                </figcaption>
              </div>
              </div>


              </div>`
      },
      
      'A': {
        title: 'Archiv * zum Stöbern',
        html: `<div class="index-detail">



              <h2>
              Noch immer hier? :))) Hihi, danke für dein Interesse. Hier kannst du dir noch ganz viel
              anderen Kram ansehen, den ich so mache.
              </h2>


              </div>`
      },
     
      'IL': {
        title: 'Illustrationen',
        html: `<div class="index-detail">



              <div class="image-2">
              <div> 
                <img src="bilder/work/i_gipfel.jpg">
                <figcaption>
                Aussicht auf benachbarten Berg
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/i_vegetationsschichten.jpg">
              </div>
              </div>


              <h2>
              Bevor Design zu meiner Leidenschaft wurde, liebte ich das Zeichnen. Hierbei handelt es sich um Illustrationen, die ich für die Dissertation von Simon Völker, einem ehemaligen Kollegen des LTT (RWTH) erstellte.
              </h2>


              <img src="bilder/work/i_regenbogen.jpg">
              <figcaption>
              Patsch, mit Blick auf Berge um Innsbruck
              </figcaption>




              <div class="image-3" style="margin-top: 6em;">
              <div> 
                <img src="bilder/work/i_wanderer.jpg">
                <figcaption>
                Wanderer am Patscherkofel, Innsbruck
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/i_turm.jpg">
              </div>
              <div> 
                <img src="bilder/work/i_schild.jpg">
              </div>
              </div>



              <img src="bilder/work/i_bank.jpg">
              <figcaption>
              Bank mit Blick auf Innsbruck <br>
              </figcaption>


              <div class="image-2">
              <div> 
                <img src="bilder/work/i_aussicht.jpg">
                <figcaption>
                Sicht in Richtung der weit entfernten Schweiz
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/i_alm.jpg">
                <figcaption>
                Beleuchtete Alm
                </figcaption>
              </div>
              </div>


              </div>`
      },
      
      'PG': {
        title: 'Palmengarten Frankfurt',
        html: `<div class="index-detail">


              <div class="image-2">
              <div> 
                <img src="bilder/work/pg_post1.jpg">
                <figcaption>
                Template für Infoposts
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/pg_post2.jpg">
                <figcaption>
                Template für textliche Posts
                </figcaption>
              </div>
              </div>


              <h2>
              Ruhige und naturnahe Rückzugsorte innerhalb der Stadt werden für uns immer wichtiger. Durch einen schnell getakteten Alltag und scheinbar immer mehr Entscheidungen, die getroffen werden müssen fehlt es uns an Momenten des Durchatmens. Aus diesem Grund bin ich der Meinung, dass botanische Gärten stärker gefördert und jungen Generationen zugänglich gemacht werden sollten. Da ich selbst Pflanzen liebe und von einem vergangenen Trip nach Frankfurt noch Bilder vom Garten hatte, entschied ich mich, ihn als Thema für ein fiktives Rebranding zu wählen. Besonders wichtig war mir hierbei der Social Media Auftritt, durch den junge Menschen auf den botanischen Garten aufmerksam gemacht und für ihn begeistert werden können.
              </h2>


              <img src="bilder/work/pg_mockup.jpg">
              <figcaption>
              Mockups der Instagram-Posts
              </figcaption>


              <img src="bilder/work/pg_logo.jpg">
              <figcaption>
              horizontale Version des modularen Logos
              </figcaption>


              <h2>
              Das Logo des Palmengartens habe ich angelehnt an das aktuelle Logo gestaltet. Die Blätter oder Palmenwedel leiten sich aus dem Namen ab und können sowohl in Kombination mit der Wortmarke als auch alleinstehend verwendet werden. Da es sich bei dem Namen „Palmengarten“ um ein relativ langes Wort handelt, bietet es sich an, den Text je nach Anwendung mal horizontal in einer Zeile, mal vertikal mit Umbrüchen als eine Art Turm anzuordnen. Diese Staffelung der Wortmarke spiegelt außerdem die verschiedenen Stockwerke des Urwalds wider.
              </h2>


              <img src="bilder/work/pg_tickets.jpg">
              <figcaption>
              Entwurf verschiedener Tickets
              </figcaption>


              <div class="image-3">
              <div> 
                <img src="bilder/work/pg_logo1.jpg">
                <figcaption>
                Logo-Entwurf, dunkel auf hell
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/pg_logo_mix.jpg">
                <figcaption>
                Logo-Entwurf, Palmwedel gespiegelt
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/pg_logo2.jpg">
                <figcaption>
                Logo-Entwurf, hell auf dunkel
                </figcaption>
              </div>
              </div>


              <img src="bilder/work/pg_desktop_mockup.jpg">
              <figcaption>
              Entwurf einer möglichen Website, Home
              </figcaption>


              <img src="bilder/work/pg_desktop_mockup2.jpg">
              <figcaption>
              Entwurf einer möglichen Website, "Ihr Besuch"
              </figcaption>




              <h2>
              Den Palmengarten in Frankfurt zeichnen für mich besonders die Tropenhäuser und die dort repräsentierte Artenvielfalt aus. Doch auch der Außenbereich mit Blick auf Frankfurts Skyline ist wunderschön und artenreich. Die Farbigkeit der CI habe ich aus den Fotos entnommen, die ich selbst im Palmengarten gemacht habe. 
              </h2>


              <div class="image-3">
              <div> 
                <img src="bilder/work/pg_post5.jpg">
              </div>
              <div> 
                <img src="bilder/work/pg_post7.jpg">
              </div>
              <div> 
                <img src="bilder/work/pg_post6.jpg">
              </div>
              </div>


              <div class="image-3">
              <div> 
                <img src="bilder/work/pg_post3.jpg">
              </div>
              <div> 
                <img src="bilder/work/pg_post8.jpg">
                <figcaption>
                Post für einen Pflanzentausch
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/pg_post4.jpg">
              </div>
              </div>


              


              <h2>
              Botanische Gärten haben das Potenzial dazu, Menschen aller Altersgruppen und Hintergründe zusammenzubringen und für die Natur zu begeistern. Um dieses Potenzial auszuschöpfen bedarf es Design, das verschiedenste Menschen anspricht und die Vielseitigkeit und Wandelbarkeit eines Gartens widerspiegelt. 
              </h2>

              <div class="image-3">
              <div> 
                <img src="bilder/work/pg_blueten.jpg">
              </div>
              <div> 
                <img src="bilder/work/pg_disteln.jpg">
              </div>
              <div> 
                <img src="bilder/work/pg_kois.jpg">
              </div>
              </div>

              <img src="bilder/work/pg_foto2.jpg">


              <img src="bilder/work/pg_foto1.jpg">




              <!-- <img src="bilder/work/pg_farben_logos.jpg">
              <figcaption>
              Spiel aus Logo und Farbigkeit
              </figcaption> -->





              </div>`
      },

      'ST': {
        title: 'Stöbern',
        html: `<div class="index-detail">



              <h2>
              Have fun! :))
              </h2>

              <div class="image-2">
              <div> 
                <img src="bilder/work/st/st3.jpg">
              </div>
              <div> 
                <img src="bilder/work/st/st6.jpg">
              </div>
              </div>



              <img src="bilder/work/st/st8.jpg">

              <img src="bilder/work/st/st5.jpg">    

              <img src="bilder/work/st/st7.jpg">

              <img src="bilder/work/st/st12.jpg">



              <div class="image-2">
              <div> 
                <img src="bilder/work/st/st20.jpg">
              </div>
              <div> 
                <img src="bilder/work/st/st22.jpg">
              </div>
              </div>



              <img src="bilder/work/st/st11.jpg">

              <img src="bilder/work/st/st15.jpg">
          
              <img src="bilder/work/st/st32.jpg">

            

              <div class="image-2">
              <div> 
                <img src="bilder/work/st/st33.jpg">
              </div>
              <div> 
                <img src="bilder/work/st/st18.jpg">
              </div>
              </div>



              <img src="bilder/work/st/st36.jpg">

              <img src="bilder/work/st/st25.jpg">  

              <img src="bilder/work/st/st43.jpg">

              <img src="bilder/work/st/st46.jpg">

              <img src="bilder/work/st/st24.jpg">




              <img src="bilder/work/st/st31.jpg">

              <img src="bilder/work/st/st19.jpg">

              <img src="bilder/work/st/st48.jpg">

              

              <div class="image-2">
              <div> 
                <img src="bilder/work/st/st23.jpg">
              </div>
              <div> 
                <img src="bilder/work/st/st16.jpg">
              </div>
              </div>


              <img src="bilder/work/st/st21.jpg">


              <!-- <div class="image-2">
              <div> 
                <img src="bilder/work/st/st27.jpg">
              </div>
              <div> 
                <img src="bilder/work/st/st28.jpg">
              </div>
              </div> -->



              <img src="bilder/work/st/st29.jpg">






              </div>`
      },

      'HH': {
        title: 'HUSH HUSH',
        html: `<div class="index-detail">



              <h2>
              HUSH HUSH ist eine Konzertmanagement-Agentur, welche die Shows von Musiker*innen wie Apsilon, BANGERFABRIQUE oder auch Baran Kok produziert und bewirbt. Innerhalb eines freiwilligen Praktikums habe ich die Agentur, an die auch der Club Bahnhof Ehrenfeld, sowie einige Festivals und Partyreihen gekoppelt sind, in den Bereichen Social Media, Branding und Fotografie unterstützt. 
              </h2>

              <div class="image-2">
              <div> 
                <video class="dynamic-image" style="width: 100%; margin-top: 0em;" autoplay muted loop> <source src="bilder/work/hh_highlights.mp4" type="video/mp4">
                </video>
                <figcaption>
                Entwurf für Übersicht der Sommerhighlights von HUSH HUSH
                </figcaption>
              </div>
              <div> 
                <video class="dynamic-image" style="width: 100%; margin-top: 0em;" autoplay muted loop> <source src="bilder/work/hh_wochenvorschau.mp4" type="video/mp4">
                </video>
                <figcaption>
                 Wochenvorschau der HUSH HUSH Konzerte </figcaption>
              </div>
              </div>


              <h2>
              Besonders cool am Praktikum war, dass ich in den verschiedensten Programmen arbeiten konnte: von Aftereffects über Photoshop bis hin zu Figma. Dabei hat es viel Spaß gemacht, in das Bearbeiten von Videos reinzuschnuppern. Dadurch, dass verschiedene Partyreihen des CLubs CBE verschiedene Zielgruppen erreichen sollten, konnte ich mich zudem kreativ austoben und verschiedene Styles anwenden.  
              </h2>


              <div class="image-2">
              <div> 
                <img src="bilder/work/hh_crew2.jpg">                
                <figcaption>
                 Entwurf zur Jahresübersicht der Events, HUSH HUSH Crew
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/hh_crew_edit.jpg">                
                <figcaption>
                 Entwurf zur Jahresübersicht der Events, HUSH HUSH Crew
                </figcaption>
              </div>
              </div>


              <h2>
              Meine Fotografiekenntnisse konnte ich ebenfalls ausbauen, in dem ich für HUSH HUSH neue Teamfotos erstellte. <a href="https://wearehush.de/about/#team" target="_blank" rel="noopener noreferrer"> → Teamfotos </a> Auch während des diesjährigen KDK Open Air war ich mit meiner Kamera unterwegs. 
              </h2>


              <div class="image-2">
              <div> 
                <video class="dynamic-image" style="width: 100%; margin-top: 0em;" autoplay muted loop> <source src="bilder/work/hh_crew.mp4" type="video/mp4">
                </video>
                  <figcaption>
                    Ankündigungspost einer Party mit H.LLS, HUSH HUSH Crew
                  </figcaption>
              </div>
              <div> 
                <img src="bilder/work/hh_kdk2.jpg">      
                  <figcaption>
                    Während Baran Koks Auftritt, KDK Open Air 2026
                  </figcaption>          
              </div>
              </div>

              <h2>
              Eine Partyreihe an deren Design ich arbeitete war Korken&Klub. Ziel hierbei war es, eine diverse Zielgruppe in den CBE einzuladen und zum gemeinsamen Anstoßen zu motivieren. Auch wenn ziemlich schnell auf dem Plakat getagt wurde, ist es schön es gedruckt zu sehen. Projekte wie dieses liegen mir besonders am Herzen, da ich durch mein Design Menschen dazu anregen kann, zusammenzukommen und eine gute Zeit zu verbringen. <a href="https://www.instagram.com/korkenundklub/" target="_blank" rel="noopener noreferrer"> → K&K Instagram </a> </h2>
              </h2>

              
              <img src="bilder/work/hh_k&k3.jpg">
              <figcaption>
              Plakat der Veranstaltungsreihe Korken&Klub, CBE
              </figcaption>



              <div class="image-2">
              <div> 
                <img src="bilder/work/hh_k&k2.jpg">                
              </div>
              <div> 
                <img src="bilder/work/hh_k&k.jpg">                
              </div>
              </div>

              </div>`
      },

      'NH': {
        title: '日本',
        html: `<div class="index-detail">


              <div class="image-3">
              <div> 
                <img src="bilder/work/nh6.jpg">
                <figcaption>
                bewachter Schrein, Kyoto
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/nh2.jpg">
                <figcaption>
                Verkehr, Osaka
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/nh9.jpg">
                <figcaption>
                Auto, Matsumoto
                </figcaption>
              </div>
              </div>



              <img src="bilder/work/nh4.jpg">
                <figcaption>
              Pärchen, Osaka
              </figcaption>


              <h2>
              Uralte Tempel, Seven Eleven, riesige bunte Schmetterlinge, Wolkenkratzer, Männer in Anzügen, leise Metro. Meine kurze Reise durch Japan war vor allem durch Gegensätze geprägt. Mich faszinieren die Menschen und ihr Zusammenleben, aber auch die Natur, deren Lebewesen und die Religion, die sie verehrt. 
              </h2>

              <img src="bilder/work/nh8.jpg">
                <figcaption>
              Umland von Hiroshima, gesehen von Miyajima <br>
              </figcaption>


              <div class="image-2">
              <div> 
                <img src="bilder/work/nh7.jpg">
                <figcaption>
                Schreine im Wald, Kyoto
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/nh1.jpg">
                <figcaption>
                Osaka Castle
                </figcaption>
              </div>
              </div>

              <h2>
              Die Stadt ist für mich ein überfordernder, schneller und lauter Ort, der zwar nie stillsteht, aber sich auch nie wirklich verändert. Der es vielleicht durch all die Leuchtreklame gar nicht zulässt, dass ich mich verändere. Die Wälder sind zwar vom Zirpen der Zikaden erfüllt, aber ruhig und friedlich. Zum ersten Mal bin ich in diesem Land alleine. Ich frage mich, wie ich hier und auch zuhause mein Gleichgewicht aus Arbeit und Konsum und alldem was von mir erwartet wird und dem, was ich wirklich will und was ich wirklich fühle und was wirklich echt ist finde. Ich frage mich, wie es sich anfühlt Japaner*in zu sein.
              </h2> 

              <img src="bilder/work/nh5.jpg">
              <figcaption>
              verregnetes Osaka
              </figcaption>


              </div>`
      },

      'KDK': {
        title: 'KDK Open Air',
        html: `<div class="index-detail">


              
              <img src="bilder/work/kdk_mockup_mobile.jpg">
              <figcaption>
                  Frames des Prototypen der mobilen Website <br>
              </figcaption>

              <h2>
              Durch mein Praktikum bei HUSH HUSH bekam ich auch die Möglichkeit, für die Website des KDK Open Air einen Prototypen zu erstellen. Das hat extrem viel Spaß gemacht, da ich das bestehende Branding nutzen und weiterentwickeln konnte. Besonders wichtig war mir, den kulturellen Wert des Festivals für die Stadt Köln zu betonen. Hier geht's zur <a href="https://kdk-openair.de/" target="_blank" rel="noopener noreferrer"> → fertigen Website </a> die von Manuel Paas final in WordPress umgesetzt wurde. 
              </h2>

              <video class="dynamic-image" style="width: 100%; margin-top: 5em;" autoplay muted loop> <source src="bilder/work/kdk_vid.mp4" type="video/mp4">
              </video>
              <figcaption>
                  Startscreen der finalen Seite, umgesetzt von Manuel Paas
              </figcaption>




              <h2>
              Neu war für mich bei diesem Projekt das Anskizzieren einer gesamten Website in Figma. Bisher hatte ich immer eher direkt in WordPress oder VS Code an einer Website gearbeitet. Durch das Arbeiten mit einem Programm, das tatsächlich auf die Gestaltung ausgerichtet ist, wird Vieles erleichtert und entstehen gleichzeitig mehr Freiheit und Kontrolle.
              </h2>



              <img src="bilder/work/kdk_mockup3.jpg">
              <figcaption>
                Aufruf zum Upload von persönlichen Fotos des Festivals, Aufbau von Gemeinschaftsgefühl
              </figcaption>


              
              <img src="bilder/work/kdk_mockup2.jpg">
              <figcaption>
                Lineup des KDK Open Air 2026
              </figcaption>


              <img src="bilder/work/kdk_mockup1.jpg">
              <figcaption>
                verschiedene Screens der Website
              </figcaption>














              </div>`
      },

      'ZM': {
        title: 'Pflanzen, ich',
        html: `<div class="index-detail">

              <img src="bilder/work/zm14.jpg">
                <figcaption>
              Tradescantia zebrina, Nahaufnahme der Blattunterseite (Pflanzenblätter sind bei ausreichend Licht lilafarben: Wie wird dann noch Fotosynthese betrieben?)
              </figcaption>


              <h2>
              Warum Geld für ein Mikroskop ausgeben, wenn man eine Kamera zuhause hat? Die folgenden Fotos sind dadurch entstanden, dass ich mein 18-55mm Canon Objektiv umgedreht an meinen Kamera-Body gehalten und so fotografiert habe. Um die verschiedenen Zellschichten (insbesondere die enthaltenen Stomata) der Pflanzenblätter (Tradescantia zebrina, Tradescantia pallida) sichtbar zu machen, habe ich diese mit der Unterseite nach oben auf die Taschenlampe meines Handys gelegt.
              </h2>


              <div class="image-2">
              <div> 
                <img src="bilder/work/zm5.jpg">
                <figcaption>
                Tradescantia pallida                
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/zm7.jpg">
                <figcaption>
                Gummibärchen             
                </figcaption>
              </div>
              </div>

              <img src="bilder/work/zm3.jpg">
              <figcaption>
              Sichtbare Spaltöffnungen (Stomata) durch die Gasaustausch stattfindet               
              </figcaption>

              <h2>
              Auch meinen Körper habe ich abgelichtet. Mir war vorher nicht bewusst gewesen, wie sehr sich unsere Haut abhängig von der jeweiligen Körperstelle verändert. Als nächstes schaue ich mir eventuell Obst oder ein wenig Seewasser an. :))
              </h2>

                            
              <div class="image-2">
              <div> 
                <img src="bilder/work/zm2.jpg">
                <figcaption>
                Haut an meinem Bein               
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/zm12.jpg">
                <figcaption>
                ... :)             
                </figcaption>
              </div>
              </div>


              <img src="bilder/work/zm15.jpg">
              <figcaption>
              Zähnchen
              </figcaption>


              <div class="image-3">
              <div> 
                <img src="bilder/work/zm11.jpg">
                <figcaption>
                Haut um mein Auge              
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/zm8.jpg">
                <figcaption>
                mein Haar!            
                </figcaption>
              </div>
              <div> 
                <img src="bilder/work/zm10.jpg">
                <figcaption>
                Haut in meinem Gesicht          
                </figcaption>
              </div>
              </div>



              </div>`
      },
    };