angular.module('rutasApp').factory('Ruta', function() {
    return function(data) {
        this.id = data ? data.id : null;
        this.nombre = data ? data.nombre : '';
        this.idTipo = data ? data.idTipo : {};
        this.idCiudad = data ? data.idCiudad : {};
        this.descripcion = data ? data.descripcion : '';
    };
});