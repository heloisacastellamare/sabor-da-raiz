function abrirPopup(receita) {
  if (receita) {
    document.getElementById('popupTitle').textContent = receita.nome;
    document.getElementById('popupTime').innerHTML = `⏱<strong>Tempo de Preparo:</strong> ${receita.tempo_preparo}`;
    document.getElementById('popupIngredients').textContent = receita.ingredientes;
    document.getElementById('popupInstructions').textContent = receita.modo_preparo;
  }
  document.getElementById('popup').classList.remove('hidden');
}

function fecharPopup() {
  document.getElementById('popup').classList.add('hidden');
}

const ingredientsField = document.querySelector('textarea[name="ingredients"], textarea[name="modo_preparo"]');

ingredientsField.addEventListener("keydown", function(e) {
  if (e.key === "Enter") {
    e.preventDefault();
    const start = this.selectionStart;
    const end = this.selectionEnd;
    const text = this.value;
    const newText = text.substring(0, start) + "\n- " + text.substring(end);
    this.value = newText;
    this.selectionStart = this.selectionEnd = start + 3;
  }
});

const autoGrow = (element) => {
  element.style.height = "auto"; // reseta altura
  element.style.height = (element.scrollHeight) + "px"; // ajusta para caber o conteúdo
};

document.querySelectorAll("textarea").forEach(textarea => {
  textarea.addEventListener("input", () => autoGrow(textarea));
});


function createRecipeElement(receita) {
  const div = document.createElement("div");
  div.className = "flex justify-center items-center max-w-800px p-10";

  const innerDiv = document.createElement("div");

  const img = document.createElement("img");
  img.className = "w-48 rounded-t-xl";
  img.src = receita.imagem_url || "img/mensagem-de-receita.png"; // imagem padrão se não houver
  img.alt = `Imagem de ${receita.nome}`;

  const btn = document.createElement("button");
  btn.className = "font-montserrat text-white text-center w-48 bg-green-700 p-2 rounded-b-xl cursor-pointer";
  btn.textContent = receita.nome;
  btn.onclick = () => abrirPopup(receita);

  innerDiv.appendChild(img);
  innerDiv.appendChild(btn);
  div.appendChild(innerDiv);

  return div;
}
  


fetch("/api/receitas")
    .then(res => res.json())
    .then(receitas => {
      const container = document.getElementById("receitasContainer");

      // Adiciona a receita hardcoded
      const hardcodedReceita = {
        nome: "Bolinho de Arroz",
        ingredientes: "Talos de vegetais, ovos, farinha, queijo, temperos",
        modo_preparo: "Pique os talos de vegetais bem pequenos. Misture com ovos, farinha, queijo e temperos. Modele os bolinhos e frite em óleo quente até dourar. Sirva com o molho de sua preferência.",
        tempo_preparo: "30 minutos",
        imagem_url: "img/bolinho de arroz.png"
      };
      const hardcodedElement = createRecipeElement(hardcodedReceita);
      container.appendChild(hardcodedElement);

      // Adiciona as receitas do banco
      receitas.forEach(r => {
        const recipeElement = createRecipeElement(r);
        container.appendChild(recipeElement);
      });
    });

document.getElementById("recipeForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const formData = new FormData(this);
  const data = Object.fromEntries(formData.entries());

  // Envia para o backend via fetch
  const response = await fetch("/addRecipe", {
    method: "POST",
    body: formData
  });

  if (response.ok) {
    const receita = await response.json();
    // Mostra mensagem
    const msg = document.getElementById("messageBox");
    msg.textContent = "Receita salva com sucesso!";
    msg.classList.remove("hidden");
    setTimeout(() => msg.classList.add("hidden"), 5000);

    // Adiciona à lista de receitas
    const container = document.getElementById("receitasContainer");
    const recipeElement = createRecipeElement(receita);
    container.appendChild(recipeElement);
    this.reset();
  }
});