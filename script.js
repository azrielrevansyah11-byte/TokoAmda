const WA_NUMBER = "6281234567890"; 
const allProducts = [

  {
    id: "sp001", section: "sepatu", cat: "sekolah", brand: "nike",
    name: "Nike Court Vision Low School",
    desc: "Desain court klasik yang rapi dan cocok untuk seragam sekolah. Sole karet tahan lama, bagian dalam empuk untuk kenyamanan seharian.",
    price: 899000, discount: 0,
    sizes: ["36","37","38","39","40","41","42"],
    img: "https://th.bing.com/th/id/OIP._RukYvsymT-mFWQM-jVCkgHaHa?w=208&h=208&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["Upper kulit sintetis", "Sole karet anti-slip", "Insole empuk", "Warna putih bersih"]
  },
  {
    id: "sp002", section: "sepatu", cat: "sekolah", brand: "adidas",
    name: "Adidas Casual Spezial School",
    desc: "Tampilan minimalis bersih dengan tiga garis ikonik Adidas. Ringan, nyaman, dan tahan lama untuk kebutuhan sekolah setiap hari.",
    price: 850000, discount: 15,
    sizes: ["36","37","38","39","40","41","42","43"],
    img: "https://th.bing.com/th/id/OIP.JecmANMFzlI3wU9r7X4z0gHaFP?w=243&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["Upper kanvas", "CloudFoam midsole", "OrthoLite insole", "Outsole karet fleksibel"]
  },
  {
    id: "sp003", section: "sepatu", cat: "sekolah", brand: "puma",
    name: "Puma Speedcat",
    desc: "Sepatu sekolah kasual yang stylish dengan material canvas breathable. Cocok untuk anak muda aktif yang tampil percaya diri.",
    price: 699000, discount: 0,
    sizes: ["36","37","38","39","40","41"],
    img: "https://th.bing.com/th/id/OIP._9q28HGLXIbEZ3XFVdru3QHaFj?w=245&h=184&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["Canvas breathable", "EVA midsole", "Rubber outsole", "Tersedia berbagai warna"]
  },
  {
    id: "sp004", section: "sepatu", cat: "sekolah", brand: "newbalance",
    name: "New Balance 480 School",
    desc: "Gaya retro modern yang trendi, cocok untuk sekolah maupun santai. Bantalan empuk dan konstruksi ringan untuk kenyamanan maksimal.",
    price: 950000, discount: 10,
    sizes: ["36","37","38","39","40","41","42","43"],
    img: "https://th.bing.com/th/id/OIP.2mG3LJ7Nd0a3heyBoDZH-AAAAA?w=176&h=176&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["Suede & mesh upper", "ENCAP midsole", "Rubber outsole", "Cushioning premium"]
  },
  {
    id: "sp005", section: "sepatu", cat: "sekolah", brand: "mills",
    name: "Mills Revolt Raze Core",
    desc: "Sepatu lokal berkualitas tinggi dengan harga terjangkau. Desain hitam sempurna untuk seragam sekolah Indonesia.",
    price: 425000, discount: 0,
    sizes: ["36","37","38","39","40","41","42"],
    img: "https://th.bing.com/th/id/OIP.pKgOgnrE3F2o1XrGIC7wPAHaHa?w=187&h=201&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["Produk lokal bangga", "Upper sintetis berkualitas", "Anti-slip sole", "Harga pelajar"]
  },
  {
    id: "sp006", section: "sepatu", cat: "sekolah", brand: "hoka",
    name: "Hoka Bondi 8 Max Cushion",
    desc: "Cushioning maksimum dari Hoka One One. Pilihan sempurna untuk pelari maupun sekolah dengan kebutuhan perlindungan tinggi pada permukaan keras.",
    price: 2450000, discount: 0,
    sizes: ["39","40","41","42","43","44","45"],
    img: "https://th.bing.com/th/id/OIP.isAKX0Apd0qogzpuaSRpVAHaGA?w=231&h=188&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["Full-EVA midsole", "Extended heel", "Ortholite sockliner", "Wide base stability"]
  },
  {
    id: "sp007", section: "sepatu", cat: "sekolah", brand: "ortus",
    name: "Ortus Havard Edition",
    desc: "Brand lokal premium khusus untuk kebutuhan pelajar Indonesia. Teknologi anti-bau dan mudah dicuci, solusi terbaik untuk sekolah aktif.",
    price: 380000, discount: 20,
    sizes: ["36","37","38","39","40","41"],
    img: "https://th.bing.com/th/id/OIP.7r1tG_DDwPQEB8wpt5jfsgHaHa?w=209&h=209&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["Anti-bau teknologi", "Mudah dicuci", "Ringan 280 gram", "Lokal quality"]
  },

  
  {
    id: "sp008", section: "sepatu", cat: "running", brand: "nike",
    name: "Nike React Infinity 4 Running",
    desc: "Sepatu lari flagship Nike dengan React foam generasi terbaru. Dirancang untuk pelari jarak jauh dengan support optimal dan kenyamanan sepanjang rute.",
    price: 1950000, discount: 0,
    sizes: ["38","39","40","41","42","43","44","45"],
    img: "https://th.bing.com/th/id/OIP.Uc3FYObKHUAbDExrezE5TAHaFM?w=253&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["React foam terbaru", "Flywire cables", "Rubber outsole crash rail", "Drop: 9mm"]
  },
  {
    id: "sp009", section: "sepatu", cat: "running", brand: "adidas",
    name: "Adidas Adizero Evo SL 2",
    desc: "Sepatu lari ikonik dengan teknologi Boost midsole yang memberikan energi balik luar biasa. Primeknit upper yang adaptif mengikuti bentuk kaki.",
    price: 2350000, discount: 25,
    sizes: ["38","39","40","41","42","43","44","45"],
    img: "https://th.bing.com/th/id/OIP.x_OD6TB6EomC20KN0SToZQHaEK?w=318&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["Boost midsole 100%", "Primeknit 360 upper", "Continental rubber sole", "Linear energy push"]
  },
  {
    id: "sp010", section: "sepatu", cat: "running", brand: "puma",
    name: "Puma Velocity Nitro 3 Running",
    desc: "Teknologi NITRO foam eksklusif Puma untuk kombinasi ringan dan responsif terbaik. Ideal untuk lari tempo dan training harian.",
    price: 1650000, discount: 0,
    sizes: ["38","39","40","41","42","43","44"],
    img: "https://th.bing.com/th/id/OIP.Q77lb3S6_wH2UOlOXHkBmwHaHa?w=193&h=193&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["NITRO foam midsole", "PUMAGRIP outsole", "Breathable upper", "Drop: 8mm"]
  },
  {
    id: "sp011", section: "sepatu", cat: "running", brand: "newbalance",
    name: "NB Fresh Foam 1080v14 Running",
    desc: "Puncak kenyamanan dari New Balance. Fresh Foam generasi ke-14 memberikan bantalan premium yang lembut namun tetap responsif di setiap langkah.",
    price: 2450000, discount: 0,
    sizes: ["38","39","40","41","42","43","44","45"],
    img: "https://th.bing.com/th/id/OIP.l--4NClu2RbIORH6rSFgZwHaHa?w=200&h=199&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["Fresh Foam X midsole", "Hypoknit upper", "NDurance rubber", "Drop: 6mm"]
  },
  {
    id: "sp012", section: "sepatu", cat: "running", brand: "hoka",
    name: "Hoka Clifton 9 Running",
    desc: "Sepatu running dengan stack height tertinggi di kelasnya. Bantalan maksimal HOKA membuat setiap langkah terasa melayang, ideal untuk lari jarak jauh.",
    price: 2100000, discount: 30,
    sizes: ["38","39","40","41","42","43","44","45"],
    img: "https://th.bing.com/th/id/OIP.wgiz36YMyzCo8NKJgsf-UgHaGA?w=228&h=185&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["Max cushion stack", "Engineered mesh upper", "Early stage meta-rocker", "Drop: 5mm"]
  },
  {
    id: "sp013", section: "sepatu", cat: "running", brand: "ortus",
    name: "Ortus lunar",
    desc: "Sepatu lari teknologi non-carbon yang cocok untuk easy run hingga hard effort, harga terjangkau berkualitas internasional.",
    price: 1500000, discount: 0,
    sizes: ["38","39","40","41","42","43","44"],
    img: "https://th.bing.com/th/id/OIP.jEvmWuvy6Q0KVRCrap3dkwHaHa?w=189&h=189&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["Lokal premium foam", "Breathable mesh", "Anti-slip outsole", "Ringan 220g"]
  },
  {
    id: "sp014", section: "sepatu", cat: "running", brand: "mills",
    name: "Mills Surge Runner 2.0",
    desc: "Sepatu lari lokal dengan performa kompetitif. Desain aerodinamis dan material berkualitas, buktikan bahwa lokal bisa bersaing dengan brand internasional.",
    price: 595000, discount: 10,
    sizes: ["38","39","40","41","42","43"],
    img: "https://th.bing.com/th/id/OIP.a-KIJNWf0cbaXEtALTb1FgHaHa?w=162&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["Foam midsole lokal", "Breathable mesh", "Carbon rubber outsole", "Training-ready"]
  },

  // ============ BAJU LARI ============
  {
    id: "bj001", section: "baju", cat: "lari", brand: "nike",
    name: "Nike Dri-FIT Rise 365 Singlet",
    desc: "Singlet lari ultra-ringan dengan teknologi Dri-FIT yang menyerap keringat 3x lebih cepat. Cocok untuk lari pagi hingga kompetisi.",
    price: 200000, discount: 20,
    sizes: ["S","M","L","XL","XXL"],
    img: "https://th.bing.com/th/id/OIP.cQOIJbC3hQqeEnyd9iVIlQAAAA?w=170&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["Dri-FIT technology", "Mesh panel ventilasi", "Flatlock seam", "Bahan polyester 100%"]
  },
  {
    id: "bj002", section: "baju", cat: "lari", brand: "adidas",
    name: "Adidas Run It Jacket Running",
    desc: "Jaket lari tipis dengan teknologi AEROREADY untuk tetap kering dan nyaman. Desain streamline memotong angin tanpa mengurangi mobilitas.",
    price: 899000, discount: 0,
    sizes: ["S","M","L","XL"],
    img: "https://th.bing.com/th/id/OIP.QAhLggCKnXFtGYIkZUjSYgHaHa?w=211&h=211&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["AEROREADY technology", "Lightweight ripstop", "Reflective detail", "Half-zip collar"]
  },
  {
    id: "bj003", section: "baju", cat: "lari", brand: "puma",
    name: "Puma Run Cloudspun T-Shirt",
    desc: "T-shirt lari premium dengan teknologi Cloudspun yang memberikan rasa ringan seperti tidak pakai baju. Material inovatif menjaga suhu tubuh tetap optimal.",
    price: 650000, discount: 15,
    sizes: ["S","M","L","XL","XXL"],
    img: "https://th.bing.com/th/id/OIP.qQ-59CHrtXVKnl9FMmpdwgAAAA?w=199&h=199&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["Cloudspun technology", "4-way stretch", "DryCell moisture-wicking", "Anti-odor treatment"]
  },
  {
    id: "bj004", section: "baju", cat: "lari", brand: "newbalance",
    name: "NB Impact Run Short Sleeve",
    desc: "Jersey lari dengan material NB Dry yang cepat kering dan ringan. Panel mesh strategis di area panas tubuh untuk ventilasi maksimal.",
    price: 480000, discount: 0,
    sizes: ["S","M","L","XL"],
    img: "https://th.bing.com/th/id/OIP.E9G4fG6FeHN4DQ8IAIivsgHaJd?w=165&h=211&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["NB Dry technology", "Mesh ventilation panel", "Flatlock stitching", "Reflective logo"]
  },
  {
    id: "bj005", section: "baju", cat: "lari", brand: "mills",
    name: "Mills Pro Running Jersey",
    desc: "Jersey lari lokal dengan kualitas kompetisi. Digunakan oleh berbagai klub lari Indonesia. Material sublimasi berkualitas dengan desain eksklusif.",
    price: 285000, discount: 0,
    sizes: ["S","M","L","XL","XXL"],
    img: "https://th.bing.com/th/id/OIP.9K7XJB6S_JtFmN1dMPEbiQHaHa?w=206&h=206&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["Sublimasi premium", "Quick-dry polyester", "Ringan & fleksibel", "Custom design"]
  },

 
  {
    id: "bj006", section: "baju", cat: "kaos", brand: "nike",
    name: "Nike Sportswear Club Tee",
    desc: "Kaos kasual ikonik Nike dengan bahan katun premium yang lembut dan breathable. Potongan relax fit untuk gaya santai sehari-hari yang tetap stylish.",
    price: 399000, discount: 0,
    sizes: ["S","M","L","XL","XXL"],
    img: "https://th.bing.com/th/id/OIP.tYCOURG51jVq5VcY6MtmdwHaHa?w=199&h=199&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["Cotton 100% premium", "Relax fit", "Ribbed crewneck", "Machine washable"]
  },
  {
    id: "bj007", section: "baju", cat: "kaos", brand: "adidas",
    name: "Adidas Trefoil Logo Tee",
    desc: "Kaos kasual dengan logo Trefoil ikonik Adidas. Bahan katun organik yang ramah lingkungan dan nyaman untuk dipakai sepanjang hari.",
    price: 450000, discount: 25,
    sizes: ["S","M","L","XL","XXL"],
    img: "https://th.bing.com/th/id/OIP.kTz_GJ7HfTc4qxypiANgvgHaHa?w=218&h=218&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["Organic cotton", "Regular fit", "Trefoil print", "Eco-friendly"]
  },
  {
    id: "bj008", section: "baju", cat: "kaos", brand: "puma",
    name: "Puma Essential Logo Tee",
    desc: "Kaos kasual Puma dengan potongan modern yang flattering. Material katun berkualitas yang lembut di kulit dengan logo Puma di dada.",
    price: 320000, discount: 0,
    sizes: ["S","M","L","XL"],
    img: "https://th.bing.com/th/id/OIP.p-AQ1wUADe4MVzwuQR_oPgHaKi?w=143&h=204&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["Cotton blend", "Slim fit", "Puma cat logo", "Warna bervariasi"]
  },
  {
    id: "bj009", section: "baju", cat: "kaos", brand: "hoka",
    name: "Hoka Lifestyle Graphic Tee",
    desc: "Kaos kasual dari Hoka dengan desain grafis yang bold dan modern. Material premium untuk kenyamanan sehari-hari dengan style atlet.",
    price: 480000, discount: 10,
    sizes: ["S","M","L","XL","XXL"],
    img: "https://th.bing.com/th/id/OIP.LtdcXvh6IA2HghZ13Yx7UwHaJQ?w=208&h=260&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["Bahan premium cotton", "Graphic print", "Crew neck", "Soft & comfortable"]
  },

  
  {
    id: "cl001", section: "celana", cat: "lari", brand: "nike",
    name: "Nike Challenger 7\" Running Short",
    desc: "Celana lari pendek dengan liner inner yang memberikan support optimal. Teknologi Dri-FIT menjaga kenyamanan selama berlari di segala kondisi.",
    price: 649000, discount: 0,
    sizes: ["S","M","L","XL","XXL"],
    img: "https://th.bing.com/th/id/OIP.71cRUHba7NiR1BSyeheVPQAAAA?w=208&h=208&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["Dri-FIT technology", "7\" inseam", "Inner brief liner", "Side pocket kanan"]
  },
  {
    id: "cl002", section: "celana", cat: "lari", brand: "adidas",
    name: "Adidas Own The Run Short",
    desc: "Celana lari Adidas dengan bahan AEROREADY yang menjaga tubuh tetap kering. Desain ergonomis mengikuti gerakan lari alami tanpa hambatan.",
    price: 750000, discount: 20,
    sizes: ["S","M","L","XL"],
    img: "https://th.bing.com/th/id/OIP.H7osXlOtEImyKrjbiLmCxAHaHa?w=206&h=206&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["AEROREADY fabric", "Elastic waistband", "Reflective element", "Built-in brief"]
  },
  {
    id: "cl003", section: "celana", cat: "lari", brand: "puma",
    name: "Puma Run Favorite Velocity Short",
    desc: "Celana lari ringan dari Puma dengan teknologi DryCell. Potongan split leg memberikan kebebasan bergerak maksimal untuk pace cepat.",
    price: 520000, discount: 0,
    sizes: ["S","M","L","XL","XXL"],
    img: "https://th.bing.com/th/id/OIP.heOkRMWz_jtLgOPcfssGAwHaHo?w=189&h=194&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["DryCell fabric", "Split leg design", "Waistband drawcord", "Pocket kanan & kiri"]
  },
  {
    id: "cl004", section: "celana", cat: "lari", brand: "hoka",
    name: "Hoka Performance Run Short",
    desc: "Celana lari premium Hoka untuk performa terbaik. Material ultra-ringan dengan ventilasi optimal untuk lari jarak jauh atau trail running.",
    price: 850000, discount: 0,
    sizes: ["S","M","L","XL"],
    img: "https://th.bing.com/th/id/OIP.dD7eLdhAAZtnnHGFlZfrEgHaG2?w=201&h=186&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["Ultra-light fabric", "Trail-ready fit", "Phone pocket", "Anti-chafe liner"]
  },
  {
    id: "cl005", section: "celana", cat: "lari", brand: "newbalance",
    name: "NB Accelerate 5\" Short",
    desc: "Celana lari serbaguna dengan material NB Dry yang cepat kering. Tersedia dalam berbagai warna cerah untuk tampilan energetik saat berlari.",
    price: 580000, discount: 15,
    sizes: ["S","M","L","XL","XXL"],
    img: "https://th.bing.com/th/id/OIP.9h6ROubDibAx0U162ACUigHaIF?w=166&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["NB Dry material", "5\" inseam", "Inner liner", "Zip pocket belakang"]
  },
  {
    id: "cl006", section: "celana", cat: "lari", brand: "mills",
    name: "Mills Running Short Pro",
    desc: "Celana lari lokal pilihan atlet komunitas Indonesia. Material quick-dry berkualitas dengan harga yang sangat terjangkau untuk semua kalangan.",
    price: 195000, discount: 0,
    sizes: ["S","M","L","XL","XXL"],
    img: "https://th.bing.com/th/id/OIP.Obqzom4NqWvzDYknnvWk7QHaHa?w=220&h=220&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["Quick-dry polyester", "Lokal quality", "Ringan & fleksibel", "Harga terjangkau"]
  },

  // ============ CELANA BIASA ============
  {
    id: "cl007", section: "celana", cat: "biasa", brand: "nike",
    name: "Nike Tech Fleece Jogger",
    desc: "Celana jogger premium dengan material Tech Fleece eksklusif Nike yang hangat namun ringan. Tampil stylish casual untuk sehari-hari atau santai.",
    price: 1250000, discount: 0,
    sizes: ["S","M","L","XL","XXL"],
    img: "https://th.bing.com/th/id/OIP.TxL2sPR0v5gky6QVxtJIXAHaHa?w=208&h=208&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["Tech Fleece material", "Slim tapered fit", "Zippered pockets", "Banded cuffs"]
  },
  {
    id: "cl008", section: "celana", cat: "biasa", brand: "adidas",
    name: "Adidas Tiro 23 Track Pants",
    desc: "Celana track pant ikonik Adidas dengan 3 garis samping. Material recycled polyester untuk tampilan sporty kasual yang ramah lingkungan.",
    price: 750000, discount: 30,
    sizes: ["S","M","L","XL","XXL"],
    img: "https://th.bing.com/th/id/OIP.7QjHfnm6hfOWQdcT068ysQHaHa?w=199&h=199&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["Recycled polyester", "Tiro fit", "Leg zip 23cm", "3-stripes iconic"]
  },
  {
    id: "cl009", section: "celana", cat: "biasa", brand: "puma",
    name: "Puma Essentials Logo Sweatpants",
    desc: "Sweatpants kasual Puma yang nyaman untuk aktivitas sehari-hari. Material fleece lembut dengan potongan relax yang trendi dan mudah dipadukan.",
    price: 580000, discount: 0,
    sizes: ["S","M","L","XL"],
    img: "https://th.bing.com/th/id/OIP.XNsijRy32QWQm7OSxS0KtQHaHa?w=169&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["Fleece material", "Relax fit", "2 side pockets", "Ribbed cuffs & waistband"]
  },
  {
    id: "cl010", section: "celana", cat: "biasa", brand: "newbalance",
    name: "NB Athletics French Terry Pants",
    desc: "Celana kasual premium dari New Balance dengan bahan French terry yang lembut. Tampilan retro modern yang cocok untuk gaya athleisure kekinian.",
    price: 680000, discount: 0,
    sizes: ["S","M","L","XL","XXL"],
    img: "https://th.bing.com/th/id/OIP.HfuDg7yP10bZ0QuYqjID6wAAAA?w=179&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    features: ["French terry cotton", "Relaxed fit", "Drawstring waist", "NB logo patch"]
  }
];

let cart = [];
let currentSection = "home";
let currentFilters = { brand: "all", cat: "all" };
let currentSort = "default";
let filteredProducts = [];
let checkoutItem = null; 

function formatRp(n) {
  return "Rp " + n.toLocaleString("id-ID");
}
function discountedPrice(price, discount) {
  return discount ? Math.round(price * (1 - discount / 100)) : price;
}
function getBrandLabel(b) {
  const m = { nike:"Nike", adidas:"Adidas", puma:"Puma", newbalance:"New Balance", ortus:"Ortus", hoka:"Hoka", mills:"Mills" };
  return m[b] || b;
}
function getCatLabel(c) {
  const m = { sekolah:"Sekolah", running:"Running", lari:"Lari", kaos:"Kaos", biasa:"Biasa", all:"Semua" };
  return m[c] || c;
}
function getSectionLabel(s) {
  const m = { sepatu:"Sepatu", baju:"Baju", celana:"Celana" };
  return m[s] || s;
}

window.addEventListener("scroll", () => {
  const nav = document.getElementById("navbar");
  nav.classList.toggle("scrolled", window.scrollY > 20);
});

document.getElementById("hamburger").addEventListener("click", () => {
  const hb = document.getElementById("hamburger");
  const mn = document.getElementById("mobileNav");
  hb.classList.toggle("open");
  mn.classList.toggle("open");
});
function closeMobile() {
  document.getElementById("hamburger").classList.remove("open");
  document.getElementById("mobileNav").classList.remove("open");
}

function showHome() {
  document.getElementById("heroSection").style.display = "";
  document.getElementById("productSection").style.display = "none";
  currentSection = "home";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function navigateTo(section, brand = "all", cat = "all") {
  currentSection = section;
  currentFilters = { brand, cat };
  currentSort = "default";
  document.getElementById("sortSelect").value = "default";

  document.getElementById("heroSection").style.display = "none";
  document.getElementById("productSection").style.display = "";

  document.getElementById("filterSepatu").style.display = section === "sepatu" ? "" : "none";
  document.getElementById("filterBaju").style.display = section === "baju" ? "" : "none";
  document.getElementById("filterCelana").style.display = section === "celana" ? "" : "none";

  syncPills(section, brand, cat);

  updateSectionHeader(section, brand, cat);

  renderProducts();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function syncPills(section, brand, cat) {

  document.querySelectorAll("[data-ftype='cat']").forEach(p => {
    p.classList.toggle("active", p.dataset.fval === cat);
  });
 
  document.querySelectorAll("[data-ftype='brand']").forEach(p => {
    p.classList.toggle("active", p.dataset.fval === brand);
  });
}

function updateSectionHeader(section, brand, cat) {
  let title = getSectionLabel(section);
  let label = "Koleksi";
  let breadcrumb = `Home / ${getSectionLabel(section)}`;

  if (brand !== "all") {
    title = getBrandLabel(brand);
    label = getSectionLabel(section);
    breadcrumb += ` / ${getBrandLabel(brand)}`;
  }
  if (cat !== "all") {
    title += " " + getCatLabel(cat);
    breadcrumb += ` / ${getCatLabel(cat)}`;
  }

  document.getElementById("sectionTitle").textContent = title;
  document.getElementById("breadcrumb").innerHTML = breadcrumb.replace("Home", '<span onclick="showHome()" style="cursor:pointer">Home</span>');
}


document.querySelectorAll(".pill").forEach(pill => {
  pill.addEventListener("click", function () {
    const ftype = this.dataset.ftype;
    const fval = this.dataset.fval;

    document.querySelectorAll(`[data-ftype='${ftype}']`).forEach(p => p.classList.remove("active"));
    this.classList.add("active");

    currentFilters[ftype] = fval;
    updateSectionHeader(currentSection, currentFilters.brand, currentFilters.cat);
    renderProducts();
  });
});

function applySort() {
  currentSort = document.getElementById("sortSelect").value;
  renderProducts();
}

function handleSearch() {
  const q = document.getElementById("searchInput").value.trim();
  if (q.length > 0) {
    if (currentSection === "home") {
      currentSection = "sepatu";
      currentFilters = { brand: "all", cat: "all" };
      document.getElementById("heroSection").style.display = "none";
      document.getElementById("productSection").style.display = "";
      document.getElementById("filterSepatu").style.display = "";
    }
    document.getElementById("sectionTitle").textContent = `Hasil: "${q}"`;
    document.getElementById("breadcrumb").innerHTML = `<span onclick="showHome()" style="cursor:pointer">Home</span> / Pencarian`;
  }
  renderProducts(q);
}

function renderProducts(searchQ = "") {
  const grid = document.getElementById("productGrid");
  const emptyState = document.getElementById("emptyState");
  const discountBanner = document.getElementById("discountBanner");

  let products = allProducts.filter(p => {
    if (searchQ) {
      const q = searchQ.toLowerCase();
      return p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
    }
    const secOk = p.section === currentSection;
    const brandOk = currentFilters.brand === "all" || p.brand === currentFilters.brand;
    const catOk = currentFilters.cat === "all" || p.cat === currentFilters.cat;
    return secOk && brandOk && catOk;
  });

  if (currentSort === "price-asc") products.sort((a,b) => discountedPrice(a.price,a.discount) - discountedPrice(b.price,b.discount));
  else if (currentSort === "price-desc") products.sort((a,b) => discountedPrice(b.price,b.discount) - discountedPrice(a.price,a.discount));
  else if (currentSort === "discount") products.sort((a,b) => b.discount - a.discount);
  else if (currentSort === "name") products.sort((a,b) => a.name.localeCompare(b.name));

  filteredProducts = products;

  document.getElementById("sectionCount").textContent = products.length + " produk ditemukan";

  const hasDiscount = products.some(p => p.discount > 0);
  discountBanner.style.display = hasDiscount ? "flex" : "none";
  if (hasDiscount) {
    const maxDisc = Math.max(...products.filter(p=>p.discount).map(p=>p.discount));
    document.getElementById("discountBannerText").textContent = `Diskon spesial hingga ${maxDisc}% tersedia! Segera dapatkan sebelum kehabisan.`;
  }

  if (products.length === 0) {
    grid.style.display = "none";
    emptyState.style.display = "block";
    return;
  }

  grid.style.display = "grid";
  emptyState.style.display = "none";

  grid.innerHTML = "";
  products.forEach((p, i) => {
    const finalPrice = discountedPrice(p.price, p.discount);
    const card = document.createElement("div");
    card.className = "product-card";
    card.style.animationDelay = `${i * 0.05}s`;

    const sizesHTML = p.sizes.map(s =>
      `<button class="size-chip" data-pid="${p.id}" data-size="${s}" onclick="selectCardSize(this)">${s}</button>`
    ).join("");

    const catBadgeClass = {
      sekolah:"badge-sekolah", running:"badge-running",
      lari:"badge-lari", kaos:"badge-kaos", biasa:"badge-biasa"
    }[p.cat] || "";

    card.innerHTML = `
      <div class="card-img-wrap" onclick('${p.id}')">
        <img src="${p.img}" alt="${p.name}" loading="lazy"
          onerror="this.src='https://placehold.co/500x400/1c1c1c/888?text=Amda+Store'"/>
        <div class="card-badges">
          <span class="badge-cat ${catBadgeClass}">${getCatLabel(p.cat)}</span>
        </div>
        ${p.discount ? `<span class="badge-discount">-${p.discount}%</span>` : ""}
        <span class="badge-brand">${getBrandLabel(p.brand)}</span>

      </div>
      <div class="card-body">
        <div class="card-brand">${getBrandLabel(p.brand)}</div>
        <div class="card-name">${p.name}</div>
        <div class="card-desc">${p.desc}</div>
        <div class="card-size-label">Pilih Ukuran:</div>
        <div class="card-sizes" id="sizes-${p.id}">${sizesHTML}</div>
        <div class="card-price-row">
          <div class="price-wrap">
            ${p.discount ? `<span class="price-original">${formatRp(p.price)}</span>` : ""}
            <span class="price-final ${p.discount ? 'discounted' : ''}">${formatRp(finalPrice)}</span>
          </div>
          <div class="card-actions">
            <button class="btn-add-cart" title="Masukkan ke keranjang" onclick="addToCartCard('${p.id}')">
              <i class="fas fa-shopping-cart"></i>
            </button>
            <button class="btn-buy-now" onclick="buyNow('${p.id}')">
              <i class="fas fa-bolt"></i> Beli
            </button>
          </div>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

function selectCardSize(el) {
  const pid = el.dataset.pid;
  document.querySelectorAll(`[data-pid="${pid}"].size-chip`).forEach(c => c.classList.remove("sel"));
  el.classList.add("sel");
}
function getCardSelectedSize(pid) {
  const el = document.querySelector(`[data-pid="${pid}"].size-chip.sel`);
  return el ? el.dataset.size : null;
}

function addToCartCard(pid) {
  const size = getCardSelectedSize(pid);
  if (!size) { showToast("⚠️ Pilih ukuran dulu ya bujang!", false); shakeSize(pid); return; }
  addToCart(pid, size);
}

function addToCart(pid, size, qty = 1) {
  const product = allProducts.find(p => p.id === pid);
  if (!product) return;
  const key = `${pid}_${size}`;
  const existing = cart.find(c => c.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      key, pid, size, qty,
      name: product.name,
      brand: getBrandLabel(product.brand),
      img: product.img,
      section: product.section,
      price: discountedPrice(product.price, product.discount),
      originalPrice: product.price,
      discount: product.discount
    });
  }
  updateCartUI();
  showToast(`✅ ${product.name} (${size}) ditambahkan!`);
}

function removeFromCart(key) {
  cart = cart.filter(c => c.key !== key);
  updateCartUI();
  renderCartItems();
  showToast("🗑️ Item dihapus dari keranjang");
}

function changeQty(key, delta) {
  const item = cart.find(c => c.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(key); return; }
  updateCartUI();
  renderCartItems();
}

function updateCartUI() {
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const count = cart.reduce((s, c) => s + c.qty, 0);

  const badge = document.getElementById("cartBadge");
  if (count > 0) {
    badge.style.display = "flex";
    badge.textContent = count > 99 ? "99+" : count;
  } else {
    badge.style.display = "none";
  }

  document.getElementById("cartTotalDisplay").textContent = formatRp(total);
  document.getElementById("cartFoot").style.display = cart.length > 0 ? "" : "none";
  renderCartItems();
}

function renderCartItems() {
  const container = document.getElementById("cartItemsContainer");
  const emptyState = document.getElementById("cartEmptyState");

  if (cart.length === 0) {
    emptyState.style.display = "flex";
    container.innerHTML = "";
    return;
  }
  emptyState.style.display = "none";

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.img}" alt="${item.name}"
        onerror="this.src='https://placehold.co/68x68/1c1c1c/888?text=IMG'"/>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-sub">${item.brand} · ${item.section.charAt(0).toUpperCase()+item.section.slice(1)} · Uk. ${item.size}</div>
        <div class="cart-item-price">${formatRp(item.price)}</div>
      </div>
      <div class="cart-item-right">
        <div class="qty-row">
          <button class="qty-btn" onclick="changeQty('${item.key}',-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty('${item.key}',1)">+</button>
        </div>
        <button class="cart-item-del" onclick="removeFromCart('${item.key}')"><i class="fas fa-trash-alt"></i> Hapus</button>
      </div>
    </div>
  `).join("");
}

function buyNow(pid) {
  const size = getCardSelectedSize(pid);
  if (!size) { showToast("⚠️ Pilih ukuran dulu ya bujang!", false); shakeSize(pid); return; }
  const product = allProducts.find(p => p.id === pid);
  checkoutItem = {
    key: `${pid}_${size}`,
    pid, size, qty: 1,
    name: product.name,
    brand: getBrandLabel(product.brand),
    img: product.img,
    price: discountedPrice(product.price, product.discount),
    originalPrice: product.price,
    discount: product.discount
  };
  openCheckout(true);
}

document.getElementById("cartToggle").addEventListener("click", () => {
  document.getElementById("cartSidebar").classList.add("open");
  document.getElementById("overlay").classList.add("open");
  document.body.style.overflow = "hidden";
});
document.getElementById("closeCart").addEventListener("click", closeCart);
document.getElementById("overlay").addEventListener("click", closeCart);
function closeCart() {
  document.getElementById("cartSidebar").classList.remove("open");
  document.getElementById("overlay").classList.remove("open");
  document.body.style.overflow = "";
}

function openProductModal(pid) {
  const p = allProducts.find(x => x.id === pid);
  if (!p) return;
  const finalPrice = discountedPrice(p.price, p.discount);

  const sizesHTML = p.sizes.map(s =>
    `<button class="modal-size-chip" data-pid="${pid}" data-size="${s}" onclick="selectModalSize(this)">${s}</button>`
  ).join("");

  const featuresHTML = p.features.map(f => `<span class="meta-chip"><i class="fas fa-check"></i> ${f}</span>`).join("");

  document.getElementById("productModalContent").innerHTML = `
    <div class="modal-body">
      <div class="modal-img-side">
        <img src="${p.img}" alt="${p.name}"
          onerror="this.src='https://placehold.co/500x500/1c1c1c/888?text=Amda+Store'"/>
      </div>
      <div class="modal-info-side">
        <div class="modal-brand">${getBrandLabel(p.brand)}</div>
        <div class="modal-name">${p.name}</div>
        <div class="modal-desc">${p.desc}</div>
        <div class="modal-meta">${featuresHTML}</div>
        <div>
          <div class="modal-size-lbl" style="margin-bottom:10px">Pilih Ukuran:</div>
          <div class="modal-sizes" id="modal-sizes-${pid}">${sizesHTML}</div>
        </div>
        <div class="modal-price">
          ${p.discount ? `<span class="original">${formatRp(p.price)}</span> ` : ""}
          <span class="${p.discount ? 'discounted' : ''}">${formatRp(finalPrice)}</span>
          ${p.discount ? `<span style="background:var(--accent);color:#fff;font-size:.75rem;padding:3px 10px;border-radius:50px;margin-left:8px;vertical-align:middle">-${p.discount}%</span>` : ""}
        </div>
        <div class="modal-actions">
          <button class="btn-add-cart" title="Keranjang" onclick="addToCartModal('${pid}')">
            <i class="fas fa-shopping-cart"></i>
          </button>
          <button class="btn-buy-now" onclick="buyNowModal('${pid}')">
            <i class="fas fa-bolt"></i> Beli Sekarang
          </button>
        </div>
      </div>
    </div>
  `;

  document.getElementById("productModalBg").classList.add("open");
  document.body.style.overflow = "hidden";
}

function selectModalSize(el) {
  const pid = el.dataset.pid;
  document.querySelectorAll(`[data-pid="${pid}"].modal-size-chip`).forEach(c => c.classList.remove("sel"));
  el.classList.add("sel");
}
function getModalSelectedSize(pid) {
  const el = document.querySelector(`[data-pid="${pid}"].modal-size-chip.sel`);
  return el ? el.dataset.size : null;
}

function addToCartModal(pid) {
  const size = getModalSelectedSize(pid);
  if (!size) { showToast("⚠️ Pilih ukuran dulu ya bujang!", false); return; }
  addToCart(pid, size);
  closeProductModal();
  openCart();
}
function buyNowModal(pid) {
  const size = getModalSelectedSize(pid);
  if (!size) { showToast("⚠️ Pilih ukuran dulu ya bujang!", false); return; }
  const product = allProducts.find(p => p.id === pid);
  checkoutItem = {
    key: `${pid}_${size}`, pid, size, qty: 1,
    name: product.name, brand: getBrandLabel(product.brand),
    img: product.img, price: discountedPrice(product.price, product.discount),
    originalPrice: product.price, discount: product.discount
  };
  closeProductModal();
  openCheckout(true);
}

document.getElementById("productModalClose").addEventListener("click", closeProductModal);
document.getElementById("productModalBg").addEventListener("click", e => {
  if (e.target === document.getElementById("productModalBg")) closeProductModal();
});
function closeProductModal() {
  document.getElementById("productModalBg").classList.remove("open");
  document.body.style.overflow = "";
}

function openCart() {
  document.getElementById("cartSidebar").classList.add("open");
  document.getElementById("overlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

document.getElementById("openCheckoutBtn").addEventListener("click", () => openCheckout(false));

function openCheckout(isBuyNow = false) {
  closeCart();
  const items = isBuyNow && checkoutItem ? [checkoutItem] : cart;
  if (items.length === 0) { showToast("Keranjang kosong!"); return; }

  const total = items.reduce((s,c) => s + c.price * c.qty, 0);
  const recapHTML = items.map(it =>
    `<div class="recap-item"><span>${it.name} (${it.size}) ×${it.qty}</span><span>${formatRp(it.price * it.qty)}</span></div>`
  ).join("");

  document.getElementById("orderRecap").innerHTML = `
    <div class="recap-title">Ringkasan Pesanan</div>
    ${recapHTML}
    <div class="recap-total"><span>Total</span><span>${formatRp(total)}</span></div>
  `;

  document.getElementById("checkoutBg").classList.add("open");
  document.getElementById("checkoutBg").dataset.buynow = isBuyNow ? "1" : "0";
  document.body.style.overflow = "hidden";
}

document.getElementById("checkoutClose").addEventListener("click", closeCheckout);
document.getElementById("checkoutBg").addEventListener("click", e => {
  if (e.target === document.getElementById("checkoutBg")) closeCheckout();
});
document.getElementById("backToCartBtn").addEventListener("click", () => {
  closeCheckout();
  const isBuyNow = document.getElementById("checkoutBg").dataset.buynow === "1";
  if (!isBuyNow) openCart();
});

function closeCheckout() {
  document.getElementById("checkoutBg").classList.remove("open");
  document.body.style.overflow = "";
}

document.getElementById("sendWaBtn").addEventListener("click", () => {
  const name = document.getElementById("coName").value.trim();
  const phone = document.getElementById("coPhone").value.trim();
  const address = document.getElementById("coAddress").value.trim();
  const payment = document.getElementById("coPayment").value;

  if (!name) { showToast("⚠️ Nama wajib diisi!", false); return; }
  if (!phone) { showToast("⚠️ Nomor WA wajib diisi!", false); return; }
  if (!address) { showToast("⚠️ Alamat wajib diisi!", false); return; }

  const isBuyNow = document.getElementById("checkoutBg").dataset.buynow === "1";
  const items = isBuyNow && checkoutItem ? [checkoutItem] : cart;
  const total = items.reduce((s,c) => s + c.price * c.qty, 0);

  let msg = `🛍️ *PESANAN BARU – AMDA STORE*\n`;
  msg += `═══════════════════════\n`;
  msg += `👤 *Nama:* ${name}\n`;
  msg += `📱 *WhatsApp:* ${phone}\n`;
  msg += `📍 *Alamat:* ${address}\n`;
  msg += `💳 *Pembayaran:* ${payment}\n`;
  msg += `═══════════════════════\n`;
  msg += `📦 *Detail Pesanan:*\n\n`;

  items.forEach((item, idx) => {
    msg += `${idx+1}. *${item.name}*\n`;
    msg += `   Brand: ${item.brand} | Ukuran: ${item.size} | Qty: ${item.qty}\n`;
    msg += `   Harga: ${formatRp(item.price * item.qty)}\n\n`;
  });

  msg += `═══════════════════════\n`;
  msg += `💰 *TOTAL: ${formatRp(total)}*\n`;
  msg += `═══════════════════════\n`;
  msg += `Terima kasih telah berbelanja di *Amda Store* 🙏`;

  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank");

  if (!isBuyNow) { cart = []; updateCartUI(); }
  checkoutItem = null;
  closeCheckout();
  document.getElementById("coName").value = "";
  document.getElementById("coPhone").value = "";
  document.getElementById("coAddress").value = "";
  showToast("✅ Pesanan berhasil dikirim ke WhatsApp!");
});

let toastTimer;
function showToast(msg, success = true) {
  const wrap = document.getElementById("toastWrap");
  const icon = wrap.querySelector("i");
  document.getElementById("toastText").textContent = msg.replace(/^[^a-zA-Z0-9Rr\u00C0-\u024F]+/, "").trim();
  icon.className = success ? "fas fa-check-circle" : "fas fa-exclamation-circle";
  icon.style.color = success ? "var(--green)" : "#ffa726";
  wrap.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => wrap.classList.remove("show"), 3000);
}

function shakeSize(pid) {
  const el = document.getElementById(`sizes-${pid}`);
  if (!el) return;
  el.style.animation = "none";
  void el.offsetWidth;
  el.style.animation = "shake .4s ease";
}

function resetFilters() {
  currentFilters = { brand: "all", cat: "all" };
  currentSort = "default";
  document.getElementById("sortSelect").value = "default";
  document.getElementById("searchInput").value = "";
  syncPills(currentSection, "all", "all");
  renderProducts();
}

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeCart();
    closeProductModal();
    closeCheckout();
    closeMobile();
  }
});

const styleTag = document.createElement("style");
styleTag.textContent = `
@keyframes shake {
  0%,100%{transform:translateX(0)}
  20%{transform:translateX(-6px)}
  40%{transform:translateX(6px)}
  60%{transform:translateX(-4px)}
  80%{transform:translateX(4px)}
}
`;
document.head.appendChild(styleTag);

updateCartUI();