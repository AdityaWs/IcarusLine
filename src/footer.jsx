export default function Footer() {
    return (
        <footer>
            <div className="w-full h-18 shadow-md industrial-strip-horizontal"/>
            <div className="bg-slate-900 text-slate-300 px-6 md:px-12 py-16">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                    <div>
                        <h4 className="text-white text-2xl font-bold mb-4">ICARUS LINE</h4>
                        <p className="leading-relaxed text-sm">
                            Perusahaan logistik global terpercaya, menjembatani perdagangan internasional melalui solusi pengiriman kontainer yang efisien dan andal.
                        </p>
                    </div>

                    <div>
                        <h5 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Quick Links</h5>
                        <ul className="space-y-3 text-sm">
                            <li><a href="#about" className="hover:text-blue-400 transition">About Us</a></li>
                            <li><a href="#solutions" className="hover:text-blue-400 transition">Our Solutions</a></li>
                            <li><a href="#whyus" className="hover:text-blue-400 transition">Why Choose Us</a></li>
                            <li><a href="#contact" className="hover:text-blue-400 transition">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h5 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Services</h5>
                        <ul className="space-y-3 text-sm">
                            <li>Container Shipping</li>
                            <li>Freight Forwarding</li>
                            <li>Warehousing & Distribution</li>
                            <li>Supply Chain Solutions</li>
                        </ul>
                    </div>

                    <div>
                        <h5 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Contact</h5>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                                </svg>
                                Jakarta, Indonesia
                            </li>
                            <li className="flex items-start gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                                </svg>
                                +62 21 1234 5678
                            </li>
                            <li className="flex items-start gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                                </svg>
                                info@icarus-line.com
                            </li>
                        </ul>
                        <div className="flex gap-4 mt-6">
                            <a href="#" className="w-10 h-10 bg-slate-800 flex items-center justify-center hover:bg-blue-700 transition">
                                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
                            </a>
                            <a href="#" className="w-10 h-10 bg-slate-800 flex items-center justify-center hover:bg-blue-700 transition">
                                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                            </a>
                            <a href="#" className="w-10 h-10 bg-slate-800 flex items-center justify-center hover:bg-blue-700 transition">
                                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-2 16h-2v-6h2v6zm-1-6.891c-.607 0-1.1-.496-1.1-1.109 0-.612.492-1.109 1.1-1.109s1.1.497 1.1 1.109c0 .613-.493 1.109-1.1 1.109zM17 16h-2v-3c0-1.653-1.327-3-2.963-3-.615 0-1.185.185-1.656.504-.23.156-.438.35-.61.574-.025.027-.059.05-.085.077-.327.347-.531.773-.588 1.247L9 12.5V16H7v-6h2v.702c.414-.442 1-.702 1.695-.702C12.645 10 14 11.507 14 13.5V16h2.5v-3c0-1.086-.163-1.924-.458-2.494-.237-.46-.632-.817-1.148-1.012.357-.231.789-.399 1.293-.466.828-.11 1.82.044 2.403.41.876.55 1.328 1.67 1.328 3.066V16h-2v-3z"/></svg>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-slate-950 text-slate-400 text-sm text-center py-6 px-6 border-t-1 border-slate-800">
                <div className="max-w-7xl mx-auto">
                    <p>&copy; {new Date().getFullYear()} ICARUS LINE. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
