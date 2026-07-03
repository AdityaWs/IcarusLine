export default function About() {
  return (
    <>
      <div className="w-full h-18 shadow-md industrial-strip-horizontal"/>

      <main id="about" className="flex flex-col md:flex-row items-center justify-between gap-8 p-6 md:p-12 min-h-[70vh] bg-slate-50">
        <div className="w-full md:w-1/2 flex flex-col justify-center space-y-4">
          <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm">ICARUS LINE</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">About Us</h2>
          <p className="text-slate-600 leading-relaxed text-base md:text-lg text-justify">
            ICARUS LINE adalah perusahaan logistik global terkemuka yang bergerak di bidang <strong>container shipping</strong> (pengiriman kontainer). Kami menjembatani perdagangan internasional melalui jaringan rute laut yang efisien, armada kapal modern, dan integrasi rantai pasok yang andal. 
          </p>
          <p className="text-slate-600 leading-relaxed text-base md:text-lg text-justify">
            Berkomitmen pada ketepatan waktu dan keamanan kargo, kami menyediakan solusi pengiriman kontainer domestik maupun internasional guna memastikan bisnis Anda terus bergerak maju tanpa batas.
          </p>
          <div className="pt-4">
            <a className="relative border-1 w-fit p-4 px-16 mt-8 transition duration-300 ease-in-out hover:bg-blue-700 hover:border-blue-700 hover:text-white" href="#solutions">Pelajari Lebih Lanjut →</a>
          </div>
        </div>
        <div className="w-full md:w-1/2 h-full relative">
          <img 
            src="https://cdn.pixabay.com/photo/2014/10/15/16/54/container-489933_1280.jpg" 
            alt="ICARUS LINE Container Shipping" 
            className="w-full h-full object-cover"
          />
        </div>
      </main>

      <div className="w-full h-18 shadow-md industrial-strip-horizontal"/>
    </>
  )
}