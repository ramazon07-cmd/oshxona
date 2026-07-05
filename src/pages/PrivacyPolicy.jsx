import { Link } from 'react-router-dom'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center px-6 py-12 bg-background">
      <div className="max-w-2xl text-center">
        <h1 className="font-display text-4xl font-bold text-ink mb-6">
          Maxfiylik Siyosati
        </h1>
        <p className="text-body text-ink/80 leading-relaxed mb-4">
          Oshxona — O'zbek An'anaviy Restoranida biz sizning maxfiyligingizni hurmat qilamiz va shaxsiy ma'lumotlaringizni himoya qilishga vafo qilamiz.
        </p>
        <p className="text-body text-ink/80 leading-relaxed mb-4">
          Ushbu maxfiylik siyosati bizning restoraniga tashrif buyurganingizda, veb-saytimizdan foydalanганingizda yoki platformamiz orqali bron qilganingizda ma'lumotlaringizni qanday yig'ish, ishlatish, oshkor etish va himoya qilishni tushuntiradi.
        </p>
        <p className="text-body text-ink/80 leading-relaxed mb-6">
          Iltimos, ushbu maxfiylik siyosatini diqqat bilan o'qing. Agar siz ushbu maxfiylik siyosatining shartlari bilan rozi bo'lmasangiz, iltimos, veb-saytimizga kirmang.
        </p>
        <h2 className="font-display text-2xl font-bold text-ink mb-4 mt-8">Biz Yig'adigan Ma'lumotlar</h2>
        <p className="text-body text-ink/80 leading-relaxed mb-4">
          Bron qilganingizda yoki biz bilan bog'langaningizda, biz sizning ismingiz, elektron pochta manzilingiz, telefon raqamingiz, mehmonlar soni va ovqatlanish afzalliklaringizni yig'ishimiz mumkin. Ushbu ma'lumotlar faqat bron qilishingizni bajarish va xizmatlarimizni yaxshilash uchun ishlatiladi.
        </p>
        <h2 className="font-display text-2xl font-bold text-ink mb-4 mt-8">Biz Ma'lumotlaringizni Qanday Ishlatamiz</h2>
        <p className="text-body text-ink/80 leading-relaxed mb-4">
          Biz sizning ma'lumotlaringizni bron qilishlarni qayta ishlash, ovqatlanish tajribangiz haqida siz bilan bog'lanish va restoran xizmatlarimizni yaxshilash uchun ishlatamiz. Biz shaxsiy ma'lumotlaringizni marketing maqsadlarida uchinchi tomonlarga sotmaymiz yoki ulashmaymiz.
        </p>
        <p className="text-body text-ink/80 leading-relaxed mb-8">
          Biz ushbu maxfiylik siyosatini istalgan vaqtda o'zgartirish huquqini o'zimizda saqlab qolamiz, shuning uchun uni tez-tez ko'rib chiqing. O'zgarishlar va tushuntirishlar veb-saytda e'lon qilingandan darhol kuchga kiradi.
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
