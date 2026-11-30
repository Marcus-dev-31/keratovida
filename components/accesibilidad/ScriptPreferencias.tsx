// Corre ANTES de que el navegador pinte la página, para que el tema y el
// tamaño de texto ya estén aplicados en el primer píxel (sin parpadeo).
// Es JavaScript plano como texto: se ejecuta antes de que cargue React.

const script = `
(function () {
  try {
    var guardado = JSON.parse(localStorage.getItem("kv-preferencias") || "null");
    var tema = guardado && guardado.tema;

    // Sin elección guardada: proponemos según la configuración del sistema
    if (!tema) {
      if (window.matchMedia("(prefers-contrast: more)").matches) {
        tema = "alto-contraste";
      } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        tema = "oscuro";
      } else {
        tema = "claro";
      }
    }

    var html = document.documentElement;
    html.dataset.theme = tema;
    html.dataset.texto = (guardado && guardado.texto) || "normal";
  } catch (e) {
    // Si localStorage no está disponible, quedan los valores por defecto del CSS
  }
})();
`;

export function ScriptPreferencias() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}