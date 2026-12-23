// Shop page

// Draw the products for the chosen category
const showProducts = () => {
  const category = $('category').value;

  $('products').innerHTML = items.map(([name, type, price, picture], i) => {
    if (category !== 'All' && category !== type) return '';
    return `
      <div class="item">
        <img class="pic" src="${picture}" alt="${name}" loading="lazy">
        <b>${name}</b>RM ${price}<br>
        <button id="buy-${i}" data-buy="${i}">Add to cart</button>
      </div>`;
  }).join('');
};

$('category').onchange = showProducts;

document.addEventListener('click', e => {
  // Category pictures and the "Shop now" button
  const categoryButton = e.target.closest('[data-cat]');
  if (categoryButton) {
    $('category').value = categoryButton.dataset.cat;
    showProducts();
    $('picks').scrollIntoView();
  }

  // "Add to cart" buttons
  if (e.target.dataset.buy) {
    user.cart.push(Number(e.target.dataset.buy));
    save();
    count();
    $('shop-msg').textContent = 'Added to cart.';
  }
});

showProducts();
