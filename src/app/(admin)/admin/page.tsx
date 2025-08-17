export default function AdminPage() {
  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Панель администратора</h1>
        <p className="text-muted-foreground mb-8">
          Добро пожаловать в административную панель. Выберите раздел из меню слева для управления содержимым сайта.
        </p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="p-6 bg-card rounded-lg border shadow-sm">
            <h2 className="text-xl font-semibold mb-2">Статистика посещений</h2>
            <p className="text-muted-foreground">Информация о посещениях скоро будет доступна.</p>
          </div>
          <div className="p-6 bg-card rounded-lg border shadow-sm">
            <h2 className="text-xl font-semibold mb-2">Последние заявки</h2>
            <p className="text-muted-foreground">Заявки будут отображаться здесь.</p>
          </div>
          <div className="p-6 bg-card rounded-lg border shadow-sm">
            <h2 className="text-xl font-semibold mb-2">Быстрый доступ</h2>
            <p className="text-muted-foreground">Часто используемые разделы.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
