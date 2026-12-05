angular.module('rutasApp').controller('CiudadControlador', function($scope, CiudadServicio) {
    $scope.ciudades = [];

    CiudadServicio.listar().then(function(data) {
        $scope.ciudades = data;
    }).catch(function(error) {
        console.error("Error al cargar ciudades", error);
    });

    $scope.seleccionarCiudad = function(ciudad) {
        $scope.ciudadSeleccionada = ciudad;
        $scope.$emit('ciudadSeleccionada', ciudad); 
    };
});