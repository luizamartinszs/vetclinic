document.addEventListener("DOMContentLoaded", () => {
  document.getElementById('entrar').addEventListener('click', entrar);
});

function entrar() {
  const usuarioInput = document.querySelector('#email');
  const senhaInput = document.querySelector('#senha');
  const msgError = document.querySelector('#msgError');

  const listaUser = JSON.parse(localStorage.getItem('listaUser')) || [];

  const usuario = usuarioInput.value.trim();
  const senha = senhaInput.value;

  const userValid = listaUser.find(user =>
    (usuario === user.emailCad || usuario === user.loginCad) &&
    senha === user.senhaCad
  );

  if (userValid) {
    // Login ok — por exemplo, redirecionar:
    window.location.href = '../Tela de inicio/home.html'; // ou sua página
     let token = Math.random().toString(16).substring(2)
    localStorage.setItem('token',token)

    localStorage.setItem('userLogado',JSON.stringify(userValid))


} else {
    // Login errado — mostrar erro na tela
    msgError.style.display = 'block';
    msgError.innerHTML = '<strong>Usuário ou senha incorretos</strong>';

    usuarioInput.style.borderColor = 'red';
    senhaInput.style.borderColor = 'red';

    usuarioInput.focus();
  }
}


 

