function reiniciarContador(){
    console.log("Contador reiniciado a 0");

}
function notificarUsuarios() {
    console.log('🔔 Notificación enviada')

}
function cerrarSeccion() {
    console.log("sesionCerrada");
    
}

function ejercutarlimpieza() {
    console.log("ejecutar limpieza");
    cerrarSeccion();
    notificarUsuarios();
    reiniciarContador();
}