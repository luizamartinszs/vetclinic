<?php
 

include('conexao.php');

 if($_SERVER['REQUEST_METHOD'] === 'POST'){
    $name = $_POST['name'];
    $cpf = $_POST['cpf'];
    $login = $_POST['login'];
    $senha = $_POST['password'];
    $mom = $_POST['name_mom'];
    $birthdate = $_POST['birthdate'];
    $cel = $_POST['cel'];
    $cep = $_POST['cep'];
    $email = $_POST['email'];


    $senhaHash = password_hash($senha,PASSWORD_DEFAULT);

    $sql = "INSERT INTO tutor(NOME,CPF,LOGIN,SENHA,NOME_MATERNO,DATA_NASCIMENTO,TELEFONE,CEP,email) 
    VALUES ('$name','$cpf','$login','$senhaHash','$mom','$birthdate','$cel','$cep','$email')";

    if($conexao ->query($sql)=== TRUE){
        echo"usuario cadastrado com sucesso!";
    } else{
        echo"erro ao cadastrar:". $conexao->error;
    }


 } else{
    http_response_code(405);
    echo"metodo nao permitido";
 }






?>