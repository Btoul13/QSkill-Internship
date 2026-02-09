const projects = [
    {
        title: "Smart Delivery App",
        description: "UI/UX and Flutter implementation of a logistics platform.",
    },
    {
        title: "Healthcare Dashboard",
        description: "User-centered design for a patient management system.",
    },
];

export default function Projects() {
    return (
        <section className="bg-pink-300 py-16">
            <div className="max-w-5xl mx-auto px-6">
                <h2 className="text-3xl font-bold mb-10 text-center text-green-900">
                    Selected Projects
                </h2>

                <div className="grid md:grid-cols-2 gap-8 ">
                    {projects.map((p, i) => (
                        <div key={i} className="p-6 bg-green-900 rounded-xl shadow text-white">
                            <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
                            <p>{p.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
