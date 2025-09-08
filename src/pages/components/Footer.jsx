import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";

export default function Footer() {
  const router = useRouter();
  const isRTL = router.locale === 'fa' || router.locale === 'ar';

  const switchLocale = (newLocale) => {
    const { pathname, asPath, query } = router;
    router.push({ pathname, query }, asPath, { locale: newLocale });
  };

  return (
    <div className="justify-center w-full">
    <footer
      className="fixed bottom-[40px] z-[1000] flex flex-col items-end text-white text-[12px] leading-5 space-y-1 text-right max-w-6xl px-4"
    >
      {/* یو آر ال (بالای همه) */}
      <p className="text-slate-400 text-[13px] w-full text-right text-white/50 ">
        WWW.HOMAYOUNSHAJARIAN.COM
      </p>

        {/* آیکون‌ها + زبان‌ها */}
        <div className="flex w-full justify-end gap-4 flex-row-reverse">
          
                    {/* زبان‌ها */}
          <div className="flex text-white/40 items-center gap-1.5 text-[15px] text-slate-300">
            <button 
              onClick={() => switchLocale('fa')} 
              className={`font-peyda-semibold hover:text-white transition-colors cursor-pointer  ${router.locale === 'fa' ? 'text-white' : ''}`}
            >
              فا
            </button>

            <button 
              onClick={() => switchLocale('en')} 
              className={`hover:text-white cursor-pointer transition-colors ${router.locale === 'en' ? 'text-white' : ''}`}
            >
              EN
            </button>
          </div>
          <div className="gap-0.5"></div>
          
          {/* آیکون‌های سوشال */}
          <div className="flex items-center gap-5">
            <a href="#" aria-label="Twitter" className="opacity-100 hover:opacity-100 transition">
              <Image src="/images/icons/twiter-icon.svg" alt="Twitter" width={15} height={15} />
            </a>

            <a href="#" aria-label="Instagram" className="opacity-100 hover:opacity-100 transition">
              <Image src="/images/icons/instagram-icon.svg" alt="Instagram" width={15} height={15} />
            </a>
            <a href="#" aria-label="Facebook" className="opacity-100 hover:opacity-100 transition">
              <Image src="/images/icons/facebook-icon.svg" alt="Facebook" width={9} height={9} />
            </a>
          </div>


        </div>


      {/* لینک‌های سیاست‌ها */}
      <div className="policy-links flex w-full justify-end items-center gap-4 text-[11px] text-slate-300 text-white/40">
        <Link href="/cookie-settings" className="hover:text-white transition">
          {isRTL ? 'Cookie Settings' : 'Cookie Settings'}
        </Link>
       
        <Link href="/cookie-policy" className="hover:text-white transition">
          {isRTL ? 'Cookie Policy' : 'Cookie Policy'}
        </Link>
        <Link href="/privacy-policy" className="hover:text-white transition">
          {isRTL ? 'Privacy Policy' : 'Privacy Policy'}
        </Link>

      </div>
    </footer>
    </div>
  );
}
