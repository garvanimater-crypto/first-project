export default function Hero() {
    return (
        <section className="flex min-h-screen items-center justify-center bg-slate-950 px-6">
            <div className="max-w-6xl text-center">
                <p className="mb-4 text-sm uppercase tracking-[8px] text-cyan-400">
                    Welcome to My Portfolio
                </p>

                <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
                    Hi, I'm <span className="text-cyan-400">Garv</span>
                </h1>

                <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
                    A passionate Web Developer & Content Creator. I love building modern,
                    fast, and responsive websites using Next.js and Tailwind CSS.
                </p>

                <div className="mt-10 flex justify-center gap-5">
                    <a
                        href="#about"
                        className="rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-black transition hover:bg-cyan-300"
                    >
                        About Me
                    </a>

                    <a
                        href="#projects"
                        className="rounded-xl border border-cyan-400 px-6 py-3 font-semibold text-cyan-400 transition hover:bg-cyan-400 hover:text-black"
                    >
                        Projects
                    </a>
                </div>
            </div>
        </section>
    );
}