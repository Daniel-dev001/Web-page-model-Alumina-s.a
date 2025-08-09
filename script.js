// Mostrar/Ocultar chatbot
document.getElementById('open-chat').addEventListener('click', function () {
    document.getElementById('chatbot').style.display = 'block';
    this.style.display = 'none';
});
document.getElementById('close-chat').addEventListener('click', function () {
    document.getElementById('chatbot').style.display = 'none';
    document.getElementById('open-chat').style.display = 'block';
});

// Enviar mensaje básico
document.getElementById('chat-input').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        let mensaje = this.value.trim();
        if (mensaje !== '') {
            let chatBody = document.getElementById('chat-body');
            chatBody.innerHTML += `<div><b>Tú:</b> ${mensaje}</div>`;
            this.value = '';
            
            // Respuesta automática simple
            setTimeout(() => {
                chatBody.innerHTML += `<div><b>Bot:</b> Gracias por tu mensaje. Te responderemos pronto.</div>`;
                chatBody.scrollTop = chatBody.scrollHeight;
            }, 1000);
        }
    }
});

document.addEventListener("DOMContentLoaded", function() {
    // Cuando la página carga, agregamos la clase para mostrarla
    document.body.classList.add("loaded");
});

// Detectar clicks en enlaces y hacer transición de salida
document.querySelectorAll("a").forEach(function(link) {
    link.addEventListener("click", function(e) {
        let href = this.getAttribute("href");
        if (
    href &&
    !href.startsWith("#") &&             // No aplicar a enlaces internos
    !href.startsWith("javascript") &&    // No aplicar a acciones JS
    (href.endsWith(".html") || href.includes("http")) // Solo HTML o enlaces externos
) {
            e.preventDefault();
            document.body.classList.remove("loaded");
            setTimeout(() => { window.location.href = href; }, 400);
        }
    });
});