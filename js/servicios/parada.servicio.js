angular.module('rutasApp').factory('ParadaServicio', function($http, Parada) {
    var urlBase = '/api/paradas';
    //var urlBase = 'http://localhost:8080/api/paradas';
    return {
        listarPorRuta: function(idRuta) {
            return $http.get(urlBase + '/ruta/' + idRuta).then(function(res) {
                return res.data.map(function(item) { return new Parada(item); });
            });
        },
        guardar: function(parada) {
            if (parada.id) {
                return $http.put(urlBase, parada);
            } else {
                return $http.post(urlBase, parada);
            }
        },
        eliminar: function(id) {
            return $http.delete(urlBase + '/' + id);
        }
    };
});