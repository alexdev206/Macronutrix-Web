document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('login-form');
    const btnLogin = document.querySelector('.btn-login');

    if (loginForm) {
        loginForm.addEventListener('submit', async function (e) {
            e.preventDefault();
            const email = document.getElementById('login-email')?.value;
            const password = document.getElementById('login-password')?.value;

            if (!email || !password) {
                alert('Por favor, complete todos los campos');
                return;
            }

            console.log('Intentando iniciar sesión con:', email, password);

            try {
                const response = await fetch('/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password })
                });
                
                const data = await response.json();
                console.log('Respuesta del servidor:', data); 

                if (response.ok) {
                    localStorage.setItem('token', data.token);
                    console.log('Token guardado:', data.token);
                    alert('Inicio de sesión exitoso');
                    window.location.href = 'index.html'; 
                } else {
                    alert('Error en el inicio de sesión: ' + data.message);
                }
            } catch (error) {
                console.error('Error:', error);
                alert('Error al intentar iniciar sesión');
            }
        });
    }

    if (btnLogin) {
        btnLogin.addEventListener('click', function() {
            window.location.href = 'login.html';
        });
    }
});