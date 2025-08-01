import { toggleFavorite, getFavorites } from '../../utils/favorites.js';

const template = document.createElement('template');
template.innerHTML = `
  <link rel="stylesheet" href="./components/character-card/character-card.css">
  <div class="card">
    <img />
    <h2></h2>
    <p class="species"></p>
    <p class="abilities"></p>
    <button class="fav-btn">♡</button>
  </div>
`;

class CharacterCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.appendChild(template.content.cloneNode(true));
  }

  connectedCallback() {
    this.render();
  }

  render() {
    const img = this.shadowRoot.querySelector('img');
    const nameEl = this.shadowRoot.querySelector('h2');
    const speciesEl = this.shadowRoot.querySelector('.species');
    const abilitiesEl = this.shadowRoot.querySelector('.abilities');
    const btn = this.shadowRoot.querySelector('.fav-btn');

    img.src = this.getAttribute('image');
    nameEl.textContent = this.getAttribute('name');
    speciesEl.textContent = `Species: ${this.getAttribute('species')}`;
    abilitiesEl.textContent = `Abilities: ${this.getAttribute('abilities')}`;

    const name = this.getAttribute('name');
    const favorites = getFavorites();
    if (favorites.includes(name)) btn.classList.add('favorite');

    btn.addEventListener('click', () => {
      toggleFavorite(name);
      btn.classList.toggle('favorite');
    });
  }
}

customElements.define('character-card', CharacterCard);
