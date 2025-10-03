// Colores para los fuegos artificiales
    const colores = ["#ff4da6", "#ffcc00", "#00e6e6", "#ff3300", "#66ff66", "#3399ff", "#ff66cc", "#ff9933"];

    // Función para generar la lluvia de "Te amo"
    function crearTeAmo() {
      const span = document.createElement("span");
      span.className = "teamo";
      span.innerText = "Te amo";

      span.style.left = Math.random() * window.innerWidth + "px";
      span.style.fontSize = 15 + Math.random() * 25 + "px";
      span.style.animationDuration = 3 + Math.random() * 3 + "s";
      span.style.color = colores[Math.floor(Math.random() * colores.length)];

      document.body.appendChild(span);

      // Eliminar después de la animación
      setTimeout(() => span.remove(), 6000);
    }

    // Crear lluvia cada 200ms
    setInterval(crearTeAmo, 200);

    // Explosión de "Te amo" al hacer clic
    document.addEventListener("click", (e) => {
      const cantidad = 30; // cantidad de mensajes en la explosión
      for (let i = 0; i < cantidad; i++) {
        const span = document.createElement("span");
        span.className = "explosion";
        span.innerText = "Te amo";
        span.style.left = e.clientX + "px";
        span.style.top = e.clientY + "px";

        // Color aleatorio
        span.style.color = colores[Math.floor(Math.random() * colores.length)];

        // Direcciones aleatorias de explosión
        const angle = (Math.PI * 2 * i) / cantidad;
        const distancia = 80 + Math.random() * 60;
        const x = Math.cos(angle) * distancia + "px";
        const y = Math.sin(angle) * distancia + "px";
        span.style.setProperty("--x", x);
        span.style.setProperty("--y", y);

        document.body.appendChild(span);

        // Eliminar después de la animación
        setTimeout(() => span.remove(), 1500);
      }
    });