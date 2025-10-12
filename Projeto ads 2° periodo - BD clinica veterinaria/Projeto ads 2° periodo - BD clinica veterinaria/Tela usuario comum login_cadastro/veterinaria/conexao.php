<?php

$servername = "localhost"; // Mude se for diferente
$username = "root"; // Mude para o seu usuário do BD
$password = "";    // Mude para sua senha do BD
$dbname = "petsaude";     // Mude para o nome do seu banco

// Cria a conexão
$conexao = new mysqli($servername, $username, $password, $dbname);

// Verifica a conexão
if ($conexao->connect_error) {
    // Se a conexão falhar, o script para e exibe a mensagem de erro.
    die("Falha na conexão: " . $conexao->connect_error);
}
?>