'use client'; // 💡 1. 動的な動き（マウスホバーなど）を使うために必須！

import Image from "next/image";
import { motion } from "framer-motion"; // 💡 2. motionを読み込む

export default function Home() {
  const Axolotl = "Axolotl.png";

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black min-h-screen">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black">
        
        {/* 💡 3. イラスト部分：Framer Motionの motion.div に置き換え */}
        <motion.div
          className="relative w-[300px] h-[400px] mx-auto sm:mx-0"
          initial={{ rotate: 3, y: 0 }} // 最初は3度傾いている
          whileHover={{
            y: [-20, 0, -10, 0],       // 跳ねる動き
            rotate: [3, -3, 3, 0],     // 揺れる動き
            transition: {
              duration: 0.6,
              times: [0, 0.4, 0.7, 1],
              ease: "easeInOut",
            }
          }}
        >
          <Image
            src={`/${Axolotl}`}
            alt="My Illustration"
            fill
            className="object-contain"
            priority
          />
        </motion.div>

        {/* 4. 自己紹介テキスト部分（ここはそのまま活かします） */}
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left mt-10">
          <h1 className="max-w-xs text-5xl font-black leading-10 tracking-tight text-black dark:text-zinc-50">
            Hello!! I'm Greenqiqi!
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Welcome to my digital art gallery. Hover over the image to see it bounce!
          </p>
        </div>

        {/* 5. リンクボタン部分（後で自分のSNS等に変えてもOK） */}
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row mt-10">
          <div className="flex h-12 w-full items-center justify-center rounded-full bg-black px-8 text-white md:w-auto cursor-pointer">
            View Works
          </div>
          <div className="flex h-12 w-full items-center justify-center rounded-full border border-black px-8 md:w-auto cursor-pointer">
            Contact
          </div>
        </div>
      </main>
    </div>
  );
}