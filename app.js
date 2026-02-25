const properties = [
  {
    title: 'Skyline Residences • Gurgaon',
    price: '₹1.35 Cr',
    meta: '3 BHK • 1,650 sqft • Verified builder'
  },
  {
    title: 'Palm Enclave Villa • Hyderabad',
    price: '₹2.10 Cr',
    meta: '4 BHK • 2,900 sqft • Gated community'
  },
  {
    title: 'Metro Business Park • Pune',
    price: '₹78 L',
    meta: 'Office space • 1,200 sqft • Grade A location'
  },
  {
    title: 'Green County Plots • Bengaluru',
    price: '₹56 L',
    meta: 'Residential plots • 1,500 sqft onwards'
  },
  {
    title: 'Riverfront Apartments • Ahmedabad',
    price: '₹92 L',
    meta: '2.5 BHK • 1,240 sqft • Metro connectivity'
  },
  {
    title: 'Seaview Towers • Mumbai',
    price: '₹3.85 Cr',
    meta: 'Luxury 3 BHK • 1,980 sqft • RERA approved'
  }
];

const cardsContainer = document.getElementById('propertyCards');

cardsContainer.innerHTML = properties
  .map(
    ({ title, price, meta }) => `
      <article class="card">
        <div class="card-image">${title.split('•')[0].trim()}</div>
        <div class="card-content">
          <h3>${title}</h3>
          <p class="price">${price}</p>
          <p class="meta">${meta}</p>
          <button class="btn ghost">View details</button>
        </div>
      </article>
    `
  )
  .join('');

const form = document.querySelector('.search-box');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const button = form.querySelector('button[type="submit"]');
  const originalText = button.textContent;

  button.textContent = 'Searching...';
  button.disabled = true;

  setTimeout(() => {
    button.textContent = originalText;
    button.disabled = false;
    alert('Demo: connect this form to your backend search API for live results.');
  }, 700);
});
