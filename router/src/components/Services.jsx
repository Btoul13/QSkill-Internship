export default function Services() {
    return (
        <section className="max-w-5xl mx-auto px-6 text-green-900">
            <h2 className="text-3xl font-bold mb-10 text-center text-white">
                What We Offer
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="p-6  rounded-2xl bg-pink-300 shadow">
                    <h3 className="text-xl font-semibold mb-3">
                        UI/UX Study & Design
                    </h3>
                    <p>
                        Research-driven UI/UX design tailored for real-world applications and production environments.
                        We prioritize usability through structured user research and iterative design validation.
                        Accessibility standards are integrated to ensure inclusive and compliant digital experiences.
                        Visual systems are crafted to maintain consistency across platforms and touchpoints.
                        The outcome is intuitive, scalable interfaces that balance function, clarity, and aesthetics.

                    </p>
                </div>

                <div className="p-6 rounded-2xl bg-pink-300">
                    <h3 className="text-xl font-semibold mb-3">
                        App Implementation
                    </h3>
                    <p>
                        Cross-platform development of web and mobile applications using Flutter and modern frontend technologies.
                        We build unified codebases that deliver consistent performance across devices and platforms.
                        Our architecture emphasizes scalability, maintainability, and clean engineering practices.
                        Integration with APIs and backend services ensures seamless, real-world functionality.
                        The result is high-performance applications optimized for reliability and user experience.

                    </p>
                </div>
                <div className="p-6 rounded-2xl bg-pink-300">
                    <h3 className="text-xl font-semibold mb-3">
                        Testing
                    </h3>
                    <p>
                        Comprehensive testing strategies ensure application stability, performance, and reliability.
                        We implement unit, integration, and end-to-end testing to validate core functionality.
                        Automated test pipelines help detect issues early and maintain consistent quality.
                        Performance and security testing are conducted to meet production standards.
                        This rigorous approach reduces risk and supports confident, scalable releases.


                    </p>
                </div>
                <div className="p-6 rounded-2xl bg-pink-300">
                    <h3 className="text-xl font-semibold mb-3">
                        Improving
                    </h3>
                    <p>
                        Continuous improvement processes refine products through monitoring, feedback, and iteration.
                        We analyze real-world usage data to identify optimization opportunities.
                        Performance tuning enhances speed, responsiveness, and resource efficiency.
                        Regular updates incorporate new technologies and evolving best practices.
                        This commitment to improvement sustains long-term product quality and relevance.

                    </p>
                </div>
            </div>
        </section>
    );
}
