function login(e) {

    // Si se llamó con un evento, prevenir el submit por defecto
    if (e && e.preventDefault) {
        e.preventDefault();
    }

    // Crear las variables para usuario 
    const usuario = 'santiago';
    const clave = '1234567';

    // crear variable de los input del html
    const campo_usuario = document.getElementById('username') ? document.getElementById('username').value : '';
    const campo_clave = document.getElementById('password') ? document.getElementById('password').value : '';

    // validar si el usuario y la clave son iguales
    if (usuario === campo_usuario && clave === campo_clave) {
        alert('Bienvenidos');
        window.location.href = 'inicio.html';
    } else {
        alert('Usuario y contraseña incorrecta');
    }

    return false;

}

// Asegurar que el formulario de login pase por nuestra validación y no haga submit real
document.addEventListener('DOMContentLoaded', function () {
    const usernameInput = document.getElementById('username');
    if (usernameInput) {
        const form = usernameInput.closest('form');
        if (form) {
            // Remover comportamiento múltiple: prevenir envío por defecto y llamar a login
            form.addEventListener('submit', function (ev) {
                ev.preventDefault();
                login();
            });
        }
    }
});

const listado_productos = [];
function saveProduct() {

    const producto = document.getElementById('nombre').value;
    const cantidad = parseInt(document.getElementById('cantidad').value);
    const precio = parseFloat(document.getElementById('precio').value);

    if(producto=='' || isNaN(cantidad) || isNaN(precio)){
        alert("Por favor llene todos los campos")
    }

    else{

    // Crear objeto correctamente
    const objeto_producto = {
        producto: producto,
        cantidad: cantidad,
        precio: precio
    };

    // Agregar al listado
    listado_productos.push(objeto_producto);

    // Mostrar confirmación
    alert(`Producto agregado correctamente: ${objeto_producto.producto}`);

    //Limpiar formulario
    document.getElementById('productForm').reset();
}

mostrarProductos()
}

function mostrarProductos() {

    const tabla= document.getElementById('productTableBody');
    tabla.innerHTML='';

    listado_productos.forEach((pro) => {
        const fila=`
        <tr>
            <td> ${pro.producto}</td>
            <td> ${pro.cantidad}</td>
            <td> ${pro.precio}</td>
        </tr>
        `
    
    
    tabla.innerHTML +=fila;
    });
}



