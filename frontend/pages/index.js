import Link from 'next/link'

export default function Home() {
  return (
    <div>
      <h1>خوش آمدید به دنیای کتاب</h1>
      <p>فروشگاه آنلاین کتاب‌های چاپی و دیجیتال — تما�� رابط کاربری به زبان فارسی است.</p>

      <section className="card" style={{marginTop:16}}>
        <h2>ویژگی‌ها</h2>
        <ul>
          <li>فروش کتاب‌های چاپی و PDF</li>
          <li>مدیریت محصولات و دسته‌بندی‌ها از پنل ادمین</li>
          <li>سفارش از طریق واتساپ با پیام‌های از پیش‌پرشده</li>
          <li>پشتیبانی SEO و sitemap</li>
        </ul>
        <Link href="/books"><a className="btn" style={{display:'inline-block',marginTop:12,padding:'8px 14px',background:'#0f766e',color:'#fff',borderRadius:8}}>مشاهدهٔ کتاب‌ها</a></Link>
      </section>
    </div>
  )
}
