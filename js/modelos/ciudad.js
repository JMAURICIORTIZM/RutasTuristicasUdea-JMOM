angular.module('rutasApp').factory('Ciudad', function() {
    return function(data) {
        this.id = data ? data.id : null;
        this.nombre = data ? data.nombre : '';
        this.idPais = data ? data.idPais : {};
        this.longitud = data ? data.longitud : null;
        this.latitud = data ? data.latitud : null;
    };
});