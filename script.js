const booksData = [
{
id: 1, title: "The Mind of Ainshtaine", author: "Matt Haig", price: 16.99, rental_price: 3.99, rating: 4.5, genre: "Fiction", cover: "images.jpg" ,
},
{
id: 2, title: "Harry Potter", author: "James Clear", price: 15.99, original_price: 18.99, rental_price: 4.50, rating: 4.8, genre: "Self-Help", cover: "download (2).jpg",
},
{
id: 3, title: "Super Man", author: "Andy Weir", price: 19.99, rental_price: 4.99, rating: 4.7, genre: "Science Fiction", cover: "download (3).jpg",
},
{
id: 4, title: "The Pyramids (Finance)", author: "Morgan Housel", price: 12.99, original_price: 15.99, rental_price: 3.50, rating: 4.6, genre: "Finance", cover: "download (5).jpg", category: "textbook", stage: "university", subject: "Finance"
},
{
 id: 5, title: "Animi", author: "Tara Westover", price: 14.99, rental_price: 3.25, rating: 4.9, genre: "Memoir", cover: "download.jpg",
},
{
id: 6, title: " Onyx Srtorm", author: "Delia Owens", price: 17.99, rental_price: 4.25, rating: 4.4, genre: "Fiction", cover: "images (1).jpg",
},
{
id: 7, title: "Lionel Messi", author: "Yuval Noah Harari", price: 20.99, rental_price: 5.00, rating: 4.8, genre: "History", cover: "Messi.jpg",
},
{
id: 8, title: "Booston Stories", author: "Alex Michaelides", price: 9.99, original_price: 13.99, rental_price: 3.00, rating: 4.3, genre: "Thriller", cover: "images (1) copy.jpg",
},
{
 id: 9, title: "ONYX Storm", author: "Michelle Obama", price: 22.99, rental_price: 5.50, rating: 4.9, genre: "Autobiography", cover: "images (1).jpg",
},
{
 id: 10, title: "Journery of Brief", author: "Kristin Hannah", price: 18.99, rental_price: 4.50, rating: 4.6, genre: "Historical Fiction", cover: "A.jpg",
},
 {
 id: 11, title: "Tha Moom Africa", author: "Daniel Kahneman", price: 21.99, rental_price: 5.25, rating: 4.7, genre: "Psychology", cover: "images (2).jpg",
},
{
 id: 12, title: "Animi Hugo 3", author: "Taylor Jenkins Reid", price: 16.99, rental_price: 3.99, rating: 4.8, genre: "Fiction", cover: "images (3).jpg",
},
{
id: 15, title: "Advanced C++", author: "G. Tech", price: 29.99, rental_price: 8.00, rating: 4.6, genre: "Programming", cover: "C++ (2).jpg", category: "textbook", stage: "high-school", subject: "Programming"
},
{
id: 16, title: "Modern Biology", author: "Campbell Reece", price: 55.00, rental_price: 15.00, rating: 4.8, genre: "Science", cover: "Biology.jpg", category: "textbook", stage: "high-school", subject: "Biology"
},
{
id: 17, title: "Algebra 1", author: "Ron Larson", price: 34.00, rental_price: 9.50, rating: 4.5, genre: "Math", cover: "Algebra.jpg", category: "textbook", stage: "high-school", subject: "Math"
},
{
id: 18, title: "HSS: World History", author: "Pearson", price: 42.00, rental_price: 11.00, rating: 4.4, genre: "History", cover: "HSS.jpg", category: "textbook", stage: "high-school", subject: "History"
},
{
id: 19, title: "Big Fat Notebook: US History", author: "Workman Publishing", price: 19.99, rental_price: 5.00, rating: 4.9, genre: "History", cover: "Big Fat.jpg", category: "textbook", stage: "high-school", subject: "History"
},
{
id: 20, title: "Fundamental of Physics", author: "Halliday & Resnick", price: 65.00, rental_price: 18.00, rating: 4.7, genre: "Science", cover: "Fundamintal of Phisics.jpg", category: "textbook", stage: "high-school", subject: "Physics"
},
{
id: 21, title: "English Grammar in Use", author: "Raymond Murphy", price: 28.50, rental_price: 7.00, rating: 4.8, genre: "Language", cover: "English.jpg", category: "textbook", stage: "high-school", subject: "English"
}
];

let accountBalance = 125.5;
let userCart = [];

const booksGrid = document.getElementById('booksGrid');
const rentBooksGrid = document.getElementById('rentBooksGrid');
const cartBadge = document.getElementById('cartBadge');
const userBalance = document.getElementById('userBalance');
const subtotal = document.getElementById('subtotal');
const shipping = document.getElementById('shipping');
const total = document.getElementById('total');
const cartItems = document.getElementById('cartItems');
const emptyCart = document.getElementById('emptyCart');

const homePage = document.getElementById('homePage');
const rentPage = document.getElementById('rentPage');
const cartPage = document.getElementById('cartPage');
const sellPage = document.getElementById('sellPage');
const offersPage = document.getElementById('offersPage');
const textbooksPage = document.getElementById('textbooksPage');

const continueShoppingLink = document.getElementById('continueShoppingLink');
const startShoppingBtn = document.getElementById('startShoppingBtn');
const backToHome = document.getElementById('backToHome');
const backToHomeFromRent = document.getElementById('backToHomeFromRent');
const backToHomeFromSell = document.getElementById('backToHomeFromSell');
const backToHomeFromOffers = document.getElementById('backToHomeFromOffers');
const backToHomeFromTextbooks = document.getElementById('backToHomeFromTextbooks');

const cartBtn = document.getElementById('cartBtn');
const rentBtn = document.getElementById('rentBtn');
const electronicsBtn = document.getElementById('electronicsBtn');
const fashionBtn = document.getElementById('fashionBtn');
const homeBtn = document.getElementById('homeBtn');
const allBtn = document.getElementById('allBtn');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileCart = document.getElementById('mobileCart');
const logoLink = document.getElementById('logoLink');

const sortBy = document.getElementById('sortBy');
const filterGenre = document.getElementById('filterGenre');
const primeBtn = document.getElementById('primeBtn');
const allDropdown = document.getElementById('allDropdown');
const primeDropdown = document.getElementById('primeDropdown');

const offersBooksGrid = document.getElementById('offersBooksGrid');
const textbooksBooksGrid = document.getElementById('textbooksBooksGrid');
const filterStage = document.getElementById('filterStage');
const filterSubject = document.getElementById('filterSubject');
const textbooksSortBy = document.getElementById('textbooksSortBy');

function createBookCard(book, isForRent=false) {
    const div = document.createElement('div');
    div.className = 'book-card';

    let priceHTML = '';
    if (isForRent) {
        priceHTML = `<div class="book-price">$${book.rental_price.toFixed(2)}</div>`;
    } else if (book.original_price) {
        priceHTML = `<div class="book-price offer">
                       <span class="new-price">$${book.price.toFixed(2)}</span>
                       <span class="original-price">$${book.original_price.toFixed(2)}</span>
                     </div>`;
    } else {
        priceHTML = `<div class="book-price">$${book.price.toFixed(2)}</div>`;
    }

    let buttonHTML = '';
    if (isForRent) {
        buttonHTML = `<div class="rental-period">
                        <label>Duration: <select class="rental-duration" bookid="${book.id}">
                          <option value="1">1 week</option>
                          <option value="2">2 weeks</option>
                          <option value="4">1 month</option>
                        </select></label>
                        <div class="rental-cost">Total: <span class="rental-total" bookid="${book.id}">$${book.rental_price.toFixed(2)}</span></div>
                      </div>
                      <button class="btn-card rent" onclick="rentBook(${book.id})">Rent Now</button>`;
    } else {
        buttonHTML = `<button class="btn-card" onclick="addToCart(${book.id})">Add to Cart</button>`;
    }

    div.innerHTML = `
        <img src="${book.cover}" alt="${book.title}" class="book-cover">
        <div class="book-details">
            <div class="book-title">${book.title}</div>
            <div class="book-author">${book.author}</div>
            ${priceHTML}
            <div class="book-rating">${'★'.repeat(Math.floor(book.rating)) + (book.rating%1>0.1?'½':'')}</div>
            ${buttonHTML}
        </div>
    `;
    return div;
}

function renderBooksGrid() {
  const genre = filterGenre.value;
  const sortValue = sortBy.value;
  let processedBooks = booksData.filter(book => !book.category); 

  if (genre) {
    processedBooks = processedBooks.filter(book => book.genre === genre);
  }

  switch (sortValue) {
    case 'price-low':
      processedBooks.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      processedBooks.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      processedBooks.sort((a, b) => b.rating - a.rating);
      break;
    case 'title':
      processedBooks.sort((a, b) => a.title.localeCompare(b.title));
      break;
  }

  booksGrid.innerHTML = '';
  processedBooks.forEach(book => booksGrid.appendChild(createBookCard(book)));
}


function renderRentBooks() {
  rentBooksGrid.innerHTML = '';
  booksData.forEach(book => rentBooksGrid.appendChild(createBookCard(book, true)));
}

function renderOffersBooks() {
  offersBooksGrid.innerHTML = '';
  const offerBooks = booksData.filter(book => book.original_price); 

  if (offerBooks.length === 0) {
    offersBooksGrid.innerHTML = '<p class="no-offers-message">No special offers available at the moment. Please check back later!</p>';
  } else {
    offerBooks.forEach(book => {
      offersBooksGrid.appendChild(createBookCard(book));
    });
  }
}

function renderTextbooks() {
    textbooksBooksGrid.innerHTML = '';

    const stage = filterStage.value;
    const subject = filterSubject.value;
    const sortValue = textbooksSortBy.value;

    let processedBooks = booksData.filter(book => book.category === 'textbook');

    if (stage) {
        processedBooks = processedBooks.filter(book => book.stage === stage);
    }
    if (subject) {
        processedBooks = processedBooks.filter(book => book.subject === subject);
    }

    switch (sortValue) {
        case 'price-low':
            processedBooks.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            processedBooks.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            processedBooks.sort((a, b) => b.rating - a.rating);
            break;
        case 'title':
            processedBooks.sort((a, b) => a.title.localeCompare(b.title));
            break;
    }

    if (processedBooks.length === 0) {
        textbooksBooksGrid.innerHTML = '<p class="no-offers-message">No textbooks match your criteria. Please try different filters.</p>';
    } else {
        processedBooks.forEach(book => {
            textbooksBooksGrid.appendChild(createBookCard(book));
        });
    }
}

window.addToCart = function(id) {
  let book = booksData.find(b => b.id === id);
  if (!book) return;
  let found = userCart.find(item => item.id === id);
  if (found) found.qty += 1;
  else userCart.push({ ...book, qty: 1 });
  toast('Book added to cart');
  renderCartBadge();
};

window.rentBook = function(id) {
  toast('Book rented successfully!');
};

function renderCartBadge() {
 cartBadge.textContent = userCart.reduce((sum,x)=>sum+x.qty, 0);
}

function renderCart() {
  if(userCart.length === 0) {
   cartItems.innerHTML = '';
    emptyCart.classList.remove('hidden');
    subtotal.textContent = '$0.00';
    total.textContent = '$0.00';
   return;
  }
 cartItems.innerHTML = '';
  emptyCart.classList.add('hidden');
 let sum = 0;
 userCart.forEach(item => {
   let row = document.createElement('div');
     row.className = 'cart-row';
 row.innerHTML = `<div class="row-cover">📚</div>
       <div class="row-title">${item.title}<span class="row-author">by ${item.author}</span></div>
       <div class="row-qty">
         <button class="btn-sm" onclick="changeQty(${item.id},-1)">-</button>
         <span class="qty">${item.qty}</span>
         <button class="btn-sm" onclick="changeQty(${item.id},1)">+</button>
       </div>
       <div class="row-price">$${(item.price*item.qty).toFixed(2)}</div>
       <button class="btn-sm remove" onclick="removeCart(${item.id})">✕</button>`;
    cartItems.appendChild(row);
    sum += (item.price*item.qty);
  });
  subtotal.textContent = `$${sum.toFixed(2)}`;
  let ship = 5;
  shipping.textContent = `$${ship.toFixed(2)}`;
  total.textContent = `$${(sum+ship).toFixed(2)}`;
}

window.changeQty = function(id,diff){
  let found = userCart.find(x=>x.id===id);
  if(!found) return;
  found.qty+=diff; 
  if(found.qty<=0) removeCart(id);
  renderCart();
  renderCartBadge();
}

window.removeCart = function(id){
  userCart = userCart.filter(x=>x.id!==id);
  renderCart();
  renderCartBadge();
}

function toast(msg){
  let t = document.getElementById('toast'), m = document.getElementById('toastMessage');
  m.textContent = msg;
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'), 1800);
}

function showPage(pageId){
  [homePage, rentPage, cartPage, sellPage, offersPage, textbooksPage].forEach(p=>p.classList.add('hidden'));
  document.getElementById(pageId).classList.remove('hidden');
}

cartBtn.onclick = ()=>{ showPage('cartPage'); renderCart(); };
rentBtn.onclick = ()=>{ showPage('rentPage'); renderRentBooks(); };
electronicsBtn.onclick = ()=>{ showPage('sellPage'); };
fashionBtn.onclick = ()=>{ showPage('offersPage'); renderOffersBooks(); };
homeBtn.onclick = ()=>{ showPage('textbooksPage'); renderTextbooks(); };

mobileCart.onclick = ()=>{ showPage('cartPage'); renderCart(); };
backToHome.onclick = ()=>{ showPage('homePage'); };
continueShoppingLink.onclick = startShoppingBtn.onclick = ()=>{ showPage('homePage'); };
backToHomeFromRent.onclick = ()=>{ showPage('homePage'); };
backToHomeFromSell.onclick = ()=>{ showPage('homePage'); };
backToHomeFromOffers.onclick = ()=>{ showPage('homePage'); };
backToHomeFromTextbooks.onclick = ()=>{ showPage('homePage'); };

logoLink.onclick = (e) => {
    e.preventDefault(); 
    location.reload();  
};

mobileMenuBtn.onclick = (e)=> { 
    e.stopPropagation();
    let isVisible = mobileMenu.style.display === 'flex';
    allDropdown.style.display = 'none';
    primeDropdown.style.display = 'none';
    allBtn.classList.remove('active');
    primeBtn.classList.remove('active');
    mobileMenu.style.display = isVisible ? 'none' : 'flex';
};

allBtn.onclick = (e) => {
    e.stopPropagation();
    let isVisible = allDropdown.style.display === 'block';
    mobileMenu.style.display = 'none';
    primeDropdown.style.display = 'none';
    primeBtn.classList.remove('active');
    allDropdown.style.display = isVisible ? 'none' : 'block';
    e.currentTarget.classList.toggle('active', !isVisible);
};

primeBtn.onclick = (e) => {
    e.stopPropagation();
    let isVisible = primeDropdown.style.display === 'block';
    mobileMenu.style.display = 'none';
    allDropdown.style.display = 'none';
    allBtn.classList.remove('active');
    primeDropdown.style.display = isVisible ? 'none' : 'block';
    e.currentTarget.classList.toggle('active', !isVisible);
};

window.onclick = function(e){
    if (!mobileMenuBtn.contains(e.target) && !mobileMenu.contains(e.target)) {
        mobileMenu.style.display = 'none';
    }
    if (!allBtn.contains(e.target) && !allDropdown.contains(e.target)) {
        allDropdown.style.display = 'none';
        allBtn.classList.remove('active');
    }
    if (!primeBtn.contains(e.target) && !primeDropdown.contains(e.target)) {
        primeDropdown.style.display = 'none';
        primeBtn.classList.remove('active');
    }
};

mobileMenu.querySelectorAll('.mobile-link').forEach(link=>{
  link.onclick = ()=>{
    mobileMenu.style.display = 'none';
    if(link.dataset.action==='cart') cartBtn.onclick();
    else if(link.dataset.action==='rent') rentBtn.onclick();
    else if(link.dataset.action==='electronics') electronicsBtn.onclick();
    else if(link.dataset.action==='fashion') fashionBtn.onclick();
    else if(link.dataset.action==='home') homeBtn.onclick();
    else showPage('homePage');
  };
});

document.addEventListener('DOMContentLoaded',()=>{
  renderBooksGrid();
  renderCartBadge();
  userBalance && (userBalance.textContent = `$${accountBalance.toFixed(2)}`);
  
  sortBy.onchange = renderBooksGrid;
  filterGenre.onchange = renderBooksGrid;
  
  filterStage.onchange = renderTextbooks;
  filterSubject.onchange = renderTextbooks;
  textbooksSortBy.onchange = renderTextbooks;
});

const fileUpload = document.getElementById('fileUpload');
const imagePreview = document.getElementById('imagePreview');

fileUpload.onchange = (e) => {
  imagePreview.innerHTML = '';
  if (fileUpload.files.length > 0) {
    Array.from(fileUpload.files).forEach(file => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = document.createElement('img');
        img.src = event.target.result;
        imagePreview.appendChild(img);
      };
      reader.readAsDataURL(file);
    });
  }
};



