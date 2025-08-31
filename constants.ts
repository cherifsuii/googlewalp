import { FootballClub, WallpaperStyle } from './types';

export const footballClubs: FootballClub[] = [
  // English Premier League
  { name: 'Manchester United', logo: 'https://upload.wikimedia.org/wikipedia/en/7/7a/Manchester_United_FC_crest.svg', colors: ['#DA291C', '#FBE122'] },
  { name: 'Manchester City', logo: 'https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg', colors: ['#6CABDD', '#FFFFFF'] },
  { name: 'Liverpool FC', logo: 'https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg', colors: ['#C8102E', '#00B2A9'] },
  { name: 'Arsenal', logo: 'https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg', colors: ['#EF0107', '#063672'] },
  { name: 'Chelsea', logo: 'https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg', colors: ['#034694', '#FFFFFF'] },
  { name: 'Tottenham Hotspur', logo: 'https://upload.wikimedia.org/wikipedia/en/b/b4/Tottenham_Hotspur.svg', colors: ['#132257', '#FFFFFF'] },
  { name: 'Newcastle United', logo: 'https://upload.wikimedia.org/wikipedia/en/5/56/Newcastle_United_Logo.svg', colors: ['#241F20', '#FFFFFF'] },
  { name: 'Aston Villa', logo: 'https://upload.wikimedia.org/wikipedia/en/f/f9/Aston_Villa_FC_crest_%282023%29.svg', colors: ['#95BFE5', '#670E36'] },
  // La Liga
  { name: 'Real Madrid', logo: 'https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg', colors: ['#FEBE10', '#00529F'] },
  { name: 'FC Barcelona', logo: 'https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg', colors: ['#A50044', '#004D98'] },
  { name: 'Atlético Madrid', logo: 'https://upload.wikimedia.org/wikipedia/en/f/f4/Atletico_Madrid_2017_logo.svg', colors: ['#CE3524', '#272E61'] },
  { name: 'Sevilla FC', logo: 'https://upload.wikimedia.org/wikipedia/en/3/3b/Sevilla_FC_logo.svg', colors: ['#D41B2C', '#FFFFFF'] },
  { name: 'Real Sociedad', logo: 'https://upload.wikimedia.org/wikipedia/en/f/f1/Real_Sociedad_logo.svg', colors: ['#0067B1', '#FFFFFF'] },
  // Serie A
  { name: 'Juventus', logo: 'https://upload.wikimedia.org/wikipedia/commons/1/15/Juventus_FC_2017_logo.svg', colors: ['#FFFFFF', '#000000'] },
  { name: 'AC Milan', logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/Logo_of_AC_Milan.svg', colors: ['#FB090B', '#000000'] },
  { name: 'Inter Milan', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/05/FC_Internazionale_Milano_2021.svg', colors: ['#0068A8', '#000000'] },
  { name: 'AS Roma', logo: 'https://upload.wikimedia.org/wikipedia/en/f/f7/AS_Roma_logo_%282017%29.svg', colors: ['#970A2C', '#F0A20A'] },
  { name: 'Napoli', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/28/S.S.C._Napoli_logo_2006.svg', colors: ['#12A0D7', '#FFFFFF'] },
  // Bundesliga
  { name: 'Bayern Munich', logo: 'https://upload.wikimedia.org/wikipedia/commons/1/1b/FC_Bayern_M%C3%BCnchen_logo_%282017%29.svg', colors: ['#DC052D', '#0066B2'] },
  { name: 'Borussia Dortmund', logo: 'https://upload.wikimedia.org/wikipedia/commons/6/67/Borussia_Dortmund_logo.svg', colors: ['#FDE100', '#000000'] },
  { name: 'RB Leipzig', logo: 'https://upload.wikimedia.org/wikipedia/en/0/04/RB_Leipzig_2014_logo.svg', colors: ['#E6002B', '#002E60'] },
  { name: 'Bayer Leverkusen', logo: 'https://upload.wikimedia.org/wikipedia/en/5/59/Bayer_04_Leverkusen_logo.svg', colors: ['#E32221', '#000000'] },
  // Ligue 1
  { name: 'Paris Saint-Germain', logo: 'https://upload.wikimedia.org/wikipedia/en/a/a7/Paris_Saint-Germain_F.C..svg', colors: ['#004171', '#DA291C'] },
  { name: 'Olympique Marseille', logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/Olympique_de_Marseille_logo.svg', colors: ['#1BB1E5', '#FFFFFF'] },
  { name: 'AS Monaco', logo: 'https://upload.wikimedia.org/wikipedia/en/9/9b/AS_Monaco_FC_logo.svg', colors: ['#E03C31', '#FFFFFF'] },
  { name: 'Olympique Lyonnais', logo: 'https://upload.wikimedia.org/wikipedia/en/c/c6/Olympique_Lyonnais.svg', colors: ['#DA291C', '#004D98'] },
  // Rest of World
  { name: 'Ajax', logo: 'https://upload.wikimedia.org/wikipedia/en/7/79/Ajax_Amsterdam.svg', colors: ['#D2122E', '#FFFFFF'] },
  { name: 'Benfica', logo: 'https://upload.wikimedia.org/wikipedia/en/a/a2/SL_Benfica_logo.svg', colors: ['#E0202C', '#FFFFFF'] },
  { name: 'FC Porto', logo: 'https://upload.wikimedia.org/wikipedia/en/5/53/FC_Porto.svg', colors: ['#00428C', '#FFFFFF'] },
  { name: 'Sporting CP', logo: 'https://upload.wikimedia.org/wikipedia/en/5/5c/Sporting_Clube_de_Portugal.svg', colors: ['#008000', '#FFFFFF'] },
  { name: 'Celtic', logo: 'https://upload.wikimedia.org/wikipedia/en/3/35/Celtic_FC.svg', colors: ['#00884A', '#FFFFFF'] },
  { name: 'Rangers', logo: 'https://upload.wikimedia.org/wikipedia/en/4/43/Rangers_FC.svg', colors: ['#00529F', '#ED1A3B'] },
  { name: 'Galatasaray', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/Galatasaray_S.K._logo.svg', colors: ['#FDB913', '#B00000'] },
  { name: 'Fenerbahçe', logo: 'https://upload.wikimedia.org/wikipedia/en/8/8b/Fenerbah%C3%A7e_SK.svg', colors: ['#003366', '#FFCC00'] },
  { name: 'River Plate', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/53/Club_Atl%C3%A9tico_River_Plate_crest.svg', colors: ['#E21A23', '#FFFFFF'] },
  { name: 'Boca Juniors', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/c9/Boca_Juniors_logo18.svg', colors: ['#003A93', '#F8C200'] },
  { name: 'Flamengo', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Flamengo-RJ_%28BRA%29.svg', colors: ['#D2122E', '#000000'] },
  { name: 'Palmeiras', logo: 'https://upload.wikimedia.org/wikipedia/commons/1/10/Palmeiras_logo.svg', colors: ['#006437', '#FFFFFF'] },
  { name: 'Al Nassr', logo: 'https://upload.wikimedia.org/wikipedia/en/d/d7/Al-Nassr_FC.svg', colors: ['#FFF200', '#003A94'] },
  { name: 'Al Hilal', logo: 'https://upload.wikimedia.org/wikipedia/en/e/e1/Al-Hilal_FC_logo.svg', colors: ['#0033A0', '#FFFFFF'] },
  { name: 'Inter Miami CF', logo: 'https://upload.wikimedia.org/wikipedia/en/7/7a/Inter_Miami_CF.svg', colors: ['#F7B5CD', '#231F20'] },
  { name: 'LA Galaxy', logo: 'https://upload.wikimedia.org/wikipedia/en/0/05/LA_Galaxy_logo.svg', colors: ['#00245D', '#FFD200'] },
  { name: 'LAFC', logo: 'https://upload.wikimedia.org/wikipedia/en/e/e7/Los_Angeles_FC.svg', colors: ['#000000', '#C39E6D'] },
  { name: 'PSV Eindhoven', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/05/PSV_Eindhoven_logo.svg', colors: ['#E6002B', '#FFFFFF'] },
  { name: 'Feyenoord', logo: 'https://upload.wikimedia.org/wikipedia/en/e/e3/Feyenoord_logo.svg', colors: ['#D2122E', '#000000'] },
  { name: 'Club América', logo: 'https://upload.wikimedia.org/wikipedia/en/2/26/Club_Am%C3%A9rica_logo.svg', colors: ['#FDB913', '#002856'] },
  { name: 'Guadalajara (Chivas)', logo: 'https://upload.wikimedia.org/wikipedia/en/1/11/Guadalajara_logo.svg', colors: ['#CE0E2D', '#002855'] },
  { name: 'Everton', logo: 'https://upload.wikimedia.org/wikipedia/en/7/7c/Everton_FC_logo.svg', colors: ['#003399', '#FFFFFF'] },
  { name: 'West Ham United', logo: 'https://upload.wikimedia.org/wikipedia/en/c/c2/West_Ham_United_FC_logo.svg', colors: ['#7A263A', '#1BB1E7'] },
];

export const wallpaperStyles: WallpaperStyle[] = [
  { 
    name: 'Neon Abstract', 
    description: 'Vibrant, glowing lines and abstract shapes.',
    promptHint: 'neon abstract style, glowing energy lines, dynamic shapes, dark background, electric feel, cyberpunk aesthetic',
    thumbnail: 'https://picsum.photos/seed/neon/400'
  },
  { 
    name: 'Minimalist Logo', 
    description: 'Clean and simple, focusing on the club logo.',
    promptHint: 'ultra minimalist design, clean background, club logo as the central focus, subtle textures, single color background',
    thumbnail: 'https://picsum.photos/seed/minimalist/400'
  },
  { 
    name: 'Heroic Player', 
    description: 'A legendary player silhouette in a heroic pose.',
    promptHint: 'epic digital painting, a faceless player silhouette in a heroic pose, dramatic lighting, stadium background, cinematic, emotional',
    thumbnail: 'https://picsum.photos/seed/heroic/400'
  },
  { 
    name: 'Glitch Art', 
    description: 'Modern, distorted, digital glitch effects.',
    promptHint: 'glitch art style, distorted digital effects, pixel sorting, chromatic aberration, futuristic and edgy, datamosh',
    thumbnail: 'https://picsum.photos/seed/glitch/400'
  },
  { 
    name: 'Futuristic City',
    description: 'The club\'s essence in a sci-fi cityscape.',
    promptHint: 'futuristic cityscape, cyberpunk aesthetic, holographic club crest on buildings, towering skyscrapers, flying vehicles',
    thumbnail: 'https://picsum.photos/seed/city/400'
  },
  {
    name: 'Vintage Poster',
    description: 'Retro style of classic football posters.',
    promptHint: 'vintage football poster, retro design, distressed paper texture, classic typography from the 1960s, muted colors',
    thumbnail: 'https://picsum.photos/seed/vintage/400'
  },
  {
    name: 'Watercolor Splash',
    description: 'Artistic and expressive paint splashes.',
    promptHint: 'expressive watercolor painting, vibrant color splashes and splatters, fluid art, paper texture background, artistic',
    thumbnail: 'https://picsum.photos/seed/watercolor/400'
  },
  {
    name: 'Cosmic Nebula',
    description: 'The club crest amidst stars and galaxies.',
    promptHint: 'stunning cosmic nebula, club crest made of stars, deep space, galaxies, planets, ethereal lighting, awe-inspiring',
    thumbnail: 'https://picsum.photos/seed/cosmic/400'
  },
  {
    name: 'Blueprint Schematic',
    description: 'Technical drawing of the club crest or stadium.',
    promptHint: 'technical blueprint schematic, white lines on a blue background, grid lines, annotations, architectural drawing style',
    thumbnail: 'https://picsum.photos/seed/blueprint/400'
  },
  {
    name: 'Graffiti Wall',
    description: 'Urban street art with spray paint textures.',
    promptHint: 'urban graffiti street art, club name in bold graffiti letters, spray paint drips and textures, brick wall background',
    thumbnail: 'https://picsum.photos/seed/graffiti/400'
  },
  {
    name: 'Liquid Metal',
    description: 'Flowing, reflective chrome and abstract swirls.',
    promptHint: 'abstract liquid metal, flowing chrome, iridescent reflections, futuristic and sleek, 3D render, polished',
    thumbnail: 'https://picsum.photos/seed/liquidmetal/400'
  },
  {
    name: 'Low Poly',
    description: 'Modern geometric art with faceted polygons.',
    promptHint: 'low poly abstract background, geometric facets, vibrant gradient colors, modern and stylish, digital art',
    thumbnail: 'https://picsum.photos/seed/lowpoly/400'
  },
  {
    name: 'Steampunk',
    description: 'Victorian aesthetic with gears and cogs.',
    promptHint: 'steampunk design, intricate gears and cogs, brass and copper textures, victorian machinery, detailed and ornate',
    thumbnail: 'https://picsum.photos/seed/steampunk/400'
  },
  {
    name: 'Comic Book Art',
    description: 'Classic pop-art with bold lines and dots.',
    promptHint: 'classic comic book art style, bold black outlines, halftone dots (Ben-Day dots), dynamic action lines, pop art',
    thumbnail: 'https://picsum.photos/seed/comic/400'
  },
  {
    name: 'Art Deco',
    description: 'Elegant and luxurious 1920s geometric style.',
    promptHint: 'elegant Art Deco style, strong geometric patterns, gold and black color palette, luxurious and glamorous, 1920s aesthetic',
    thumbnail: 'https://picsum.photos/seed/artdeco/400'
  },
  {
    name: 'Holographic',
    description: 'Shimmering, iridescent, and futuristic.',
    promptHint: 'shimmering holographic material, iridescent colors, light refraction, futuristic and sleek, UI elements',
    thumbnail: 'https://picsum.photos/seed/holographic/400'
  },
  {
    name: 'Carbon Fiber',
    description: 'Sleek, modern, and high-tech weave.',
    promptHint: 'dark carbon fiber weave, subtle geometric pattern, high-tech and modern look, metallic club logo inlay',
    thumbnail: 'https://picsum.photos/seed/carbon/400'
  },
  {
    name: 'Ink Wash Painting',
    description: 'Minimalist Japanese Sumi-e style.',
    promptHint: 'Japanese ink wash painting (Sumi-e), minimalist black ink on white paper, expressive brushstrokes, zen aesthetic',
    thumbnail: 'https://picsum.photos/seed/inkwash/400'
  },
  {
    name: 'Tribal Pattern',
    description: 'Bold, intricate patterns inspired by culture.',
    promptHint: 'intricate tribal patterns, bold linework, symmetrical design, cultural motifs, monochrome, powerful and symbolic',
    thumbnail: 'https://picsum.photos/seed/tribal/400'
  },
  {
    name: 'Fractal Art',
    description: 'Infinitely complex patterns and psychedelic visuals.',
    promptHint: 'mesmerizing fractal art, intricate and infinitely complex patterns, psychedelic colors, mathematical beauty, abstract',
    thumbnail: 'https://picsum.photos/seed/fractal/400'
  }
];