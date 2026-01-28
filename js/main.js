// Função para verificar se o elemento está visível na tela
function isElementInView(el) {
  const rect = el.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <=
      (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

// Função que adiciona a classe de animação quando o elemento entra na tela
function animateOnScroll() {
  const elementsToAnimate = document.querySelectorAll(".animate__animated"); // Seleciona todos os elementos com a classe 'animate__animated'

  elementsToAnimate.forEach((element) => {
    if (isElementInView(element) && !element.classList.contains("animated")) {
      // Adiciona a animação desejada e marca o elemento como já animado
      element.classList.add("animate__fadeInUp");
      element.classList.add("animated"); // Marca o elemento como já animado para não adicionar novamente
    }
  });
}

// Chama a função de animação sempre que o usuário rolar a página
window.addEventListener("scroll", animateOnScroll);

// Verifica a visibilidade dos elementos ao carregar a página
document.addEventListener("DOMContentLoaded", animateOnScroll);
