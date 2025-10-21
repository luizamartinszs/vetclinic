<?php
include("conexao.php");

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $id = $_POST['id_veterinario'];
    $nome = $_POST['nome'];
    $crmv = $_POST['crmv'];
    $especialidade = $_POST['especialidade'];
    $login = $_POST['login'];
    $senha = $_POST['senha'];
    $telefone = $_POST['telefone'];

    $sql = "UPDATE veterinario 
            SET nome='$nome', crmv='$crmv', especialidade='$especialidade', 
                login='$login', senha='$senha', telefone='$telefone'
            WHERE id_veterinario=$id";

    if ($conexao->query($sql) === TRUE) {
        echo "<script>
                alert('Dados atualizados com sucesso!');
                window.location.href='consulta_funcionarios.php';
              </script>";
    } else {
        echo "Erro ao atualizar: " . $conexao->error;
    }
}
?>
