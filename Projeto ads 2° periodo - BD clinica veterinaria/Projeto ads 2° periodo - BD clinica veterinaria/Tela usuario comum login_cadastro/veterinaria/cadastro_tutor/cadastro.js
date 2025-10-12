
// Seleciona todos os ícones que servem para alternar senha
const passwordIcons = document.querySelectorAll('.toggle-password');

passwordIcons.forEach(icon => {
    icon.addEventListener('click', function () {
        // Seleciona o input de senha relacionado ao ícone clicado
        const input = this.previousElementSibling;

        // Alterna o tipo do input
        if (input.type === 'password') {
            input.type = 'text';
            this.classList.remove('fa-eye-slash');
            this.classList.add('fa-eye');
        } else {
            input.type = 'password';
            this.classList.remove('fa-eye');
            this.classList.add('fa-eye-slash');
        }
    });
});

const form = document.querySelector('#form');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    
    const fields = [
        { id: 'name', label: 'Nome', validation: nameIsValid },
        { id: 'name_mom', label: 'Nome da Mãe', validation: nameIsValid },
        { id:'birthdate', label:'Data de Nascimento', validation: dateIsValid },
        { id:'email', label:'E-mail', validation: emailIsValid },
        { id: 'cpf', label: 'CPF', validation: cpfIsValid },
        { id: 'login', label: 'Login', validation: loginIsValid },
        { id: 'cep', label: 'CEP', validation: cepIsValid },
        { id: 'cidade', label: 'Cidade', validation: cidadeIsValid },
        { id: 'bairro', label: 'Bairro', validation: bairroIsValid },
        { id: 'rua', label: 'Rua', validation: ruaIsValid },
        
        // IDs ajustados (se o seu HTML usa 'senha' e 'confirmarSenha')
        { id:'senha', label:'Senha', validation: passwordIsSecure },
        { id:'confirmarSenha', label:'Confirmar Senha', validation: validateConfirmPasswordWrapper }, 
        
        { id: 'cel', label: 'Telefone celular', validation: celIsValid },
        { id: 'fixo', label: 'Telefone fixo', validation: fixoIsValid },
    ];
    let msgError = document.querySelector('#msgError')
    let msgSuccess = document.querySelector('#msgSuccess')

    const erroIcon = '<i class="fa-solid fa-circle-exclamation"></i>';
    let formHasError = false;

    fields.forEach(function (field) {
        const input = document.getElementById(field.id);
        
        if (!input) {
            console.warn(`Campo com ID '${field.id}' não encontrado. Pulando.`);
            return;
        }

        const inputBox = input.closest('.input_box');
        const inputValue = input.value.trim();
        const erroSpan = inputBox.querySelector('.erro');
        
        let validationResult;
        
        // Lógica especial para a validação de Confirmação de Senha
        if (field.id === 'confirmarSenha') {
             const passwordInput = document.getElementById('senha');
             const passwordValue = passwordInput ? passwordInput.value.trim() : '';
             // Usa a função wrapper para passar o valor das duas senhas
             validationResult = field.validation(passwordValue, inputValue);
        } else {
             validationResult = field.validation(inputValue);
        }


        if (erroSpan) erroSpan.innerHTML = '';
        inputBox.classList.remove('invalid', 'valid');

        if (!validationResult.isValid) {
            if (erroSpan) {
                erroSpan.innerHTML = `${erroIcon} ${validationResult.erroMessage || validationResult.errorMessage}`;
                erroSpan.style.display = 'block'; 
            }
            inputBox.classList.add('invalid');
            formHasError = true;
        } else {
            inputBox.classList.add('valid');
        }
    });

  // VALIDAÇÃO DOS RADIO BUTTONS (GÊNERO)
const genders = document.getElementsByName('gender');
const radioContainer = document.querySelector('.radio-container');
const genderErrorSpan = radioContainer ? radioContainer.querySelector('.erro') : null;
const errorIcon = '<i class="fa-solid fa-circle-exclamation"></i>'; // Garanta que esta variável esteja acessível ou definida.

const selectedGender = [...genders].find(input => input.checked);

if (radioContainer && genderErrorSpan) {
    radioContainer.classList.remove('valid');
    
    // **Ajuste de Lógica:** Se não houver gênero selecionado...
    if (!selectedGender) {
        radioContainer.classList.add('invalid');
        genderErrorSpan.innerHTML = `${erroIcon} Selecione um gênero`;
        genderErrorSpan.style.display = 'block';
        
        // MUITO IMPORTANTE: Marca o erro do formulário!
        formHasError = true; 
        
    } else {
        // Se estiver válido...
        radioContainer.classList.remove('invalid');
        radioContainer.classList.add('valid');
        genderErrorSpan.innerHTML = '';
        genderErrorSpan.style.display = 'none';
        
        // Importante: Se estava com erro, remove o erro, mas não afeta
        // o formHasError, que continua TRUE se houver erros em outros campos.
    }
}


// ------------------------------------------------------------------
// FUNÇÕES DE VALIDAÇÃO GERAL
// ------------------------------------------------------------------

function isEmpty(value) {
    return value.trim() === '';
}

function nameIsValid(value) {
    const validator = { isValid: true, erroMessage: null };
    const min = 15;
    const max = 80;

    if (isEmpty(value)) {
        validator.isValid = false;
        validator.erroMessage = 'O campo é obrigatório';
        return validator;
    }

    if (value.length < min) {
        validator.isValid = false;
        validator.erroMessage = `O campo deve ter no mínimo ${min} caracteres.`;
        return validator;
    }

    if (value.length > max) {
        validator.isValid = false;
        validator.erroMessage = `O campo deve ter no máximo ${max} caracteres.`;
        return validator;
    }

    const regex = /^[A-Za-zÀ-ÿ\s]+$/;
    if (!regex.test(value)) {
        validator.isValid = false;
        validator.erroMessage = 'O campo deve conter apenas letras e espaços.';
        return validator;
    }

    return validator;
}
 
function dateIsValid(value){
    const validator = { isValid: true, erroMessage: null };

    if (isEmpty(value)) {
        validator.isValid = false;
        validator.erroMessage = 'O campo é obrigatório';
        return validator;
    }

    const year = new Date(value).getFullYear();

    if (year < 1920 || year > new Date().getFullYear()) {
        validator.isValid = false;
        validator.erroMessage = 'Data inválida';
        return validator;
    }

    return validator;
}

function emailIsValid(value){
    const validator = { isValid: true, erroMessage: null };

    if (isEmpty(value)) {
        validator.isValid = false;
        validator.erroMessage = 'O campo é obrigatório';
        return validator;
    }
    const regex = new RegExp("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$");
    if(!regex.test(value)){
        validator.isValid = false;
        validator.erroMessage = 'O e-mail precisa ser válido';
        return validator;
    }
    return validator;
}

function celIsValid(value) {
    const validator = { isValid: true, erroMessage: null };

    if (isEmpty(value)) {
        validator.isValid = false;
        validator.erroMessage = 'O campo é obrigatório';
        return validator;
    }

    const cleaned = value.trim();
    const phoneRegex = /^\(\+\d{1,3}\) \d{2} \d{5}-\d{3,4}$/;

    if (!phoneRegex.test(cleaned)) {
        validator.isValid = false;
        validator.erroMessage = 'Telefone inválido';
        return validator;
    }

    return validator;
}

function fixoIsValid(value) {
    const validator = { isValid: true, erroMessage: null };

    if (isEmpty(value)) {
        validator.isValid = false;
        validator.erroMessage = 'O campo é obrigatório';
        return validator;
    }

    const cleaned = value.trim();
    const fixoRegex = /^\(\+\d{1,3}\) \d{2} \d{5}-\d{3,4}$/;

    if (!fixoRegex.test(cleaned)) {
        validator.isValid = false;
        validator.erroMessage = 'Telefone inválido';
        return validator;
    }

    return validator;
}


function cepIsValid(value) {
    const validator = { isValid: true, erroMessage: null };

    if (isEmpty(value)) {
        validator.isValid = false;
        validator.erroMessage = 'O campo é obrigatório';
        return validator;
    }

    const cleaned = value.trim();
    const cepRegex = /^\d{5}-\d{3}$/;

    if (!cepRegex.test(cleaned)) {
        validator.isValid = false;
        validator.erroMessage = 'CEP inválido';
        return validator;
    }

    return validator;
}

function cidadeIsValid(value) {
    const validator = { isValid: true, erroMessage: null };

    if (isEmpty(value)) {
        validator.isValid = false;
        validator.erroMessage = 'O campo é obrigatório';
        return validator;
    }

    return validator;
}

function bairroIsValid(value) {
    const validator = { isValid: true, erroMessage: null };

    if (isEmpty(value)) {
        validator.isValid = false;
        validator.erroMessage = 'O campo é obrigatório';
        return validator;
    }

    return validator;
}

function ruaIsValid(value) {
    const validator = { isValid: true, erroMessage: null };

    if (isEmpty(value)) {
        validator.isValid = false;
        validator.erroMessage = 'O campo é obrigatório';
        return validator;
    }

    return validator;
}

function cpfIsValid(value) {
    const validator = { isValid: true, erroMessage: null };

    if (isEmpty(value)) {
        validator.isValid = false;
        validator.erroMessage = 'O campo é obrigatório';
        return validator;
    }

    const cleaned = value.replace(/\D/g, '');

    if (cleaned.length !== 11 || /^(\d)\1{10}$/.test(cleaned)) {
        validator.isValid = false;
        validator.erroMessage = 'CPF inválido.';
        return validator;
    }

    let sum = 0;
    for (let i = 0; i < 9; i++) { sum += parseInt(cleaned[i]) * (10 - i); }
    let firstDigit = 11 - (sum % 11);
    if (firstDigit >= 10) firstDigit = 0;
    if (firstDigit !== parseInt(cleaned[9])) {
        validator.isValid = false;
        validator.erroMessage = 'CPF inválido.';
        return validator;
    }

    sum = 0;
    for (let i = 0; i < 10; i++) { sum += parseInt(cleaned[i]) * (11 - i); }
    let secondDigit = 11 - (sum % 11);
    if (secondDigit >= 10) secondDigit = 0;
    if (secondDigit !== parseInt(cleaned[10])) {
        validator.isValid = false;
        validator.erroMessage = 'CPF inválido.';
        return validator;
    }

    return validator;
}


function loginIsValid(value) {
    const validator = { isValid: true, erroMessage: null };

    if (isEmpty(value)) {
        validator.isValid = false;
        validator.erroMessage = 'O campo é obrigatório';
        return validator;
    }

    const regex = /^[A-Za-z]{6}$/;

    if (!regex.test(value)) {
        validator.isValid = false;
        validator.erroMessage = 'O login deve conter exatamente 6 letras.';
        return validator;
    }

    return validator;
}


function passwordIsSecure(value) {
    const validator = { isValid: true, erroMessage: null, errorMessage: null }; 

    // 1. CHECANDO OBRIGATORIEDADE
    if (isEmpty(value)) {
        validator.isValid = false;
        validator.errorMessage = 'O campo é obrigatório'; 
        validator.erroMessage = 'O campo é obrigatório'; 
        return validator;
    }

    // 2. REGRAS DE SEGURANÇA
    const letterCount = (value.match(/[A-Za-z]/g) || []).length;
    if (letterCount < 8) {
        validator.isValid = false;
        validator.errorMessage = 'A senha deve conter pelo menos 8 letras.';
        validator.erroMessage = 'A senha deve conter pelo menos 8 letras.';
        return validator;
    }
    
    return validator;
}

// Wrapper para ser usado no array 'fields' e obter o valor de 'senha'
function validateConfirmPasswordWrapper(passwordValue, confirmPasswordValue) {
    return passwordMatch(passwordValue, confirmPasswordValue);
}

function passwordMatch(password, confirmPassword) {
    const validator = { isValid: true, erroMessage: null, errorMessage: null };
    
    // 1. CHECANDO OBRIGATORIEDADE DO CAMPO DE CONFIRMAÇÃO
    if (isEmpty(confirmPassword)) {
        validator.isValid = false;
        validator.errorMessage = 'O campo é obrigatório';
        validator.erroMessage = 'O campo é obrigatório';
        return validator;
    }

    // 2. CHECANDO COMPARAÇÃO
    if (password !== confirmPassword) {
        validator.isValid = false;
        validator.errorMessage = 'Senhas não condizem';
        validator.erroMessage = 'Senhas não condizem';
        return validator;
    }

    return validator;
}



// mascaras
$('#cpf').mask('000.000.000-00');
$('#cep').mask('00000-000');
$('#cel').mask('(+00) 00 00000-0000');
$('#fixo').mask('(+00) 00 00000-0000');

// achar as informações do endereço pelo cep
$('#cep').blur(function () {
    var vl = this.value;

    $.get('https://viacep.com.br/ws/'+vl+'/json', function (dados) {

        $('#cidade').val(dados.localidade);
        $('#bairro').val(dados.bairro);
        $('#rua').val(dados.logradouro);
    });
});





const senhaInput = document.getElementById("senha");
const confirmarInput = document.getElementById("confirmarSenha");

if (senhaInput) {
  
    const senhaError = senhaInput.closest('.input_box').querySelector('.erro');
    
    senhaInput.addEventListener("blur", function() {
        if (!senhaError) return;
        const result = passwordIsSecure(this.value); 
        const inputBox = this.closest('.input_box');

        if (!result.isValid) {
            senhaError.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> ${result.errorMessage || result.erroMessage}`;
            senhaError.style.display = "block";
            inputBox.classList.add('invalid');
        } else {
            senhaError.innerHTML = "";
            senhaError.style.display = "none";
            inputBox.classList.remove('invalid');
            inputBox.classList.add('valid');
        }
    });
}


if (confirmarInput) {
   
    const confirmarError = confirmarInput.closest('.input_box').querySelector('.erro');
    const passwordInput = document.getElementById("senha");
    
   
    confirmarInput.addEventListener("blur", function() {
        if (!confirmarError || !passwordInput) return;
        
        const senhaValue = passwordInput.value.trim();
        const confirmarValue = this.value.trim();
        const result = passwordMatch(senhaValue, confirmarValue);
        const inputBox = this.closest('.input_box');

        if (!result.isValid) {
            confirmarError.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> ${result.errorMessage || result.erroMessage}`;
            confirmarError.style.display = "block";
            inputBox.classList.add('invalid');
        } else {
            confirmarError.innerHTML = "";
            confirmarError.style.display = "none";
            inputBox.classList.remove('invalid');
            inputBox.classList.add('valid');
        }
    });
}

if (!formHasError) {
    form.submit();
} else {
    console.log('Formulário inválido. Corrija os erros para prosseguir.');
}





//if (!formHasError) {
//console.log('Formulário válido. Redirecionando para a página de Login.');
    
//Substitua 'login.html' pelo nome real da sua página de Login/Sucesso
//window.location.href = 'login.html'; 

//} else {
// console.log('Formulário inválido. Corrija os erros para prosseguir.');
//}

// O listener de 'submit' termina aqui.
}); 