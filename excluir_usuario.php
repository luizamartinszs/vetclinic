<?php 
include("conexao.php");

$id_usuario = $_POST["id_usuario"];

$sql = "DELETE FROM usuarios WHERE id_usuario = $id_usuario";

if ($conexao->query($sql) === TRUE) {
    echo "<script>
        alert('Usuário excluído com sucesso!');
        window.location.href = 'consulta_usuario.html';
    </script>";
} else {
    echo "<script>
        alert('Erro ao excluir usuário: " . addslashes($conexao->error) . "');
        window.location.href = 'consulta_usuario.html';
    </script>";
}
?>
