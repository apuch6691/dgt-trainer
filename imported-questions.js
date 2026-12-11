const importedQuestions = [
  {
    "id": "vehicle-bicycle-no-engine",
    "chapter": 0,
    "subtopic": "Понятие транспортного средства",
    "es": "Una bicicleta sin motor está preparada para circular por la vía. ¿Se considera un vehículo?",
    "ru": "Велосипед без двигателя предназначен для движения по дороге. Считается ли он транспортным средством?",
    "options": [
      "Sí",
      "No, porque carece de motor",
      "Solo si lleva un remolque"
    ],
    "optionsRu": [
      "Да",
      "Нет, поскольку у него нет двигателя",
      "Только если у него есть прицеп"
    ],
    "explanationEs": "Un vehículo no necesita motor para serlo. Una bicicleta es un vehículo.",
    "explanation": "Для понятия vehículo наличие двигателя не обязательно. Велосипед — транспортное средство.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, приложение I, п. 6–8",
    "reviewed": "2026-12-11",
    "effective": "2016-01-31",
    "answer": 0,
    "revision": "0.21.0",
    "status": "published",
    "visualReview": {
      "reason": "В условии прямо указано, что это велосипед без двигателя."
    }
  },
  {
    "id": "vehicle-tram-motor-exception",
    "chapter": 0,
    "subtopic": "Трамвай и механическое ТС",
    "es": "Un tranvía eléctrico circula sobre raíles instalados en la calle. ¿Pertenece a la definición legal de vehículo de motor?",
    "ru": "Электрический трамвай движется по рельсам на улице. Входит ли он в юридическое понятие механического транспортного средства?",
    "options": [
      "Sí, por tener motor eléctrico",
      "No, el tranvía está excluido de esa definición",
      "Sí, si transporta pasajeros"
    ],
    "optionsRu": [
      "Да, поскольку у него электродвигатель",
      "Нет, трамвай исключён из этого определения",
      "Да, если перевозит пассажиров"
    ],
    "explanationEs": "Tener motor no basta: la ley excluye expresamente a los tranvías de esa definición.",
    "explanation": "Наличие двигателя не решает вопрос само по себе: закон прямо исключает трамваи из определения vehículo de motor.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, приложение I, п. 10, 12",
    "reviewed": "2026-12-11",
    "effective": "2016-01-31",
    "answer": 1,
    "revision": "0.21.0",
    "status": "published",
    "visualReview": {
      "reason": "В условии указаны тип транспорта и движение по рельсам."
    }
  },
  {
    "id": "vehicle-motorcycle-automovil",
    "chapter": 0,
    "subtopic": "Юридическое понятие автомобиля",
    "es": "A efectos de la Ley de Tráfico, una motocicleta de 300 cm³ destinada al transporte de su conductor es…",
    "ru": "С точки зрения испанского закона о дорожном движении мотоцикл с двигателем 300 см³, предназначенный для перевозки водителя, — это…",
    "options": [
      "Un vehículo especial",
      "Un ciclomotor",
      "Un automóvil"
    ],
    "optionsRu": [
      "Специальное транспортное средство",
      "Мопед",
      "Автомобиль в юридическом смысле"
    ],
    "explanationEs": "En el sentido jurídico, automóvil incluye también las motocicletas.",
    "explanation": "Испанское юридическое понятие automóvil шире привычного русского слова «автомобиль»: оно включает мотоциклы.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, приложение I, п. 13–14",
    "reviewed": "2026-12-11",
    "effective": "2016-01-31",
    "answer": 2,
    "revision": "0.21.0",
    "status": "published",
    "visualReview": {
      "reason": "Указаны тип транспорта и объём двигателя; юридическая классификация не зависит от изображения."
    }
  },
  {
    "id": "vehicle-tractor-special-class",
    "chapter": 0,
    "subtopic": "Специальные транспортные средства",
    "es": "Un tractor agrícola autopropulsado realiza trabajos en una explotación. ¿Se clasifica como automóvil por tener motor?",
    "ru": "Самоходный сельскохозяйственный трактор выполняет работы на ферме. Считается ли он автомобилем из-за наличия двигателя?",
    "options": [
      "No, es un vehículo especial de motor",
      "Sí, cualquier vehículo con motor es un automóvil",
      "Sí, si tiene cuatro ruedas"
    ],
    "optionsRu": [
      "Нет, это специальное механическое транспортное средство",
      "Да, любое транспортное средство с двигателем — автомобиль",
      "Да, если у него четыре колеса"
    ],
    "explanationEs": "Un tractor agrícola es un vehículo especial; los vehículos especiales quedan fuera de la definición de automóvil.",
    "explanation": "Трактор относится к специальным транспортным средствам. Эта группа исключена из юридического понятия automóvil, хотя самоходный трактор имеет двигатель.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, приложение I, п. 12–13, 25, 28",
    "reviewed": "2026-12-11",
    "effective": "2016-01-31",
    "answer": 0,
    "revision": "0.21.0",
    "status": "published",
    "visualReview": {
      "reason": "В условии прямо назван сельскохозяйственный трактор."
    }
  },
  {
    "id": "vehicle-moped-design-speed",
    "chapter": 0,
    "subtopic": "Мопед или мотоцикл",
    "es": "Un vehículo de dos ruedas sin sidecar tiene un motor de combustión de 48 cm³ y una velocidad máxima por construcción de 55 km/h. ¿Cómo se clasifica?",
    "ru": "Двухколёсное транспортное средство без коляски имеет двигатель внутреннего сгорания объёмом 48 см³ и конструктивную максимальную скорость 55 км/ч. К какому виду оно относится?",
    "options": [
      "Ciclomotor",
      "Motocicleta",
      "Bicicleta"
    ],
    "optionsRu": [
      "Мопед",
      "Мотоцикл",
      "Велосипед"
    ],
    "explanationEs": "Se supera el límite de velocidad por construcción del ciclomotor, aunque la cilindrada sea pequeña.",
    "explanation": "Для двухколёсного мопеда важны оба предела. Конструктивная скорость выше 45 км/ч означает, что малый объём двигателя не позволяет отнести это ТС к мопедам.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, приложение I, п. 9.a, 14.a",
    "reviewed": "2026-12-11",
    "effective": "2016-01-31",
    "answer": 1,
    "revision": "0.21.0",
    "status": "published",
    "visualReview": {
      "reason": "Оба числовых параметра и число колёс заданы в условии."
    }
  },
  {
    "id": "vehicle-moped-engine-size",
    "chapter": 0,
    "subtopic": "Мопед или мотоцикл",
    "es": "Un vehículo de dos ruedas sin sidecar tiene un motor de combustión de 80 cm³ y una velocidad máxima por construcción de 40 km/h. ¿Qué es?",
    "ru": "Двухколёсное транспортное средство без коляски имеет двигатель внутреннего сгорания объёмом 80 см³ и конструктивную максимальную скорость 40 км/ч. Что это?",
    "options": [
      "Un ciclomotor por su velocidad",
      "Un ciclo",
      "Una motocicleta"
    ],
    "optionsRu": [
      "Мопед по скорости",
      "Велотранспорт",
      "Мотоцикл"
    ],
    "explanationEs": "La cilindrada supera los 50 cm³; basta superar uno de los dos umbrales de la definición.",
    "explanation": "Объём двигателя превышает 50 см³. Для классификации как мотоцикла достаточно превышения одного из двух порогов.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, приложение I, п. 9.a, 14.a",
    "reviewed": "2026-12-11",
    "effective": "2016-01-31",
    "answer": 2,
    "revision": "0.21.0",
    "status": "published",
    "visualReview": {
      "reason": "Объём двигателя, конструктивная скорость и число колёс заданы в условии."
    }
  },
  {
    "id": "vehicle-tourism-seats",
    "chapter": 0,
    "subtopic": "Легковой автомобиль и автобус",
    "es": "Un automóvil de cuatro ruedas, construido para transportar personas y con ocho plazas además de la del conductor, ¿puede ser un turismo?",
    "ru": "Четырёхколёсный автомобиль предназначен для перевозки людей и имеет восемь пассажирских мест помимо водительского. Может ли он быть легковым автомобилем (turismo)?",
    "options": [
      "Sí, son nueve plazas en total",
      "No, un turismo admite como máximo cinco plazas",
      "No, ocho pasajeros lo convierten necesariamente en autobús"
    ],
    "optionsRu": [
      "Да, всего девять мест",
      "Нет, легковой автомобиль может иметь максимум пять мест",
      "Нет, восемь пассажиров обязательно делают его автобусом"
    ],
    "explanationEs": "Un turismo puede tener hasta ocho plazas de pasajeros, además de la del conductor.",
    "explanation": "При определении turismo считают до восьми пассажирских мест плюс место водителя.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, приложение I, п. 15–16",
    "reviewed": "2026-12-11",
    "effective": "2016-01-31",
    "answer": 0,
    "revision": "0.21.0",
    "status": "published",
    "visualReview": {
      "reason": "Количество колёс, назначение и число мест указаны в условии."
    }
  },
  {
    "id": "vehicle-bus-ten-seats",
    "chapter": 0,
    "subtopic": "Легковой автомобиль и автобус",
    "es": "Un automóvil construido para transportar viajeros y sus equipajes dispone de diez plazas en total, incluida la del conductor. ¿Qué tipo de vehículo es según el anexo I de la Ley de Tráfico?",
    "ru": "Автомобиль предназначен для перевозки пассажиров и их багажа и имеет десять мест, включая водительское. Какой это тип ТС по приложению I закона о дорожном движении?",
    "options": [
      "Turismo",
      "Autobús o autocar",
      "Camión"
    ],
    "optionsRu": [
      "Легковой автомобиль",
      "Автобус",
      "Грузовик"
    ],
    "explanationEs": "Un autobús destinado al transporte de personas tiene más de nueve plazas contando al conductor.",
    "explanation": "Для автобуса предусмотрено более девяти мест с учётом водительского. В этой задаче их десять.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, приложение I, п. 16",
    "reviewed": "2026-12-11",
    "effective": "2016-01-31",
    "answer": 1,
    "revision": "0.21.0",
    "status": "published",
    "visualReview": {
      "reason": "Назначение транспорта и общее число мест указаны в условии."
    }
  },
  {
    "id": "vehicle-semitrailer-load-transfer",
    "chapter": 0,
    "subtopic": "Прицеп и полуприцеп",
    "es": "Un vehículo sin motor está diseñado para apoyarse parcialmente sobre el automóvil que lo arrastra, transmitiéndole una parte importante de su masa. ¿Cómo se denomina?",
    "ru": "Несамоходное транспортное средство устроено так, что частично опирается на буксирующий автомобиль и передаёт ему значительную часть своей массы. Как оно называется?",
    "options": [
      "Tractocamión",
      "Remolque que no transmite una parte sustancial de su masa al vehículo tractor",
      "Semirremolque"
    ],
    "optionsRu": [
      "Седельный тягач",
      "Прицеп, который не передаёт существенную часть своей массы тягачу",
      "Полуприцеп"
    ],
    "explanationEs": "El apoyo sobre el automóvil con transmisión de una parte sustancial de la masa caracteriza al semirremolque.",
    "explanation": "Опора на тягач с передачей существенной части массы — определяющий признак полуприцепа, а не указание на его разрешённую максимальную массу.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, приложение I, п. 22–23",
    "reviewed": "2026-12-11",
    "effective": "2016-01-31",
    "answer": 2,
    "revision": "0.21.0",
    "status": "published",
    "visualReview": {
      "reason": "Способ соединения и передача массы описаны словами."
    }
  },
  {
    "id": "vehicle-road-train-small-trailer",
    "chapter": 0,
    "subtopic": "Состав транспортных средств",
    "es": "Un turismo lleva un remolque ordinario no agrícola de 400 kg de MMA enganchado detrás. ¿Qué conjunto forman?",
    "ru": "Легковой автомобиль буксирует обычный несельскохозяйственный прицеп с разрешённой максимальной массой 400 кг. Как называется этот состав?",
    "options": [
      "Un tren de carretera",
      "Un vehículo articulado",
      "No forman un conjunto de vehículos"
    ],
    "optionsRu": [
      "Автопоезд",
      "Сочленённое транспортное средство",
      "Они не образуют состав транспортных средств"
    ],
    "explanationEs": "Un vehículo de motor enganchado a un remolque forma un tren de carretera, aunque el remolque sea ligero.",
    "explanation": "Автомобиль с обычным прицепом образует автопоезд. Небольшая масса прицепа не меняет вид состава.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, приложение I, п. 20, 21, 24.b",
    "reviewed": "2026-12-11",
    "effective": "2016-01-31",
    "answer": 0,
    "revision": "0.21.0",
    "status": "published",
    "visualReview": {
      "reason": "Типы автомобиля и прицепа и способ их соединения указаны в условии."
    }
  },
  {
    "id": "vehicle-mma-document-limit",
    "chapter": 0,
    "subtopic": "Масса транспортного средства",
    "es": "La ficha técnica indica una MMA de 2.200 kg y el vehículo cargado pesa actualmente 1.850 kg. ¿Qué cifra expresa el límite autorizado para circular con carga?",
    "ru": "В технической карточке указана MMA 2200 кг, а фактическая масса загруженной машины сейчас 1850 кг. Какое число обозначает разрешённый предел массы при движении с грузом?",
    "options": [
      "1.850 kg",
      "2.200 kg",
      "350 kg"
    ],
    "optionsRu": [
      "1850 кг",
      "2200 кг",
      "350 кг"
    ],
    "explanationEs": "La MMA es el límite autorizado; no equivale a la masa efectiva del vehículo en ese momento.",
    "explanation": "MMA — разрешённый предел массы, а не текущий результат взвешивания. Здесь 1850 кг — фактическая масса, 2200 кг — MMA.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, приложение I, п. 36–37",
    "reviewed": "2026-12-11",
    "effective": "2016-01-31",
    "answer": 1,
    "revision": "0.21.0",
    "status": "published",
    "visualReview": {
      "reason": "Обе массы указаны численно; рисунок не нужен."
    }
  },
  {
    "id": "vehicle-mixed-adaptable-seats",
    "chapter": 0,
    "subtopic": "Виды транспортных средств",
    "es": "Un automóvil está especialmente preparado para llevar mercancías o hasta nueve personas incluido el conductor, y permite sustituir parte de la carga por asientos adicionales. ¿Qué tipo describe la Ley de Tráfico?",
    "ru": "Автомобиль специально приспособлен для перевозки груза или до девяти человек с водителем, причём часть грузового пространства можно использовать для установки дополнительных сидений. Какой тип описывает закон?",
    "options": [
      "Un autobús articulado",
      "Un tractocamión",
      "Un vehículo mixto adaptable"
    ],
    "optionsRu": [
      "Сочленённый автобус",
      "Седельный тягач",
      "Смешанный адаптируемый автомобиль"
    ],
    "explanationEs": "El vehículo mixto adaptable permite alternar o combinar el transporte de personas y mercancías mediante asientos.",
    "explanation": "Vehículo mixto adaptable предназначен для гибкого использования под пассажиров и груз. Важен конструктивно предусмотренный переход между этими режимами.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, приложение I, п. 19",
    "reviewed": "2026-12-11",
    "effective": "2016-01-31",
    "answer": 2,
    "revision": "0.21.0",
    "status": "published",
    "visualReview": {
      "reason": "Назначение транспорта, число мест и возможность изменения конфигурации описаны в условии."
    }
  }
];
