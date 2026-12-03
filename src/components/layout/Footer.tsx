import Link from "next/link";

const linkClass = "text-sm font-bold uppercase text-white hover:underline underline-offset-4";
const headingClass = "mb-4 text-xs uppercase text-white/50";

export function Footer() {
  return (
    <footer id="contact" className="mt-auto bg-[#211d1f] text-white">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 py-10 md:grid-cols-4 md:gap-6 md:px-10 md:py-[60px]">
        <div>
          <h2 className={headingClass}>Union Bakery</h2>
          <ul className="flex flex-col gap-2">
            <li><Link href="/shop" className={linkClass}>Shop</Link></li>
            <li><Link href="/#group-order" className={linkClass}>Group Order</Link></li>
            <li><Link href="/#contact" className={linkClass}>FAQ</Link></li>
          </ul>
        </div>
        <div>
          <h2 className={headingClass}>Get in touch</h2>
          <ul className="flex flex-col gap-2 text-sm">
            <li>
              <span className="text-xs text-white/60">WA. </span>
              <a href="https://wa.me/6288211573980" className="font-bold hover:underline">(+62)882 1157 3980</a>
            </li>
            <li>
              <span className="text-xs text-white/60">E. </span>
              <a href="mailto:bakery@unionjkt.com" className="font-bold uppercase hover:underline">bakery@unionjkt.com</a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className={headingClass}>Connect with us</h2>
          <ul className="flex flex-col gap-2">
            <li><a href="https://instagram.com/unionjkt" className={linkClass}>@unionjkt</a></li>
            <li><a href="https://instagram.com/union.sby" className={linkClass}>@union.sby</a></li>
            <li><a href="https://wa.me/6288211573980" className={linkClass}>WhatsApp</a></li>
          </ul>
        </div>
        <div>
          <h2 className={headingClass}>Links</h2>
          <ul className="flex flex-col gap-2">
            <li><a href="#" className={linkClass}>Terms of Service</a></li>
            <li><a href="#" className={linkClass}>Privacy Policy</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto max-w-[1440px] px-4 py-4 text-xs text-white/60 md:px-10">
          © 2024 The Union Group. All rights reserved. &nbsp;Site by Antikode.
        </p>
      </div>
    </footer>
  );
}
