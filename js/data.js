const SITE = {
  name: 'India Visual Arts',
  tagline: 'Discover Emerging Indian Visual Artists',
  description: 'A platform for Indian students and emerging artists to showcase and sell visual artwork.',
  url: 'https://indiavisualarts.com',
  email: 'hello@indiavisualarts.com',
  social: {
    instagram: 'https://instagram.com/indiavisualarts',
    twitter: 'https://twitter.com/indiavisualarts',
    facebook: 'https://facebook.com/indiavisualarts',
  }
};

const CATEGORIES = [
  { id: 'painting', name: 'Painting', icon: '🎨', description: 'Oil, acrylic, watercolor, and mixed media paintings by emerging Indian artists.' },
  { id: 'digital-art', name: 'Digital Art', icon: '💻', description: 'Digital paintings, concept art, and 3D artwork created using modern tools.' },
  { id: 'illustration', name: 'Illustration', icon: '✏️', description: 'Book illustrations, character design, and narrative visual storytelling.' },
  { id: 'photography', name: 'Photography', icon: '📷', description: 'Fine art, documentary, and contemporary photography from across India.' },
  { id: 'sculpture', name: 'Sculpture', icon: '🗿', description: 'Traditional and contemporary sculpture in metal, wood, clay, and mixed media.' },
  { id: 'film-animation', name: 'Film & Animation', icon: '🎬', description: 'Short films, experimental animation, and motion graphics by student filmmakers.' },
  { id: 'graphic-design', name: 'Graphic Design', icon: '🖌️', description: 'Brand identity, typography, poster design, and visual communication.' },
  { id: 'traditional-indian-art', name: 'Traditional Indian Art', icon: '🪔', description: 'Pichwai, Madhubani, Warli, Miniature, and other traditional Indian art forms.' },
  { id: 'ai-art', name: 'AI Art', icon: '🤖', description: 'AI-generated and AI-assisted artwork exploring new creative frontiers.' },
  { id: 'student-projects', name: 'Student Projects', icon: '📚', description: 'Academic and personal projects from art students across Indian institutions.' },
];

const ARTISTS = [
  {
    id: 'priya-sharma',
    name: 'Priya Sharma',
    avatar: 'https://i.pravatar.cc/300?u=priya-sharma',
    banner: 'https://picsum.photos/seed/priya-sharma/1200/400',
    city: 'Mumbai, Maharashtra',
    category: 'digital-art',
    categoryName: 'Digital Art',
    instagram: 'https://instagram.com/priyaart',
    portfolio: 'https://priyasharma.design',
    bio: 'Self-taught digital illustrator from Mumbai, creating vibrant cyberpunk and futuristic artwork inspired by Indian mythology and urban life. My work explores the intersection of tradition and technology, bringing ancient stories to life through a modern lens.',
    about: 'Priya started her artistic journey at 16, sharing her work on Instagram. Within two years, she had built a following of over 50,000 and was commissioned by major Indian brands. She specializes in character design and world-building, often blending traditional Indian motifs with sci-fi aesthetics. She is currently pursuing a degree in Visual Arts at J.J. School of Arts.',
    featured: true,
    artistOfWeek: true,
    whatsapp: '919820010100',
    email: 'priya@example.com'
  },
  {
    id: 'arjun-mehta',
    name: 'Arjun Mehta',
    avatar: 'https://i.pravatar.cc/300?u=arjun-mehta',
    banner: 'https://picsum.photos/seed/arjun-mehta/1200/400',
    city: 'Delhi, NCR',
    category: 'photography',
    categoryName: 'Photography',
    instagram: 'https://instagram.com/arjunmehtaphoto',
    portfolio: 'https://arjunmehta.captures',
    bio: 'Documentary photographer capturing the raw soul of Indian cities. From the chaos of Old Delhi to the serenity of the Himalayas, I tell stories through light and shadow.',
    about: 'Arjun studied photojournalism at the Asian College of Journalism and has worked as a freelance photographer for The Hindu and Outlook Magazine. His series "The Forgotten City" won the National Geographic Young Photographer Award in 2024. He is passionate about documenting vanishing traditions and India\'s urban transformation.',
    featured: true,
    artistOfWeek: false,
    whatsapp: '919810020200',
    email: 'arjun@example.com'
  },
  {
    id: 'kavita-patel',
    name: 'Kavita Patel',
    avatar: 'https://i.pravatar.cc/300?u=kavita-patel',
    banner: 'https://picsum.photos/seed/kavita-patel/1200/400',
    city: 'Jaipur, Rajasthan',
    category: 'traditional-indian-art',
    categoryName: 'Traditional Indian Art',
    instagram: 'https://instagram.com/kavitapatelart',
    portfolio: null,
    bio: 'Carrying forward the legacy of Rajasthani miniature painting with a contemporary touch. Every brushstroke tells a story from the heart of Jaipur.',
    about: 'Kavita learned Pichwai and miniature painting from her grandmother, a renowned artist in Jaipur\'s Blue Pottery tradition. She has exhibited at the Jaipur Literature Festival and has her work in private collections across Europe and Asia. She conducts workshops to teach traditional art forms to young students.',
    featured: true,
    artistOfWeek: true,
    whatsapp: '919415030300',
    email: 'kavita@example.com'
  },
  {
    id: 'rahul-verma',
    name: 'Rahul Verma',
    avatar: 'https://i.pravatar.cc/300?u=rahul-verma',
    banner: 'https://picsum.photos/seed/rahul-verma/1200/400',
    city: 'Bengaluru, Karnataka',
    category: 'film-animation',
    categoryName: 'Film & Animation',
    instagram: 'https://instagram.com/rahulverma_anim',
    portfolio: 'https://rahulverma.anim',
    bio: 'Animation student at NID Bangalore creating experimental short films that explore climate change, urban isolation, and Indian folklore.',
    about: 'Rahul is in his final year at the National Institute of Design, specializing in 2D and stop-motion animation. His short film "The Last Tree" was selected for the Bangalore International Film Festival. He combines traditional Indian art styles with modern animation techniques.',
    featured: true,
    artistOfWeek: false,
    whatsapp: '919810040400',
    email: 'rahul@example.com'
  },
  {
    id: 'ananya-gupta',
    name: 'Ananya Gupta',
    avatar: 'https://i.pravatar.cc/300?u=ananya-gupta',
    banner: 'https://picsum.photos/seed/ananya-gupta/1200/400',
    city: 'Kolkata, West Bengal',
    category: 'painting',
    categoryName: 'Painting',
    instagram: 'https://instagram.com/ananyagupta_art',
    portfolio: 'https://ananyagupta.art',
    bio: 'Contemporary painter drawing inspiration from the streets of Kolkata — its people, its chaos, and its quiet corners.',
    about: 'Ananya graduated from Government College of Art & Craft, Kolkata. Her work is deeply influenced by the Bengal School of Art and the city\'s colonial architecture. She has held two solo exhibitions and participated in group shows across India. Her paintings are known for their emotional depth and bold use of color.',
    featured: true,
    artistOfWeek: false,
    whatsapp: '919831050500',
    email: 'ananya@example.com'
  },
  {
    id: 'vikram-singh',
    name: 'Vikram Singh',
    avatar: 'https://i.pravatar.cc/300?u=vikram-singh',
    banner: 'https://picsum.photos/seed/vikram-singh/1200/400',
    city: 'Udaipur, Rajasthan',
    category: 'sculpture',
    categoryName: 'Sculpture',
    instagram: 'https://instagram.com/vikramsinghsculpts',
    portfolio: null,
    bio: 'Working with recycled metal and traditional Rajasthani craft techniques to create sculptures that speak of sustainability and heritage.',
    about: 'Vikram apprenticed with master iron craftsmen in Udaipur before starting his own studio. He uses discarded industrial metal, transforming it into intricate sculptures that depict wildlife, dancers, and mythological figures. His work has been featured at the India Art Fair and in several eco-art exhibitions.',
    featured: false,
    artistOfWeek: false,
    whatsapp: '919415060600',
    email: 'vikram@example.com'
  },
  {
    id: 'neha-kapoor',
    name: 'Neha Kapoor',
    avatar: 'https://i.pravatar.cc/300?u=neha-kapoor',
    banner: 'https://picsum.photos/seed/neha-kapoor/1200/400',
    city: 'Pune, Maharashtra',
    category: 'graphic-design',
    categoryName: 'Graphic Design',
    instagram: 'https://instagram.com/nehakapoor.design',
    portfolio: 'https://nehakapoor.design',
    bio: 'Visual communication designer specializing in brand identity, typography, and design systems with an Indian aesthetic.',
    about: 'Neha studied at Symbiosis Institute of Design and has worked with startups and NGOs to build their visual identities. She is passionate about using design for social impact and has created campaigns for education and environmental awareness. Her style blends modern minimalism with traditional Indian patterns.',
    featured: false,
    artistOfWeek: false,
    whatsapp: '919880070700',
    email: 'neha@example.com'
  },
  {
    id: 'aditya-joshi',
    name: 'Aditya Joshi',
    avatar: 'https://i.pravatar.cc/300?u=aditya-joshi',
    banner: 'https://picsum.photos/seed/aditya-joshi/1200/400',
    city: 'Hyderabad, Telangana',
    category: 'ai-art',
    categoryName: 'AI Art',
    instagram: 'https://instagram.com/adityajoshi_ai',
    portfolio: 'https://adityajoshi.ai',
    bio: 'Exploring the intersection of Indian mythology and artificial intelligence through generative art and neural networks.',
    about: 'Aditya is a computer science student who combines his technical background with a deep interest in Indian art history. He uses GANs, stable diffusion, and custom neural networks to create artwork that reimagines Indian deities, architecture, and patterns in entirely new ways. His work raises questions about creativity, technology, and cultural preservation.',
    featured: false,
    artistOfWeek: true,
    whatsapp: '919840080800',
    email: 'aditya@example.com'
  },
  {
    id: 'meera-nair',
    name: 'Meera Nair',
    avatar: 'https://i.pravatar.cc/300?u=meera-nair',
    banner: 'https://picsum.photos/seed/meera-nair/1200/400',
    city: 'Chennai, Tamil Nadu',
    category: 'illustration',
    categoryName: 'Illustration',
    instagram: 'https://instagram.com/meeranair_art',
    portfolio: 'https://meeranair.art',
    bio: 'Children\'s book illustrator and visual storyteller, bringing magical tales to life through watercolor and digital illustration.',
    about: 'Meera studied at the Government College of Fine Arts, Chennai. She has illustrated over 12 children\'s books published by Penguin India and Tulika Books. Her warm, whimsical style draws from South Indian temple art and folk traditions. She also runs weekend illustration workshops for young artists.',
    featured: false,
    artistOfWeek: false,
    whatsapp: '919840090900',
    email: 'meera@example.com'
  },
  {
    id: 'rohan-desai',
    name: 'Rohan Desai',
    avatar: 'https://i.pravatar.cc/300?u=rohan-desai',
    banner: 'https://picsum.photos/seed/rohan-desai/1200/400',
    city: 'Goa',
    category: 'photography',
    categoryName: 'Photography',
    instagram: 'https://instagram.com/rohandoesphoto',
    portfolio: 'https://rohandaesai.photo',
    bio: 'Surf and lifestyle photographer capturing Goa\'s vibrant beach culture, sun-kissed coastlines, and the rhythm of coastal life.',
    about: 'Rohan traded his corporate job for a camera and a beach shack in Goa. He now shoots for international surf brands and travel magazines. His photography captures the raw beauty of Goa — its beaches, its people, and its unique blend of Indian and Portuguese culture.',
    featured: false,
    artistOfWeek: false,
    whatsapp: '919830010100',
    email: 'rohan@example.com'
  },
  {
    id: 'deepa-krishnan',
    name: 'Deepa Krishnan',
    avatar: 'https://i.pravatar.cc/300?u=deepa-krishnan',
    banner: 'https://picsum.photos/seed/deepa-krishnan/1200/400',
    city: 'Kochi, Kerala',
    category: 'painting',
    categoryName: 'Painting',
    instagram: 'https://instagram.com/deepakrishnan_art',
    portfolio: 'https://deepakrishnan.com',
    bio: 'Abstract expressionist whose work channels the lush landscapes, backwaters, and monsoon moods of Kerala.',
    about: 'Deepa holds a BFA from the College of Fine Arts, Thiruvananthapuram. Her large-format abstract paintings are inspired by the textures and colors of Kerala\'s landscape — the emerald rice paddies, the silver backwaters, and the vibrant festivals. She has exhibited at the Kochi-Muziris Biennale.',
    featured: false,
    artistOfWeek: false,
    whatsapp: '919840020200',
    email: 'deepa@example.com'
  },
  {
    id: 'suresh-reddy',
    name: 'Suresh Reddy',
    avatar: 'https://i.pravatar.cc/300?u=suresh-reddy',
    banner: 'https://picsum.photos/seed/suresh-reddy/1200/400',
    city: 'Visakhapatnam, Andhra Pradesh',
    category: 'student-projects',
    categoryName: 'Student Projects',
    instagram: 'https://instagram.com/sureshreddy_art',
    portfolio: null,
    bio: 'Final year fine arts student exploring mixed media, found object art, and the stories of coastal Andhra Pradesh.',
    about: 'Suresh is in his final year at Andhra University\'s College of Fine Arts. His work focuses on the lives of fishing communities, coastal erosion, and urban development in Vizag. He works with mixed media — combining found objects, traditional materials, and digital tools to create layered narratives.',
    featured: false,
    artistOfWeek: false,
    whatsapp: '919890030300',
    email: 'suresh@example.com'
  },
  {
    id: 'aisha-khan',
    name: 'Aisha Khan',
    avatar: 'https://i.pravatar.cc/300?u=aisha-khan',
    banner: 'https://picsum.photos/seed/aisha-khan/1200/400',
    city: 'Lucknow, Uttar Pradesh',
    category: 'traditional-indian-art',
    categoryName: 'Traditional Indian Art',
    instagram: 'https://instagram.com/aishakhan_textiles',
    portfolio: 'https://aishakhan.textiles',
    bio: 'Master of Chikankari embroidery and textile art, preserving and reimagining Lucknow\'s legendary craft heritage.',
    about: 'Aisha comes from a family of Chikankari artisans in Lucknow. She learned the craft from her mother and has since innovated by introducing contemporary designs and color palettes while preserving traditional techniques. Her textile art has been featured in Vogue India and she has collaborated with several fashion designers.',
    featured: false,
    artistOfWeek: false,
    whatsapp: '919415040400',
    email: 'aisha@example.com'
  },
  {
    id: 'zara-ahmed',
    name: 'Zara Ahmed',
    avatar: 'https://i.pravatar.cc/300?u=zara-ahmed',
    banner: 'https://picsum.photos/seed/zara-ahmed/1200/400',
    city: 'Bengaluru, Karnataka',
    category: 'digital-art',
    categoryName: 'Digital Art',
    instagram: 'https://instagram.com/zaraahmed_digital',
    portfolio: 'https://zaraahmed.art',
    bio: 'Concept artist for indie video games, blending Indian aesthetics with fantasy and sci-fi worlds.',
    about: 'Zara is a concept artist currently working with an indie game studio in Bangalore. She creates character designs, environment art, and visual development for games. Her unique style fuses Indian architectural motifs and fashion with fantasy and sci-fi elements. She also mentors young women interested in game art careers.',
    featured: true,
    artistOfWeek: false,
    whatsapp: '919810050500',
    email: 'zara@example.com'
  }
];

const ARTWORKS = [
  {
    id: 'neon-dreams',
    title: 'Neon Dreams',
    artistId: 'priya-sharma',
    image: 'https://picsum.photos/seed/neon-dreams/800/600',
    medium: 'Digital Illustration',
    dimensions: '4000 x 5000 px',
    price: 15000,
    description: 'A futuristic vision of Mumbai\'s skyline reimagined through neon lights and cyberpunk aesthetics. The piece combines traditional Indian architectural elements with a dystopian yet beautiful vision of the future. The glowing palette represents the energy and ambition of the city that never sleeps.',
    featured: true,
    category: 'digital-art'
  },
  {
    id: 'mumbai-nights',
    title: 'Mumbai Nights',
    artistId: 'priya-sharma',
    image: 'https://picsum.photos/seed/mumbai-nights/800/600',
    medium: 'Digital Illustration',
    dimensions: '3500 x 4500 px',
    price: 12000,
    description: 'The vibrant nightlife of Mumbai captured in digital form. From the glittering skyline to the bustling street markets, this piece captures the city\'s electric energy after dark.',
    featured: false,
    category: 'digital-art'
  },
  {
    id: 'digital-goddess',
    title: 'Digital Goddess',
    artistId: 'priya-sharma',
    image: 'https://picsum.photos/seed/digital-goddess/800/600',
    medium: 'Digital Painting',
    dimensions: '3000 x 4000 px',
    price: 20000,
    description: 'A reimagining of the goddess Durga as a digital-age warrior, blending traditional iconography with cybernetic elements and neon colors.',
    featured: false,
    category: 'digital-art'
  },
  {
    id: 'old-delhi-morning',
    title: 'Old Delhi Morning',
    artistId: 'arjun-mehta',
    image: 'https://picsum.photos/seed/old-delhi-morning/800/600',
    medium: 'Digital Photography',
    dimensions: '6000 x 4000 px',
    price: 8000,
    description: 'The first light of dawn breaks over the rooftops of Chandni Chowk, revealing the timeless beauty of Old Delhi\'s architecture and the beginning of another day in the Walled City.',
    featured: true,
    category: 'photography'
  },
  {
    id: 'chandni-chowk',
    title: 'Chandni Chowk',
    artistId: 'arjun-mehta',
    image: 'https://picsum.photos/seed/chandni-chowk/800/600',
    medium: 'Digital Photography',
    dimensions: '6000 x 4000 px',
    price: 6000,
    description: 'The chaos and charm of Delhi\'s most famous market, where centuries-old shops sell everything from spices to silver, and rickshaws weave through crowds of shoppers.',
    featured: false,
    category: 'photography'
  },
  {
    id: 'forgotten-ghats',
    title: 'The Forgotten Ghats',
    artistId: 'arjun-mehta',
    image: 'https://picsum.photos/seed/forgotten-ghats/800/600',
    medium: 'Digital Photography',
    dimensions: '6000 x 4000 px',
    price: 10000,
    description: 'An exploration of Varanasi\'s lesser-known ghats, where time seems to stand still and the Ganges tells stories of centuries past.',
    featured: false,
    category: 'photography'
  },
  {
    id: 'pichwai-heritage',
    title: 'Pichwai Heritage',
    artistId: 'kavita-patel',
    image: 'https://picsum.photos/seed/pichwai-heritage/800/600',
    medium: 'Traditional Pichwai on Cloth',
    dimensions: '36 x 48 inches',
    price: 45000,
    description: 'A traditional Pichwai painting depicting Lord Krishna in Vrindavan, surrounded by lotus flowers and cows. This piece uses natural pigments and gold leaf on handwoven cloth.',
    featured: true,
    category: 'traditional-indian-art'
  },
  {
    id: 'blue-city',
    title: 'Blue City',
    artistId: 'kavita-patel',
    image: 'https://picsum.photos/seed/blue-city/800/600',
    medium: 'Miniature Painting on Paper',
    dimensions: '12 x 18 inches',
    price: 25000,
    description: 'A contemporary miniature painting inspired by the blue houses of Jodhpur, rendered in traditional Rajasthani miniature style with modern composition.',
    featured: false,
    category: 'traditional-indian-art'
  },
  {
    id: 'meenakari-dreams',
    title: 'Meenakari Dreams',
    artistId: 'kavita-patel',
    image: 'https://picsum.photos/seed/meenakari-dreams/800/600',
    medium: 'Mixed Media with Gold Leaf',
    dimensions: '24 x 24 inches',
    price: 35000,
    description: 'Inspired by the intricate Meenakari jewelry of Rajasthan, this piece brings the precision and vibrant colors of enamel work to canvas.',
    featured: false,
    category: 'traditional-indian-art'
  },
  {
    id: 'the-last-tree',
    title: 'The Last Tree',
    artistId: 'rahul-verma',
    image: 'https://picsum.photos/seed/the-last-tree/800/600',
    medium: '2D Digital Animation',
    dimensions: '1920 x 1080 px',
    price: 5000,
    description: 'A still from Rahul\'s award-winning short film "The Last Tree", depicting a lone tree standing amidst a sprawling metropolis — a poignant commentary on climate change and urbanization.',
    featured: true,
    category: 'film-animation'
  },
  {
    id: 'urban-jungle',
    title: 'Urban Jungle',
    artistId: 'rahul-verma',
    image: 'https://picsum.photos/seed/urban-jungle/800/600',
    medium: 'Concept Art (Digital)',
    dimensions: '3000 x 2000 px',
    price: 4000,
    description: 'Concept art from an animated short in development, imagining a future where nature reclaims the concrete jungle of Bangalore.',
    featured: false,
    category: 'film-animation'
  },
  {
    id: 'metamorphosis',
    title: 'Metamorphosis',
    artistId: 'rahul-verma',
    image: 'https://picsum.photos/seed/metamorphosis/800/600',
    medium: 'Stop Motion / Digital',
    dimensions: 'Variable',
    price: 7000,
    description: 'A frame from a stop-motion animation exploring themes of transformation and identity, inspired by Kafka and Indian philosophical concepts of rebirth.',
    featured: false,
    category: 'film-animation'
  },
  {
    id: 'durgas-return',
    title: "Durga's Return",
    artistId: 'ananya-gupta',
    image: 'https://picsum.photos/seed/durgas-return/800/600',
    medium: 'Oil on Canvas',
    dimensions: '48 x 60 inches',
    price: 85000,
    description: 'A powerful oil painting capturing the grandeur of Durga Puja in Kolkata — the moment the goddess returns to her celestial home, rendered in bold impasto strokes.',
    featured: true,
    category: 'painting'
  },
  {
    id: 'rainy-afternoon',
    title: 'Rainy Afternoon',
    artistId: 'ananya-gupta',
    image: 'https://picsum.photos/seed/rainy-afternoon/800/600',
    medium: 'Watercolor on Paper',
    dimensions: '18 x 24 inches',
    price: 25000,
    description: 'A quiet street in north Kolkata during the monsoon — rickshaws parked, chai vendors sheltering under awnings, and the city pausing to breathe.',
    featured: false,
    category: 'painting'
  },
  {
    id: 'yellow-taxi',
    title: 'The Yellow Taxi',
    artistId: 'ananya-gupta',
    image: 'https://picsum.photos/seed/yellow-taxi/800/600',
    medium: 'Acrylic on Canvas',
    dimensions: '30 x 40 inches',
    price: 40000,
    description: 'The iconic yellow Ambassador taxi of Kolkata becomes a symbol of the city\'s character — worn, resilient, and endlessly charming.',
    featured: false,
    category: 'painting'
  },
  {
    id: 'rising-phoenix',
    title: 'Rising Phoenix',
    artistId: 'vikram-singh',
    image: 'https://picsum.photos/seed/rising-phoenix/800/600',
    medium: 'Recycled Metal Sculpture',
    dimensions: '6 x 4 x 3 feet',
    price: 120000,
    description: 'A magnificent phoenix rising from flames, crafted entirely from recycled industrial metal parts — gears, pipes, and scrap metal transformed into a symbol of rebirth.',
    featured: false,
    category: 'sculpture'
  },
  {
    id: 'the-dancer',
    title: 'The Dancer',
    artistId: 'vikram-singh',
    image: 'https://picsum.photos/seed/the-dancer/800/600',
    medium: 'Welded Iron',
    dimensions: '5 x 2.5 x 2.5 feet',
    price: 85000,
    description: 'A Kathak dancer frozen in motion, her flowing skirt created from layered metal sheets and her expressive hands forged from wrought iron.',
    featured: false,
    category: 'sculpture'
  },
  {
    id: 'eternal-love',
    title: 'Eternal Love',
    artistId: 'vikram-singh',
    image: 'https://picsum.photos/seed/eternal-love/800/600',
    medium: 'Bronze and Recycled Copper',
    dimensions: '3 x 2 x 2 feet',
    price: 65000,
    description: 'An abstract interpretation of eternal love, inspired by the temples of Khajuraho, blending traditional bronze casting with recycled copper elements.',
    featured: false,
    category: 'sculpture'
  },
  {
    id: 'typographic-india',
    title: 'Typographic India',
    artistId: 'neha-kapoor',
    image: 'https://picsum.photos/seed/typographic-india/800/600',
    medium: 'Digital Design',
    dimensions: '5000 x 5000 px',
    price: 15000,
    description: 'A typographic poster series celebrating India\'s linguistic diversity, featuring Devanagari, Tamil, Bengali, and Urdu scripts arranged in a modern grid composition.',
    featured: false,
    category: 'graphic-design'
  },
  {
    id: 'fusion',
    title: 'Fusion',
    artistId: 'neha-kapoor',
    image: 'https://picsum.photos/seed/fusion/800/600',
    medium: 'Brand Identity Design',
    dimensions: 'Digital',
    price: 25000,
    description: 'A complete brand identity for a fusion restaurant that blends Indian and Korean cuisine — including logo, menu design, packaging, and social media templates.',
    featured: false,
    category: 'graphic-design'
  },
  {
    id: 'minimal-bharat',
    title: 'Minimal Bharat',
    artistId: 'neha-kapoor',
    image: 'https://picsum.photos/seed/minimal-bharat/800/600',
    medium: 'Poster Design',
    dimensions: '24 x 36 inches',
    price: 8000,
    description: 'A minimalist poster reimagining the map of India using only geometric shapes and a restrained color palette inspired by the Indian flag.',
    featured: false,
    category: 'graphic-design'
  },
  {
    id: 'machine-gods',
    title: 'Machine Gods',
    artistId: 'aditya-joshi',
    image: 'https://picsum.photos/seed/machine-gods/800/600',
    medium: 'AI-Generated Art (GAN)',
    dimensions: '4000 x 4000 px',
    price: 10000,
    description: 'A generative artwork that imagines Indian deities as biomechanical entities, created using a custom-trained GAN model on a dataset of temple sculptures and sci-fi concept art.',
    featured: true,
    category: 'ai-art'
  },
  {
    id: 'digital-rangoli',
    title: 'Digital Rangoli',
    artistId: 'aditya-joshi',
    image: 'https://picsum.photos/seed/digital-rangoli/800/600',
    medium: 'Generative Art (Python/Processing)',
    dimensions: '3000 x 3000 px',
    price: 7000,
    description: 'Traditional rangoli patterns recreated through algorithmic generation — each piece is unique, created by code that simulates the hand movements of a rangoli artist.',
    featured: false,
    category: 'ai-art'
  },
  {
    id: 'neural-ganesha',
    title: 'Neural Ganesha',
    artistId: 'aditya-joshi',
    image: 'https://picsum.photos/seed/neural-ganesha/800/600',
    medium: 'AI Digital Print',
    dimensions: '24 x 24 inches',
    price: 12000,
    description: 'Lord Ganesha reimagined through neural networks — combining elements from hundreds of artistic traditions to create something entirely new.',
    featured: false,
    category: 'ai-art'
  },
  {
    id: 'the-paper-boat',
    title: 'The Paper Boat',
    artistId: 'meera-nair',
    image: 'https://picsum.photos/seed/the-paper-boat/800/600',
    medium: 'Watercolor and Ink',
    dimensions: '12 x 16 inches',
    price: 12000,
    description: 'A whimsical illustration from a children\'s book about a paper boat that sails across the world, visiting magical lands and making friends along the way.',
    featured: false,
    category: 'illustration'
  },
  {
    id: 'monsoon-magic',
    title: 'Monsoon Magic',
    artistId: 'meera-nair',
    image: 'https://picsum.photos/seed/monsoon-magic/800/600',
    medium: 'Digital Illustration',
    dimensions: '2500 x 3500 px',
    price: 9000,
    description: 'Children playing in the rain, splashing in puddles, and sailing paper boats — a nostalgic celebration of the Indian monsoon season.',
    featured: false,
    category: 'illustration'
  },
  {
    id: 'temple-tales',
    title: 'Temple Tales',
    artistId: 'meera-nair',
    image: 'https://picsum.photos/seed/temple-tales/800/600',
    medium: 'Mixed Media (Watercolor + Digital)',
    dimensions: '18 x 24 inches',
    price: 15000,
    description: 'An illustrated map of Tamil Nadu\'s most famous temples, each rendered in a playful style that makes ancient architecture accessible and fun for young readers.',
    featured: false,
    category: 'illustration'
  },
  {
    id: 'sunset-point',
    title: 'Sunset Point',
    artistId: 'rohan-desai',
    image: 'https://picsum.photos/seed/sunset-point/800/600',
    medium: 'Digital Photography',
    dimensions: '6000 x 4000 px',
    price: 7000,
    description: 'The sun sets over Anjuna Beach, painting the sky in shades of orange and purple while a lone fisherman casts his net against the golden horizon.',
    featured: false,
    category: 'photography'
  },
  {
    id: 'the-fisherman',
    title: 'The Fisherman',
    artistId: 'rohan-desai',
    image: 'https://picsum.photos/seed/the-fisherman/800/600',
    medium: 'Digital Photography',
    dimensions: '6000 x 4000 px',
    price: 6000,
    description: 'A portrait of a traditional Goan fisherman preparing his boat at dawn — a tribute to the generations who have lived by the sea.',
    featured: false,
    category: 'photography'
  },
  {
    id: 'goa-nights',
    title: 'Goa Nights',
    artistId: 'rohan-desai',
    image: 'https://picsum.photos/seed/goa-nights/800/600',
    medium: 'Digital Photography',
    dimensions: '6000 x 4000 px',
    price: 8000,
    description: 'The vibrant nightlife of Goa captured in a single frame — a beach shack aglow with fairy lights, music, and the promise of a perfect tropical evening.',
    featured: false,
    category: 'photography'
  },
  {
    id: 'backwaters',
    title: 'Backwaters',
    artistId: 'deepa-krishnan',
    image: 'https://picsum.photos/seed/backwaters/800/600',
    medium: 'Oil on Canvas',
    dimensions: '60 x 48 inches',
    price: 65000,
    description: 'A large abstract painting capturing the serene beauty of Kerala\'s backwaters — layers of greens and blues evoking the palm-fringed waterways at dusk.',
    featured: false,
    category: 'painting'
  },
  {
    id: 'spice-garden',
    title: 'Spice Garden',
    artistId: 'deepa-krishnan',
    image: 'https://picsum.photos/seed/spice-garden/800/600',
    medium: 'Mixed Media on Canvas',
    dimensions: '36 x 36 inches',
    price: 40000,
    description: 'An abstract expressionist piece inspired by the spice gardens of Kerala — cardamom, pepper, and cinnamon translated into bold textures and warm earth tones.',
    featured: false,
    category: 'painting'
  },
  {
    id: 'monsoon-iii',
    title: 'Monsoon III',
    artistId: 'deepa-krishnan',
    image: 'https://picsum.photos/seed/monsoon-iii/800/600',
    medium: 'Acrylic on Canvas',
    dimensions: '48 x 36 inches',
    price: 50000,
    description: 'The third in a series exploring the emotional landscape of monsoon — from the first dark clouds to the torrential downpour, rendered in gestural brushstrokes.',
    featured: false,
    category: 'painting'
  },
  {
    id: 'coastal-dreams',
    title: 'Coastal Dreams',
    artistId: 'suresh-reddy',
    image: 'https://picsum.photos/seed/coastal-dreams/800/600',
    medium: 'Mixed Media (Found Objects + Acrylic)',
    dimensions: '30 x 40 inches',
    price: 15000,
    description: 'A mixed media piece incorporating driftwood, fishing nets, and sea glass collected from Vizag\'s beaches, combined with acrylic paint to tell the story of coastal life.',
    featured: false,
    category: 'student-projects'
  },
  {
    id: 'the-auto-driver',
    title: 'The Auto Driver',
    artistId: 'suresh-reddy',
    image: 'https://picsum.photos/seed/the-auto-driver/800/600',
    medium: 'Charcoal and Ink on Paper',
    dimensions: '24 x 36 inches',
    price: 8000,
    description: 'A portrait study of an auto rickshaw driver in Vizag, capturing the resilience and character etched into his face after decades navigating the city\'s streets.',
    featured: false,
    category: 'student-projects'
  },
  {
    id: 'street-symphony',
    title: 'Street Symphony',
    artistId: 'suresh-reddy',
    image: 'https://picsum.photos/seed/street-symphony/800/600',
    medium: 'Oil on Canvas Board',
    dimensions: '18 x 24 inches',
    price: 6000,
    description: 'The chaos of an Indian street corner — vendors, vehicles, animals, and people — orchestrated into a harmonious visual symphony.',
    featured: false,
    category: 'student-projects'
  },
  {
    id: 'white-on-white',
    title: 'White on White',
    artistId: 'aisha-khan',
    image: 'https://picsum.photos/seed/white-on-white/800/600',
    medium: 'Chikankari Embroidery on Muslin',
    dimensions: '24 x 36 inches',
    price: 30000,
    description: 'An exquisite piece of Chikankari embroidery featuring traditional white-on-white thread work on fine muslin. The piece showcases 12 different stitches, each with its own history and meaning.',
    featured: false,
    category: 'traditional-indian-art'
  },
  {
    id: 'nawabi-nights',
    title: 'Nawabi Nights',
    artistId: 'aisha-khan',
    image: 'https://picsum.photos/seed/nawabi-nights/800/600',
    medium: 'Chikankari with Gold Thread',
    dimensions: '18 x 24 inches',
    price: 40000,
    description: 'A contemporary interpretation of the luxury and elegance of Nawabi-era Lucknow, with gold thread embroidery on deep indigo silk.',
    featured: false,
    category: 'traditional-indian-art'
  },
  {
    id: 'threads-of-time',
    title: 'Threads of Time',
    artistId: 'aisha-khan',
    image: 'https://picsum.photos/seed/threads-of-time/800/600',
    medium: 'Mixed Media Textile Art',
    dimensions: '30 x 40 inches',
    price: 35000,
    description: 'A mixed media textile piece combining Chikankari, mirror work, and block printing — a timeline of Lucknow\'s textile heritage on a single canvas.',
    featured: false,
    category: 'traditional-indian-art'
  },
  {
    id: 'warrior-princess',
    title: 'Warrior Princess',
    artistId: 'zara-ahmed',
    image: 'https://picsum.photos/seed/warrior-princess/800/600',
    medium: 'Digital Concept Art',
    dimensions: '4000 x 6000 px',
    price: 18000,
    description: 'A character concept for an indie game — a warrior princess inspired by the queens of Jhansi and medieval Rajputana armor, reimagined in a fantasy setting.',
    featured: true,
    category: 'digital-art'
  },
  {
    id: 'floating-gardens',
    title: 'Floating Gardens',
    artistId: 'zara-ahmed',
    image: 'https://picsum.photos/seed/floating-gardens/800/600',
    medium: 'Digital Environment Art',
    dimensions: '5000 x 3000 px',
    price: 15000,
    description: 'An environmental concept of floating gardens in the sky, inspired by the hanging gardens of Mughal design and the cloud cities of science fiction.',
    featured: false,
    category: 'digital-art'
  },
  {
    id: 'mythical-creatures',
    title: 'Mythical Creatures',
    artistId: 'zara-ahmed',
    image: 'https://picsum.photos/seed/mythical-creatures/800/600',
    medium: 'Digital Illustration Series',
    dimensions: '3000 x 3000 px each',
    price: 25000,
    description: 'A series of six illustrations reimagining Indian mythical creatures — from the Garuda to the Makara — in a modern fantasy art style.',
    featured: false,
    category: 'digital-art'
  }
];

function getArtist(id) {
  return ARTISTS.find(a => a.id === id);
}

function getArtwork(id) {
  return ARTWORKS.find(a => a.id === id);
}

function getArtworksByArtist(artistId) {
  return ARTWORKS.filter(a => a.artistId === artistId);
}

function getFeaturedArtworks() {
  return ARTWORKS.filter(a => a.featured);
}

function getFeaturedArtists() {
  return ARTISTS.filter(a => a.featured);
}

function getArtworksByCategory(categoryId) {
  return ARTWORKS.filter(a => a.category === categoryId);
}

function formatPrice(price) {
  return '₹' + price.toLocaleString('en-IN');
}

function getSimilarArtworks(artworkId, limit = 4) {
  const artwork = getArtwork(artworkId);
  if (!artwork) return [];
  const sameCategory = ARTWORKS.filter(a => a.category === artwork.category && a.id !== artworkId);
  return sameCategory.slice(0, limit);
}

function getArtistOfWeek() {
  return ARTISTS.find(a => a.artistOfWeek);
}
