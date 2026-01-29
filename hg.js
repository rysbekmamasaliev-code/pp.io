document.addEventListener('DOMContentLoaded', function() {
    // Часы реального времени
    function updateClock() {
        const now = new Date();
        const timeStr = now.toLocaleTimeString('ru-RU');
        document.getElementById('clock').textContent = timeStr;
    }
    setInterval(updateClock, 1000);
    updateClock();

    // Звуковые эффекты
    const clickSound = document.getElementById('clickSound');
    const alarmSound = document.getElementById('alarmSound');

    // Журнал событий
    const logList = document.getElementById('logList');
    
    function addLog(message) {
        const li = document.createElement('li');
        li.textContent = `[${new Date().toLocaleTimeString('ru-RU')}] ${message}`;
        logList.prepend(li);
        if (logList.children.length > 8) {
            logList.removeChild(logList.lastChild);
        }
    }

    // Кнопки управления
    document.getElementById('alarmBtn').addEventListener('click', function() {
        clickSound.currentTime = 0;
        clickSound.play();
        addLog('АКТИВИРОВАНА СИГНАЛИЗАЦИЯ ТРЕВОГИ!');
        
        // Визуальный эффект тревоги
        document.body.style.animation = 'none';
        setTimeout(() => {
            document.body.style.animation = 'alarmFlash 0.5s 3';
        }, 10);
        
        // Звук тревоги
        alarmSound.currentTime = 0;
        alarmSound.play();
        
        // Анимация кнопки
        this.style.background = 'linear-gradient(145deg, #ff0000, #990000)';
        this.style.color = '#fff';
        setTimeout(() => {
            this.style.background = '';
            this.style.color = '';
        }, 1500);
    });

    document.getElementById('lightsBtn').addEventListener('click', function() {
        clickSound.currentTime = 0;
        clickSound.play();
        addLog('ПЕРЕКЛЮЧЕНИЕ ОСВЕЩЕНИЯ...');
        
        // Анимация затемнения/осветления
        const lamps = document.querySelectorAll('.lamp');
        lamps.forEach(lamp => {
            lamp.style.opacity = lamp.style.opacity === '0.1' ? '0.6' : '0.1';
        });
        
        // Эффект мигания
        this.classList.toggle('active');
    });

    document.getElementById('guardBtn').addEventListener('click', function() {
        clickSound.currentTime = 0;
        clickSound.play();
        addLog('ВЫЗВАНА ГРУППА БЫСТРОГО РЕАГИРОВАНИЯ');
        
        // Ускорение движения охраны
        const guard = document.querySelector('.guard');
        guard.style.animationDuration = '5s';
        setTimeout(() => {
            guard.style.animationDuration = '';
        }, 5000);
        
        // Анимация кнопки
        this.innerHTML = '<i class="fas fa-running"></i> ОХРАНА В ПУТИ';
        this.style.background = 'linear-gradient(145deg, #ff9900, #cc6600)';
        setTimeout(() => {
            this.innerHTML = '<i class="fas fa-user-shield"></i> ВЫЗВАТЬ ОХРАНУ';
            this.style.background = '';
        }, 3000);
    });

    document.getElementById('scanBtn').addEventListener('click', function() {
        clickSound.currentTime = 0;
        clickSound.play();
        addLog('ЗАПУЩЕНО ПОЛНОЕ СКАНИРОВАНИЕ СИСТЕМ...');
        
        // Анимация сканирования
        const scanLine = document.querySelector('.scan-line');
        scanLine.style.animation = 'scan 0.8s linear';
        setTimeout(() => {
            scanLine.style.animation = '';
        }, 800);
        
        // Добавление случайных точек на радар
        const radar = document.querySelector('.radar');
        for (let i = 0; i < 3; i++) {
            const dot = document.createElement('div');
            dot.className = 'radar-dot';
            dot.style.cssText = `
                --angle: ${Math.random() * 360}deg;
                background: ${i === 0 ? '#ff0000' : '#ffff00'};
            `;
            radar.appendChild(dot);
            setTimeout(() => dot.remove(), 3000);
        }
    });

    // Взаимодействие с оружием
    document.querySelectorAll('.weapon').forEach(weapon => {
        weapon.addEventListener('click', function() {
            clickSound.currentTime = 0;
            clickSound.play();
            const weaponName = this.querySelector('span').textContent;
            addLog(`ВЫБРАНО: ${weaponName}`);
            
            // Анимация выбора
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });

    // Динамическое изменение уровня боеприпасов
    setInterval(() => {
        document.querySelectorAll('.ammo-bar').forEach(bar => {
            const currentAmmo = parseFloat(bar.style.getPropertyValue('--ammo') || '100%');
            const change = (Math.random() - 0.5) * 5; // случайное изменение -2.5% до +2.5%
            let newAmmo = Math.max(10, Math.min(100, currentAmmo + change));
            bar.style.setProperty('--ammo', `${newAmmo}%`);
        });
    }, 3000);

    // Случайные события в журнале
    const randomEvents = [
        'Проверка датчиков движения... норма.',
        'Синхронизация с центральным сервером... выполнена.',
        'Температура в хранилище: +18°C.',
        'Зафиксировано движение в секторе 4.',
        'Резервное питание активно.',
        'Все камеры наблюдения функционируют.'
    ];
    
    setInterval(() => {
        if (Math.random() > 0.7) {
            addLog(randomEvents[Math.floor(Math.random() * randomEvents.length)]);
        }
    }, 8000);

    // Анимация тревоги для body
    const style = document.createElement('style');
    style.textContent = `
        @keyframes alarmFlash {
            0%, 100% { background-color: inherit; }
            50% { background-color: rgba(255, 0, 0, 0.3); }
        }
    `;
    document.head.appendChild(style);

    // Инициализация частиц
    function createParticles() {
        const particlesContainer = document.querySelector('.particles');
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 4 + 1}px;
                height: ${Math.random() * 4 + 1}px;
                background: rgba(0, 255, 157, ${Math.random() * 0.5 + 0.1});
                border-radius: 50%;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                animation: float ${Math.random() * 10 + 5}s linear infinite;
            `;
            particlesContainer.appendChild(particle);
        }
    }
    
    createParticles();
});