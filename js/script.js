document.addEventListener('DOMContentLoaded', () => {

    // --- Elementos do DOM ---
    const mainMenu = document.getElementById('main-menu');
    const gameContainer = document.getElementById('game-container');
    const header = document.querySelector('header'); // Pega o header principal
    // ...resto dos elementos como antes...

    function startGame(level) {
        mainMenu.classList.add('menu-hidden');
        
        setTimeout(() => {
            document.body.classList.add('game-started');
            mainMenu.classList.add('hidden');
            gameContainer.classList.remove('hidden');
            header.classList.remove('hidden'); // MOSTRA O HEADER INTEIRO

            // ...resto da lógica de startGame...

        }, 500);
    }
    
    // ... O resto do seu código JavaScript permanece exatamente o mesmo ...
});


// ===================================================================================
// CÓDIGO JS COMPLETO PARA COPIAR E COLAR
// ===================================================================================

document.addEventListener('DOMContentLoaded', () => {

    // --- Elementos do DOM ---
    const mainMenu = document.getElementById('main-menu');
    const gameContainer = document.getElementById('game-container');
    const header = document.querySelector('header');
    const itemsContainer = document.getElementById('items-container');
    const dropZones = document.querySelectorAll('.drop-zone');
    const backBtn = document.getElementById('back-btn');
    const gameStatus = document.getElementById('game-status');
    const scoreDisplay = document.getElementById('score');
    const timerDisplay = document.getElementById('timer');
    const streakDisplay = document.getElementById('streak');
    const audioHover = document.getElementById('audio-hover');
    const audioClick = document.getElementById('audio-click');
    const allMenuButtons = document.querySelectorAll('.cybr-btn');
    
    // --- Sons do Jogo ---
    const correctSound = new Audio('assets/sounds/acerto.mp3');
    const incorrectSound = new Audio('assets/sounds/erro.mp3');
    
    // --- Dados do Jogo ---
    const technologies = {
        facil: [ { name: 'JavaScript', category: 'linguagens' }, { name: 'Python', category: 'linguagens' }, { name: 'React', category: 'frameworks' }, { name: 'Angular', category: 'frameworks' }, { name: 'MySQL', category: 'relacional' }, { name: 'PostgreSQL', category: 'relacional' }, { name: 'MongoDB', category: 'nao-relacional' }, { name: 'Firebase', category: 'nao-relacional' }, ],
        medio: [ { name: 'Java', category: 'linguagens' }, { name: 'C#', category: 'linguagens' }, { name: 'PHP', category: 'linguagens' }, { name: 'Ruby', category: 'linguagens' }, { name: 'Vue.js', category: 'frameworks' }, { name: 'Django', category: 'frameworks' }, { name: 'Laravel', category: 'frameworks' }, { name: 'jQuery', category: 'frameworks' }, { name: 'SQL Server', category: 'relacional' }, { name: 'Oracle', category: 'relacional' }, { name: 'SQLite', category: 'relacional' }, { name: 'MariaDB', category: 'relacional' }, { name: 'Redis', category: 'nao-relacional' }, { name: 'Cassandra', category: 'nao-relacional' }, { name: 'CouchDB', category: 'nao-relacional' }, { name: 'DynamoDB', category: 'nao-relacional' }, ],
        dificil: [ { name: 'Go', category: 'linguagens' }, { name: 'TypeScript', category: 'linguagens' }, { name: 'Swift', category: 'linguagens' }, { name: 'Kotlin', category: 'linguagens' }, { name: 'C++', category: 'linguagens' }, { name: 'R', category: 'linguagens' }, { name: 'Scala', category: 'linguagens' }, { name: '.NET', category: 'frameworks' }, { name: 'Spring Boot', category: 'frameworks' }, { name: 'Express.js', category: 'frameworks' }, { name: 'Flask', category: 'frameworks' }, { name: 'Ruby on Rails', category: 'frameworks' }, { name: 'Svelte', category: 'frameworks' }, { name: 'Flutter', category: 'frameworks' }, { name: 'Next.js', category: 'frameworks' }, { name: 'Gatsby', category: 'frameworks' }, { name: 'Microsoft SQL Server', category: 'relacional' }, { name: 'Amazon Aurora', category: 'relacional' }, { name: 'CockroachDB', category: 'relacional' }, { name: 'TiDB', category: 'relacional' }, { name: 'Neo4j', category: 'nao-relacional' }, { name: 'InfluxDB', category: 'nao-relacional' }, { name: 'Elasticsearch', category: 'nao-relacional' }, { name: 'RavenDB', category: 'nao-relacional' }, { name: 'Couchbase', category: 'nao-relacional' }, { name: 'FaunaDB', category: 'nao-relacional' }, { name: 'ArangoDB', category: 'nao-relacional' }, { name: 'RethinkDB', category: 'nao-relacional' }, ]
    };
    
    // --- Variáveis de Estado do Jogo ---
    let currentScore = 100, draggedItem = null, itemsRemaining = 0, streakCounter = 0, maxStreak = 0, timeLeft = 0, timerId = null;
    const gameTimes = { facil: 120, medio: 180, dificil: 240 }; 

    // --- Lógica de Sons da Interface ---
    allMenuButtons.forEach(button => {
        button.addEventListener('mouseenter', () => { audioHover.currentTime = 0; audioHover.play().catch(e => {}); });
        button.addEventListener('click', () => { audioClick.currentTime = 0; audioClick.play().catch(e => {}); });
    });

    function startGame(level) {
        mainMenu.classList.add('menu-hidden');
        
        setTimeout(() => {
            document.body.classList.add('game-started');
            mainMenu.classList.add('hidden');
            gameContainer.classList.remove('hidden');
            header.classList.remove('hidden'); // MOSTRA O HEADER CORRIGIDO

            currentScore = 100; streakCounter = 0; maxStreak = 0;
            updateScore(); updateStreak();
            
            const items = technologies[level];
            itemsRemaining = items.length;
            items.sort(() => Math.random() - 0.5);

            itemsContainer.innerHTML = '';
            dropZones.forEach(zone => zone.innerHTML = `<h3>${zone.querySelector('h3').innerText}</h3>`);

            items.forEach(item => {
                const itemElement = document.createElement('div');
                itemElement.classList.add('item');
                itemElement.setAttribute('draggable', true);
                itemElement.innerText = item.name;
                itemElement.dataset.category = item.category;
                itemsContainer.appendChild(itemElement);
            });

            addDragAndDropEvents();
            startTimer(gameTimes[level]);
        }, 500);
    }

    function startTimer(duration) {
        timeLeft = duration; updateTimerDisplay(); clearInterval(timerId);
        timerId = setInterval(() => {
            timeLeft--; updateTimerDisplay();
            if (timeLeft <= 0) { clearInterval(timerId); endGame(false, 'tempo'); }
        }, 1000);
    }

    function updateScore() { scoreDisplay.innerText = currentScore; }
    function updateStreak() { streakDisplay.innerText = streakCounter; }
    function updateTimerDisplay() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        timerDisplay.innerText = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    function endGame(isWin, reason = '') {
        clearInterval(timerId); disableGame();
        let title, text, icon;
        if (isWin) { title = 'Parabéns!'; text = `Você completou o desafio com ${currentScore} pontos! <br> Tempo restante: ${timerDisplay.innerText} <br> Maior sequência: ${maxStreak} acertos!`; icon = 'success'; } 
        else { title = 'Fim de Jogo!'; icon = 'error'; text = (reason === 'tempo') ? 'O tempo acabou! Mais sorte na próxima vez.' : 'Sua pontuação chegou a 0. Tente novamente!'; }
        Swal.fire({ title, html: text, icon, confirmButtonText: 'Jogar Novamente', background: '#1a1a1a', color: '#fff', confirmButtonColor: '#ff003c' }).then(() => { window.location.reload(); });
    }

    function checkGameState() { if (currentScore <= 0) { currentScore = 0; updateScore(); endGame(false); } else if (itemsRemaining === 0) { endGame(true); } }

    function handleDrop(e) {
        e.preventDefault(); this.classList.remove('hovered');
        const correctCategory = draggedItem.dataset.category, dropZoneCategory = this.dataset.category;
        if (correctCategory === dropZoneCategory) {
            this.appendChild(draggedItem); draggedItem.setAttribute('draggable', false); draggedItem.style.cursor = 'default'; draggedItem.style.opacity = '1';
            draggedItem.classList.add('pulse-correct'); correctSound.play();
            streakCounter++; if (streakCounter > maxStreak) maxStreak = streakCounter; updateStreak();
            itemsRemaining--; checkGameState();
        } else {
            currentScore -= 5; updateScore(); streakCounter = 0; updateStreak();
            this.classList.add('shake-wrong'); setTimeout(() => this.classList.remove('shake-wrong'), 500);
            incorrectSound.play(); checkGameState(); 
        }
    }
    
    allMenuButtons.forEach(button => {
        const level = button.dataset.level;
        if (level) { button.addEventListener('click', () => startGame(level)); }
    });

    document.getElementById('how-to-play-btn').addEventListener('click', () => {
        Swal.fire({
            title: 'Como Jogar',
            html: `<div style="text-align: left; font-family: sans-serif; line-height: 1.6;"><p>1. <strong>Escolha um nível</strong> de dificuldade para começar.</p><p>2. <strong>Arraste</strong> cada tecnologia da coluna da esquerda.</p><p>3. <strong>Solte</strong> a tecnologia na categoria correta à direita.</p><hr style="border-color: #444; margin: 15px 0;"><p>&#x1F3AF; <strong>Acerte</strong> para manter seus pontos e aumentar sua sequência (streak)!</p><p>&#x1F4A5; <strong>Erre</strong> e você perderá <strong>5 pontos</strong> e sua sequência será zerada.</p><p>&#x23F0; Fique de olho no <strong>tempo</strong>! Se ele acabar, o jogo termina.</p><br><p>O objetivo é categorizar tudo antes que o tempo ou seus pontos acabem!</p></div>`,
            icon: 'info', background: '#2a2a2a', color: '#fff', confirmButtonColor: '#00ffc3', confirmButtonText: 'Entendido!'
        });
    });

    backBtn.addEventListener('click', () => { window.location.reload(); });
    
    function disableGame() { document.querySelectorAll('.item[draggable="true"]').forEach(item => { item.setAttribute('draggable', false); item.style.cursor = 'default'; }); }
    function addDragAndDropEvents() { document.querySelectorAll('.item').forEach(item => { item.addEventListener('dragstart', handleDragStart); item.addEventListener('dragend', handleDragEnd); }); dropZones.forEach(zone => { zone.addEventListener('dragover', handleDragOver); zone.addEventListener('dragleave', handleDragLeave); zone.addEventListener('drop', handleDrop); }); }
    function handleDragStart(e) { draggedItem = this; setTimeout(() => this.style.opacity = '0.5', 0); }
    function handleDragEnd(e) { if (draggedItem) draggedItem.style.opacity = '1'; draggedItem = null; }
    function handleDragOver(e) { e.preventDefault(); this.classList.add('hovered'); }
    function handleDragLeave(e) { this.classList.remove('hovered'); }

    tsParticles.load("particles-js", {
        fpsLimit: 60, interactivity: { events: { onHover: { enable: true, mode: "repulse" }, resize: true, }, modes: { repulse: { distance: 100, duration: 0.4 }, }, },
        particles: { color: { value: ["#ff003c", "#00ffc3"] }, links: { color: "#ffffff", distance: 150, enable: true, opacity: 0.2, width: 1, }, collisions: { enable: true }, move: { direction: "none", enable: true, outModes: { default: "bounce" }, random: false, speed: 1, straight: false, }, number: { density: { enable: true, area: 800 }, value: 80 }, opacity: { value: 0.5 }, shape: { type: "circle" }, size: { value: { min: 1, max: 5 } }, },
        detectRetina: true,
    });
});