
//1. Ouvir o evento de quando o usuário sair do campo do CEP
document.getElementById('cep').addEventListener("blur", (evento)=>{
    const elemento = evento.target;
    const cepInformado = elemento.value;

    //2. Validar CEP
    if(!(cepInformado.length ===8)){
        return;
    }
    
    //3. Fazer Busca CEP
    //3.1 Promessa de que o Fetch vai buscar esse recurso
    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(response => response.json())
        .then(data => {
            //3.2 Processamento da página
            if(!data.erro){
                document.getElementById('logradouro').value = data.logradouro;
                localStorage.setItem("salvaLogradouro", document.getElementById('logradouro').value);
                document.getElementById('bairro').value = data.bairro;
                localStorage.setItem("salvaBairro", document.getElementById('bairro').value);
                document.getElementById('cidade').value = data.localidade;
                localStorage.setItem("salvaCidade", document.getElementById('cidade').value);
                document.getElementById('estado').value = data.estado;
                localStorage.setItem("salvaEstado", document.getElementById('estado').value);
                document.getElementById('uf').value = data.uf;
                localStorage.setItem("salvaUf", document.getElementById('uf').value);
                document.getElementById('complemento').value = data.complemento;
                localStorage.setItem("salvaComplemento", document.getElementById('complemento').value);
            }
        })
        .catch(error => console.error('Erro ao buscar o CEP: ', error))
    
    localStorage.setItem("salvaCep", cepInformado);

})



const btCadastrar = document.getElementById('btCadastrar');

btCadastrar.addEventListener("click", ()=>{
    btCadastrar.preventDefault();
    
})

document.getElementById('nome').addEventListener("blur", (evento)=>{
    const elemento = evento.target;
    const nomeInformado = elemento.value;
    localStorage.setItem("salvaNome", nomeInformado);
})

document.getElementById('profisao').addEventListener("blur", (evento)=>{
    const elemento = evento.target;
    const profisaoInformado = elemento.value;
    localStorage.setItem("salvaProfisao", profisaoInformado);
})

document.getElementById('numero').addEventListener("blur", (evento)=>{
    const elemento = evento.target;
    const numeroInformado = elemento.value;
    localStorage.setItem("salvaNumero", numeroInformado);
})

document.getElementById('complemento').addEventListener("blur", (evento)=>{
    const elemento = evento.target;
    const complementoInformado = elemento.value;
    localStorage.setItem("salvaComplemento", complementoInformado);
})

document.addEventListener('DOMContentLoaded', ()=>{
    const nomeSalvo = localStorage.getItem("salvaNome");
    const profisaoSalvo = localStorage.getItem("salvaProfisao");
    const cepSalvo = localStorage.getItem("salvaCep");
    const logradouroSalvo = localStorage.getItem("salvaLogradouro");
    const bairroSalvo = localStorage.getItem("salvaBairro");
    const cidadeSalvo = localStorage.getItem("salvaCidade");
    const estadoSalvo = localStorage.getItem("salvaEstado");
    const ufSalvo = localStorage.getItem("salvaUf");
    const complementoSalvo = localStorage.getItem("salvaComplemento");
    const numeroSalvo = localStorage.getItem("salvaNumero");

    const elementoNome = document.getElementById('nome');
    elementoNome.value = nomeSalvo;
    const elementoProfisao = document.getElementById('profisao');
    elementoProfisao.value = profisaoSalvo;
    const elementoCep = document.getElementById('cep');
    elementoCep.value = cepSalvo;
    const elementoLogradouro = document.getElementById('logradouro');
    elementoLogradouro.value = logradouroSalvo;
    const elementoBairro = document.getElementById('bairro');
    elementoBairro.value = bairroSalvo;
    const elementoCidade = document.getElementById('cidade');
    elementoCidade.value = cidadeSalvo;
    const elementoEstado = document.getElementById('estado');
    elementoEstado.value = estadoSalvo;
    const elementoUf = document.getElementById('uf');
    elementoUf.value = ufSalvo;
    const elementoComplemento = document.getElementById('complemento');
    elementoComplemento.value = complementoSalvo;
    const elementoNumero = document.getElementById('numero');
    elementoNumero.value = numeroSalvo;
})


