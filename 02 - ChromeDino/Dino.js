(function archeyGodMode() {
    const brandStyle = "color: #00f2ff; font-weight: bold; font-size: 16px; font-family: monospace;";
    console.log("%c[ARCHEY SYSTEMS] God Mode: ONLINE.", brandStyle);

    window.ARCHEY_GOD = false;

    if (!window.ORIGINAL_GAME_OVER) {
        window.ORIGINAL_GAME_OVER = Runner.prototype.gameOver;
    }
    Runner.prototype.gameOver = function () {
        if (window.ARCHEY_GOD) return;
        return window.ORIGINAL_GAME_OVER.apply(this, arguments);
    };

    if (document.getElementById('archey-god-btn')) {
        document.getElementById('archey-god-btn').remove();
    }

    const btn = document.createElement('button');
    btn.id = 'archey-god-btn';
    btn.innerHTML = 'GOD_MODE: OFF';
    Object.assign(btn.style, {
        position: 'fixed', left: '20px', bottom: '30px', zIndex: '99999',
        padding: '12px 24px', backgroundColor: 'rgba(0,0,0,0.9)', color: '#00f2ff',
        border: '2px solid #00f2ff', fontFamily: 'monospace', fontWeight: 'bold',
        cursor: 'pointer', boxShadow: '0 0 10px #00f2ff', width: '200px',
        textTransform: 'uppercase', transition: '0.3s'
    });
    btn.onclick = () => {
        window.ARCHEY_GOD = !window.ARCHEY_GOD;
        btn.innerHTML = window.ARCHEY_GOD ? "GOD_MODE: ACTIVE" : "GOD_MODE: OFF";
        btn.style.boxShadow = window.ARCHEY_GOD ? "0 0 25px #00f2ff" : "0 0 10px #00f2ff";
    };
    document.body.appendChild(btn);

})();