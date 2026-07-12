export default function Hero() {
    return (
        <section className="flex min-h-screen items-center justify-center bg-black px-6">
            <div className="max-w-6xl text-center">
                <p className="mb-4 text-sm uppercase tracking-[8px] text-neutral-400">
                    Welcome to My Portfolio
                </p>

                <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
                    Hi, I'm <span className="text-white">Garv</span>
                </h1>

                <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-300">
                    A passionate Web Developer & Content Creator. I love building modern,
                    fast, and responsive websites using Next.js and Tailwind CSS.
                </p>

                <div className="mt-10 flex justify-center gap-5">
                    <a
                        href="#about"
                        className="rounded-xl bg-white px-6 py-3 font-semibold text-black transition hover:bg-neutral-200"
                    >
                        About Me
                    </a>

                    <a
                        href="#projects"
                        className="rounded-xl border border-white px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-black"
                    >
                        Projects
                    </a>
                </div>
            </div>
        </section>
    );
}