const botao = document.getElementById("btnQuestionario");

botao.addEventListener("click", function () {
    console.log("Usuário direcionado para o questionário.");

    window.open(
        "https://docs.google.com/forms/d/e/1FAIpQLSfSJuOrjWz1I27XXET6ev5h9hMkPMr-6hfQ8PEsY768CP90_w/viewform?usp=publish-editor",
        "_blank"
    );
});
