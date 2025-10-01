const cardContainer = document.getElementById('card-container');
const addCardBtn = document.getElementById('add-card');
const fetchCardsBtn = document.getElementById('fetch-cards');

const titleInput = document.getElementById('title');
const descriptionInput = document.getElementById('description');
const imageInput = document.getElementById('image');

const createCardRenderer = (container) => (item) => {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <img src="${item.image}" alt="${item.title}">
    <h3>${item.title}</h3>
    <p>${item.description}</p>
  `;
  container.appendChild(card);
};

function checkImageURL(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => reject(false);
    img.src = url;
  });
}

// ✅ Fetch API → Load cards in English
async function fetchCards() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
    const data = await response.json();

    const renderCard = createCardRenderer(cardContainer);

    data.forEach(item => {
      renderCard({
        title: item.title,        // English title
        description: item.body,   // English description
        image: `https://picsum.photos/200?random=${Math.floor(Math.random()*1000)}`
      });
    });
  } catch (error) {
    console.error('Error fetching cards:', error);
  }
}

// ✅ Add card manually (user input, should be in English)
async function addCardFromForm() {
  const title = titleInput.value.trim();
  const description = descriptionInput.value.trim();
  const image = imageInput.value.trim();

  if (!title || !description || !image) {
    return alert('All fields are required! Please write in English.');
  }

  try {
    await checkImageURL(image);
    const newCard = { title, description, image };

    await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newCard)
    });

    const renderCard = createCardRenderer(cardContainer);
    renderCard(newCard);

    titleInput.value = '';
    descriptionInput.value = '';
    imageInput.value = '';
  } catch {
    alert('Image URL is invalid. Card not added.');
  }
}

addCardBtn.addEventListener('click', addCardFromForm);
fetchCardsBtn.addEventListener('click', fetchCards);
