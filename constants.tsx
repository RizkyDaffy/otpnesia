import { Zap, Shield, Smile, Code2, Users, Coins } from 'lucide-react';
import { Feature, PricingTier, CodeSnippet, FAQItem } from './types';

export const APP_NAME = "OTPnesia";

export const FEATURES: Feature[] = [
  {
    title: "Pengiriman Cepat Kilat ",
    description: "Rata-rata waktu pengiriman di bawah 2 detik. Jangan biarkan pelanggan Anda menunggu. ",
    icon: Zap
  },
  {
    title: "Harga Ramah UMKM ",
    description: "Pay-as-you-go. Tanpa biaya tersembunyi, tanpa komitmen minimum. Sempurna untuk bisnis yang sedang berkembang. ",
    icon: Coins
  },
  {
    title: "Keamanan Terbaik ",
    description: "Enkripsi menyeluruh memastikan data pelanggan Anda tidak pernah bocor.",
    icon: Shield
  },
  {
    title: "Alat Developer",
    description: "SDK untuk Node, Python, dan perintah curl sederhana. Integrasikan dalam hitungan menit. ",
    icon: Code2
  },
  {
    title: "Pengalaman Sederhana & Menyenangkan ",
    description: "Autentikasi seharusnya tidak membosankan. Template khusus yang sesuai dengan suara merek Anda. ",
    icon: Smile
  },
  {
    title: "Skala dengan Percaya Diri",
    description: "Dari 10 hingga 10 juta pengguna, infrastruktur kami menangani beban secara otomatis. ",
    icon: Users
  }
];

export const PRICING_TIERS: PricingTier[] = [
  {
    name: "Bisnis (UMKM)",
    price: "Rp 250",
    description: "Sesuai OTP yang terkirim. Cocok untuk pengujian dan toko kecil. ",
    features: ["Tidak ada biaya bulanan", "tambahan kredit gratis/bulan ", "Dukungan Komunitas ", "Analisis Dasar"],
    cta: "Start Building",
    highlight: false
  },
  {
    name: "Startup",
    price: "Rp 180",
    description: "Sesuai OTP yang terkirim. Untuk meningkatkan skala startup dan aplikasi. ",
    features: ["Diskon volume", "Rute Pengiriman Prioritas ", "Dukungan Email", "Analisis Lanjutan", "ID Pengirim Kustom"],
    cta: "Go Pro",
    highlight: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Solusi khusus untuk kebutuhan volume tinggi. ",
    features: ["Manajer Akun Khusus ", "Jaminan SLA", "Dukungan 24/7", "Nomor Kustom"],
    cta: "Contact Sales",
    highlight: false
  }
];

export const CODE_SNIPPETS: CodeSnippet[] = [
  {
    language: 'node',
    label: 'Node.js',
    code: `import { OTPnesia } from 'OTPnesia-sdk';

const client = new OTPnesia(process.env.API_KEY);

// Send OTP in 3 lines of code
const response = await client.otp.send({
  to: '+6281234567890',
  appName: 'Kopi Kenangan',
  length: 6
});

console.log('OTP Sent:', response.id);`
  },
  {
    language: 'python',
    label: 'Python',
    code: `from OTPnesia import OTPnesiaClient

client = OTPnesiaClient(api_key="your_api_key")

# Simple, pythonic interface
response = client.otp.send(
    to="+6281234567890",
    app_name="Toko Sebelah",
    length=6
)

print(f"Delivery status: {response.status}")`
  },
  {
    language: 'curl',
    label: 'cURL',
    code: `curl -X POST https://api.OTPnesia.com/v1/otp \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "to": "+6281234567890",
    "appName": "My Startup",
    "length": 6
  }'`
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Apa yang membedakan OTPnesia dengan SMS OTP standar? ",
    answer: "OTPnesia menggunakan infrastruktur WhatsApp yang secara signifikan lebih cepat, lebih murah (terutama untuk nomor internasional), dan lebih aman daripada jaringan SMS tradisional. "
  },
  {
    question: "Apakah saya memerlukan Akun WhatsApp Business? ",
    answer: "Tidak! Anda dapat langsung menggunakan kumpulan nomor bisnis terverifikasi kami. Jika Anda menginginkan ID pengirim bermerek Anda sendiri (misalnya 'YourBrand'), Anda dapat meningkatkan ke paket Growth. "
  },
  {
    question: "Apakah ada uji coba gratis? ",
    answer: "Ya, setiap akun baru mendapatkan 500 kredit otp gratis untuk menguji kecepatan pengiriman dan integrasi API kami. Tidak perlu kartu kredit. "
  },
  {
    question: "Apa yang terjadi jika pengguna tidak memiliki WhatsApp? ",
    answer: "API kami secara otomatis mendeteksi kegagalan pengiriman. Anda dapat mengonfigurasi fallback ke SMS menggunakan titik akhir API yang sama, memastikan tingkat pengiriman 100%. "
  },
  {
    question: "Bisakah saya menggunakan ini untuk pesan pemasaran? ",
    answer: "ga bisa kocag, OTPnesia hanya untuk otentikasi transaksi (OTP) dan notifikasi. Pesan pemasaran tidak didukung untuk menjaga reputasi pengiriman kami yang tinggi. "
  }
];
