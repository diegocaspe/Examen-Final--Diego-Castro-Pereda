// Validación de formulario con Bootstrap
(function () {
    'use strict'
    const forms = document.querySelectorAll('.needs-validation')

    Array.from(forms).forEach(function (form) {
        form.addEventListener('submit', function (event) {

            if (!form.checkValidity()) {
                event.preventDefault()
                event.stopPropagation()
                form.classList.add('was-validated')
            } else {
                // Si es válido, mostramos el mensaje
                event.preventDefault(); // evita recargar la página

                alert("✔️ Tu mensaje fue enviado satisfactoriamente. ¡Gracias por contactarnos!");

                // Si deseas limpiar el formulario después:
                form.reset();
                form.classList.remove('was-validated');
            }

        }, false)
    })
})();
