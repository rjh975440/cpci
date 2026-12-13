import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 font-serif text-3xl md:text-4xl">页面未找到 / Page not found</h1>
      <p className="mt-4 max-w-md text-sm leading-7 text-stone">
        您访问的页面可能已移动或不存在。
        <br />
        The page you are looking for may have moved or no longer exists.
      </p>
      <div className="mt-8 flex gap-6 text-[11px] tracking-[0.18em]">
        <Link href="/zh" className="border-b border-ink/30 pb-1 hover:text-gold">
          中文首页
        </Link>
        <Link href="/en" className="border-b border-ink/30 pb-1 hover:text-gold">
          English home
        </Link>
      </div>
    </div>
  );
}
