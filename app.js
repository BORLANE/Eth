document.addEventListener("DOMContentLoaded", () => {

  if (window.lucide) {
    window.lucide.createIcons();
  }


  const mapElement = document.getElementById("interactive-map");
  if (mapElement && window.L) {

    const cotonouCoords = [6.3654, 2.4183];
    const map = window.L.map("interactive-map", {
      zoomControl: true,
      scrollWheelZoom: false
    }).setView(cotonouCoords, 14);


    window.L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
    }).addTo(map);


    const goldIcon = window.L.divIcon({
      className: 'custom-div-icon',
      html: `<div style="background-color: #1E1026; width: 24px; height: 24px; border-radius: 50%; border: 2px solid #C5A880; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 10px rgba(0,0,0,0.2);"><div style="background-color: #C5A880; width: 8px; height: 8px; border-radius: 50%;"></div></div>`,
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    });

    window.L.marker(cotonouCoords, { icon: goldIcon })
      .addTo(map)
      .bindPopup(`<div style="font-family: 'Playfair Display', serif; text-align: center; padding: 4px;"><strong style="color: #1E1026; font-size: 14px;">Ethniciacotonou</strong><p style="margin: 4px 0 0; font-size: 11px; color: #666;">Cotonou, Bénin</p></div>`)
      .openPopup();
  }


  const bookingForm = document.getElementById("booking-form");
  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const prenom = document.getElementById("prenom").value.trim();
      const telephone = document.getElementById("telephone").value.trim();
      const service = document.getElementById("service").value;
      const dateVal = document.getElementById("date").value;
      const heureVal = document.getElementById("heure").value;


      let formattedDate = dateVal;
      try {
        const d = new Date(dateVal);
        if (!isNaN(d.getTime())) {
          formattedDate = d.toLocaleDateString("fr-FR", {
            day: "numeric",
            month: "long",
            year: "numeric"
          });
        }
      } catch (e) {
        formattedDate = dateVal;
      }


      const whatsappUrl = `https://wa.me/2290195010505?text=Bonjour%20Ethniciacotonou,%20je%20souhaite%20planifier%20un%20rendez-vous%20dans%20votre%20institut.%20Voici%20mes%20d%C3%A9tails%20:%0A-%20Pr%C3%A9nom%20:%20${encodeURIComponent(prenom)}%0A-%20T%C3%A9l%C3%A9phone%20:%20${encodeURIComponent(telephone)}%0A-%20Prestation%20:%20${encodeURIComponent(service)}%0A-%20Date%20:%20${encodeURIComponent(formattedDate)}%0A-%20Heure%20:%20${encodeURIComponent(heureVal)}%0AMerci%20de%20me%20confirmer%20le%20cr%C3%A9neau.`;

      window.open(whatsappUrl, "_blank");
    });
  }
});
