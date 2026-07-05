import { Link } from 'react-router-dom'

export default function Terms() {
  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center px-6 py-12 bg-background">
      <div className="max-w-2xl text-center">
        <h1 className="font-display text-4xl font-bold text-ink mb-6">
          Xizmat Shartlari
        </h1>
        <p className="text-body text-ink/80 leading-relaxed mb-4">
          Veb-saytimizga kirish yoki Oshxona — O'zbek An'anaviy Restoranida ovqatlanish orqali siz ushbu Xizmat Shartlariga rioya qilishga va ularga bog'lanishga rozilik bildirasiz.
        </p>
        <p className="text-body text-ink/80 leading-relaxed mb-4">
          Iltimos, xizmatlarimizdan foydalanishdan yoki bron qilishdan oldin ushbu shartlarni diqqat bilan o'qing.
        </p>
        <h2 className="font-display text-2xl font-bold text-ink mb-4 mt-8">Bron qilish</h2>
        <p className="text-body text-ink/80 leading-relaxed mb-4">
          Bron qilishni veb-saytimiz orqali, telefon orqali yoki shaxsan amalga oshirish mumkin. Biz sizni bron qilingan vaqtdan 15 daqiqa ichida yetib kelishni iltimos qilamiz. Biz stollarni bron vaqtidan 15 daqiqagacha ushlab turamiz, keyin ularni bo'shatamiz.
        </p>
        <h2 className="font-display text-2xl font-bold text-ink mb-4 mt-8">Ovqatlanish Tajribasi</h2>
        <p className="text-body text-ink/80 leading-relaxed mb-4">
          Bizning menyu buyurtmalarimiz har kuni yangi tayyorlanadi va mavjud mahsulotlarga qarab o'zgarishi mumkin. Narxlar ogohlantirmasdan o'zgartirilishi mumkin. Biz oldindan xabar berilgan taqdirda ovqatlanish cheklovlariga moslashamiz.
        </p>
        <p className="text-body text-ink/80 leading-relaxed mb-8">
          Biz ushbu shartlarni oldindan xabardirmasdan istalgan vaqtda yangilash yoki o'zgartirish huquqini o'zimizda saqlab qolamiz.
        </p>
        <div className="mt-10">
          <Link to="/" className="inline-flex items-center gap-2 magnetic-btn bg-primary text-deep px-6 py-3 rounded-full font-semibold shadow-lg">
            ← Bosh sahifaga qaytish
          </Link>
        </div>
      </div>
    </div>
  )
}
