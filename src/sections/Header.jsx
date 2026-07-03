export default function Header() {
    return (
      <header className="flex flex-col xl:flex-row xl:h-screen">
        <div className="w-full xl:w-3/7 pt-32 h-fit xl:h-screen flex flex-col justify-end p-8 relative">
          <div className="absolute left-0 top-0 -translate-1/2 aspect-square w-1/1 bg-sky-100 rounded-full blur-3xl"></div>
          <h1 className="relative text-[12cqi]/[1.2] md:text-[6cqi]/[1.2] mb-8 font-medium">Powering International Shipping</h1>
          <p className="relative text-3xl font-bold">ICARUS LINE</p>
          <a className="relative border-1 w-fit p-4 px-16 mt-8 transition duration-300 ease-in-out hover:bg-blue-700 hover:border-blue-700 hover:text-white" href="#solutions">learn more →</a>
        </div>
        <div className="w-full xl:w-4/7 xl:h-screen relative">
          <div className="absolute left-0 top-0 h-screen w-24 industrial-strip hidden xl:block"></div>
          <div className="w-full h-18 shadow-md industrial-strip-horizontal xl:hidden"/>
          <img className="xl:h-screen object-center object-cover" src="https://cdn.pixabay.com/photo/2021/09/16/21/27/container-ship-6631117_1280.jpg" alt="A photo of a container ship" />
        </div>
      </header>
    )
}