# ১. সব লাইব্রেরি ইন্সটল করা
npm install framer-motion clsx tailwind-merge lucide-react next-auth @auth/prisma-adapter @prisma/client axios stripe @stripe/stripe-js

# ২. ডাটাবেস পুশ করা
npx prisma db push

# ৩. সার্ভার চালু করা
echo "======= 🚀 সার্ভার চালু হচ্ছে... লিংকে ক্লিক করুন ======="
npm run dev
