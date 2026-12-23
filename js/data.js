// Demo data and saving to the browser (localStorage)

// Each product: [name, category, price in RM, picture]
const items = [
  ['Floral blouse','Tops',15,'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?auto=format&fit=crop&w=600&h=750&q=70'],
  ['Blue jeans','Pants',20,'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&h=750&q=70'],
  ['Floral dress','Dresses',30,'https://images.unsplash.com/photo-1759992878304-9470cac72939?auto=format&fit=crop&w=600&h=750&q=70'],
  ['Wide-leg trousers','Pants',20,'https://images.unsplash.com/photo-1767631338127-8cd80ee2f9df?auto=format&fit=crop&w=600&h=750&q=70'],
  ['Striped top','Tops',25,'https://images.unsplash.com/photo-1584030373081-f37b7bb4fa8e?auto=format&fit=crop&w=600&h=750&q=70'],
  ['Canvas tote','Bags',35,'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&h=750&q=70']
];

// Starting data: one demo user with three delivery contacts
const seed = () => ({
  users: [{
    name: 'Alex',
    email: 'alex@gmail.com',
    password: 'Rewear@123',
    cart: [],
    contacts: [
      { id: 1, name: 'Aisyah', phone: '0123456789', email: 'aisyah@gmail.com', state: 'Terengganu', gender: 'Female' },
      { id: 2, name: 'Daniel', phone: '0139876543', email: 'daniel@gmail.com', state: 'Selangor', gender: 'Male' },
      { id: 3, name: 'Zaki', phone: '0171122334', email: 'zaki@gmail.com', state: 'Johor', gender: 'Male' }
    ]
  }]
});

let db;
try { db = JSON.parse(localStorage.getItem('rewear2')); } catch (e) {}
db = db || seed();

const save = () => {
  try { localStorage.setItem('rewear2', JSON.stringify(db)); } catch (e) {}
};
