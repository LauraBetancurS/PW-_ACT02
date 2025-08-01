import '../character-card/character-card.js';

class CharacterList extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  async connectedCallback() {
    const res = await fetch('./data/characters.json');
    const data = await res.json();
    this.render(data);
  }

  render(data) {
    this.shadowRoot.innerHTML = `<div style="display:flex; flex-wrap:wrap; gap:1rem;"></div>`;
    const container = this.shadowRoot.querySelector('div');

    data.forEach(character => {
      const card = document.createElement('character-card');
      card.setAttribute('name', character.name);
      card.setAttribute('species', character.species);
      card.setAttribute('abilities', character.abilities.join(', '));
      card.setAttribute('image', character.image);
      container.appendChild(card);
    });
  }
}

customElements.define('character-list', CharacterList);
