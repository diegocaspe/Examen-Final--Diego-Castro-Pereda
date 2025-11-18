function initMap() {
    const ubicacion = { lat: -11.94231147119096, lng:-77.06068328476806 }; // Lima, Perú

    const map = new google.maps.Map(document.getElementById("map"), {
        zoom: 15,
        center: ubicacion,
    });

    const marker = new google.maps.Marker({
        position: ubicacion,
        map: map,
        title: "La Casita del Sabor"
    });
}
