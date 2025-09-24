async function investigateMetacritic() {
  const response = await fetch('https://www.metacritic.com/browse/game/', {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
    }
  });
  
  const html = await response.text();
  console.log('Status:', response.status);
  console.log('Looking for different selectors...');
  console.log('c-productListItem found:', html.includes('c-productListItem'));
  console.log('c-gameCarousel found:', html.includes('c-gameCarousel'));
  console.log('productListItem found:', html.includes('productListItem'));
  console.log('product-item found:', html.includes('product-item'));
  console.log('game-item found:', html.includes('game-item'));
  console.log('browse-list found:', html.includes('browse-list'));
  console.log('g-grid-container found:', html.includes('g-grid-container'));
  console.log('c-finderProductCard found:', html.includes('c-finderProductCard'));
  
  // Buscar patrones comunes
  console.log('\nSearching for card patterns...');
  console.log('card found:', html.includes('card'));
  console.log('item found:', html.includes('item'));
  console.log('title found:', html.includes('title'));
  
  // Guardar una muestra del HTML para análisis
  console.log('\nFirst 2000 characters:');
  console.log(html.substring(0, 2000));
}

investigateMetacritic().catch(console.error);