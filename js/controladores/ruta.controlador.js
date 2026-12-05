angular.module('rutasApp').controller('RutaControlador', function($scope, RutaServicio) {
    $scope.rutas = [];
    $scope.ciudadSeleccionada = null;
    $scope.rutaSeleccionada = null;
    $scope.nuevaRuta = {};
    $scope.isEditingRuta = false;

    // Escuchar la ciudad seleccionada
    $scope.$on('ciudadSeleccionada', function(event, ciudad) {
        $scope.ciudadSeleccionada = ciudad;
        cargarRutas(ciudad.id);
    });

    function cargarRutas(idCiudad) {
        RutaServicio.listarPorCiudad(idCiudad).then(function(data) {
            $scope.rutas = data;
        });
    }

    $scope.seleccionarRuta = function(ruta) {
        $scope.rutaSeleccionada = ruta;
        $scope.$emit('rutaSeleccionada', ruta); 
    };

    $scope.abrirModalRuta = function(ruta) {
        $scope.isEditingRuta = !!ruta;
        if (ruta) {
            $scope.nuevaRuta = angular.copy(ruta);
            if (typeof $scope.nuevaRuta.idTipo === 'number') {
                $scope.nuevaRuta.idTipo = { id: $scope.nuevaRuta.idTipo };
            }
        } else {
            $scope.nuevaRuta = { idTipo: { id: null }, nombre: '', descripcion: '' };
        }
        var myModal = new bootstrap.Modal(document.getElementById('modalRuta'));
        myModal.show();
    };

    $scope.guardarRuta = function() {
        if ($scope.isEditingRuta) {
            RutaServicio.guardar($scope.nuevaRuta).then(function() {
                cargarRutas($scope.ciudadSeleccionada.id);
                bootstrap.Modal.getInstance(document.getElementById('modalRuta')).hide();
            });
        } else {
            $scope.nuevaRuta.idCiudad = { id: $scope.ciudadSeleccionada.id };
            RutaServicio.guardar($scope.nuevaRuta).then(function() {
                cargarRutas($scope.ciudadSeleccionada.id);
                bootstrap.Modal.getInstance(document.getElementById('modalRuta')).hide();
            });
        }
    };

    $scope.eliminarRuta = function(id) {
        if (confirm('¿Está seguro de eliminar esta ruta?')) {
            RutaServicio.eliminar(id).then(function() {
                cargarRutas($scope.ciudadSeleccionada.id);
                $scope.rutaSeleccionada = null;
                $scope.$emit('rutaSeleccionada', null);
            });
        }
    };
});