const registerForm = document.getElementById('registerForm');
const regUsername = document.getElementById('regUsername');
const regCargo = document.getElementById('regCargo');
const registerBtn = document.getElementById('finalizarBtn');
const pageTitle = document.querySelector('h1');
const container = document.querySelector('.container');
const formMessage = document.getElementById('formMessage');

regUsername.addEventListener('input', validateForm);
regCargo.addEventListener('input', validateForm);

function validateForm() {
    const isUsernameValid = regUsername.value.length >= 3;
    const isCargoValid = regCargo.value.length >= 3;

    if (isUsernameValid && isCargoValid) {
        registerBtn.disabled = false;
    } else {
        registerBtn.disabled = true;
    }
    
    return {
        isUsernameValid,
        isCargoValid
    };
}

function showMessage(message, type = 'success') {
    formMessage.textContent = message;
    formMessage.className = `message ${type}`;
    formMessage.style.display = 'block';
    
    setTimeout(() => {
        formMessage.style.display = 'none';
    }, 5000);
}

registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nomeUsuario = regUsername.value;
    const departamentoSelecionado = document.getElementById('departamento').value;

    const dadosCadastro = {
        username: regUsername.value,
        cargo: regCargo.value,
        departamento: departamentoSelecionado
    };

    showMessage(`Seja bem-vindo(a), ${nomeUsuario}! Seu crachá foi gerado com sucesso!`, 'success');

    pageTitle.textContent = "Seja bem vindo!";
    pageTitle.style.color = "#002a31ff";
    document.body.style.backgroundColor = "#007d9cff";

    regUsername.disabled = true;
    regCargo.disabled = true;
    document.getElementById('departamento').disabled = true;
    registerBtn.disabled = true;
    registerBtn.textContent = "Crachá Gerado";

    const displayNome = document.getElementById('displayNome');
    const displayCargo = document.getElementById('displayCargo');
    const displayDepartamento = document.getElementById('displayDepartamento');
    const badge = document.getElementById('badgeDisplay').querySelector('.badge');

    displayNome.textContent = dadosCadastro.username;
    displayCargo.textContent = dadosCadastro.cargo;
    displayDepartamento.textContent = dadosCadastro.departamento;

    // Mudança de cor do crachá usando if/else e style.background
    if (departamentoSelecionado === "Dsg") {
        badge.style.background = "purple";
    } else if (departamentoSelecionado === "Dev") {
        badge.style.background = "blue";
    } else {
        badge.style.background = "#550000";
    }
});

validateForm();