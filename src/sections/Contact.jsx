export default function Contact() {
    return (
        <section id="contact" className="py-20 md:py-28 px-6 md:px-12 bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm">Contact</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mt-4">Hubungi Kami</h2>
                    <p className="text-slate-600 mt-4 max-w-2xl mx-auto text-lg">
                        Siap mengirimkan barang Anda ke seluruh dunia? Hubungi tim kami untuk konsultasi gratis.
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-12">
                    <div className="w-full lg:w-3/5">
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Nama Lengkap</label>
                                    <input type="text" className="w-full border-1 border-zinc-300 p-4 focus:outline-none focus:border-blue-700 transition" placeholder="John Doe" />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
                                    <input type="email" className="w-full border-1 border-zinc-300 p-4 focus:outline-none focus:border-blue-700 transition" placeholder="john@example.com" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Telepon</label>
                                <input type="tel" className="w-full border-1 border-zinc-300 p-4 focus:outline-none focus:border-blue-700 transition" placeholder="+62 812 3456 7890" />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Pesan</label>
                                <textarea rows={5} className="w-full border-1 border-zinc-300 p-4 focus:outline-none focus:border-blue-700 transition resize-none" placeholder="Jelaskan kebutuhan pengiriman Anda..."></textarea>
                            </div>
                            <button type="submit" className="border-1 border-blue-700 bg-blue-700 text-white p-4 px-12 font-semibold transition duration-300 ease-in-out hover:bg-blue-800 hover:border-blue-800">
                                Kirim Pesan →
                            </button>
                        </form>
                    </div>

                    <div className="w-full lg:w-2/5 space-y-8">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 mb-4">Kantor Pusat</h3>
                            <div className="space-y-4 text-slate-600">
                                <div className="flex items-start gap-4">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-blue-700 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                                    </svg>
                                    <span>Jl. Merdeka No. 123, Jakarta Pusat 10110, Indonesia</span>
                                </div>
                                <div className="flex items-start gap-4">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-blue-700 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                                    </svg>
                                    <span>+62 21 1234 5678</span>
                                </div>
                                <div className="flex items-start gap-4">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-blue-700 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                                    </svg>
                                    <span>info@icarus-line.com</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-lg font-bold text-slate-900 mb-4">Jam Operasional</h3>
                            <div className="space-y-2 text-slate-600">
                                <p>Senin - Jumat: 08.00 - 18.00</p>
                                <p>Sabtu: 08.00 - 14.00</p>
                                <p className="text-blue-700 font-semibold">Minggu & Hari Libur: Tutup</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
