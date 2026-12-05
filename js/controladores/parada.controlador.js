angular.module('rutasApp').controller('ParadaControlador', function($scope, ParadaServicio) {
    $scope.paradas = [];
    $scope.rutaSeleccionada = null;
    $scope.nuevaParada = {};
    $scope.isEditingParada = false;

    // Escuchar la ruta seleccionada
    $scope.$on('rutaSeleccionada', function(event, ruta) {
        $scope.rutaSeleccionada = ruta;
        if (ruta) {
            cargarParadas(ruta.id);
        } else {
            $scope.paradas = [];
        }
    });

    function cargarParadas(idRuta) {
        ParadaServicio.listarPorRuta(idRuta).then(function(data) {
            $scope.paradas = data.sort(function(a, b) { return a.orden - b.orden; });
        });
    }

    $scope.abrirModalParada = function(parada) {
        $scope.isEditingParada = !!parada;
        if (parada) {
            $scope.nuevaParada = angular.copy(parada);
        } else {
            $scope.nuevaParada = { nombre: '', orden: null, tiempo: null, latitud: null, longitud: null, descripcion: '' };
        }
        var myModal = new bootstrap.Modal(document.getElementById('modalParada'));
        myModal.show();
    };

    $scope.guardarParada = function() {
        if ($scope.isEditingParada) {
            ParadaServicio.guardar($scope.nuevaParada).then(function() {
                cargarParadas($scope.rutaSeleccionada.id);
                bootstrap.Modal.getInstance(document.getElementById('modalParada')).hide();
            });
        } else {
            $scope.nuevaParada.idRuta = { id: $scope.rutaSeleccionada.id };
            ParadaServicio.guardar($scope.nuevaParada).then(function() {
                cargarParadas($scope.rutaSeleccionada.id);
                bootstrap.Modal.getInstance(document.getElementById('modalParada')).hide();
            });
        }
    };

    $scope.eliminarParada = function(id) {
        if (confirm('¿Está seguro de eliminar esta parada?')) {
            ParadaServicio.eliminar(id).then(function() {
                cargarParadas($scope.rutaSeleccionada.id);
            });
        }
    };
});