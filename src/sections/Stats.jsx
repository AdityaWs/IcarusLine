export default function Stats() {
    const stats = [
        { number: "150+", label: "Negara Tujuan" },
        { number: "50.000+", label: "Container / Tahun" },
        { number: "200+", label: "Rute Pelayaran" },
        { number: "99,8%", label: "Tepat Waktu" }
    ];

    return (
        <section className="bg-blue-900 py-16 md:py-20 px-6 md:px-12">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    {stats.map((stat, index) => (
                        <div key={index} className="relative">
                            <p className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.number}</p>
                            <p className="text-blue-200 text-lg">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
