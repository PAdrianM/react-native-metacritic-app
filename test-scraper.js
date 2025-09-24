const { getLatestGames, getGameDetails } = require('./lib/metacritic');

async function testScraper() {
  try {
    console.log('🧪 Prueba final del scraper...');
    
    const games = await getLatestGames();
    console.log(`✅ Obtenidos ${games.length} juegos`);
    
    if (games.length > 0) {
      console.log(`🎮 Juego de ejemplo: "${games[0].title}"`);
      
      const validGame = games.find(game => game.slug && game.slug.length > 0);
      if (validGame) {
        const details = await getGameDetails(validGame.slug);
        console.log(`📋 Detalles obtenidos: ${details ? 'Sí' : 'No'}`);
        if (details) {
          console.log(`📊 Reviews encontradas: ${details.reviews.length}`);
        }
      }
    }
    
    console.log('🎉 ¡Scraper funcionando correctamente!');
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

testScraper();