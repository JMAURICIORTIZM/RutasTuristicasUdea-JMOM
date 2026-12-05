angular.module('rutasApp').factory('RutaServicio', function($http, Ruta) {
    var urlBase = '/api/rutas';
    //var urlBase = 'http://localhost:8080/api/rutas';
    return {
        listarPorCiudad: function(idCiudad) {
            return $http.get(urlBase + '/ciudad/' + idCiudad).then(function(res) {
                return res.data.map(function(item) { return new Ruta(item); });
            });
        },
        guardar: function(ruta) {
            if (ruta.id) {
                return $http.put(urlBase, ruta);
            } else {
                return $http.post(urlBase, ruta);
            }
        },
        eliminar: function(id) {
            return $http.delete(urlBase + '/' + id);
        }
    };
});