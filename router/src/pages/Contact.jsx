export default function Contact() {
    return (
        <div className="max-w-3xl mx-auto px-6 py-16 text-2xl text-gray-100">
            <h2 className="text-3xl font-bold mb-6 text-pink-300">Contact</h2>

            <p>Email: ANB@email.com</p>
            <p>LinkedIn / ANB@LinkedIn.com</p>

            <form className="mt-8 space-y-4">
                <input
                    type="text"
                    placeholder="Name"
                    className="w-full p-3 border rounded"
                />
                <input
                    type="email"
                    placeholder="Email"
                    className="w-full p-3 border rounded"
                />
                <textarea
                    placeholder="Message"
                    className="w-full p-3 border rounded h-32"
                />
                <button className="px-6 py-3 bg-pink-300 text-white rounded ">
                    Send
                </button>
            </form>
        </div>
    );
}
