export default function Services() {
    const services = [
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
                </svg>
            ),
            title: "Container Shipping",
            desc: "Layanan pengiriman kontainer laut FCL & LCL ke seluruh dunia dengan jadwal rutin dan transit time yang kompetitif."
        },
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                </svg>
            ),
            title: "Freight Forwarding",
            desc: "Solusi pengiriman barang multimodal (laut, udara, darat) yang terintegrasi dan efisien untuk bisnis Anda."
        },
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
                </svg>
            ),
            title: "Warehousing & Distribution",
            desc: "Fasilitas pergudangan strategis dengan sistem manajemen inventaris modern dan distribusi tepat waktu."
        },
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 0 0 3.75-.615A2.993 2.993 0 0 0 9.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 0 0 2.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 0 0 3.75.614m-16.5 0a3.004 3.004 0 0 1-.621-4.72l1.189-1.19A1.5 1.5 0 0 1 5.378 3h13.243a1.5 1.5 0 0 1 1.06.44l1.19 1.189a3 3 0 0 1-.621 4.72M6.75 18h3.75a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75H6.75a.75.75 0 0 0-.75.75v3.75c0 .414.336.75.75.75Z" />
                </svg>
            ),
            title: "Supply Chain Solutions",
            desc: "Konsultasi dan optimasi rantai pasok end-to-end untuk meningkatkan efisiensi dan mengurangi biaya operasional."
        }
    ];

    return (
        <section id="solutions" className="py-20 md:py-28 px-6 md:px-12 bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm">Our Services</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mt-4">Solusi Logistik Terpadu</h2>
                    <p className="text-slate-600 mt-4 max-w-2xl mx-auto text-lg">
                        Kami menyediakan berbagai layanan logistik untuk memenuhi kebutuhan pengiriman bisnis Anda, dari hulu ke hilir.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <div key={index} className="group relative bg-slate-50 p-8 transition duration-300 ease-in-out hover:bg-blue-700 hover:-translate-y-2">
                            <div className="text-blue-700 mb-6 group-hover:text-white transition duration-300">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-white transition duration-300">{service.title}</h3>
                            <p className="text-slate-600 leading-relaxed group-hover:text-white/80 transition duration-300">{service.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
