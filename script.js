const conteudo = document.getElementById("conteudo");

document.getElementById("btnSobre").addEventListener("click", () => {
    conteudo.innerHTML = `
        <h2>Sobre o Café</h2>
        <p>O café é uma das bebidas mais consumidas do mundo e tem origem na Etiópia.</p>
    `;
});

document.getElementById("btnTipos").addEventListener("click", () => {
    conteudo.innerHTML = `
        <h2>Tipos de Café</h2>
        <ul>
            <li>Robusta</li>
            <li>Expresso</li>
            <li>Latte</li>
        </ul>
    `;
});

document.getElementById("btnContato").addEventListener("click", () => {
    conteudo.innerHTML = `
        <h2>Contato</h2>
        <p> cafezin@gmail.com </p>
    `;
});
