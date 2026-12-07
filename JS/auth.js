const formcadastro = document.getElementById("formcadastro");

// CRIA UMA VARIAVEL PARA RECEBER A URL DA REQUISICAO API
const API_URL = "http://localhost:3000"
// use localhost para desenvolvimento local
// use o link do render para producao / quando publicar o site 

if(formcadastro){
    formcadastro.addEventListener("submit", function(evento){
        evento.preventDefault() // evita que o for atualize a pagina

        const nome =  document.getElementById("nomecadastro").value;
        const email = document.getElementById("emailcadastro").value;
        const senha = document.getElementById("senhacadastro").value;
        const confirmarsenha = document.getElementById("comfirmarsenhacadastro").value;
        const mensagemcadastro = document.getElementById("mensagemcadastro")

        // acessar o paragrafo e limpar ele 
        mensagemcadastro.textContent = ""
         
        // validacao - campo vazio > interrompe
        if(!nome|| !email || !senha || !confirmarsenha){
            mensagem.textContentx = "preencha todos os campos"
            return
        }
        // validacao  - senhas diferentes > interrompe
        if(senha !== confirmarsenha){
            mensagem.textContent = "as semhas nao sao iguais"
            return
        }
    })
    try{
        // enviar os dados para o servidor
        const resposta =  fetch(`${API_URL}/cadastro`,{
            method: "POST",
            headers: {"content-type":"application/json"},
            body: JSON.stringify({nome,email,senha})
        });
        // leia a resposta como objeto JS 
        const dados = resposta.JSON();

        // exibe mensagrm de sucesso js 
        mensagem.textContent = dados.mensagem || dados.erro
        // 200 - 299- sucesso > limpa p from
        if(resposta.ok){
            formcadastro.resert()
        }
      } catch(erro){
        mensagem.textContent = erro
      }
}



    const formlogin = document.getElementById("formlogin")

    if(formlogin){
        // escute o envio de form
        formlogin.addEventListener("submit", function(event){
            event.preventDefault(); // cancela o recarregamento

            // le o que o usuario digitou
            const email = document.getElementById("emaillogin").value;
            const senha = document.getElementById("senhalogin").value;
            const mensagem = document.getElementById("mensagemlogin");
            mensagem.textContent = "";
            
            if(!email|| !senha)}
            mensagem.textContent = "preeche e-mail e senha"
            return

            )
        })
    }