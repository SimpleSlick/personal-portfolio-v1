import banner from "../assets/banner.webp";

const BackgroundBanner = () => {
  return (
    <section className="relative w-full overflow-hidden border border-white">
        <img src={banner} alt="Developer workspace banner" className="block h- w-full object-cover md:h-" />

        {/* dark overlay text */}
        <div className="absolute inset-0 bg-linear-to-r from-black/60 via-black/10 to-transparent"/>
        <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent"/>

        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
            <p className="text-xs tracking-[0.3rem] text-orange-300 uppercase">Hello, I&apos;m</p>
            <h1 className="mt-2 text-3xl font-bold text-white md:text-5xl">SimpleSlick</h1>
            <p className="mt-2 max-w-md text-sm text-zinc-200 md:text-base">Code. Break. Fix. Ship</p>

            <div className="mt-4 flex gap-3">
          <a
            href="https://github.com/SimpleSlick"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-black hover:bg-zinc-200"
          >
            View GitHub
          </a>
          <a
            href="#popular"
            className="rounded-full border border-white/60 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
          >
            See Projects
          </a>
        </div>
        </div>
    </section>
  )
}

export default BackgroundBanner