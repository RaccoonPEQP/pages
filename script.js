function login() {

    //Crear las variables para usuario 
    const usuario='santiago';
    const clave='123456789';

    //crear variable de los input del html

    const campo_usuario=document.getElementById('username').value;
    const campo_clave=document.getElementById('password').value;

    //validar si el usuario  y la clave son iguales

if(usuario==campo_usuario && clave==campo_clave){
    alert("Bienvenidos")

    window.location.href='inicio.html'
}
else{
    alert("Usuario y contraseña incorrecta")
}
return false;

}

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



