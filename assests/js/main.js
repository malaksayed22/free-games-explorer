class GameAPI{
    constructor(apiKey){
        this.apiKey = apiKey;
        this.baseURL = 'https://free-to-play-games-database.p.rapidapi.com/api/games';
    }

    async fetchGames(category = 'mmorpg'){
        const url= `${this.baseURL}?category=${category}`;
        const options={
            method: 'GET',
            headers:{
                'x-rapidapi-key': this.apiKey,
                'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
            }
        };

        const response = await fetch(url, options);
        return response.json();
    }
}

class GameUI{
    constructor(){
        this.container = document.querySelector('.container .row');
        this.navLinks = document.querySelectorAll('.navbar-nav .nav-link');
        this.overlay = document.querySelector('.loader-overlay');
    }

    showSpinner(){
        if (this.overlay) this.overlay.style.display = 'flex';
    }

    hideSpinner(){
        if (this.overlay) this.overlay.style.display = 'none';
    }

    renderGames(games){
        this.hideSpinner();
        let html = '';

        games.forEach(game =>{
            html += `
                <div class="games d-flex col-lg-3 col-md-4 col-sm-6 gy-4">
                    <div class="inner game-card d-flex flex-column text-center rounded-3 border border-1 border-dark" data-id="${game.id}">
                        <div class="inner-content p-3">
                            <div class="game-pfp" style="background-image: url(${game.thumbnail});">
                                <div class="layer"></div>
                            </div>
                            <div class="d-flex justify-content-between mt-3">
                                <p class="title text-light fw-bold">${game.title}</p>
                                <button type="button" class="btn bg-primary btn-sm layer text-light h-25">free</button>
                            </div>
                            <p class="desc px-2 mb-1">${game.short_description}</p>
                        </div>
                        <footer class="footer border-top border-1 border-dark d-flex justify-content-between p-2">
                            <div class="badge">${game.genre}</div>
                            <div class="badge">${game.platform}</div>
                        </footer>
                    </div>
                </div>
            `;
        });

        this.container.innerHTML = html;
    }

    setActiveLink(clickedLink){
        this.navLinks.forEach(l => l.classList.remove('active'));
        clickedLink.classList.add('active');
    }
}

class GameApp{
    constructor(){
        this.api = new GameAPI('536a237cb0mshaf6bb245b0b0990p14fef8jsn6bf2fb928be8');
        this.ui = new GameUI();
    }

    init(){
        this.bindCategoryClicks();
        this.bindCardClicks();

        this.ui.showSpinner();
        this.loadGames('mmorpg');
    }

    bindCategoryClicks(){
        this.ui.navLinks.forEach(link =>{
            link.addEventListener('click', (e) =>{
                e.preventDefault();
                this.ui.setActiveLink(link);

                const category = link.textContent.trim().toLowerCase();
                this.ui.showSpinner();
                this.loadGames(category);
            });
        });
    }

    bindCardClicks(){
        this.ui.container.addEventListener('click', (e) =>{
            const card = e.target.closest('.game-card');
            if (!card) return;

            const id = card.dataset.id;
            if (id){
                window.location.href = `gameDetails.html?id=${encodeURIComponent(id)}`;
            }
        });
    }

    async loadGames(category){
        try{
            const games = await this.api.fetchGames(category);
            this.ui.renderGames(games);
        } catch (error){
            console.error(error);
            this.ui.hideSpinner();
        }
    }
}

window.addEventListener('load', () =>{
    const app = new GameApp();
    app.init();
});
