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