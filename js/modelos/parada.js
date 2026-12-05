angular.module('rutasApp').factory('Parada', function() {
    return function(data) {
        this.id = data ? data.id : null;
        this.nombre = data ? data.nombre : '';
        this.orden = data ? data.orden : null;
        this.idRuta = data ? data.idRuta : {};
        this.longitud = data ? data.longitud : null;
        this.latitud = data ? data.latitud : null;
        this.tiempo = data ? data.tiempo : null;
        this.descripcion = data ? data.descripcion : '';
    };
});