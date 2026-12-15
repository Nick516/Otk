function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');
    const symbols = ['❄', '❅', '❆', '•'];
    snowflake.innerText = symbols[Math.floor(Math.random() * symbols.length)];
    snowflake.style.left = Math.random() * 100 + 'vw';
    snowflake.style.fontSize = (Math.random() * 15 + 10) + 'px';
    snowflake.style.opacity = Math.random() * 0.6 + 0.4;
    const duration = Math.random() * 5 + 3;
    snowflake.style.animationDuration = duration + 's';
    document.body.appendChild(snowflake);
    setTimeout(() => {
        snowflake.remove();
    }, duration * 1000);
    }
    setInterval(createSnowflake, 150);
    
    const greetings = {
    classic: "С Новым годом! Желаю в новом году побольше ярких эмоций, спонтанных путешествий и крутых идей. Пусть все сложные задачи решаются легко, а мечты переходят в разряд планов!",
    romantic: "С Новым годом! Пусть этот год будет наполнен теплом близких, уютными вечерами и самыми нежными моментами. Желаю, чтобы рядом всегда был тот, кто согреет душу, а в сердце жила любовь!",
    friendly: "С Новым годом, дружище! Желаю, чтобы в новом году было больше крутых тусовок, верных друзей рядом и незабываемых приключений. Пусть сбываются самые смелые мечты!",
    motivational: "С Новым годом! Пусть 2027 станет годом прорыва! Ставь амбициозные цели, действуй решительно и не бойся выходить из зоны комфорта. Ты способен на великие дела!"
    };
    
    const buttonColors = {
    pink: {
        background: 'linear-gradient(90deg, rgb(214, 109, 117) 5%, rgb(237, 170, 158) 95%)',
        shadow: '0px 5px 15px rgba(196, 30, 58, 0.3)'
    },
    blue: {
        background: 'linear-gradient(90deg, #4facfe 5%, #00f2fe 95%)',
        shadow: '0px 5px 15px rgba(79, 172, 254, 0.4)'
    },
    green: {
        background: 'linear-gradient(90deg, #43e97b 5%, #38f9d7 95%)',
        shadow: '0px 5px 15px rgba(67, 233, 123, 0.4)'
    },
    gold: {
        background: 'linear-gradient(90deg, #f6d365 5%, #fda085 95%)',
        shadow: '0px 5px 15px rgba(253, 160, 133, 0.4)'
    },
    purple: {
        background: 'linear-gradient(90deg, #a18cd1 5%, #fbc2eb 95%)',
        shadow: '0px 5px 15px rgba(161, 140, 209, 0.4)'
    }
    };
    
    document.addEventListener('DOMContentLoaded', function() {
    const btn = document.querySelector('.btn');
    const hiddenMessage = document.querySelector('.hidden-message');
    const menuItems = document.querySelectorAll('.menu-item');
    const colorBtns = document.querySelectorAll('.color-btn');
    const greetingText = document.getElementById('greeting-text');
    
    if (btn && hiddenMessage) {
        btn.addEventListener('click', function() {
            hiddenMessage.style.display = 'block';
            btn.style.display = 'none';
        });
    }
    
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            menuItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            
            const greetingType = this.getAttribute('data-greeting');
            greetingText.style.opacity = '0';
            
            setTimeout(() => {
                greetingText.innerText = greetings[greetingType];
                greetingText.style.opacity = '1';
            }, 200);
        });
    });
    
    colorBtns.forEach(colorBtn => {
        colorBtn.addEventListener('click', function() {
            colorBtns.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            
            const colorType = this.getAttribute('data-color');
            const colors = buttonColors[colorType];
            btn.style.background = colors.background;
            btn.style.boxShadow = colors.shadow;
        });
    });
    
    greetingText.style.transition = 'opacity 0.3s ease';
    });