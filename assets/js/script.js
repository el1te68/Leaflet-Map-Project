const defaultLocation = [36.6885,48.4018];
const defaultZoom = 15;


// *** Creating a map ***
var map = L.map('map').setView(defaultLocation, defaultZoom);

tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);
document.getElementById('map').style.setProperty('height', window.innerHeight + 'px');


var current_position, current_accuracy;
map.on('locationfound', function(e) {
    // if position defined, then remove the existing position marker and accuracy circle from the map
    if (current_position) {
        map.removeLayer(current_position);
        map.removeLayer(current_accuracy);
    }
    var radius = e.accuracy;
    current_position = L.marker(e.latlng).addTo(map)
        .bindPopup("دقت تقریبی: " + radius + " متر").openPopup();
    current_accuracy = L.circle(e.latlng, radius).addTo(map);
});
map.on('locationerror', function(e) {
    alert(e.message);
});
function locate() {
    map.locate({setView : true, maxZoom: defaultZoom});
}

// *** Adding a location ***
map.on('click', function (event) {
    L.marker(event.latlng).addTo(map);
    $('.modal-overlay').fadeIn();
    $('#lat-display').val(event.latlng.lat);
    $('#lng-display').val(event.latlng.lng);
    $('l-title').val(" ");
    $('l-type').val(0);
});

$('document').ready(function(e) {
    $('#addLocationForm').submit(function (e) {
        e.preventDefault();
        var form = $(this);
        var resultTag = form.find('.ajax-result');
        $.ajax({
            url: form.attr('action'),
            method: form.attr('method'),
            data: form.serialize(),
            success: function (response) {
                resultTag.html(response);
            }
        });
    });
    $('.close').click(function(e) {
        $(".modal-overlay").fadeOut();
    });
});