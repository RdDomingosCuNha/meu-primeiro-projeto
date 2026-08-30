const elements = document.querySelectorAll(
  "section, .card, .skills, .terminal-box"
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.12
  }
);

elements.forEach((element) => {
  element.classList.add("reveal");
  observer.observe(element);
});


// =====================================
// TERMINAL INTERATIVO
// =====================================

const terminalInput = document.getElementById("terminal-input");
const terminalOutput = document.getElementById("terminal-output");


const commands = {

  help: `
COMANDOS DISPONÍVEIS:

help      - mostra esta lista
about     - sobre RiDFoRwiNck
skills    - conhecimentos
projects  - projetos
github    - abrir GitHub
status    - status do sistema
whoami    - identidade atual
clear     - limpar terminal

DICA:
nem todo comando aparece aqui...
  `,


  about: `
RiDFoRwiNck

Entusiasta de tecnologia estudando
Linux, Git, GitHub e desenvolvimento web.
  `,


  skills: `
[✓] Linux
[✓] Git
[✓] GitHub
[✓] HTML
[✓] CSS
[✓] JavaScript
[✓] VS Code
  `,


  projects: `
01 // Portfólio RiDFoRwiNck

STATUS: ONLINE
STACK: HTML / CSS / JavaScript / GitHub Pages


02 // Próximo projeto

STATUS: EM DESENVOLVIMENTO
  `,


  status: `
SYSTEM STATUS: ONLINE

PORTFOLIO: RUNNING
GITHUB: CONNECTED
TERMINAL: ACTIVE
SECURITY: ACTIVE
  `,


  whoami: `
user: RiDFoRwiNck
shell: cyber_portfolio
access: granted
  `

};


// =====================================
// FUNÇÃO PARA IMPRIMIR NO TERMINAL
// =====================================

function printTerminal(
  content,
  className = "terminal-response"
) {

  const block = document.createElement("pre");

  block.className = className;

  block.textContent = content.trim();

  terminalOutput.appendChild(block);

  terminalOutput.scrollTop =
    terminalOutput.scrollHeight;
}


// =====================================
// MOSTRAR O COMANDO DIGITADO
// =====================================

function printCommand(command) {

  const line = document.createElement("p");

  line.innerHTML =
    '<span class="prompt">root@ridforwinck:~$</span> ';

  const commandText =
    document.createElement("span");

  commandText.className =
    "terminal-command";

  commandText.textContent =
    command;

  line.appendChild(commandText);

  terminalOutput.appendChild(line);
}


// =====================================
// CAPTURA DOS COMANDOS
// =====================================

terminalInput.addEventListener(
  "keydown",
  function(event) {

    if (event.key !== "Enter") {
      return;
    }


    const command =
      terminalInput.value
        .trim()
        .toLowerCase();


    terminalInput.value = "";


    if (!command) {
      return;
    }


    printCommand(command);


// =====================================
// CLEAR
// =====================================

    if (command === "clear") {

      terminalOutput.innerHTML = "";

      return;
    }


// =====================================
// GITHUB
// =====================================

    if (command === "github") {

      printTerminal(
        "Abrindo GitHub...",
        "terminal-success"
      );

      window.open(
        "https://github.com/RdDomingosCuNha",
        "_blank"
      );

      return;
    }


// =====================================
// EASTER EGG - SECRET
// =====================================

    if (command === "secret") {

      printTerminal(
        `
PROTOCOLO OCULTO ENCONTRADO

PISTA 01:

follow the matrix...
        `,
        "terminal-success"
      );

      return;
    }


// =====================================
// EASTER EGG - MATRIX
// =====================================

    if (command === "matrix") {

      document.body.classList.toggle(
        "matrix-mode"
      );

      printTerminal(
        `
MATRIX MODE: ATIVADO

PISTA 02:

às vezes é preciso "hack"
o sistema.
        `,
        "terminal-success"
      );

      return;
    }


// =====================================
// EASTER EGG - HACK
// =====================================

    if (command === "hack") {

      printTerminal(
        `
ACCESS GRANTED

TARGET: PORTFOLIO

STATUS: JUST FOR FUN


PISTA 03:

privilégios maiores
exigem sudo...
        `,
        "terminal-success"
      );


      document.body.classList.add(
        "hack-flash"
      );


      setTimeout(() => {

        document.body.classList.remove(
          "hack-flash"
        );

      }, 700);


      return;
    }


// =====================================
// EASTER EGG - SUDO
// =====================================

    if (command === "sudo") {

      printTerminal(
        `
sudo: permissão negada.

mas talvez o sistema
precise reiniciar...


PISTA 04:

reboot
        `,
        "terminal-error"
      );

      return;
    }


// =====================================
// EASTER EGG - REBOOT
// =====================================

   if (command === "reboot") {

  printTerminal(
    "reiniciando interface...",
    "terminal-response"
  );

  document.body.classList.add(
    "reboot-effect"
  );

  setTimeout(() => {

    document.body.classList.remove(
      "reboot-effect"
    );

    printTerminal(
      `
sistema online.

==============================

EASTER EGG COMPLETO

ACCESS LEVEL: RID

STATUS: UNLOCKED

==============================
      `,
      "terminal-success"
    );


    const accessOverlay =
      document.getElementById(
        "access-overlay"
      );


    accessOverlay.classList.add(
      "active"
    );


    setTimeout(() => {

      accessOverlay.classList.remove(
        "active"
      );

    }, 3500);


  }, 1200);

  return;
}


// =====================================
// COMANDOS NORMAIS
// =====================================

    if (commands[command]) {

      printTerminal(
        commands[command]
      );

    } else {

      printTerminal(
        `comando não encontrado: ${command}

digite "help"`,
        "terminal-error"
      );

    }

  }
);
// =====================================
// CURSOR CYBER
// =====================================

const cyberCursor =
  document.querySelector(".cyber-cursor");

const cyberCursorRing =
  document.querySelector(".cyber-cursor-ring");

if (cyberCursor && cyberCursorRing) {

  let mouseX = 0;
  let mouseY = 0;

  let ringX = 0;
  let ringY = 0;

  document.addEventListener(
    "mousemove",
    (event) => {

      mouseX = event.clientX;
      mouseY = event.clientY;

      cyberCursor.style.left =
        `${mouseX}px`;

      cyberCursor.style.top =
        `${mouseY}px`;
    }
  );

  function animateCyberCursor() {

    ringX +=
      (mouseX - ringX) * 0.16;

    ringY +=
      (mouseY - ringY) * 0.16;

    cyberCursorRing.style.left =
      `${ringX}px`;

    cyberCursorRing.style.top =
      `${ringY}px`;

    requestAnimationFrame(
      animateCyberCursor
    );
  }

  animateCyberCursor();

  document.querySelectorAll(
    "a, button, input"
  ).forEach((element) => {

    element.addEventListener(
      "mouseenter",
      () => {
        cyberCursorRing.classList.add(
          "active"
        );
      }
    );

    element.addEventListener(
      "mouseleave",
      () => {
        cyberCursorRing.classList.remove(
          "active"
        );
      }
    );

  });

}
// =====================================
// EFEITO DE CLIQUE CYBER
// =====================================

document.addEventListener("mousedown", () => {

  const ring =
    document.querySelector(
      ".cyber-cursor-ring"
    );

  if (!ring) return;

  ring.classList.remove("click");

  void ring.offsetWidth;

  ring.classList.add("click");

});


document.addEventListener("mouseup", () => {

  const ring =
    document.querySelector(
      ".cyber-cursor-ring"
    );

  if (!ring) return;

  setTimeout(() => {
    ring.classList.remove("click");
  }, 350);

});
// =====================================
// CYBER NETWORK BACKGROUND
// =====================================

const cyberCanvas =
  document.getElementById("cyber-network");

if (cyberCanvas) {

  const ctx =
    cyberCanvas.getContext("2d");

  let width;
  let height;

  let particles = [];

  const mouse = {
    x: null,
    y: null
  };


  // =====================================
  // CONFIGURAÇÕES
  // =====================================

  const config = {

    particleCount: 75,

    maxDistance: 135,

    mouseDistance: 180,

    speed: 0.22

  };


  // =====================================
  // TAMANHO DO CANVAS
  // =====================================

  function resizeCyberCanvas() {

    width =
      cyberCanvas.width =
        window.innerWidth;

    height =
      cyberCanvas.height =
        window.innerHeight;

    createParticles();

  }


  // =====================================
  // PARTÍCULAS
  // =====================================

  class CyberParticle {

    constructor() {

      this.x =
        Math.random() * width;

      this.y =
        Math.random() * height;

      this.size =
        Math.random() * 1.7 + 0.5;


      this.speedX =
        (Math.random() - 0.5) *
        config.speed;

      this.speedY =
        (Math.random() - 0.5) *
        config.speed;


      this.pulse =
        Math.random() * Math.PI * 2;

    }


    update() {

      this.x += this.speedX;
      this.y += this.speedY;


      // bordas

      if (this.x < 0) {
        this.x = width;
      }

      if (this.x > width) {
        this.x = 0;
      }

      if (this.y < 0) {
        this.y = height;
      }

      if (this.y > height) {
        this.y = 0;
      }


      // reação ao mouse

      if (
        mouse.x !== null &&
        mouse.y !== null
      ) {

        const dx =
          mouse.x - this.x;

        const dy =
          mouse.y - this.y;

        const distance =
          Math.sqrt(
            dx * dx +
            dy * dy
          );


        if (
          distance <
          config.mouseDistance
        ) {

          const force =
            (
              config.mouseDistance -
              distance
            ) /
            config.mouseDistance;


          this.x -=
            dx * force * 0.003;

          this.y -=
            dy * force * 0.003;

        }

      }


      this.pulse += 0.025;

    }


    draw() {

      const matrixMode =
        document.body.classList.contains(
          "matrix-mode"
        );


      const alpha =
        0.35 +
        Math.sin(this.pulse) *
        0.18;


      if (matrixMode) {

        ctx.fillStyle =
          `rgba(34,197,94,${alpha})`;

      } else {

        ctx.fillStyle =
          `rgba(239,68,68,${alpha})`;

      }


      ctx.beginPath();

      ctx.arc(
        this.x,
        this.y,
        this.size,
        0,
        Math.PI * 2
      );

      ctx.fill();

    }

  }


  // =====================================
  // CRIAR PARTÍCULAS
  // =====================================

  function createParticles() {

    particles = [];


    let amount =
      config.particleCount;


    if (window.innerWidth < 760) {

      amount = 35;

    }


    for (
      let i = 0;
      i < amount;
      i++
    ) {

      particles.push(
        new CyberParticle()
      );

    }

  }


  // =====================================
  // CONEXÕES
  // =====================================

  function connectParticles() {

    const matrixMode =
      document.body.classList.contains(
        "matrix-mode"
      );


    for (
      let a = 0;
      a < particles.length;
      a++
    ) {

      for (
        let b = a + 1;
        b < particles.length;
        b++
      ) {

        const dx =
          particles[a].x -
          particles[b].x;

        const dy =
          particles[a].y -
          particles[b].y;


        const distance =
          Math.sqrt(
            dx * dx +
            dy * dy
          );


        if (
          distance <
          config.maxDistance
        ) {

          let opacity =
            1 -
            distance /
            config.maxDistance;


          opacity *= 0.10;


          // conexão próxima do mouse
          // fica mais forte

          if (
            mouse.x !== null &&
            mouse.y !== null
          ) {

            const mouseDX =
              mouse.x -
              particles[a].x;

            const mouseDY =
              mouse.y -
              particles[a].y;


            const mouseDistance =
              Math.sqrt(
                mouseDX * mouseDX +
                mouseDY * mouseDY
              );


            if (
              mouseDistance <
              config.mouseDistance
            ) {

              opacity *= 3.5;

            }

          }


          if (matrixMode) {

            ctx.strokeStyle =
              `rgba(
                34,
                197,
                94,
                ${opacity}
              )`;

          } else {

            ctx.strokeStyle =
              `rgba(
                239,
                68,
                68,
                ${opacity}
              )`;

          }


          ctx.lineWidth =
            0.65;


          ctx.beginPath();

          ctx.moveTo(
            particles[a].x,
            particles[a].y
          );


          ctx.lineTo(
            particles[b].x,
            particles[b].y
          );


          ctx.stroke();

        }

      }

    }

  }


  // =====================================
  // LINHAS DO CURSOR
  // =====================================

  function connectMouse() {

    if (
      mouse.x === null ||
      mouse.y === null
    ) {
      return;
    }


    const matrixMode =
      document.body.classList.contains(
        "matrix-mode"
      );


    particles.forEach(
      (particle) => {

        const dx =
          mouse.x - particle.x;

        const dy =
          mouse.y - particle.y;


        const distance =
          Math.sqrt(
            dx * dx +
            dy * dy
          );


        if (
          distance <
          config.mouseDistance
        ) {

          const opacity =
            (
              1 -
              distance /
              config.mouseDistance
            ) *
            0.35;


          if (matrixMode) {

            ctx.strokeStyle =
              `rgba(
                34,
                197,
                94,
                ${opacity}
              )`;

          } else {

            ctx.strokeStyle =
              `rgba(
                239,
                68,
                68,
                ${opacity}
              )`;

          }


          ctx.lineWidth =
            0.7;


          ctx.beginPath();

          ctx.moveTo(
            mouse.x,
            mouse.y
          );


          ctx.lineTo(
            particle.x,
            particle.y
          );


          ctx.stroke();

        }

      }
    );

  }


  // =====================================
  // ANIMAÇÃO
  // =====================================

  function animateCyberNetwork() {

    ctx.clearRect(
      0,
      0,
      width,
      height
    );


    particles.forEach(
      (particle) => {

        particle.update();
        particle.draw();

      }
    );


    connectParticles();

    connectMouse();


    requestAnimationFrame(
      animateCyberNetwork
    );

  }


  // =====================================
  // MOUSE
  // =====================================

  document.addEventListener(
    "mousemove",
    (event) => {

      mouse.x =
        event.clientX;

      mouse.y =
        event.clientY;

    }
  );


  document.addEventListener(
    "mouseleave",
    () => {

      mouse.x = null;
      mouse.y = null;

    }
  );


  // =====================================
  // RESIZE
  // =====================================

  window.addEventListener(
    "resize",
    resizeCyberCanvas
  );


  resizeCyberCanvas();

  animateCyberNetwork();

}