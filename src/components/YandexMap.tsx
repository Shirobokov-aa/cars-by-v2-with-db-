import React from "react";

const YandexMap: React.FC = () => {
  return (
    <div style={{ position: "relative", overflow: "hidden", width: "100%",  margin: "0 auto" }}>
      <a
        href="https://yandex.ru/maps/2/saint-petersburg/?utm_medium=mapframe&utm_source=maps"
        className="text-gray-300 text-xs absolute top-0"
      >
        Санкт‑Петербург
      </a>
      <a
        href="https://yandex.ru/maps/2/saint-petersburg/stops/1887845481/?indoorLevel=1&ll=30.361388%2C59.931424&tab=overview&utm_medium=mapframe&utm_source=maps&z=17.15"
        className="text-gray-300 text-xs absolute top-4"
      >
        Площадь Восстания — Яндекс Карты
      </a>
      <iframe
        src="https://yandex.ru/map-widget/v1/?indoorLevel=1&ll=30.361388%2C59.931424&masstransit%5BstopId%5D=1887845481&mode=masstransit&tab=overview&z=17.15&scroll=false"
        width="100%"
        height="600"
        frameBorder="1"
        allowFullScreen
        className="relative"
      ></iframe>
    </div>
  );
};

export default YandexMap;
