function Education() {
  const pythonModules = [
    "Модуль 1. Типи даних у Python",
    "Модуль 2. Структури керування. Винятки",
    "Модуль 3. Функції",
    "Модуль 4. Структури даних",
    "Модуль 5. Розширена робота з рядками",
    "Модуль 6. Робота з файлами",
    "Модуль 7. Створення та встановлення пакетів, віртуальне середовище",
    "Модуль 8. Робота з датою та часом. Колекції. Comprehensions",
    "Модуль 9. Функції. Декоратори. Закриття. Перенесення",
    "Модуль 10. ООП. Основи роботи з класами"
  ];

  return (
    <section className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 text-left">
      <h2 className="text-2xl font-bold text-slate-800 mb-3 border-b-2 border-slate-100 pb-3">Освіта</h2>
      <p className="text-lg font-semibold text-slate-900">Національний університет "Львівська Політехніка"</p>
      <p className="text-slate-500 mb-10">Кібербезпека (2023 - 2027)</p>

      <h3 className="text-xl font-bold text-slate-800 mb-6">Навички Python Core</h3>
      
      <div className="flex flex-wrap justify-start gap-3 max-w-3xl">
        {pythonModules.map((module, index) => (
          <span 
            key={index} 
            className="bg-slate-50 text-slate-700 border border-slate-200 
             px-4 py-2 rounded-xl text-sm font-medium 
             hover:border-blue-400 hover:text-blue-700 hover:bg-blue-50 
             transition-all cursor-default"
          >
            {module}
          </span>
        ))}
      </div>
    </section>
  );
}

export default Education;