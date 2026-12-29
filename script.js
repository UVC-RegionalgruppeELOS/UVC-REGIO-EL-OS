/* =========================================================
   UVC Regionalgruppe Emsland–Osnabrück – Zentrale Funktionen
   ========================================================= */

function toggleMenu() {
    const nav = document.getElementById("mainNav");
    if (nav) {
        nav.classList.toggle("active");
    }
}

function openLightbox(imageSrc) {
    let lightbox = document.getElementById("collageLightbox");

    if (!lightbox) {
        lightbox = document.createElement("div");
        lightbox.id = "collageLightbox";
        lightbox.className = "lightbox";
        lightbox.onclick = closeLightbox;

        const closeBtn = document.createElement("span");
        closeBtn.className = "lightbox-close";
        closeBtn.innerHTML = "&times;";
        closeBtn.onclick = closeLightbox;

        const img = document.createElement("img");
        img.id = "lightboxImage";
        img.alt = "Vergrößerte Ansicht";
        img.onclick = function (event) {
            event.stopPropagation();
        };

        lightbox.appendChild(closeBtn);
        lightbox.appendChild(img);
        document.body.appendChild(lightbox);
    }

    const lightboxImg = document.getElementById("lightboxImage");
    lightboxImg.src = imageSrc;
    lightbox.classList.add("active");
}

function closeLightbox() {
    const lightbox = document.getElementById("collageLightbox");
    if (lightbox) {
        lightbox.classList.remove("active");
    }
}

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeLightbox();
    }
});

/* =========================================================
   Bildlaufleisten & Vollbild-Präsentation
   ========================================================= */

function toggleMarqueeFullscreen(marqueeId) {
    const el = document.getElementById(marqueeId);
    if (!el) return;

    if (!document.fullscreenElement) {
        if (el.requestFullscreen) {
            el.requestFullscreen();
        } else if (el.webkitRequestFullscreen) {
            el.webkitRequestFullscreen();
        }
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        }
    }
}

function toggleMarqueePause(trackId, btn, event) {
    if (event) event.stopPropagation();
    const track = document.getElementById(trackId);
    if (!track) return;

    const anims = track.getAnimations();
    const isPaused = track.dataset.paused === "true";

    if (!isPaused) {
        anims.forEach(function (anim) {
            anim.pause();
        });
        track.dataset.paused = "true";
        if (btn) btn.textContent = "▶ Weiterlaufen";
    } else {
        anims.forEach(function (anim) {
            anim.play();
        });
        track.dataset.paused = "false";
        if (btn) btn.textContent = "⏸ Pause";
    }
}

function stepMarquee(trackId, event) {
    if (event) event.stopPropagation();
    const track = document.getElementById(trackId);
    if (!track) return;

    const anims = track.getAnimations();
    const firstItem = track.querySelector(".marquee-item");
    if (!anims.length || !firstItem) return;

    const halfWidth = track.scrollWidth / 2;
    const itemWidth = firstItem.offsetWidth + 20;
    if (halfWidth <= 0) return;

    anims.forEach(function (anim) {
        const timing = anim.effect.getComputedTiming();
        const duration = timing.duration;
        if (!duration || duration === Infinity) return;

        const stepTime = (itemWidth / halfWidth) * duration;
        anim.currentTime = (anim.currentTime || 0) + stepTime;
    });
}

function shuffleImages(array) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function buildSeamlessMarquee(trackId, imageList, keepOrder = false) {
    const track = document.getElementById(trackId);
    if (!track) return;

    const list = keepOrder ? imageList.slice() : shuffleImages(imageList);
    const doubled = list.concat(list);

    doubled.forEach(function (item) {
        const figure = document.createElement("div");
        figure.className = "marquee-item";

        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.text;

        const caption = document.createElement("div");
        caption.className = "marquee-caption";
        caption.textContent = item.text;

        figure.appendChild(img);
        figure.appendChild(caption);
        track.appendChild(figure);
    });
}

document.addEventListener("DOMContentLoaded", function () {
    const unimogImages = [
        { src: "1951.jpg", text: "Unimog 2010 „Dieseli“ · 1951" },
        { src: "1956.jpg", text: "Unimog · 1956" },
        { src: "1957.png", text: "Unimog 411.110 · 1957" },
        { src: "unimog-1958-nils.png", text: "Unimog · 1958" },
        { src: "unimog-1961-nils.png", text: "Unimog · 1961" },
        { src: "1975.png", text: "Unimog · 1975" },
        { src: "1979.jpg", text: "Unimog · 1979" },
        { src: "unimog-1979-2.jpg", text: "Unimog · 1979" },
        { src: "1986.jpg", text: "Unimog · 1986" },
        { src: "ABG 1 Reinhold.jpg", text: "Anbaugerät · Dücker Auslegemulcher (Reinhold)" },
        { src: "ABG 2 Reinhold.jpg", text: "Anbaugerät · Dücker UM 16 Schlegelmulcher (Michael)" },
        { src: "ABG 3 Reinhold.jpg", text: "Anbaugerät · Forstseilwinde (Reinhold)" },
        { src: "ABG 4 Häcksler mit Anhänger Michael.jpg", text: "Anbaugerät · Feldhäcksler Speiser Scampolo (Michael)" },
        { src: "ABG 5 Kreissäge Familie Garner.jpg", text: "Anbaugerät · Kreissäge (Familie Garner)" },
        { src: "ABG 6 Mähbalken Michael.jpeg", text: "Anbaugerät · Mähbalken (Michael)" },
        { src: "ABG 7 Sähmaschine Michael.jpeg", text: "Anbaugerät · Sähmaschine / Drillmaschine (Michael)" },
        { src: "ABG 8 Industrie-Frontlader Michael.jpg", text: "Anbaugerät · Industrie-Frontlader (Michael)" },
        { src: "2023.jpg", text: "Treffen Bad Laer · 2023" },
        { src: "2024.jpg", text: "Treffen Bad Laer · 2024" },
        { src: "2025.jpg", text: "Treffen Baccum · 2025" },
        { src: "2026.jpeg", text: "Treffen Versmold-Loxten · 2026" },
        { src: "gruendung.png", text: "Gründung Regionalgruppe · 2026" },
        { src: "Nordhorn1.jpg", text: "Feldtage Nordhorn · 2022" },
        { src: "Nordhorn2.jpg", text: "Feldtage Nordhorn · 2022" },
        { src: "Nordhorn3.jpg", text: "Feldtage Nordhorn · 2022" },
        { src: "Nordhorn4.jpg", text: "Feldtage Nordhorn · 2022" },
        { src: "Nordhorn5.jpg", text: "Feldtage Nordhorn · 2022" },
        { src: "Nordhorn6.jpg", text: "Feldtage Nordhorn · 2022" },
        { src: "Nordhorn7.jpg", text: "Feldtage Nordhorn · 2022" },
        { src: "Nordhorn8.jpg", text: "Feldtage Nordhorn · 2022" },
        { src: "Verl1.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl2.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl3.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl4.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl5.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl6.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl7.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl8.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl9.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl10.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl11.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl12.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl13.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl14.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl15.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl16.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl17.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl18.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl19.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl20.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl21.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl22.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl24.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl25.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl26.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl27.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl28.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl29.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl30.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl30a.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl31.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl32.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl33.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl34.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl35.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl36.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl37.jpg", text: "Treffen Verl · 2026" },
        { src: "Verl38.jpg", text: "Treffen Verl · 2026" }
    ];
    const museumImages = [
        { src: "OB33.png", text: "Deutsche Bundesbahn · OB33 · 1930er" },
        { src: "RhAp.png", text: "Deutsche Reichspost · RhAp · 1940er–1960er" },
        { src: "FeTAp W28-38 angeschlossen.png", text: "Wählapparat · W28/38 · 1950er" },
        { src: "Ftf50.png", text: "Albiswerk Zürich · Feldtelefon Ftf50 · 1950er–1960er" },
        { src: "FeTAp W48 angeschlossen.png", text: "Wählapparat · W48 · 1955" },
        { src: "DDR-W58.png", text: "VEB Fernmeldewerk Nordhausen · W58 · 1962" },
        { src: "DDR IFW W.png", text: "VEB Apparatebau Caputh · IFW/W · 1970er" },
        { src: "FeTAp 611-2 von 05-1971.png", text: "Deutsche Bundespost · FeTAp 611-2 · 1971" },
        { src: "FeTAp Te100 von 11-1972.png", text: "Deutsche Bundespost · FeTAp Te100 · 1972" },
        { src: "FeTAp 612 von 1977.png", text: "Deutsche Bundespost · FeTAp 612 · 1977" },
        { src: "FeTAp 611-1a von 11-1979.png", text: "Deutsche Bundespost · FeTAp 611-1a · 1979" },
        { src: "FeTAp Masterset 80er Jahre.png", text: "FeTAp · Masterset · 1980er" },
        { src: "FeTAp 612-2a angeschlossen.png", text: "Deutsche Bundespost · FeTAp 612-21 · 1982" },
        { src: "FeTAp 791-1 von 12-1986.png", text: "Deutsche Bundespost · FeTAp 791-1 · 1986" },
        { src: "FeTAp BW Modell 54 OB-ZB angeschlossen.png", text: "Bundeswehr · Feldfernsprecher 54 OB/ZB · 1988" },
        { src: "FeTAp 795-1 von 10-1988.png", text: "Deutsche Bundespost · FeTAp 795-1 · 1988" },
        { src: "FeTAp Tel 0164 von 06-1989.png", text: "Deutsche Bundespost · Tel 0164 · 1989" },
        { src: "FeTAp 2L-752-1 von 08-1989.png", text: "Deutsche Bundespost · FeTAp 2L-752-1 · 1989" },
        { src: "FeTAp Tel 0164 LXvon 02-1991.png", text: "Telekom · Tel 0164 LX · 1991" },
        { src: "FeTAp SEL1026 von 10-1991.png", text: "SEL · FeTAp SEL1026 · 1991" },
        { src: "TL 7 Daimon 414..png", text: "Daimon · 314 (Bundeswehr) · 1950er" },
        { src: "TL 2 VARTA 505.png", text: "VARTA · TL 2 (505) · 1950er" },
        { src: "TL 9 DAIMON FOCUS.jpg", text: "Daimon · Focus · 1950er" },
        { src: "TL 8 VARTA 616.jpg", text: "VARTA · Spot-Light 616 · 1958–1965" },
        { src: "TL 4 VARTA 618.png", text: "VARTA · TL 4 (618) · 1960er" },
        { src: "TL 11 DAIMON.jpg", text: "Daimon · Handlampe · 1960er" },
        { src: "TL 3 VARTA 657.png", text: "VARTA · TL 3 (657) · 1970er" },
        { src: "TL 5 VARTA 658.png", text: "VARTA · TL 5 (658) · 1970er" },
        { src: "TL 6 VARTA Duplex.png", text: "VARTA · TL 6 Duplex (430) · 1970er" },
        { src: "TL 12 VARTA 670.jpg", text: "VARTA · 670 · 1970er" },
        { src: "TL 13 VARTA 615.jpg", text: "VARTA · 615 · 1970er" },
        { src: "TL 14 VARTA.jpg", text: "VARTA · Handlampe · 1970er" },
        { src: "TL 15 VARTA.jpg", text: "VARTA · Taschenlampe · 1970er" },
        { src: "TL 16 VARTA.jpg", text: "VARTA · Taschenlampe · 1970er" },
        { src: "TL 17 VARTA.jpg", text: "VARTA · Taschenlampe · 1970er" },
        { src: "TL 18.jpg", text: "Unbekannt · Handlampe · 1970er" },
        { src: "HL CEAG Dortmund.jpg", text: "CEAG Dortmund · Sicherheitslampen · 1970er–1990er" },
        { src: "TL1 Maglite Mini.png", text: "Maglite · Mini AA · ab 1984" },
        { src: "HL 1 Makita.png", text: "Makita · ML120 (12 V) · 1990er" },
        { src: "TL 19 WONDER BABET.jpg", text: "Wonder · Babet · 1990er" },
        { src: "HL Acculux SL6 LED.jpg", text: "Acculux · SL6 LED · ca. 2005–2010" },
        { src: "LmK Tischlampe 2.jpg", text: "Zierliche Vintage-Tischlampe · ca. 1950er" },
        { src: "LmK Deckenlampe.jpg", text: "Deckenlampe mit Glasschirm · ca. 1950er–1960er" },
        { src: "LmK Nachttischlampe.jpg", text: "Nachttischlampe mit Strukturglas · ca. 1960er" },
        { src: "LmK Tischlampe.jpg", text: "Tischlampe mit Holzfuß · ca. 1960er–1970er" },
        { src: "LmK Wagenradnabe.jpg", text: "Tischlampe aus Wagenradnabe · ca. 1960er–1970er" },
        { src: "LmK Kronleuchter.jpg", text: "Mehrflammiger Kronleuchter · ca. 1970er" },
        { src: "LmK Lampe 1.jpg", text: "Türkisblaue Retro-Tischleuchte · 1970er" },
        { src: "LmK Reiselampe.jpg", text: "Klappbare Reiselampe · ca. 1970er–1980er" },
        { src: "RF Röhrenradio LÖWE Rheingold.jpg", text: "Loewe Opta · Röhrenradio Rheingold · ca. 1952/1953" },
        { src: "RF Röhrenradio PHILIPS.jpg", text: "Philips · Röhrenradio · ca. 1955–1957" },
        { src: "RF Röhrenradio Blaupunkt GRANADA.jpg", text: "Blaupunkt · Röhrenradio Granada · ca. 1958–1961" },
        { src: "RF Plattenspieler POP.jpg", text: "Schallplattenspieler „POP“ · ca. 1970er" },
        { src: "RF DDR STERN - RECORDER.jpg", text: "RFT · DDR Stern-Recorder R 160 · 1972–1980" },
        { src: "TF Tonfilmprojektor Eumig S905.jpg", text: "Eumig · Super-8-Projektor Mark S 905 · ca. 1979–1981" },
        { src: "TF Radio SONY IFC-704S.jpg", text: "Sony · Kofferradio ICF-704S · ca. 2000er" },
        { src: "Uhr Taschenuhr 1.jpg", text: "Taschenuhr · Handaufzug · ca. 1930er" },
        { src: "Uhr Taschenuhr 2.jpg", text: "Taschenuhr · Handaufzug · ca. 1930er" },
        { src: "Uhr Armbanduhr 1.jpg", text: "Armbanduhr · Mechanisch · 1940er" },
        { src: "Uhr Armbanduhr 2.jpg", text: "Armbanduhr · Mechanisch · 1940er" },
        { src: "Uhr Armbanduhr 3.jpg", text: "Armbanduhr · Mechanisch · 1940er" },
        { src: "Uhr Armbanduhr 4.jpg", text: "Armbanduhr · Mechanisch · 1940er" },
        { src: "Uhr Reisewecker 1.jpg", text: "Reisewecker · Klappgehäuse · 1950er" },
        { src: "Uhr Reisewecker 2.jpg", text: "Reisewecker · Klappgehäuse · 1950er" },
        { src: "Uhr Reisewecker 3.jpg", text: "Reisewecker · Klappgehäuse · 1950er" },
        { src: "Uhr Kurzzeitmesser 1.jpg", text: "Kurzzeitmesser · Federwerk · 1960er" },
        { src: "Uhr Kurzzeitmesser 2.jpg", text: "Kurzzeitmesser · Federwerk · 1960er" },
        { src: "Uhr Mutteruhr.jpg", text: "Mutteruhr · Hauptuhr · 1970er" },
        { src: "Uhr Tochter PEWETA.jpg", text: "PEWETA · Tochteruhr · 1970er" },
        { src: "Uhr Tochter SIEMENS.jpg", text: "SIEMENS · Tochteruhr · 1970er" },
        { src: "Uhr Tochter TN.jpg", text: "Telefonbau & Normalzeit · Tochteruhr · 1970er" },
        { src: "Uhr Wanduhr.jpg", text: "Wanduhr · Quarzwerk · 1980er" },
        { src: "Uhr Schrankuhr 1.jpg", text: "Schrankuhr · Pendelwerk · 1980er" },
        { src: "Uhr Standuhr.jpg", text: "Standuhr · Pendel-Schlagwerk · 1990er" },
        { src: "VHS alt.jpg", text: "Eisen-Vorhängeschloss · Genietet · ca. 1920–1930" },
        { src: "VHS rund.jpg", text: "Rund-Vorhängeschloss · Stahl · ca. 1950–1960" },
        { src: "VHS Burg.jpg", text: "BURG-Wächter · Vorhängeschloss · ca. 1960–1970" },
        { src: "VHS Abus 465-60.jpg", text: "ABUS · Modell 465-60 · ca. 1960er" },
        { src: "VHS Abus rot.jpg", text: "ABUS · Vorhängeschloss rot · ca. 1970er" },
        { src: "VHS Goldfarbend.jpg", text: "Messing-Minischloss · Zylinder · ca. 1980er" },
        { src: "Büro Hefter.jpg", text: "Skrebba · Mechanischer Hefter · 1950–1960" },
        { src: "Büro Aschenbecher.jpg", text: "Büro-Aschenbecher aus Alabaster · 1950er" },
        { src: "Büro Füller.jpg", text: "Tropen · Füllfederhalter „Gold“ · 1960er" },
        { src: "Büro Box.jpg", text: "Büro-Ablagebox · 1970er" },
        { src: "Büro Pelikan.jpg", text: "Pelikan · Schreibwaren-Etui · 1970er" },
        { src: "Büro 100 Kugelschreiber.jpg", text: "Kugelschreiber-Sammlung · 20. Jahrhundert" },
        { src: "Büro Taschenrechner.jpg", text: "Casio · Taschenrechner FX-790P · 1985" },
        { src: "KDG Schachtel mit Schreibfedern.jpg", text: "Schachtel mit Schreibfedern · ca. 1920–1945" },
        { src: "KDG Stecknadeldose.jpg", text: "Stecknadeldose aus Blech · ca. 1925–1950" },
        { src: "KDG Zigarettendose.jpg", text: "Zigarettendose aus Blech · ca. 1930–1955" },
        { src: "KDG Bonbon Dose.jpg", text: "Bonbondose aus Blech · ca. 1950–1965" },
        { src: "GDG Kaffee Dose.jpg", text: "Historische Kaffeedose · ca. 1950–1960" },
        { src: "KDG Zigarrenschachtel.jpg", text: "Historische Zigarrenschachtel · ca. 1960–1970" },
        { src: "Hh Waffeleisen.jpg", text: "Gusseisen-Waffeleisen · ca. 1910–1935" },
        { src: "Hh Wärmflasche.jpg", text: "Historische Wärmflasche · ca. 1915–1940" },
        { src: "Hh Verkorker.jpg", text: "Hölzerner Flaschenverkorker · ca. 1920–1945" },
        { src: "Hh Anker Nähmaschine.jpg", text: "Anker-Nähmaschine · ca. 1920–1945" },
        { src: "Hh Köhler Nähmaschine.jpg", text: "Köhler-Nähmaschine · ca. 1925–1950" },
        { src: "Hh Bügeleisen.jpg", text: "Historische Bügeleisen · ca. 1920–1955" },
        { src: "Hh Flaschenöffner.jpg", text: "Historische Flaschenöffner · ca. 1925–1960" },
        { src: "Hh Korkenzieher.jpg", text: "Historische Korkenzieher · ca. 1925–1960" },
        { src: "Hh Küchenreibe.jpg", text: "Metall-Küchenreibe · ca. 1930–1955" },
        { src: "Hh Flotte Lotte .jpg", text: "Passiergerät „Flotte Lotte“ · ca. 1935–1960" },
        { src: "Hh Tee Ei.jpg", text: "Metall-Tee-Ei mit Kette · ca. 1935–1960" },
        { src: "Hh Garderobe mit Bügel.jpg", text: "Wandgarderobe mit Kleiderbügeln · ca. 1935–1960" },
        { src: "Hh Kaffee HAG.jpg", text: "Kaffee-HAG-Porzellan · 1950er" },
        { src: "Hh Küchenwaage.jpg", text: "Mechanische Küchenwaage · 1950er" },
        { src: "Hh Tauchsieder.jpg", text: "Elektrischer Tauchsieder · 1950er–1960er" },
        { src: "Hh Toster.jpg", text: "Elektrischer Klapp-Toaster · 1950er–1960er" },
        { src: "Hh StarMix.jpg", text: "Küchenmaschine „StarMix“ · 1950er–1960er" },
        { src: "Hh Hörnchen Eisen.jpg", text: "Elektrisches Hörnchen-Eisen · 1950er–1960er" },
        { src: "Hh Hörnchen Eisen 2.jpg", text: "Hörnchen-Eisen (Zweitausführung) · 1960er" },
               { src: "Hh Kaffeekanne mit Küchenutensilien.jpg", text: "Kaffeekanne mit Küchenutensilien · 1950er–1960er" },
        { src: "Hh Eierschneider.jpg", text: "Aluminium-Eierschneider · 1950er–1960er" },
        { src: "Hh Fön.jpg", text: "Historischer Handfön · 1950er–1960er" },
        { src: "Hh Heimsyphon.jpg", text: "Sodawasser-Heimsyphon · 1960er–1970er" },
        { src: "Hh Klopapierhut.jpg", text: "Gehäkelter Klopapierhut · 1960er–1970er" },
        { src: "Hh Einkaufshilfe.jpg", text: "Klappbare Einkaufshilfe · 1960er–1970er" },
        { src: "Röster.jpg", text: "Kaffeeröster aus Gusseisen · ca. 1900–1920" },
        { src: "Bohnenschneider 3.jpg", text: "Pe De · Bohnenschneider Holz-Metall · ca. 1910–1925" },
        { src: "Zentrifuge.jpg", text: "Alfa Laval · Milchseparator Modell 23 · ca. 1920–1930" },
        { src: "Bohnenschneider1.jpg", text: "Pe De · Bohnenschneider Gussmodell · ca. 1930–1940" },
        { src: "10.jpg", text: "Alexanderwerk · Fleischwolf 10 · ca. 1930–1945" },
        { src: "Dosenmaschine.jpg", text: "Lanico · Dosenverschlussmaschine TR38 · ab 1938" },
        { src: "Brotschneider.jpg", text: "Mechanischer Brotschneider · ca. 1940–1950" },
        { src: "20N.jpg", text: "Alexanderwerk · Fleischwolf 20N · ca. 1940–1955" },
        { src: "Kaffeemühle.jpg", text: "Zassenhaus · Handkaffeemühle · ca. 1950–1960" },
        { src: "Kohlschneider.jpg", text: "Mechanischer Kohlschneider · ca. 1950–1960" },
        { src: "Kartoffelpüree.jpg", text: "Kartoffelpüreegerät · ca. 1950–1960" },
        { src: "Schneebesen.jpg", text: "Schneebesen mit Kurbel · ca. 1950–1960" },
        { src: "ALKA.jpg", text: "ALKA · Kurbelgerät · ca. 1950–1965" },
        { src: "Parmesanmühle.jpg", text: "Schulte · Trommelreibe Modell 820 · ca. 1950–1970" },
        { src: "BME5.jpg", text: "BME5 · Kurbelgerät · ca. 1960–1970" },
        { src: "Alexanderwerk7.jpg", text: "Alexanderwerk · Kurbelgerät 7 · ca. 1960–1970" },
        { src: "WKZ Holzschuh Werkzeug.jpg", text: "Holzschuhmacher-Löffelbohrer · ca. 1890–1920" },
        { src: "WKZ Schmiedeschraubstock.jpg", text: "Schmiedeschraubstock / Flaschenschraubstock · ca. 1895–1925" },
        { src: "WKZ Handbohrer 2.jpg", text: "Schlangen- und Nagelbohrer · ca. 1900–1920" },
        { src: "Rahmensäge und Zugsäge.jpg", text: "Rahmensäge und Zugsäge · ca. 1900–1930" },
        { src: "WKZ Hobel groß.jpg", text: "Große Raubankhobel · ca. 1900–1930" },
        { src: "WKZ Hobel.jpg", text: "Schlicht-, Putz- und Profilhobel · ca. 1910–1935" },
        { src: "WKZ Huf- und Klauenzange.jpg", text: "Huf- und Klauenzange · ca. 1910–1935" },
        { src: "Wkz Kneifzange.jpg", text: "Schmiedeeiserne Kneifzange · ca. 1910–1935" },
        { src: "WKZ Sägeschränkzange.jpg", text: "Sägeschränkzange · ca. 1920–1940" },
        { src: "WKZ Locheisen.jpg", text: "Locheisen-Satz · ca. 1920–1940" },
        { src: "WKZ Handbohrer.jpg", text: "Brustleiern und Handbohrwinde · ca. 1920–1945" },
        { src: "WKZ Spindelwagenheber.jpg", text: "Historischer Spindelwagenheber · ca. 1925–1950" },
        { src: "WKZ Blechschere.jpg", text: "Handblechscheren · ca. 1925–1945" },
        { src: "WKZ Endländer.jpg", text: "Engländer und Rollgabelschlüssel · ca. 1925–1950" },
        { src: "WKZ Zangen.jpg", text: "Kombi- und Monierzangen · ca. 1930–1950" },
        { src: "WKZ Hanhebelzug.jpg", text: "Mechanischer Handhebelzug / Ratschzug · ca. 1930–1955" },
        { src: "WKZ Schlüssel.jpg", text: "Ring- und Spezialschlüssel · ca. 1930–1955" },
        { src: "WKZ Ölkännchen.jpg", text: "Pump-Ölkännchen · ca. 1935–1955" },
        { src: "WKZ Maulschlüssel.jpg", text: "Doppelmaulschlüssel-Satz · ca. 1935–1960" },
               { src: "WKZ Fettpressen.jpg", text: "Stoß- und Handfettpressen · ca. 1940–1960" },
        { src: "Foto Franka-Werk.jpg", text: "Fotografie & Kameras · Franka-Werk Balgen-Faltkamera" },
        { src: "Foto Voigtländer.jpg", text: "Fotografie & Kameras · Voigtländer Balgenkamera" },
        { src: "Foto Voigtländer 2.jpg", text: "Fotografie & Kameras · Voigtländer Sucherkamera mit Blitz" },
        { src: "Foto Voigtländer 3.jpg", text: "Fotografie & Kameras · Voigtländer Zweiäugige Kamera (TLR)" },
        { src: "Foto ZEISS IKON mit CITUS blitzer.jpg", text: "Fotografie & Kameras · Zeiss Ikon mit Citus-Blitzgerät" },
        { src: "Foto POUVA.jpg", text: "Fotografie & Kameras · Pouva Start (Bakelit-Kamera)" },
        { src: "Foto Perfekta.jpg", text: "Fotografie & Kameras · Perfekta Rollfilmkamera" },
        { src: "Foto Agfa.jpg", text: "Fotografie & Kameras · Agfa Kompakt-Sucherkamera" },
        { src: "Foto Agfa 2.jpg", text: "Fotografie & Kameras · Agfa Kleinbildkamera in Ledertasche" },
        { src: "Foto certo.jpg", text: "Fotografie & Kameras · Certo Kleinbild-Sucherkamera" },
        { src: "Foto REGULA.jpg", text: "Fotografie & Kameras · Regula Kleinbildkamera" },
        { src: "Foto Kodak.jpg", text: "Fotografie & Kameras · Kodak Instamatic Kassettenkamera" },
        { src: "Foto PRESENTA.jpg", text: "Fotografie & Kameras · Presenta Pocketkamera (110er-Film)" },
        { src: "Foto Polaroid 1.jpg", text: "Fotografie & Kameras · Polaroid Land Camera (Klappmodell)" },
        { src: "Foto Polaroid 2.jpg", text: "Fotografie & Kameras · Polaroid Sofortbildkamera (600er-Serie)" },
        { src: "Foto minolta.jpg", text: "Fotografie & Kameras · Minolta Kleinbild-Spiegelreflexkamera" },
        { src: "Foto Canon.jpg", text: "Fotografie & Kameras · Canon Autofokus-Spiegelreflexkamera" },
        { src: "Foto Konica.jpg", text: "Fotografie & Kameras · Konica Kleinbild-Kompaktkamera" },
        { src: "Foto Nikon.jpg", text: "Fotografie & Kameras · Nikon Kleinbild-Kompaktkamera" },
        { src: "Foto Blitzbirnen und Rollfilm.jpg", text: "Fotografie & Kameras · Osram XM 1B Blitzbirnchen & Rollfilm" },
        { src: "Foto Filme und Filmdosen.jpg", text: "Fotografie & Kameras · Kleinbildfilme & Metall-Filmdosen" },
        { src: "Foto VEB Filmfabrik Wolfen.jpg", text: "Fotografie & Kameras · ORWO-Film (VEB Filmfabrik Wolfen)" },
        { src: "Foto VEB Elgawa Plauen.jpg", text: "Fotografie & Kameras · Blitzgerät VEB Elgawa Plauen" },
        { src: "Foto Unomat 918 B.jpg", text: "Fotografie & Kameras · Elektronenblitz Unomat 918 B" },
        { src: "Foto Kabelauslöser.jpg", text: "Fotografie & Kameras · Mechanischer Drahtauslöser" },
        { src: "Foto Stativ Fa Coja.jpg", text: "Fotografie & Kameras · Teleskop-Stativ Fa. Coja" },
        { src: "PXL_20261202_110808701.jpg", text: "Fotografie & Kameras · Herma Fotoecken-Spender" },
            { src: "PC 5-25-Zoll Disketten.jpg", text: "Büro & Computer · 5,25-Zoll-Floppy-Disketten (3M)" },
     { src: "PC 3.jpg", text: "Büro & Computer · Daten-Streamer-Kassette (QIC / Data Cartridge)" },
     { src: "PC 3-5-Zoll Disketten.jpg", text: "Büro & Computer · 3,5-Zoll-Disketten 2HD (Fujifilm)" },
     { src: "PC 4.jpg", text: "Büro & Computer · PCMCIA-Erweiterungskarten (Xircom)" },
     { src: "WKZ Hebelschalter.jpg", text: "Werkstatt & Elektro · Metall-Kraftstrom-Hebelschalter (25 A / 500 V)" },
     { src: "WKZ Sicherungskasten.jpg", text: "Werkstatt & Elektro · Schraubsicherungs-Verteilerkasten (15-fach)" },
     { src: "Hh Koffer.jpg", text: "Haushalt & Reise · Historische Reisekoffer" },
     { src: "Hh Masagegerät.jpg", text: "Haushalt & Pflege · Elektrisches Hand-Massagegerät im Koffer" },
     { src: "Hh Waffeleisen Mexico.jpg", text: "Haushalt & Küche · Elektrisches Waffeleisen „Mexico“" },
     { src: "Hh Butterdosen.jpg", text: "Kannen, Dosen & Gefäße · Historische Glas-Butterdosen" },
     { src: "Hh Dose Schatulle.jpg", text: "Kannen, Dosen & Gefäße · Dekorative Aufbewahrungsschatulle" },
     { src: "TF Videokassette.jpg", text: "Rundfunk, Phono & Film · VHS-Videokassette Sony V E-240" },
     { src: "AB Holzschuh.jpg", text: "Aschenbecher · Keramikaschenbecher „Holzschuh“ (Delfter Stil)" },
     { src: "LWS Zapfwellenkompressor.jpg", text: "Landwirtschaft · Historischer Zapfwellenkompressor" }

    ];

  const baumusterImages = [
    { src: "mb-70200.jpg", text: "70200 (1948–1951)" },
    { src: "mb-401.jpg",   text: "401 (1953–1956)" },
    { src: "mb-404.jpg",   text: "404 (1955–1980)" },
    { src: "bm-411.jpg",   text: "411 (1956–1974)" },
    { src: "bm-406.jpg",   text: "406 (1963–1989)" },
    { src: "bm-421.jpg",   text: "421 (1966–1989)" },
    { src: "bm-407.jpg",   text: "407 / 417 (1988–1993)" },
    { src: "bm-424.jpg",   text: "424 / 427 (1976–2001)" },
    { src: "mb-435.jpg",   text: "437 (ab 1988)" },
    { src: "mb-405.jpg",   text: "405 / UGN (ab 2000)" }
];

    buildSeamlessMarquee("unimogScroll", unimogImages);
    buildSeamlessMarquee("museumScroll", museumImages);
    buildSeamlessMarquee("baumusterScroll", baumusterImages, true);
    initInternArea();
});

/* =========================================================
   Interner Bereich – Passwortprüfung & Logout
   ========================================================= */

function initInternArea() {
    const loginBox = document.getElementById("loginBox");
    const content = document.getElementById("content");
    if (!loginBox || !content) return;

    if (localStorage.getItem("uvcLoggedIn") === "true") {
        loginBox.classList.add("hidden");
        content.classList.remove("hidden");
    }
}

function checkPW() {
    const pwInput = document.getElementById("pw");
    const errorMsg = document.getElementById("loginError");
    const loginBox = document.getElementById("loginBox");
    const content = document.getElementById("content");
    if (!pwInput || !loginBox || !content) return;

    if (pwInput.value === "unimog2026") {
        localStorage.setItem("uvcLoggedIn", "true");
        loginBox.classList.add("hidden");
        content.classList.remove("hidden");
        if (errorMsg) errorMsg.classList.add("hidden");
    } else {
        if (errorMsg) {
            errorMsg.classList.remove("hidden");
        } else {
            alert("Falsches Passwort");
        }
    }
}

function logout() {
    localStorage.removeItem("uvcLoggedIn");
    window.location.href = "index.html";
}
