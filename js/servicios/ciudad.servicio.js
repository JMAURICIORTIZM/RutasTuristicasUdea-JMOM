angular.module('rutasApp').factory('CiudadServicio', function($http, Ciudad) {
    var urlBase = '/api/ciudades';
    //var urlBase = 'http://localhost:8080/api/ciudades';
    return {
        listar: function() {
            return $http.get(urlBase).then(function(res) {
                return res.data.map(function(item) { return new Ciudad(item); });
            });
        }
    };
});