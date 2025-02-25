const defaultLocation = [36.6885,48.4018];
const defaultZoom = 15;


// *** Creating a map ***
var map = L.map('map').setView(defaultLocation, defaultZoom);

tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);
document.getElementById('map').style.setProperty('height', window.innerHeight + 'px');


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