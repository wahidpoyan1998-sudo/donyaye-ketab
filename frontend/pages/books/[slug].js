import { useRouter } from 'next/router'
export default function BookPage(){
  const router = useRouter()
  const { slug } = router.query
  return (
    <div>
      <h1>جزئیات کتاب</h1>
      <p>صفحهٔ نمونه برای کتاب: {slug}</p>
      <p>در نسخهٔ بعدی این صفحه از DB بارگذاری می‌شود و JSON-LD محصول به‌صورت فارسی درج خواهد شد.</p>
    </div>
  )
}
