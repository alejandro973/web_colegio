const formulario = document.getElementById('formulario-contacto');

formulario.addEventListener('submit', function(evento) {
    evento.preventDefault(); 

    const nombre = document.getElementById('nombre').value;
    const telefono = document.getElementById('telefono').value;
    const email = document.getElementById('email').value;
    const mensaje = document.getElementById('mensaje').value;

   
    if (nombre !== '' && telefono !== '' && email !== '' && mensaje !== '') {
        
        alert('¡Mensaje enviado con éxito! Nos contactaremos pronto.');
        formulario.reset(); 
    } else {
        // Si falta al menos uno, cae en este error
        alert('Error: Todos los campos son obligatorios. Por favor, revisa tu información.');
    }
});