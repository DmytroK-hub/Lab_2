function Header() {
  return (
    <header className="bg-white p-10 rounded-3xl shadow-lg shadow-slate-200 border border-slate-100 
    text-center transition-all hover:shadow-xl">
      <h1 className="text-5xl font-extrabold text-slate-950 mb-2">Дмитро Куцупера</h1>
      <p className="text-xl text-blue-600 font-semibold uppercase tracking-wider mb-8">Студент</p>
      
      <div className="flex flex-wrap justify-center gap-4 text-sm font-medium">
        <span className="bg-slate-100 text-slate-700 px-6 py-3 rounded-full">+380 968043816</span>
        <a href="mailto:kucuperadmytro@gmail.com" className="bg-blue-50 text-blue-700 px-6 py-3 rounded-full 
        hover:bg-blue-600 hover:text-white transition-all">Email</a>
        <a href="https://github.com/DmytroK-hub" target="_blank" className="bg-slate-900 text-white px-8 py-3 rounded-full 
        hover:scale-105 transition-transform inline-block">GitHub</a>
      </div>
    </header>
  )
}

export default Header