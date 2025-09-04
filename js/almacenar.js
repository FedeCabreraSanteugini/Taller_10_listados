// Espera a que todo el contenido del HTML se cargue antes de ejecutar el script.
document.addEventListener('DOMContentLoaded', function() {

    // 1. OBTENER REFERENCIAS A LOS ELEMENTOS DEL HTML
    const btnAgregar = document.getElementById('agregar');
    const btnLimpiar = document.getElementById('limpiar');
    const inputItem = document.getElementById('item');
    const contenedorLista = document.getElementById('contenedor');
    
    // Define el nombre de la clave para guardar en localStorage.
    const claveLocalStorage = 'miLista';

    // 2. FUNCIÓN PARA MOSTRAR LA LISTA EN LA PANTALLA
    function actualizarVista() {
        // Limpiamos la vista actual para no duplicar elementos.
        contenedorLista.innerHTML = '';
        
        // Obtenemos la lista del localStorage. Si no existe, usamos un array vacío [].
        const miLista = JSON.parse(localStorage.getItem(claveLocalStorage)) || [];
        
        // Recorremos cada ítem de la lista y lo agregamos al HTML.
        miLista.forEach(item => {
            const li = document.createElement('li');
            li.className = 'list-group-item';
            li.textContent = item;
            contenedorLista.appendChild(li);
        });
    }

    // 3. FUNCIÓN PARA AGREGAR UN NUEVO ÍTEM
    function agregarItem() {
        const nuevoItem = inputItem.value.trim(); // Obtenemos el texto y quitamos espacios en blanco.

        if (nuevoItem) { // Si el campo no está vacío...
            // Obtenemos la lista actual de localStorage o creamos una nueva.
            const miLista = JSON.parse(localStorage.getItem(claveLocalStorage)) || [];
            
            // Añadimos el nuevo ítem a la lista.
            miLista.push(nuevoItem);
            
            // Guardamos la lista actualizada de vuelta en localStorage.
            localStorage.setItem(claveLocalStorage, JSON.stringify(miLista));
            
            // Limpiamos el campo de texto.
            inputItem.value = '';
            
            // Actualizamos la vista para que se vea el nuevo ítem.
            actualizarVista();
        }
    }

    // 4. FUNCIÓN PARA LIMPIAR LA LISTA (LA MODIFICACIÓN QUE PEDISTE)
    function limpiarLista() {
        // Se elimina la lista almacenada en localStorage.
        localStorage.removeItem(claveLocalStorage);
        
        // Se actualiza la vista para que el listado en pantalla también desaparezca.
        actualizarVista();
    }
    
    // 5. ASIGNAR FUNCIONES A LOS EVENTOS DE LOS BOTONES
    btnAgregar.addEventListener('click', agregarItem);
    btnLimpiar.addEventListener('click', limpiarLista);
    
    // 6. CARGAR LA LISTA CUANDO LA PÁGINA SE ABRE POR PRIMERA VEZ
    actualizarVista();
    
});