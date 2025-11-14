class GameAPI{
    constructor(apiKey){
        this.apiKey = apiKey;
        this.baseURL = 'https://free-to-play-games-database.p.rapidapi.com/api/game';
    }

    async fetchGame(id){
        const res = await fetch(`${this.baseURL}?id=${id}`,{
            method: 'GET',
            headers:{
                'x-rapidapi-key': this.apiKey,
                'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
            }
        });
        return res.json();
    }
}

class GameUI{
    constructor(){
        this.overlay = document.querySelector('.loader-overlay');
        this.box = document.querySelector('.game-pfp');
        this.titleEl = document.querySelector('.game-title');
        this.categoryEl = document.querySelector('.category');
        this.platformEl = document.querySelector('.platform');
        this.statusEl = document.querySelector('.status');
        this.descEl = document.querySelector('.long-desc');
        this.showBtn = document.getElementById('btnShowGame');
        this.closeBtn = document.getElementById('btnClose');
    }

    showLoader(){
        if (this.overlay) this.overlay.style.display = 'flex';
    }

    hideLoader(){
        if (this.overlay) this.overlay.style.display = 'none';
    }

    updateGame(game){
        if (this.box && game.thumbnail){
            this.box.style.backgroundImage = `url(${game.thumbnail})`;
        }

        if (this.titleEl){
            this.titleEl.textContent = game.title ? `Title: ${game.title}` : '-';
        }

        if (this.categoryEl) this.categoryEl.textContent = game.genre ?? '-';
        if (this.platformEl) this.platformEl.textContent = game.platform ?? '-';
        if (this.statusEl) this.statusEl.textContent = game.status ?? '-';

        if (this.descEl){
            this.descEl.textContent = game.description ?? '-';
        }

        if (this.showBtn){
            if (game.game_url){
                this.showBtn.addEventListener('click', () =>{
                    window.open(game.game_url, '_blank');
                });
            } else{
                this.showBtn.disabled = true;
            }
        }
    }

    bindCloseButton(){
        if (this.closeBtn){
            this.closeBtn.addEventListener('click', () =>{
                location.href = 'index.html';
            });
        }
    }
}

class GameApp{
    constructor(){
        this.api = new GameAPI('536a237cb0mshaf6bb245b0b0990p14fef8jsn6bf2fb928be8');
        this.ui = new GameUI();
    }

    async init(){
        const id = new URLSearchParams(location.search).get('id');
        if (!id){
            this.ui.hideLoader();
            return;
        }

        this.ui.showLoader();

        try{
            const game = await this.api.fetchGame(id);
            this.ui.updateGame(game);
        } catch (e){
            console.error(e);
        } finally{
            this.ui.hideLoader();
        }

        this.ui.bindCloseButton();
    }
}

window.addEventListener('load', () =>{
    const app = new GameApp();
    app.init();
});
