<?php
include("conexao.php");

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $codigo = $_POST['codigo'];
    $nome = $_POST['nome'];
    $cpf = $_POST['CPF'];
    $data_hora = $_POST['data_hora'];
    $autentificacao_2fa = $_POST['autentificacao_2fa'];
    $telefone = $_POST['telefone'];
    $cep = $_POST['cep'];

    $sql = "UPDATE usuario 
            SET nome='$nome', CPF='$cpf', data_hora='$data_hora', 
                autentificacao_2fa='$autentificacao_2fa', telefone='$telefone', cep='$cep'
            WHERE codigo=$codigo";

    if ($conexao->query($sql) === TRUE) {
        echo "<script>
                alert('Dados do usuário atualizados com sucesso!');
                window.location.href = 'consulta_usuario.php';
              </script>";
    } else {
        echo 'Erro: ' . $conexao->error;
    }
}
?>
