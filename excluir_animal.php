<?php 
include("conexao.php");

$id_paciente = $_POST["id_paciente"];

$sql = "DELETE FROM paciente WHERE id_paciente = $id_paciente";

if ($conexao->query($sql) === TRUE) {
    echo "<script>
        alert('Paciente excluído com sucesso!');
        window.location.href = 'consulta_pacientes.html';
    </script>";
} else {
    echo "<script>
        alert('Erro ao excluir paciente: " . addslashes($conexao->error) . "');
        window.location.href = 'consulta_pacientes.html';
    </script>";
}
?>
