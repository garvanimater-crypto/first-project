export default function About() {
    return (
        <section
            id="about"
            className="bg-black px-6 py-24 text-white"
        >
            <div className="mx-auto max-w-5xl">
                <h2 className="mb-10 text-center text-4xl font-bold">
                    About Me
                </h2>

                <div className="rounded-3xl border border-neutral-800 bg-neutral-900/40 p-10 shadow-xl">
                    <p className="text-lg leading-8 text-neutral-300">
                        Hello! I'm Garv, an aspiring Full Stack Web Developer and Content
                        Creator. I enjoy building beautiful, fast, and responsive websites
                        with modern technologies like Next.js, React, and Tailwind CSS.
                    </p>

                    <p className="mt-6 text-lg leading-8 text-neutral-300">
                        My goal is to become a professional software engineer while sharing
                        my learning journey on YouTube. I'm constantly learning new skills
                        and building projects to improve every day.
                    </p>
                </div>
            </div>
        </section>
    );
}