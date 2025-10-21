<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Consultar Pacientes</title>
  <link rel="stylesheet" href="consultas.css">
  <link rel="stylesheet" href="navbar.css">
  <link rel="icon" href="Group 31.png">
</head>
 <?php
include('conexao.php');

$sql = "SELECT * FROM animal";
$resultado = $conexao->query($sql);
?>
<body>

   <header class="header">
    <div class="logo-section">
      <img src="logo.png" alt="PetSaúde Logo" class="logo">
    </div>
    
    <div class="menu-toggle" id="menuToggle">
      <span></span>
      <span></span>
      <span></span>
    </div>
    
    <nav>
      <ul class="nav-menu" id="navMenu">
        <li class="nav-item">
          <a href="#" class="nav-link">Home</a>
        </li>
        <li class="nav-item">
          <a href="#" class="nav-link">Parcerias</a>
        </li>
        <li class="nav-item">
          <a href="#" class="nav-link">Serviços</a>
        </li>
        <li class="nav-item">
          <a href="#" class="nav-link">Sobre</a>
        </li>
        
        <li class="nav-item mobile-auth">
          <a href="#" class="nav-link cadastre-link">Cadastre-se</a>
        </li>
        <li class="nav-item mobile-auth">
          <a href="#" class="nav-link login-link">Login</a>
        </li>
      </ul>
    </nav>
    
    <div class="auth-section desktop-auth">
      <a href="#" class="cadastre-se">Cadastre-se</a>
      <button class="login-btn">Login</button>
    </div>
  </header>

   <!-- Barra escura -->
    <div class="top-bar">
        <div class="top-bar-left">
            <span class="sistema-text">CONSULTAR PACIENTES</span>
        </div>
        <div class="top-bar-right">
            <button class="top-btn">Suporte</button>
            <button class="top-btn">Sair</button>
        </div>
    </div>

    <script>
        const menuToggle = document.getElementById('menuToggle');
        const navMenu = document.getElementById('navMenu');
        
        menuToggle.addEventListener('click', function() {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
        document.addEventListener('click', function(event) {
            const isClickInsideMenu = navMenu.contains(event.target);
            const isClickOnToggle = menuToggle.contains(event.target);
            
            if (!isClickInsideMenu && !isClickOnToggle && navMenu.classList.contains('active')) {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    </script>


    
  <main>
    <table>
      <thead>
        <tr>
          <th>NOME</th>
          <th>ID TUTOR</th>
          <th>RAÇA</th>
          <th>COR</th>
          <th>ESPECIE</th>
          <th>AÇÕES</th>
        </tr>
      </thead>
     <tbody>
<?php
if ($resultado->num_rows > 0) {
    while ($linha = $resultado->fetch_assoc()) {
        echo "<tr>";
        echo "<td>" . $linha['nome_animal'] . "</td>";
        echo "<td>" . $linha['id_tutor'] . "</td>";
        echo "<td>" . $linha['raça'] . "</td>";
        echo "<td>" . $linha['cor'] . "</td>";
        echo "<td>" . $linha['especie'] . "</td>";
         echo "<td>
                <a class='btn-editar' href='editar_animal.php?codigo=" . $linha['id_animal'] . "'>Editar</a> |
                <a class='btn-excluir' href='excluir_animal.php?codigo=" . $linha['id_animal'] . "' 
                   onclick=\"return confirm('Tem certeza que deseja excluir este animal?')\">Excluir</a>
              </td>";
        echo "</tr>";
    }
} else {
    echo "<tr><td colspan='6'>Nenhum animal cadastrado.</td></tr>";
    }
?>
</tbody>

    </table>

    <p class="ordem">*Ordem do mais recente para o mais antigo</p>

    <div class="container-busca-acoes">
      <!-- Lado esquerdo - Lupa e busca -->
      <div class="busca-section">
        <div class="lupa-icon">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
        </div>
        
        <div class="busca-inputs">
          <div class="busca-row">
            <label for="filtro">Buscando por:</label>
            <select id="filtro">
              <option>Nome do usuário / cpf / todos</option>
              <option>Nome do usuário</option>
              <option>CPF</option>
              <option>Todos</option>
            </select>
            <span class="texto-indicativo">Alterar busca</span>
          </div>
          
          <div class="busca-row">
            <input type="text" id="campoBusca" placeholder="Todos os dados ou buscar">
            <span class="texto-indicativo">Nova busca</span>
          </div>
        </div>
      </div>
      
      <!-- Lado direito - Botões de ação -->
      <div class="acoes-section">
        <div class="acoes-row">
          <button class="btn-acao btn-exportar">
            <span class="btn-icon">↑</span>
            Exportar
          </button>
          <button class="btn-acao btn-excluir">
            <span class="btn-icon">🗑</span>
            Excluir usuário
          </button>
        </div>
        <div class="acoes-row">
          <button class="btn-acao btn-alterar">
            <span class="btn-icon">✎</span>
            Alterar
          </button>
          <button class="btn-acao btn-confirmar">
            <span class="btn-icon">✓</span>
            Confirmar
          </button>
        </div>
      </div>
    </div>

    <script src="tabelas.js"></script>
  </main>
</body>
</html>
