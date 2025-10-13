// API simple para React Native con datos de ejemplo
async function getLatestGames() {
  try {
    console.log("Generando datos de juegos de ejemplo...");

    // Datos de ejemplo mientras tanto - se pueden reemplazar con scraping real
    const mockGames = [
      {
        title: "The Legend of Zelda: Tears of the Kingdom",
        slug: "zelda-tears-kingdom",
        description:
          "The sequel to Breath of the Wild brings new adventures in Hyrule.",
        score: 50,
        releaseDate: "2023-05-12",
        image:
          "https://i.pinimg.com/736x/6f/13/8f/6f138facd1de02daec26eb90115f5621.jpg",
        platform: "Nintendo Switch",
      },
      {
        title: "Baldur's Gate 3",
        slug: "baldurs-gate-3",
        description:
          "A story-rich, party-based RPG set in the universe of Dungeons & Dragons.",
        score: 96,
        releaseDate: "2023-08-03",
        image:
          "https://i.pinimg.com/736x/f6/90/92/f69092adc17d8072bb6b8f5066f9a016.jpg",
        platform: "PC, PS5",
      },
      {
        title: "Spider-Man 2",
        slug: "spider-man-2",
        description:
          "Play as both Peter Parker and Miles Morales in this superhero adventure.",
        score: 90,
        releaseDate: "2023-10-20",
        image:
          "https://i.pinimg.com/736x/58/31/c6/5831c61378872a1fe233b295fbf3140f.jpg",
        platform: "PlayStation 5",
      },
      {
        title: "Super Mario Bros. Wonder",
        slug: "mario-wonder",
        description:
          "A fresh new 2D Mario adventure with Wonder Flower power-ups.",
        score: 92,
        releaseDate: "2023-10-20",
        image:
          "https://i.pinimg.com/1200x/4b/e2/31/4be231db0241349f1f9ad5554e9928f7.jpg",
        platform: "Nintendo Switch",
      },
      {
        title: "Alan Wake 2",
        slug: "alan-wake-2",
        description: "Remedy Entertainment's survival horror sequel.",
        score: 89,
        releaseDate: "2023-10-27",
        image:
          "https://i.pinimg.com/736x/c0/bc/ef/c0bcef1d30eed082f8526eabcce2165d.jpg",
        platform: "PC, PS5, Xbox",
      },
    ];

    // Simular demora de red
    await new Promise((resolve) => setTimeout(resolve, 500));

    return mockGames;
  } catch (error) {
    console.error("Error fetching games:", error);
    return [];
  }
}

async function getGameDetails(slug) {
  try {
    console.log(`Obteniendo detalles de: ${slug}`);

    // Mapeo de imágenes específicas por slug
    const gameImages = {
      "zelda-tears-kingdom":
        "https://i.pinimg.com/736x/6f/13/8f/6f138facd1de02daec26eb90115f5621.jpg",
      "baldurs-gate-3":
        "https://i.pinimg.com/736x/f6/90/92/f69092adc17d8072bb6b8f5066f9a016.jpg",
      "spider-man-2":
        "https://i.pinimg.com/736x/58/31/c6/5831c61378872a1fe233b295fbf3140f.jpg",
      "mario-wonder":
        "https://i.pinimg.com/1200x/4b/e2/31/4be231db0241349f1f9ad5554e9928f7.jpg",
      "alan-wake-2":
        "https://i.pinimg.com/736x/c0/bc/ef/c0bcef1d30eed082f8526eabcce2165d.jpg",
    };

    // Datos de ejemplo para detalles
    const mockDetails = {
      title: slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()),
      slug: slug,
      description: `This is a detailed description for ${slug.replace(/-/g, " ")}. An amazing game with incredible gameplay mechanics and stunning visuals that will keep you engaged for hours.`,
      score: Math.floor(Math.random() * 20) + 80, // Score entre 80-99
      img:
        gameImages[slug] || `https://via.placeholder.com/400x300?text=No+Image`,
      reviews: [
        {
          quote:
            "An outstanding achievement in game design with excellent storytelling.",
          score: 95,
          publicationName: "Gaming Magazine",
          author: "John Smith",
          date: "2023-10-15",
        },
        {
          quote:
            "Beautiful visuals and engaging gameplay make this a must-play.",
          score: 90,
          publicationName: "Game Review Weekly",
          author: "Sarah Johnson",
          date: "2023-10-12",
        },
        {
          quote:
            "A masterpiece that pushes the boundaries of what games can achieve.",
          score: 98,
          publicationName: "Elite Gaming",
          author: "Mike Wilson",
          date: "2023-10-10",
        },
      ],
    };

    // Simular demora de red
    await new Promise((resolve) => setTimeout(resolve, 300));

    return mockDetails;
  } catch (error) {
    console.error("Error fetching game details:", error);
    return null;
  }
}

module.exports = {
  getLatestGames,
  getGameDetails,
};
