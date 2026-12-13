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
  },
  {
    "id": "priority-clear-junction-red",
    "chapter": 7,
    "subtopic": "Освобождение перекрёстка",
    "es": "Su turismo quedó detenido dentro de un cruce con semáforos y estorba al tráfico transversal. Aunque el semáforo de su dirección está rojo, puede salir sin interferir con los usuarios autorizados a avanzar. ¿Qué debe hacer?",
    "ru": "Ваша машина остановилась внутри перекрёстка со светофорами и мешает поперечному движению. Хотя для вашего направления горит красный, вы можете освободить перекрёсток, не мешая участникам, которым разрешено движение. Как поступить?",
    "options": [
      "Salir del cruce sin esperar al verde",
      "Permanecer inmóvil hasta el siguiente verde",
      "Dar marcha atrás obligatoriamente hasta la línea de detención"
    ],
    "optionsRu": [
      "Освободить перекрёсток, не дожидаясь зелёного",
      "Оставаться на месте до следующего зелёного",
      "Обязательно сдать назад до стоп-линии"
    ],
    "explanationEs": "Debe despejar el cruce si puede hacerlo sin entorpecer a quienes tienen el paso permitido. No se trata de entrar en un cruce con luz roja ni de retroceder obligatoriamente.",
    "explanation": "Если можно никому не помешать, нужно освободить уже занятый перекрёсток. Это не разрешение въезжать на красный и не обязанность сдавать назад.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a59",
    "article": "RGC, art. 59.2",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 0,
    "revision": "0.22.0",
    "status": "published",
    "visualReview": {
      "reason": "Положение внутри перекрёстка, помеха и возможность безопасного выезда прямо указаны."
    }
  },
  {
    "id": "priority-roadworks-waiting-queue",
    "chapter": 7,
    "subtopic": "Очередь перед дорожными работами",
    "es": "Al llegar a un tramo en reparación, encuentra un coche esperando para pasar en su mismo sentido. No hay ninguna indicación que le autorice a adelantarlo. ¿Dónde debe colocarse?",
    "ru": "Подъехав к ремонтируемому участку дороги, вы видите автомобиль, который уже ждёт проезда в вашем направлении. Указаний, разрешающих опередить его, нет. Где нужно остановиться?",
    "options": [
      "A su izquierda, para aprovechar el espacio",
      "Detrás de él, lo más cerca posible del borde derecho",
      "Delante de él, si su turismo es más pequeño"
    ],
    "optionsRu": [
      "Слева от него, чтобы использовать свободное место",
      "Позади него, как можно ближе к правому краю",
      "Перед ним, если ваш автомобиль меньше"
    ],
    "explanationEs": "La llegada posterior obliga a guardar el turno detrás del vehículo que espera y a facilitar el paso arrimándose a la derecha. El tamaño del coche no concede una excepción.",
    "explanation": "Кто приехал позже, занимает место за уже ожидающим автомобилем и по возможности держится у правого края. Размер машины не даёт права проехать без очереди.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a60",
    "article": "RGC, art. 60.4",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 1,
    "revision": "0.22.0",
    "status": "published",
    "visualReview": {
      "reason": "Очередность прибытия и направление движения описаны словами."
    }
  },
  {
    "id": "priority-roadworks-personnel",
    "chapter": 7,
    "subtopic": "Регулирование проезда при ремонте",
    "es": "En un tramo estrecho por obras, un trabajador encargado de regular el paso le indica que espere. Usted había llegado antes que el coche que viene de frente. ¿Qué debe hacer?",
    "ru": "На узком участке с дорожными работами сотрудник, отвечающий за регулирование проезда, просит вас подождать. Вы прибыли раньше встречного автомобиля. Как поступить?",
    "options": [
      "Pasar por haber llegado primero",
      "Elegir libremente si espera o pasa",
      "Esperar según la indicación del trabajador"
    ],
    "optionsRu": [
      "Проехать, поскольку вы прибыли первым",
      "Самостоятельно решить, ждать или ехать",
      "Подождать согласно указанию сотрудника"
    ],
    "explanationEs": "Las instrucciones del personal que organiza el paso en las obras son obligatorias. Haber llegado primero no permite ignorarlas.",
    "explanation": "Указания сотрудников, регулирующих проезд в зоне ремонта, обязательны. Более раннее прибытие не позволяет их игнорировать.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a60",
    "article": "RGC, art. 60.5",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 2,
    "revision": "0.22.0",
    "status": "published",
    "visualReview": {
      "reason": "Роль сотрудника и его указание определены в условии."
    }
  },
  {
    "id": "priority-bridge-yield-side",
    "chapter": 7,
    "subtopic": "Разъезд на узком мосту",
    "es": "Dos turismos se encuentran en un puente donde no caben ambos a la vez. En la entrada que usted utilizó había una señal de prioridad al sentido contrario. No hay agente ni otra señal que altere la situación. ¿Quién debe retroceder para resolver el encuentro?",
    "ru": "Две легковые машины встретились на мосту, где невозможно разъехаться. При вашем въезде был знак преимущества встречного движения. Регулировщика и других изменяющих ситуацию сигналов нет. Кто должен сдать назад, чтобы разъехаться?",
    "options": [
      "Usted",
      "El conductor que circula en sentido contrario",
      "El conductor del coche más largo, en todo caso"
    ],
    "optionsRu": [
      "Вы",
      "Водитель встречной машины",
      "В любом случае водитель более длинной машины"
    ],
    "explanationEs": "La señal de su acceso determina que debe facilitar el paso al otro turismo, incluso retrocediendo para resolver el encuentro. La longitud no sustituye la señalización.",
    "explanation": "Знак при вашем въезде обязывает пропустить встречный автомобиль, при необходимости сдав назад. Длина машины не отменяет действие знака.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a61",
    "article": "RGC, art. 61.2",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 0,
    "revision": "0.22.0",
    "status": "published",
    "visualReview": {
      "reason": "Значение знака названо; распознавание изображения знака не проверяется."
    }
  },
  {
    "id": "priority-narrow-van-car",
    "chapter": 7,
    "subtopic": "Очередность разъезда разных видов транспорта",
    "es": "Un furgón y un turismo sin remolque se encuentran en un estrechamiento llano. No pueden cruzarse, no se sabe cuál entró primero y no hay señales ni personal que regule el paso. ¿A cuál corresponde la preferencia por su clase?",
    "ru": "Фургон и легковой автомобиль без прицепа встретились на узком ровном участке. Разъехаться невозможно, неизвестно, кто въехал первым, знаков и регулировщиков нет. Кто имеет преимущество по виду транспорта?",
    "options": [
      "Al turismo",
      "Al furgón",
      "A cualquiera, porque tienen la misma prioridad"
    ],
    "optionsRu": [
      "Легковой автомобиль",
      "Фургон",
      "Любой из них, поскольку преимущество одинаковое"
    ],
    "explanationEs": "En la clasificación prevista para resolver este encuentro, el furgón tiene preferencia sobre el turismo sin remolque. Esta clasificación se usa cuando no puede determinarse quién entró primero y no hay señalización aplicable.",
    "explanation": "В предусмотренной для таких ситуаций очередности фургон имеет преимущество перед легковой машиной без прицепа. Эта очередность применяется, когда нельзя определить, кто въехал первым, и нет регулирующих сигналов.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a62",
    "article": "RGC, art. 62.1.f y g",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 1,
    "revision": "0.22.0",
    "status": "published",
    "visualReview": {
      "reason": "Типы машин, невозможность разъезда и отсутствие установленной очередности заданы в тексте."
    }
  },
  {
    "id": "priority-narrow-trailer-light",
    "chapter": 7,
    "subtopic": "Очередность разъезда с лёгким прицепом",
    "es": "Un turismo arrastra un remolque de 600 kg de MMA y se encuentra con un camión rígido en un estrechamiento llano. No caben los dos, se desconoce quién entró primero y no hay señales ni regulación del paso. ¿Quién tiene preferencia por su clase?",
    "ru": "Легковая машина с прицепом разрешённой максимальной массой 600 кг встретилась с грузовиком без прицепа на узком ровном участке. Разъехаться невозможно, неизвестно, кто въехал первым, знаков и регулирования нет. Кто имеет преимущество по виду транспорта?",
    "options": [
      "El camión, por ser más pesado",
      "Ambos tienen la misma prioridad",
      "El turismo con remolque"
    ],
    "optionsRu": [
      "Грузовик, поскольку он тяжелее",
      "Оба имеют одинаковое преимущество",
      "Легковой автомобиль с прицепом"
    ],
    "explanationEs": "La categoría de turismos con remolque de hasta 750 kg de MMA precede a la de camiones. No basta comparar las masas reales de los vehículos.",
    "explanation": "Легковая машина с прицепом разрешённой максимальной массой до 750 кг включительно стоит выше грузовика в установленной очередности. Сравнивать только фактическую массу машин нельзя.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a62",
    "article": "RGC, art. 62.1.d y f",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 2,
    "revision": "0.22.0",
    "status": "published",
    "visualReview": {
      "reason": "Вид состава и разрешённая максимальная масса прицепа указаны точно."
    }
  },
  {
    "id": "priority-narrow-equal-distance-width",
    "chapter": 7,
    "subtopic": "Разъезд машин одного вида",
    "es": "Dos turismos de igual longitud y MMA pero de distinta anchura se encuentran en un estrechamiento llano sin señales ni regulación. No se sabe cuál entró primero y ambos tendrían que retroceder exactamente la misma distancia. ¿Cuál tiene preferencia?",
    "ru": "Две легковые машины одинаковой длины и разрешённой максимальной массы, но разной ширины встретились на узком ровном участке без знаков и регулирования. Неизвестно, кто въехал первым; обеим пришлось бы сдавать назад на одинаковое расстояние. У какой преимущество?",
    "options": [
      "La más ancha",
      "La más estrecha",
      "La que tenga menos ocupantes"
    ],
    "optionsRu": [
      "У более широкой",
      "У более узкой",
      "У той, где меньше людей"
    ],
    "explanationEs": "Si son del mismo tipo y la distancia de retroceso coincide, se comparan la anchura, la longitud o la MMA. Como los demás datos son iguales, la mayor anchura resuelve este caso.",
    "explanation": "При одинаковом типе транспорта и равном расстоянии для движения назад учитывают ширину, длину или разрешённую максимальную массу. Здесь все другие параметры равны, поэтому преимущество у более широкой машины.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a62",
    "article": "RGC, art. 62.1, último párrafo",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 0,
    "revision": "0.22.0",
    "status": "published",
    "visualReview": {
      "reason": "Все параметры сравнения заданы, поэтому схема не нужна."
    }
  },
  {
    "id": "priority-slope-seven-threshold",
    "chapter": 7,
    "subtopic": "Порог крутого уклона",
    "es": "¿A partir de qué inclinación se considera que un tramo tiene gran pendiente a efectos de la preferencia de paso en estrechamientos?",
    "ru": "Начиная с какого уклона участок считается участком с большим уклоном для определения преимущества при разъезде в узком месте?",
    "options": [
      "Del 5 %",
      "Del 7 %",
      "Del 10 %"
    ],
    "optionsRu": [
      "С 5 %",
      "С 7 %",
      "С 10 %"
    ],
    "explanationEs": "El umbral reglamentario es el 7 %, incluido. El 5 % queda por debajo; no es necesario alcanzar el 10 %.",
    "explanation": "Порог составляет 7 % включительно. Уклон 5 % ниже этого порога, а ждать достижения 10 % не нужно.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a63",
    "article": "RGC, art. 63.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 1,
    "revision": "0.22.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется числовой порог, а не определение уклона по рисунку."
    }
  },
  {
    "id": "priority-ambulance-no-urgent",
    "chapter": 7,
    "subtopic": "Статус транспорта срочных служб",
    "es": "Una ambulancia circula de regreso a su base sin realizar un servicio urgente. ¿Tiene preferencia especial por el mero hecho de ser una ambulancia?",
    "ru": "Скорая помощь возвращается на базу, не выполняя срочного вызова. Имеет ли она особое преимущество только потому, что это машина скорой помощи?",
    "options": [
      "Sí, en todos sus desplazamientos",
      "Sí, únicamente fuera de poblado",
      "No, debe aplicar las reglas ordinarias de prioridad"
    ],
    "optionsRu": [
      "Да, при любых поездках",
      "Да, только вне населённого пункта",
      "Нет, действуют обычные правила преимущества"
    ],
    "explanationEs": "El régimen especial depende de que se esté prestando un servicio urgente. El tipo de vehículo por sí solo no da prioridad en un desplazamiento ordinario.",
    "explanation": "Особое преимущество связано с выполнением срочного вызова. Сам по себе статус машины скорой помощи не даёт преимущества при обычной поездке.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a67",
    "article": "RGC, art. 67.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 2,
    "revision": "0.22.0",
    "status": "published",
    "visualReview": {
      "reason": "Отсутствие срочного вызова указано прямо."
    }
  },
  {
    "id": "priority-emergency-agent-order",
    "chapter": 7,
    "subtopic": "Срочные службы и регулировщик",
    "es": "Un vehículo de bomberos en servicio urgente se aproxima a un cruce. Un agente de circulación le ordena detenerse. ¿Puede el conductor ignorar esa orden por tratarse de una urgencia?",
    "ru": "Пожарная машина на срочном вызове подъезжает к перекрёстку. Регулировщик приказывает ей остановиться. Может ли водитель проигнорировать это указание из-за срочности вызова?",
    "options": [
      "No, debe obedecer al agente",
      "Sí, si lleva encendida la señal luminosa especial",
      "Sí, siempre que circule despacio"
    ],
    "optionsRu": [
      "Нет, он обязан выполнить указание регулировщика",
      "Да, если включён специальный световой сигнал",
      "Да, если едет медленно"
    ],
    "explanationEs": "Incluso en un servicio urgente, las órdenes de los agentes siguen siendo obligatorias. La señal luminosa y una velocidad baja no crean una excepción.",
    "explanation": "Даже при срочном вызове указания регулировщика обязательны. Включённый маячок и низкая скорость не создают исключения.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a68",
    "article": "RGC, art. 68.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 0,
    "revision": "0.22.0",
    "status": "published",
    "visualReview": {
      "reason": "Указание регулировщика сообщено словами; распознавание жеста не проверяется."
    }
  },
  {
    "id": "priority-emergency-light-alone",
    "chapter": 7,
    "subtopic": "Световой и звуковой сигналы срочных служб",
    "es": "Un vehículo de asistencia sanitaria realiza un servicio urgente con su señal luminosa especial activada, pero sin sirena. El conductor ha comprobado que prescindir de la señal acústica no supone peligro para otros usuarios. ¿Es reglamentario?",
    "ru": "Машина медицинской помощи выполняет срочный вызов с включённым специальным световым сигналом, но без сирены. Водитель убедился, что отсутствие звукового сигнала не создаёт опасности для других участников. Допустимо ли это?",
    "options": [
      "No, la sirena es obligatoria en todo momento",
      "Sí, en esas condiciones debe usar solo la señal luminosa especial",
      "No, salvo si el vehículo permanece estacionado"
    ],
    "optionsRu": [
      "Нет, сирена обязательна в любой момент",
      "Да, в этих условиях он обязан использовать только специальный световой сигнал",
      "Нет, кроме случая стоянки автомобиля"
    ],
    "explanationEs": "Si omitir la sirena no entraña peligro para los demás, el conductor debe utilizar únicamente la señal luminosa especial. La ausencia de sirena en ese caso es compatible con el servicio prioritario.",
    "explanation": "Если отсутствие сирены не создаёт опасности для других участников, водитель обязан использовать только специальный световой сигнал. В таких условиях машина на срочном вызове сохраняет преимущество.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a68",
    "article": "RGC, art. 68.2, segundo párrafo",
    "effective": "2025-07-01",
    "reviewed": "2026-12-11",
    "answer": 1,
    "revision": "0.22.0",
    "status": "published",
    "visualReview": {
      "reason": "Вид службы, срочность, световой сигнал и отсутствие опасности прямо определены."
    }
  },
  {
    "id": "priority-private-urgent-red",
    "chapter": 7,
    "subtopic": "Срочная перевозка на обычной машине",
    "es": "Por circunstancias especialmente graves y sin otro medio disponible, un conductor realiza en su turismo un traslado urgente de los previstos para los servicios prioritarios. Ha advertido de la situación con las luces de emergencia y avisos acústicos intermitentes. Al llegar a un semáforo rojo, ¿qué debe hacer?",
    "ru": "Из-за чрезвычайно серьёзных обстоятельств и отсутствия другого способа водитель выполняет на обычной легковой машине срочную перевозку, обычно осуществляемую специальной службой. Он предупреждает остальных аварийной сигнализацией и прерывистыми звуковыми сигналами. Что делать у красного светофора?",
    "options": [
      "Pasar si ha avisado con el claxon",
      "Pasar si el cruce está vacío",
      "Respetar el semáforo rojo"
    ],
    "optionsRu": [
      "Проехать, если он предупредил звуковым сигналом",
      "Проехать, если перекрёсток пуст",
      "Выполнить требование красного сигнала"
    ],
    "explanationEs": "Un turismo que realiza excepcionalmente ese traslado no adquiere las exenciones de un vehículo prioritario. Su conductor sigue obligado a respetar las normas, en especial las de los cruces.",
    "explanation": "Обычная машина, выполняющая такую исключительную перевозку, не получает особых прав транспорта срочных служб. Водитель обязан соблюдать правила, особенно на перекрёстках.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a70",
    "article": "RGC, art. 70.1 y 2",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 2,
    "revision": "0.22.0",
    "status": "published",
    "visualReview": {
      "reason": "Описаны исключительные обстоятельства, тип автомобиля, предупреждающие сигналы и состояние светофора."
    }
  },
  {
    "id": "parking-exact-two-minutes",
    "chapter": 6,
    "subtopic": "Detención / parada / estacionamiento",
    "es": "En un lugar autorizado, un conductor espera voluntariamente a su acompañante durante exactamente dos minutos sin salir del coche. ¿Cómo se clasifica esa inmovilización?",
    "ru": "В разрешённом месте водитель по своей воле ждёт спутника ровно две минуты, не выходя из машины. Как называется эта ситуация по правилам?",
    "options": [
      "Estacionamiento",
      "Parada",
      "Detención por necesidades del tráfico"
    ],
    "optionsRu": [
      "Стоянка",
      "Остановка",
      "Вынужденная остановка из-за условий движения"
    ],
    "explanationEs": "Para ser parada, la espera voluntaria debe durar menos de dos minutos y el conductor no puede abandonar el vehículo. A los dos minutos ya es estacionamiento; no hay una causa que obligue a detenerse.",
    "explanation": "Для остановки (parada) требуется время строго меньше двух минут и водитель не должен покидать автомобиль. Ровно две минуты — уже стоянка (estacionamiento). Причины для вынужденной остановки нет.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, anexo I, conceptos 81 y 82",
    "effective": "2016-01-31",
    "reviewed": "2026-12-11",
    "answer": 0,
    "revision": "0.23.0",
    "status": "published",
    "visualReview": {
      "reason": "Время, добровольный характер и присутствие водителя указаны."
    }
  },
  {
    "id": "parking-driver-leaves-kiosk",
    "chapter": 6,
    "subtopic": "Detención / parada / estacionamiento",
    "es": "El conductor deja voluntariamente su coche y entra en un quiosco durante 35 segundos. ¿Qué situación es, aunque regrese enseguida?",
    "ru": "Водитель добровольно оставляет автомобиль и заходит в киоск на 35 секунд. Как называется такая ситуация, даже если он сразу возвращается?",
    "options": [
      "Parada porque dura menos de dos minutos",
      "Detención porque es una gestión rápida",
      "Estacionamiento"
    ],
    "optionsRu": [
      "Остановка, поскольку прошло меньше двух минут",
      "Вынужденная остановка, поскольку дело быстрое",
      "Стоянка"
    ],
    "explanationEs": "Al abandonar el coche, ya no se cumple una condición esencial de la parada. Una gestión breve no constituye una emergencia ni una necesidad de la circulación.",
    "explanation": "Если водитель ушёл от автомобиля, одно из условий parada не выполнено. Короткое личное дело не является аварийной ситуацией или требованием дорожного движения.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, anexo I, conceptos 81 y 82",
    "effective": "2016-01-31",
    "reviewed": "2026-12-11",
    "answer": 2,
    "revision": "0.23.0",
    "status": "published",
    "visualReview": {
      "reason": "Уход водителя и продолжительность описаны явно."
    }
  },
  {
    "id": "parking-red-light-classification",
    "chapter": 6,
    "subtopic": "Detención / parada / estacionamiento",
    "es": "Un semáforo le obliga a permanecer inmóvil durante 45 segundos antes de continuar. ¿Qué término jurídico corresponde?",
    "ru": "Светофор заставляет вас стоять 45 секунд, прежде чем продолжить движение. Какой юридический термин подходит?",
    "options": [
      "Estacionamiento",
      "Parada",
      "Detención"
    ],
    "optionsRu": [
      "Стоянка (estacionamiento)",
      "Остановка (parada)",
      "Вынужденная остановка (detención)"
    ],
    "explanationEs": "La causa es el cumplimiento de una señal obligatoria. No se trata de una inmovilización elegida por el conductor, por lo que su duración no la convierte en parada o estacionamiento.",
    "explanation": "Причина неподвижности — обязательный сигнал светофора. Водитель не выбирает остановку по своей воле, поэтому её продолжительность не превращает detención в parada или estacionamiento.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, anexo I, concepto 80",
    "effective": "2016-01-31",
    "reviewed": "2026-12-11",
    "answer": 2,
    "revision": "0.23.0",
    "status": "published",
    "visualReview": {
      "reason": "Причина неподвижности и время полностью заданы."
    }
  },
  {
    "id": "parking-urban-left-oneway",
    "chapter": 6,
    "subtopic": "Выбор стороны дороги",
    "es": "En una calle urbana de sentido único va a estacionar en la calzada. Ninguna señal ni ordenanza establece una restricción adicional. ¿Puede elegir el borde izquierdo?",
    "ru": "Вы собираетесь припарковаться на проезжей части городской улицы с односторонним движением. Знаки и муниципальные правила дополнительных ограничений не устанавливают. Можно ли выбрать левый край?",
    "options": [
      "Solo si el coche queda orientado contra el sentido de circulación",
      "No, únicamente se permite el lado derecho",
      "Sí, también se permite el lado izquierdo en una vía urbana de sentido único"
    ],
    "optionsRu": [
      "Только если автомобиль ориентирован против направления движения",
      "Нет, разрешена только правая сторона",
      "Да, на городской улице с односторонним движением разрешена и левая сторона"
    ],
    "explanationEs": "En una vía urbana de sentido único es posible usar ambos lados, siempre que se respeten las señales y las demás condiciones de estacionamiento. No es necesario ni correcto orientar el vehículo en sentido contrario.",
    "explanation": "На городской улице с односторонним движением можно пользоваться обеими сторонами при соблюдении знаков и других условий стоянки. Разворачивать машину против направления движения не требуется.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a90",
    "article": "RGC, art. 90.2",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 2,
    "revision": "0.23.0",
    "status": "published",
    "visualReview": {
      "reason": "Тип дороги, направление движения и отсутствие дополнительных ограничений указаны."
    }
  },
  {
    "id": "parking-clearance-solid-line",
    "chapter": 6,
    "subtopic": "Свободная ширина проезда",
    "es": "Al estacionar, entre el lateral del coche y una línea longitudinal continua que no puede atravesarse quedarían 2,7 metros. ¿Es una colocación admisible?",
    "ru": "После парковки между боковой частью автомобиля и продольной сплошной линией, которую нельзя пересекать, останется 2,7 метра. Допустимо ли так поставить машину?",
    "options": [
      "Sí, si se deja encendido el alumbrado de emergencia",
      "Sí, si caben turismos pequeños",
      "No, deja menos de tres metros"
    ],
    "optionsRu": [
      "Да, если включена аварийная сигнализация",
      "Да, если проезжают небольшие легковые машины",
      "Нет, остаётся меньше трёх метров"
    ],
    "explanationEs": "La separación inferior a tres metros respecto de una marca que prohíbe atravesarla es un supuesto de parada o estacionamiento peligroso o gravemente obstaculizador. Las luces de emergencia no lo autorizan.",
    "explanation": "Просвет менее трёх метров до линии, пересечение которой запрещено, относится к случаям опасной остановки или стоянки либо серьёзного затруднения движения. Аварийная сигнализация не делает её допустимой.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a91",
    "article": "RGC, art. 91.2.a",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 2,
    "revision": "0.23.0",
    "status": "published",
    "illustration": {
      "src": "figures/parking-clearance-line.svg",
      "alt": "Вид сверху: между боком автомобиля у бордюра и продольной сплошной линией отмечено расстояние 2,7 метра.",
      "solution": false
    },
    "artworkRevision": "0.23.0",
    "visualReview": {
      "src": "figures/parking-clearance-line.svg",
      "alt": "Вид сверху: между боком автомобиля у бордюра и продольной сплошной линией отмечено расстояние 2,7 метра."
    }
  },
  {
    "id": "parking-three-metres-not-enough",
    "chapter": 6,
    "subtopic": "Свободная ширина проезда",
    "es": "Un vehículo estacionado dejaría 3,2 metros hasta el borde opuesto de la calzada, pero por la geometría del lugar impediría el paso de otros vehículos. ¿Puede quedarse allí?",
    "ru": "После парковки до противоположного края проезжей части останется 3,2 метра, но из-за конфигурации участка другие машины не смогут проехать. Можно ли оставить автомобиль?",
    "options": [
      "Sí, porque supera tres metros",
      "No, también debe permitir el paso efectivo",
      "Sí, mientras el conductor permanezca dentro"
    ],
    "optionsRu": [
      "Да, поскольку расстояние больше трёх метров",
      "Нет, необходимо обеспечить фактическую возможность проезда",
      "Да, пока водитель находится внутри"
    ],
    "explanationEs": "Los tres metros no son una autorización automática. También está prohibido impedir el paso de los demás vehículos, aunque el espacio medido supere ese valor.",
    "explanation": "Три метра — не автоматическое разрешение на стоянку. Если другой транспорт фактически не может проехать, стоять там нельзя, даже при большем измеренном расстоянии.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a91",
    "article": "RGC, art. 91.2.a",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 1,
    "revision": "0.23.0",
    "status": "published",
    "visualReview": {
      "reason": "Расстояние и невозможность проезда сформулированы прямо."
    }
  },
  {
    "id": "parking-block-pedestrian-gate",
    "chapter": 6,
    "subtopic": "Помехи пешеходам",
    "es": "Una plaza no tiene señal de vado para vehículos, pero al parar en ella se bloquearía por completo la salida peatonal de una vivienda. ¿Puede efectuar una parada voluntaria allí?",
    "ru": "На месте нет знака автомобильного выезда (vado), но остановившаяся машина полностью перекроет пешеходный выход из дома. Разрешена ли там добровольная остановка?",
    "options": [
      "No, impediría el acceso o la salida de personas",
      "Sí, si dura menos de dos minutos",
      "Sí, porque no hay vado señalizado"
    ],
    "optionsRu": [
      "Нет, она помешает входу или выходу людей",
      "Да, если продлится меньше двух минут",
      "Да, поскольку нет обозначенного автомобильного выезда"
    ],
    "explanationEs": "No se puede bloquear el acceso normal de personas a un inmueble. La exigencia de vado señalizado para el acceso de vehículos no elimina la protección del acceso peatonal.",
    "explanation": "Нельзя перекрывать обычный вход или выход людей из здания. Требование обозначенного vado для автомобильного выезда не отменяет защиту пешеходного доступа.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a91",
    "article": "RGC, art. 91.2.c",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 0,
    "revision": "0.23.0",
    "status": "published",
    "visualReview": {
      "reason": "Условие явно указывает на полностью перекрытый пешеходный выход."
    }
  },
  {
    "id": "parking-block-accessible-ramp",
    "chapter": 6,
    "subtopic": "Доступность тротуара",
    "es": "Para dejar a un pasajero, el conductor quiere detenerse 20 segundos frente a un rebaje de acera para personas con movilidad reducida, impidiendo su uso. ¿Está permitido?",
    "ru": "Для высадки пассажира водитель хочет остановиться на 20 секунд перед пониженным бордюром для маломобильных людей, перекрыв доступ. Допустимо ли это?",
    "options": [
      "Sí, si permanece al volante",
      "No, ni siquiera durante una parada breve",
      "Sí, si no hay nadie utilizando el rebaje en ese momento"
    ],
    "optionsRu": [
      "Да, если водитель остаётся за рулём",
      "Нет, даже при краткой остановке",
      "Да, если в этот момент никто не пользуется пониженным бордюром"
    ],
    "explanationEs": "Obstaculizar el uso normal de un rebaje accesible se considera una situación peligrosa o gravemente obstructiva. La duración breve y la presencia del conductor no eliminan la prohibición.",
    "explanation": "Блокирование пониженного бордюра для маломобильных людей считается опасной ситуацией или серьёзной помехой. Краткое время и присутствие водителя не отменяют запрет.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a91",
    "article": "RGC, art. 91.2.d",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 1,
    "revision": "0.23.0",
    "status": "published",
    "visualReview": {
      "reason": "Назначение пониженного бордюра и факт перекрытия описаны."
    }
  },
  {
    "id": "parking-on-traffic-island",
    "chapter": 6,
    "subtopic": "Разделительные элементы",
    "es": "En una calle hay una isleta elevada destinada a canalizar el tráfico. No es una zona de estacionamiento. ¿Puede subir a ella y aparcar el turismo?",
    "ru": "На улице имеется приподнятый островок для направления транспортных потоков. Это не парковочная зона. Можно ли заехать на него и припарковаться?",
    "options": [
      "Sí, si no ocupa ningún carril",
      "Sí, si el turismo pesa menos de 3.500 kg",
      "No, una isleta de canalización no es lugar para aparcar"
    ],
    "optionsRu": [
      "Да, если автомобиль не занимает полосу движения",
      "Да, если масса легкового автомобиля меньше 3500 кг",
      "Нет, направляющий островок не предназначен для парковки"
    ],
    "explanationEs": "El estacionamiento sobre elementos que canalizan el tráfico está prohibido. Ni el peso del coche ni dejar libres los carriles lo convierte en un lugar autorizado.",
    "explanation": "Стоянка на элементах, направляющих транспортные потоки, запрещена. Ни масса автомобиля, ни свободные полосы движения не делают островок разрешённым местом.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a91",
    "article": "RGC, art. 91.2.e",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 2,
    "revision": "0.23.0",
    "status": "published",
    "visualReview": {
      "reason": "Назначение островка и отсутствие парковочного места заданы."
    }
  },
  {
    "id": "parking-block-parked-car-exit",
    "chapter": 6,
    "subtopic": "Выезд другого автомобиля",
    "es": "Al estacionar junto al bordillo, su coche dejaría encerrado a otro vehículo que está correctamente aparcado y no podría incorporarse a la circulación. ¿Debe elegir otra plaza?",
    "ru": "Если вы припаркуетесь у бордюра, другой правильно припаркованный автомобиль окажется заблокирован и не сможет выехать. Нужно ли выбрать другое место?",
    "options": [
      "Sí, no debe impedir la incorporación del otro vehículo",
      "No, si deja su número de teléfono",
      "No, si ambos vehículos quedan junto al bordillo"
    ],
    "optionsRu": [
      "Да, нельзя мешать выезду другого автомобиля",
      "Нет, если оставить номер телефона",
      "Нет, если обе машины стоят у бордюра"
    ],
    "explanationEs": "No está permitido impedir la incorporación de un vehículo correctamente detenido o estacionado. Dejar un contacto no elimina el obstáculo.",
    "explanation": "Нельзя препятствовать возвращению в поток правильно остановившегося или припаркованного автомобиля. Оставленный номер телефона не устраняет помеху.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a91",
    "article": "RGC, art. 91.2.b",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 0,
    "revision": "0.23.0",
    "status": "published",
    "visualReview": {
      "reason": "Возможность выезда другого автомобиля однозначно задана."
    }
  },
  {
    "id": "parking-brake-level-ground",
    "chapter": 6,
    "subtopic": "Закрепление автомобиля",
    "es": "En una plaza horizontal deja el motor apagado y va a salir del coche. ¿Debe accionar el freno de estacionamiento aunque el terreno sea llano?",
    "ru": "На ровном парковочном месте вы заглушили двигатель и собираетесь выйти из автомобиля. Нужно ли включить стояночный тормоз, несмотря на отсутствие уклона?",
    "options": [
      "Sí, también en terreno llano",
      "No, solo en una pendiente",
      "No, basta con apagar el motor"
    ],
    "optionsRu": [
      "Да, и на ровной поверхности",
      "Нет, только на уклоне",
      "Нет, достаточно заглушить двигатель"
    ],
    "explanationEs": "La obligación de dejar accionado el freno de estacionamiento al abandonar el puesto no se limita a las pendientes. Apagar el motor no sustituye al freno.",
    "explanation": "При оставлении места водителя обязанность включить стояночный тормоз действует и на ровной поверхности. Выключение двигателя тормоз не заменяет.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a92",
    "article": "RGC, art. 92.3.b",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 0,
    "revision": "0.23.0",
    "status": "published",
    "visualReview": {
      "reason": "Ровная поверхность и выход водителя описаны."
    }
  },
  {
    "id": "parking-trailer-slope-securing",
    "chapter": 6,
    "subtopic": "Дополнительное закрепление на уклоне",
    "es": "Estaciona un turismo con un remolque ligero en una pendiente pronunciada y va a abandonar el puesto de conducción. Además de las medidas habituales, ¿debe asegurar el conjunto mediante calzos adecuados o apoyo de una rueda directriz en el bordillo?",
    "ru": "Вы паркуете легковой автомобиль с лёгким прицепом на заметном уклоне и собираетесь выйти с места водителя. Нужно ли дополнительно закрепить состав специальными упорами или упереть управляемое колесо в бордюр?",
    "options": [
      "No, solo se aplica a camiones de más de 3.500 kg",
      "Sí, la regla también se aplica a los conjuntos de vehículos",
      "No, un remolque ligero queda siempre excluido"
    ],
    "optionsRu": [
      "Нет, оно действует только для грузовиков свыше 3500 кг",
      "Да, это правило распространяется и на составы транспортных средств",
      "Нет, лёгкий прицеп всегда исключён"
    ],
    "explanationEs": "La regla adicional se aplica a los conjuntos de vehículos, además de a los autobuses y vehículos de más de 3.500 kg de MMA. La ligereza del remolque no excluye al conjunto.",
    "explanation": "Дополнительное закрепление требуется для составов транспортных средств, а также автобусов и автомобилей с MMA свыше 3500 кг. Лёгкий прицеп не исключает состав из этого правила.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a92",
    "article": "RGC, art. 92.3.d",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 1,
    "revision": "0.23.0",
    "status": "published",
    "visualReview": {
      "reason": "Наличие прицепа, заметный уклон и уход с места водителя заданы."
    }
  },
  {
    "id": "parking-wedges-no-stones",
    "chapter": 6,
    "subtopic": "Противооткатные упоры",
    "es": "Para asegurar un conjunto de vehículos estacionado en una pendiente pronunciada, el conductor decide utilizar calzos. ¿Puede sustituir los calzos por piedras recogidas del suelo?",
    "ru": "Для закрепления состава транспортных средств на заметном уклоне водитель решил использовать противооткатные упоры. Можно ли заменить их камнями, найденными на земле?",
    "options": [
      "Sí, si las piedras son grandes",
      "Sí, siempre que se coloquen dos piedras por rueda",
      "No, deben utilizarse elementos destinados expresamente a esa función"
    ],
    "optionsRu": [
      "Да, если камни большие",
      "Да, если положить по два камня на колесо",
      "Нет, нужны приспособления, специально предназначенные для этой цели"
    ],
    "explanationEs": "Si se utiliza el sistema de calzos, estos deben estar concebidos para asegurar el vehículo. Las piedras u otros objetos improvisados no son admisibles.",
    "explanation": "Если выбрано закрепление упорами, они должны быть специально предназначены для этой цели. Камни и другие случайные предметы использовать нельзя.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a92",
    "article": "RGC, art. 92.3.d",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 2,
    "revision": "0.23.0",
    "status": "published",
    "visualReview": {
      "reason": "Способ закрепления и материал упора обозначены в тексте."
    }
  },
  {
    "id": "parking-wedges-remove-before-moving",
    "chapter": 6,
    "subtopic": "Противооткатные упоры",
    "es": "Tras utilizar calzos reglamentarios para asegurar el vehículo, el conductor se dispone a reanudar la marcha. ¿Qué debe hacer con ellos?",
    "ru": "После использования предусмотренных правилами противооткатных упоров водитель собирается продолжить движение. Что нужно сделать с упорами?",
    "options": [
      "Retirarlos de la vía",
      "Apartarlos al centro de la calzada",
      "Dejarlos junto al bordillo para otro conductor"
    ],
    "optionsRu": [
      "Убрать их с дороги",
      "Отодвинуть на середину проезжей части",
      "Оставить у бордюра для другого водителя"
    ],
    "explanationEs": "Al reanudar la marcha los calzos deben retirarse de la vía, no dejarse en ella como posibles obstáculos.",
    "explanation": "Возобновляя движение, водитель обязан убрать упоры с дороги, а не оставлять их как возможные препятствия.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a92",
    "article": "RGC, art. 92.3.d",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 0,
    "revision": "0.23.0",
    "status": "published",
    "visualReview": {
      "reason": "Предмет и момент окончания его использования названы."
    }
  },
  {
    "id": "parking-camper-awning-perimeter",
    "chapter": 6,
    "subtopic": "Автодома: габариты",
    "es": "Una autocaravana estaciona en una plaza pública autorizada. Su ocupante quiere desplegar un toldo lateral que sobresale del perímetro del vehículo. ¿Cumple así las condiciones reglamentarias de estacionamiento?",
    "ru": "Автодом стоит на разрешённом общественном парковочном месте. Пассажир хочет раскрыть боковой навес, выступающий за габариты автомобиля. Соответствует ли это условиям обычной стоянки?",
    "options": [
      "Sí, si no ocupa otra plaza",
      "No, no debe desplegar elementos fuera del perímetro del vehículo",
      "Sí, si permanece menos de una hora"
    ],
    "optionsRu": [
      "Да, если не занимает другое парковочное место",
      "Нет, нельзя выдвигать элементы за габариты автомобиля",
      "Да, если стоит меньше часа"
    ],
    "explanationEs": "Desde el 1 de octubre de 2026 el RGC fija condiciones específicas para el estacionamiento de autocaravanas. Un toldo que sobresale de la proyección del vehículo incumple una de ellas; el tiempo y la disponibilidad de otras plazas no cambian ese requisito.",
    "explanation": "С 1 октября 2026 года RGC устанавливает специальные условия стоянки автодомов. Навес, выступающий за контур автомобиля при взгляде сверху, нарушает одно из них независимо от времени и наличия свободных мест.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a92",
    "article": "RGC, art. 92.4.a",
    "effective": "2026-10-01",
    "reviewed": "2026-12-11",
    "answer": 1,
    "revision": "0.23.0",
    "status": "published",
    "visualReview": {
      "reason": "Выступание навеса за контур указано явно."
    }
  },
  {
    "id": "parking-camper-support-legs",
    "chapter": 6,
    "subtopic": "Автодома: опора на колёса",
    "es": "En un estacionamiento público, el conductor de una autocaravana quiere desplegar patas estabilizadoras para que soporten parte de su peso. ¿Es compatible con las condiciones de estacionamiento del RGC?",
    "ru": "На общественной парковке водитель автодома хочет выдвинуть опорные стойки, чтобы на них приходилась часть веса машины. Допустимо ли это по условиям стоянки RGC?",
    "options": [
      "No, debe descansar sobre los neumáticos, sin perjuicio de utilizar calzos o cuñas",
      "Sí, si las patas quedan dentro de la plaza",
      "Sí, si el motor está apagado"
    ],
    "optionsRu": [
      "Нет, автодом должен опираться на шины; допускаются упоры или клинья",
      "Да, если стойки не выходят за границы места",
      "Да, если двигатель заглушён"
    ],
    "explanationEs": "En el estacionamiento de una autocaravana la sustentación corresponde a los neumáticos. Los calzos o cuñas están admitidos, pero apoyar el peso en patas estabilizadoras no satisface esa condición.",
    "explanation": "При обычной стоянке автодом опирается на шины. Противооткатные упоры или клинья разрешены, но перенос веса на выдвижные стойки не соответствует этому условию.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a92",
    "article": "RGC, art. 92.4.b",
    "effective": "2026-10-01",
    "reviewed": "2026-12-11",
    "answer": 0,
    "revision": "0.23.0",
    "status": "published",
    "visualReview": {
      "reason": "Способ опоры указан; рисунок не нужен."
    }
  },
  {
    "id": "parking-camper-water-discharge",
    "chapter": 6,
    "subtopic": "Автодома: слив жидкостей",
    "es": "Una autocaravana está estacionada en una plaza pública. ¿Puede verter allí agua procedente de su lavabo si considera que no está contaminada?",
    "ru": "Автодом стоит на общественном парковочном месте. Можно ли слить там воду из умывальника, если водитель считает её незагрязнённой?",
    "options": [
      "Sí, si el agua es transparente",
      "Sí, si vierte menos de un litro",
      "No, no se permite verter fluidos del habitáculo durante el estacionamiento"
    ],
    "optionsRu": [
      "Да, если вода прозрачная",
      "Да, если слить меньше литра",
      "Нет, при стоянке нельзя сливать жидкости из жилого отсека"
    ],
    "explanationEs": "La condición reglamentaria prohíbe los vertidos de fluidos procedentes del habitáculo. No establece una excepción por aspecto o cantidad del agua.",
    "explanation": "Правила запрещают слив жидкостей из жилого отсека при стоянке. Исключения по внешнему виду или объёму воды не предусмотрены.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a92",
    "article": "RGC, art. 92.4.c",
    "effective": "2026-10-01",
    "reviewed": "2026-12-11",
    "answer": 2,
    "revision": "0.23.0",
    "status": "published",
    "visualReview": {
      "reason": "Источник жидкости и место её слива однозначны."
    }
  },
  {
    "id": "parking-bus-stop-voluntary",
    "chapter": 6,
    "subtopic": "Запрещённые места остановки",
    "es": "Una parada de autobús urbano está señalizada como zona de uso exclusivo del transporte público. No hay ningún autobús a la vista. ¿Puede un turismo parar allí para recoger a un amigo?",
    "ru": "Остановка городского автобуса обозначена как зона исключительно для общественного транспорта. Автобусов не видно. Может ли легковой автомобиль остановиться там, чтобы забрать друга?",
    "options": [
      "No, la zona está reservada al transporte público urbano",
      "Sí, mientras no llegue un autobús",
      "Sí, durante menos de dos minutos"
    ],
    "optionsRu": [
      "Нет, эта зона предназначена исключительно для городского общественного транспорта",
      "Да, пока не приехал автобус",
      "Да, если меньше двух минут"
    ],
    "explanationEs": "La reserva de la zona no depende de que haya un autobús presente. También prohíbe la parada voluntaria de un turismo particular, aunque sea breve.",
    "explanation": "Резервирование зоны не зависит от того, находится ли там автобус в данный момент. Добровольная остановка частного автомобиля запрещена даже на короткое время.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a94",
    "article": "RGC, art. 94.1.i",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 0,
    "revision": "0.23.0",
    "status": "published",
    "visualReview": {
      "reason": "Назначение зоны и добровольный характер остановки указаны."
    }
  },
  {
    "id": "parking-level-crossing-photo",
    "chapter": 6,
    "subtopic": "Запрещённые места остановки",
    "es": "En un paso a nivel abierto, sin circulación ferroviaria a la vista, el acompañante le pide que pare sobre las vías para hacer una foto. ¿Puede hacerlo?",
    "ru": "На открытом железнодорожном переезде поезда не видно. Пассажир просит остановиться на рельсах для фотографии. Можно ли так поступить?",
    "options": [
      "Sí, mientras la barrera esté levantada",
      "Sí, si el motor sigue en marcha",
      "No, está prohibido parar en un paso a nivel"
    ],
    "optionsRu": [
      "Да, пока шлагбаум поднят",
      "Да, если двигатель продолжает работать",
      "Нет, остановка на железнодорожном переезде запрещена"
    ],
    "explanationEs": "El paso a nivel no es un lugar para una parada voluntaria. Una barrera levantada permite atravesarlo cuando sea seguro, no detenerse en él por conveniencia.",
    "explanation": "Железнодорожный переезд не предназначен для добровольной остановки. Поднятый шлагбаум позволяет безопасно проехать, а не остановиться ради удобства.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a94",
    "article": "RGC, art. 94.1.b",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 2,
    "revision": "0.23.0",
    "status": "published",
    "visualReview": {
      "reason": "Указаны переезд и причина добровольной остановки."
    }
  },
  {
    "id": "parking-sidewalk-no-authorisation",
    "chapter": 6,
    "subtopic": "Стоянка на тротуаре",
    "es": "En una acera ancha destinada a peatones no hay plazas habilitadas. El conductor de un turismo quiere dejar el coche encima, aunque quedaría espacio para caminar. ¿Puede estacionarlo allí?",
    "ru": "На широком тротуаре для пешеходов нет оборудованных парковочных мест. Водитель легковой машины хочет оставить её на тротуаре, хотя проход для людей останется. Разрешена ли стоянка?",
    "options": [
      "Sí, si deja un metro libre",
      "No, la acera está destinada al paso de peatones",
      "Sí, si no encuentra sitio en la calzada"
    ],
    "optionsRu": [
      "Да, если оставить один метр свободным",
      "Нет, тротуар предназначен для движения пешеходов",
      "Да, если на проезжей части нет места"
    ],
    "explanationEs": "La prohibición de estacionar en una acera destinada a peatones no desaparece por su anchura ni por la falta de plazas en la calzada.",
    "explanation": "Запрет стоянки на пешеходном тротуаре не отменяется его шириной или отсутствием свободных мест на проезжей части.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a94",
    "article": "RGC, art. 94.2.e",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 1,
    "revision": "0.23.0",
    "status": "published",
    "visualReview": {
      "reason": "Тротуар, тип автомобиля и отсутствие оборудованной стоянки заданы."
    }
  },
  {
    "id": "parking-door-before-full-stop",
    "chapter": 6,
    "subtopic": "Посадка и высадка",
    "es": "El coche circula muy despacio al acercarse a una plaza. El pasajero quiere abrir la puerta antes de que se detenga por completo. ¿Puede hacerlo?",
    "ru": "Машина очень медленно движется к парковочному месту. Пассажир хочет открыть дверь до полной остановки автомобиля. Можно ли это сделать?",
    "options": [
      "Sí, si circula a paso de persona",
      "No, debe esperar a la inmovilización completa",
      "Sí, si la puerta da al bordillo"
    ],
    "optionsRu": [
      "Да, если скорость равна скорости шага",
      "Нет, нужно дождаться полной остановки",
      "Да, если дверь выходит к бордюру"
    ],
    "explanationEs": "Está prohibido abrir las puertas antes de la inmovilización total del vehículo. Una velocidad muy baja o la orientación de la puerta no constituyen excepciones.",
    "explanation": "Запрещено открывать двери до полной остановки машины. Очень низкая скорость или расположение двери со стороны бордюра не являются исключениями.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a114",
    "article": "RGC, art. 114.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 1,
    "revision": "0.23.0",
    "status": "published",
    "visualReview": {
      "reason": "Движение автомобиля и намерение открыть дверь заданы."
    }
  },
  {
    "id": "parking-passenger-left-kerb",
    "chapter": 6,
    "subtopic": "Посадка и высадка",
    "es": "Un coche está correctamente estacionado junto al bordillo izquierdo de una calle urbana de sentido único. Un pasajero puede salir por cualquiera de los dos lados. Como norma general, ¿por qué lado debe apearse?",
    "ru": "Автомобиль правильно припаркован у левого бордюра городской улицы с односторонним движением. Пассажир может выйти с любой стороны. С какой стороны по общему правилу следует выходить?",
    "options": [
      "Por cualquiera sin tener en cuenta el borde de la vía",
      "Por el izquierdo, el más próximo al borde de la vía",
      "Por el derecho, porque siempre se sale por ese lado"
    ],
    "optionsRu": [
      "С любой, независимо от расположения края дороги",
      "С левой, ближайшей к краю дороги",
      "С правой, поскольку всегда выходят справа"
    ],
    "explanationEs": "La norma general dirige la subida y bajada hacia el borde más próximo de la vía, con el vehículo parado. En esta situación ese lado es el izquierdo, no el derecho por defecto.",
    "explanation": "По общему правилу садятся в неподвижную машину и выходят из неё с ближайшей к краю дороги стороны. Здесь это левая сторона, а не правая по умолчанию.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a114",
    "article": "RGC, art. 114.2",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 1,
    "revision": "0.23.0",
    "status": "published",
    "visualReview": {
      "reason": "Сторона бордюра, неподвижность и доступные двери указаны."
    }
  },
  {
    "id": "equip-tread-wear-indicator",
    "chapter": 11,
    "subtopic": "Индикаторы износа шин",
    "es": "En un neumático de turismo homologado según el Reglamento CEPE/ONU n.º 30, el dibujo principal se ha desgastado hasta quedar al nivel de los indicadores de desgaste. ¿Qué indica este hecho?",
    "ru": "На шине легкового автомобиля, одобренной по Правилам ЕЭК ООН № 30, основной рисунок протектора стёрся до уровня индикаторов износа. Что это означает?",
    "options": [
      "Que ha alcanzado la profundidad mínima del dibujo",
      "Que la presión de inflado es correcta",
      "Que el neumático admite una carga mayor"
    ],
    "optionsRu": [
      "Достигнута минимальная глубина протектора",
      "Давление в шине соответствует норме",
      "Шина выдерживает повышенную нагрузку"
    ],
    "explanationEs": "Los indicadores señalan que las ranuras principales han llegado al mínimo legal, de 1,6 mm en un turismo M1 ordinario. No miden la presión ni la capacidad de carga.",
    "explanation": "Индикатор износа (indicador de desgaste) показывает достижение минимально допустимой глубины основных канавок. Для обычной легковой машины M1 это 1,6 мм. Индикатор не измеряет давление и не определяет допустимую нагрузку.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#anvii",
    "article": "RGV, anexo VII.2 y 3",
    "effective": "2026-05-30",
    "reviewed": "2026-12-11",
    "answer": 0,
    "revision": "0.24.0",
    "status": "published",
    "visualReview": {
      "reason": "В условии явно сказано, что рисунок достиг уровня индикатора; распознавать индикатор на фотографии не требуется."
    }
  },
  {
    "id": "equip-chains-driven-wheels",
    "chapter": 11,
    "subtopic": "Цепи противоскольжения",
    "es": "Un turismo de tracción delantera lleva neumáticos normales y llega a un tramo donde se exige equipamiento antideslizante. Si utiliza cadenas autorizadas, ¿dónde debe colocarlas como mínimo?",
    "ru": "Переднеприводный легковой автомобиль с обычными шинами подъехал к участку, где обязательно противоскользящее оснащение. Если водитель использует разрешённые цепи, куда их необходимо установить как минимум?",
    "options": [
      "En las dos ruedas delanteras",
      "En las dos ruedas traseras",
      "En una sola rueda delantera"
    ],
    "optionsRu": [
      "На оба передних колеса",
      "На оба задних колеса",
      "Только на одно переднее колесо"
    ],
    "explanationEs": "Las cadenas deben actuar al menos sobre una rueda motriz de cada lado. En un turismo de tracción delantera son las dos ruedas delanteras.",
    "explanation": "Цепи противоскольжения (cadenas) устанавливают как минимум на одно ведущее колесо с каждой стороны. У переднеприводной машины это оба передних колеса.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#a12",
    "article": "RGV, art. 12.5.2",
    "effective": "1999-07-26",
    "reviewed": "2026-12-11",
    "answer": 0,
    "revision": "0.24.0",
    "status": "published",
    "visualReview": {
      "reason": "Тип привода и выбор конкретных колёс указаны в условии и вариантах; рисунок осей не нужен."
    }
  },
  {
    "id": "equip-tyre-pressure-regular",
    "chapter": 11,
    "subtopic": "Давление в шинах",
    "es": "Un conductor comprueba la presión de los neumáticos únicamente cuando tiene que sustituirlos. ¿Es suficiente según el reglamento?",
    "ru": "Водитель проверяет давление в шинах только при их замене. Достаточно ли этого по регламенту?",
    "options": [
      "Sí, si el coche supera la ITV",
      "No, hay que comprobarla regularmente con un manómetro homologado y verificado",
      "Sí, si no observa daños externos"
    ],
    "optionsRu": [
      "Да, если машина проходит техосмотр",
      "Нет, его нужно регулярно проверять одобренным и поверенным манометром",
      "Да, если нет видимых повреждений"
    ],
    "explanationEs": "La presión necesita controles periódicos mediante manómetros homologados y verificados. Una ITV favorable o el aspecto exterior no sustituyen esa comprobación.",
    "explanation": "Давление (presión de inflado) необходимо регулярно измерять одобренным и поверенным манометром. Хороший внешний вид шины и успешное прохождение ITV не заменяют измерение.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#anvii",
    "article": "RGV, anexo VII.6",
    "effective": "1999-07-26",
    "reviewed": "2026-12-11",
    "answer": 1,
    "revision": "0.24.0",
    "status": "published",
    "visualReview": {
      "reason": "Все признаки и условия, необходимые для ответа, заданы словами; изображение не добавляет информации."
    }
  },
  {
    "id": "equip-car-tyre-regroove",
    "chapter": 11,
    "subtopic": "Повторная нарезка протектора",
    "es": "Los neumáticos de un turismo de 1.800 kg de MMA tienen el dibujo muy gastado. ¿Está permitido recuperar la profundidad cortando nuevas ranuras en la goma existente (resculturado)?",
    "ru": "Протектор шин легкового автомобиля с разрешённой максимальной массой 1800 кг сильно изношен. Разрешено ли восстановить глубину, прорезав новые канавки в имеющемся слое резины (resculturado)?",
    "options": [
      "Sí, si el taller garantiza una profundidad de 1,6 mm",
      "Sí, únicamente en los neumáticos traseros",
      "No, en este turismo no está autorizado el resculturado"
    ],
    "optionsRu": [
      "Да, если мастерская гарантирует глубину 1,6 мм",
      "Да, но только на задних шинах",
      "Нет, повторная нарезка протектора на этом автомобиле запрещена"
    ],
    "explanationEs": "El resculturado solo se admite en vehículos de más de 3.500 kg de MMA con neumáticos marcados Regroovable o ∪. Este turismo tiene una MMA de 1.800 kg.",
    "explanation": "Повторная нарезка допускается только при разрешённой максимальной массе свыше 3500 кг на шинах с маркировкой Regroovable или ∪. У этой машины MMA составляет 1800 кг.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#anvii",
    "article": "RGV, anexo VII.4",
    "effective": "1999-07-26",
    "reviewed": "2026-12-11",
    "answer": 2,
    "revision": "0.24.0",
    "status": "published",
    "visualReview": {
      "reason": "Все признаки и условия, необходимые для ответа, заданы словами; изображение не добавляет информации."
    }
  },
  {
    "id": "equip-winter-tyres-all-axles",
    "chapter": 11,
    "subtopic": "Зимние шины и ограничения движения",
    "es": "Un turismo de 1.900 kg de MMA quiere cumplir una restricción de movilidad invernal mediante neumáticos de nieve certificados 3PMSF, sin cadenas. ¿En qué ejes debe llevar esos neumáticos?",
    "ru": "Легковой автомобиль с разрешённой максимальной массой 1900 кг должен выполнить зимнее ограничение движения с помощью сертифицированных зимних шин 3PMSF, без цепей. На каких осях нужны такие шины?",
    "options": [
      "Solo en el eje motriz",
      "En todos los ejes",
      "Solo en el eje delantero"
    ],
    "optionsRu": [
      "Только на ведущей оси",
      "На всех осях",
      "Только на передней оси"
    ],
    "explanationEs": "Desde el 30 de mayo de 2026, para cumplir las restricciones invernales con esta alternativa, un vehículo de hasta 3.500 kg de MMA debe montar neumáticos certificados 3PMSF en todos sus ejes. La regla no significa que sean obligatorios todo el año.",
    "explanation": "С 30 мая 2026 года для соблюдения зимних ограничений таким способом транспортное средство с MMA до 3500 кг включительно должно иметь шины 3PMSF на всех осях. Это не означает обязательность зимних шин круглый год.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#anvii",
    "article": "RGV, anexo VII.5",
    "effective": "2026-05-30",
    "reviewed": "2026-12-11",
    "answer": 1,
    "revision": "0.24.0",
    "status": "published",
    "visualReview": {
      "reason": "Все признаки и условия, необходимые для ответа, заданы словами; изображение не добавляет информации."
    }
  },
  {
    "id": "equip-winter-tyre-speed-notice",
    "chapter": 11,
    "subtopic": "Индекс скорости зимних шин",
    "es": "Un turismo lleva neumáticos especiales de nieve autorizados cuyo código de velocidad es inferior al indicado en la ficha técnica. ¿Qué medida exige el reglamento en el habitáculo?",
    "ru": "На легковом автомобиле установлены допустимые специальные зимние шины, индекс скорости которых ниже указанного в технической карте. Какое требование установлено для салона автомобиля?",
    "options": [
      "Colocar un aviso con la fecha de fabricación de los neumáticos",
      "Colocar un aviso con la profundidad del dibujo",
      "Recordar al conductor la velocidad límite en un lugar visible"
    ],
    "optionsRu": [
      "Разместить напоминание о дате изготовления шин",
      "Разместить напоминание о глубине протектора",
      "Разместить на видном месте напоминание о предельной скорости"
    ],
    "explanationEs": "El conductor debe poder ver la limitación de velocidad de esos neumáticos. También deberá respetar los límites de la vía y cualquier otro límite aplicable.",
    "explanation": "В салоне на видном для водителя месте должна быть указана предельная скорость этих шин. При движении также соблюдают дорожные ограничения и все остальные применимые пределы.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#anvii",
    "article": "RGV, anexo VII.5",
    "effective": "2026-05-30",
    "reviewed": "2026-12-11",
    "answer": 2,
    "revision": "0.24.0",
    "status": "published",
    "visualReview": {
      "reason": "Все признаки и условия, необходимые для ответа, заданы словами; изображение не добавляет информации."
    }
  },
  {
    "id": "equip-brake-service-function",
    "chapter": 11,
    "subtopic": "Рабочая тормозная система",
    "es": "Para reducir la velocidad de forma progresiva al acercarse a una retención y detener el turismo con seguridad, ¿qué función de frenado utiliza normalmente?",
    "ru": "Чтобы плавно снизить скорость при приближении к затору и безопасно остановить легковой автомобиль, какую функцию торможения водитель обычно использует?",
    "options": [
      "El frenado de servicio",
      "El frenado de estacionamiento",
      "El frenado de socorro como sustituto permanente"
    ],
    "optionsRu": [
      "Рабочее торможение",
      "Стояночное торможение",
      "Запасное торможение как постоянную замену"
    ],
    "explanationEs": "El freno de servicio permite regular la marcha y detener el vehículo de forma controlada. El de estacionamiento sirve para mantenerlo inmóvil y el de socorro actúa como recurso ante el fallo del principal.",
    "explanation": "Рабочая тормозная система (freno de servicio) предназначена для управляемого замедления и остановки. Стояночный тормоз удерживает машину на месте, а запасная функция предусмотрена на случай отказа рабочей.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#anviii",
    "article": "RGV, anexo VIII.1.2.1",
    "effective": "1999-07-26",
    "reviewed": "2026-12-11",
    "answer": 0,
    "revision": "0.24.0",
    "status": "published",
    "visualReview": {
      "reason": "Все признаки и условия, необходимые для ответа, заданы словами; изображение не добавляет информации."
    }
  },
  {
    "id": "equip-suspension-road-grip",
    "chapter": 11,
    "subtopic": "Подвеска и устойчивость",
    "es": "Un turismo pasa por un firme irregular. ¿Qué función de seguridad cumple su sistema de suspensión elástica?",
    "ru": "Легковой автомобиль движется по неровному покрытию. Какую функцию безопасности выполняет его упругая подвеска?",
    "options": [
      "Aumentar la profundidad del dibujo de los neumáticos",
      "Sustituir el sistema de dirección",
      "Favorecer la adherencia y la estabilidad del vehículo"
    ],
    "optionsRu": [
      "Увеличивать глубину протектора шин",
      "Заменять рулевое управление",
      "Способствовать сцеплению с дорогой и устойчивости автомобиля"
    ],
    "explanationEs": "La suspensión contribuye al contacto adecuado con el pavimento y a la estabilidad en marcha. No repara el desgaste del neumático ni dirige el vehículo.",
    "explanation": "Подвеска (suspensión) помогает колёсам сохранять контакт с дорогой и поддерживает устойчивость автомобиля. Она не восстанавливает протектор и не заменяет рулевое управление.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#a12",
    "article": "RGV, art. 12.7",
    "effective": "1999-07-26",
    "reviewed": "2026-12-11",
    "answer": 2,
    "revision": "0.24.0",
    "status": "published",
    "visualReview": {
      "reason": "Все признаки и условия, необходимые для ответа, заданы словами; изображение не добавляет информации."
    }
  },
  {
    "id": "equip-brake-emergency-function",
    "chapter": 11,
    "subtopic": "Запасное торможение",
    "es": "En la documentación técnica de un automóvil se menciona la función de frenado de socorro. ¿Para qué está prevista?",
    "ru": "В технической документации автомобиля упоминается функция запасного торможения (frenado de socorro). Для чего она предусмотрена?",
    "options": [
      "Para aumentar la potencia del motor",
      "Para permitir detener el vehículo si falla el frenado de servicio",
      "Para mantener la velocidad constante en autopista"
    ],
    "optionsRu": [
      "Для увеличения мощности двигателя",
      "Для возможности остановить автомобиль при отказе рабочего торможения",
      "Для поддержания постоянной скорости на автомагистрали"
    ],
    "explanationEs": "La función de socorro debe permitir una detención controlable a una distancia razonable si falla el freno de servicio. No es un sistema de regulación de la velocidad de crucero.",
    "explanation": "Запасная тормозная функция обеспечивает возможность управляемой остановки на разумном расстоянии при отказе рабочей тормозной системы. Это не круиз-контроль и не средство увеличения мощности.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#anviii",
    "article": "RGV, anexo VIII.1.2.2",
    "effective": "1999-07-26",
    "reviewed": "2026-12-11",
    "answer": 1,
    "revision": "0.24.0",
    "status": "published",
    "visualReview": {
      "reason": "Все признаки и условия, необходимые для ответа, заданы словами; изображение не добавляет информации."
    }
  },
  {
    "id": "equip-steering-control",
    "chapter": 11,
    "subtopic": "Рулевое управление",
    "es": "Al valorar el estado del mecanismo de dirección de un turismo, ¿qué capacidad es esencial para el conductor?",
    "ru": "При оценке состояния рулевого управления легкового автомобиля какая возможность особенно важна для водителя?",
    "options": [
      "Mantener y modificar la trayectoria con facilidad, rapidez y seguridad",
      "Aumentar automáticamente la potencia al girar",
      "Mantener el vehículo inmóvil sin usar los frenos"
    ],
    "optionsRu": [
      "Легко, быстро и безопасно сохранять и изменять направление движения",
      "Автоматически увеличивать мощность при повороте",
      "Удерживать машину неподвижной без тормозов"
    ],
    "explanationEs": "La dirección permite controlar el rumbo del vehículo de manera segura. Las funciones de propulsión y de inmovilización corresponden a otros sistemas.",
    "explanation": "Рулевое управление (dirección) позволяет безопасно сохранять и изменять направление движения. За тягу и удержание неподвижной машины отвечают другие системы.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#a11",
    "article": "RGV, art. 11.5",
    "effective": "1999-07-26",
    "reviewed": "2026-12-11",
    "answer": 0,
    "revision": "0.24.0",
    "status": "published",
    "visualReview": {
      "reason": "Все признаки и условия, необходимые для ответа, заданы словами; изображение не добавляет информации."
    }
  },
  {
    "id": "equip-powered-reverse",
    "chapter": 11,
    "subtopic": "Устройство заднего хода",
    "es": "Un turismo transformado solo puede moverse hacia atrás si varias personas lo empujan; el conductor no dispone de un dispositivo de marcha atrás accionado por el motor. ¿Cumple el requisito técnico general?",
    "ru": "Переоборудованный легковой автомобиль может двигаться назад только при толкании людьми; управляемого водителем устройства заднего хода с приводом от двигателя нет. Соответствует ли он общему техническому требованию?",
    "options": [
      "Sí, si pesa menos de 3.500 kg",
      "No, un turismo debe disponer de marcha atrás accionada desde el puesto de conducción",
      "Sí, si se utiliza únicamente en vías urbanas"
    ],
    "optionsRu": [
      "Да, если его масса менее 3500 кг",
      "Нет, легковой автомобиль должен иметь устройство заднего хода, управляемое с места водителя",
      "Да, если он используется только в городе"
    ],
    "explanationEs": "El requisito de marcha atrás accionada por el motor se aplica al turismo. Las excepciones previstas para determinados vehículos no incluyen al turismo ordinario.",
    "explanation": "Для легкового автомобиля требуется устройство заднего хода, приводимое двигателем и управляемое с места водителя. Исключения для некоторых других видов транспорта на обычный легковой автомобиль не распространяются.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#a11",
    "article": "RGV, art. 11.6",
    "effective": "1999-07-26",
    "reviewed": "2026-12-11",
    "answer": 1,
    "revision": "0.24.0",
    "status": "published",
    "visualReview": {
      "reason": "Все признаки и условия, необходимые для ответа, заданы словами; изображение не добавляет информации."
    }
  },
  {
    "id": "equip-seat-anchorage",
    "chapter": 11,
    "subtopic": "Крепление сидений",
    "es": "Tras una reparación, un asiento del turismo puede desplazarse porque sus anclajes a la estructura no lo sujetan de forma resistente. ¿Qué procede respecto a ese defecto?",
    "ru": "После ремонта одно из сидений автомобиля смещается, поскольку его крепления к конструкции недостаточно прочны. Как следует поступить с этим дефектом?",
    "options": [
      "Reparar el anclaje para que el asiento quede firmemente sujeto",
      "Considerarlo aceptable si el cinturón funciona",
      "Compensarlo aumentando la presión de los neumáticos"
    ],
    "optionsRu": [
      "Восстановить крепления, чтобы сиденье было надёжно закреплено",
      "Считать допустимым, если ремень исправен",
      "Компенсировать повышением давления в шинах"
    ],
    "explanationEs": "El asiento debe estar sujeto de manera resistente a la estructura. El cinturón y los neumáticos cumplen funciones diferentes y no sustituyen un anclaje seguro.",
    "explanation": "Сиденье (asiento) должно быть прочно закреплено к конструкции автомобиля. Исправный ремень и шины не заменяют надёжное крепление сиденья.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#a12",
    "article": "RGV, art. 12.2",
    "effective": "1999-07-26",
    "reviewed": "2026-12-11",
    "answer": 0,
    "revision": "0.24.0",
    "status": "published",
    "visualReview": {
      "reason": "Все признаки и условия, необходимые для ответа, заданы словами; изображение не добавляет информации."
    }
  },
  {
    "id": "equip-door-latch-failure",
    "chapter": 11,
    "subtopic": "Замки и фиксаторы дверей",
    "es": "Una puerta del turismo parece cerrada, pero su cierre defectuoso permite que se abra sola al circular. ¿Es admisible ese estado?",
    "ru": "Дверь легкового автомобиля выглядит закрытой, но из-за неисправного замка может самопроизвольно открыться в движении. Допустимо ли такое состояние?",
    "options": [
      "Sí, si no hay pasajero junto a esa puerta",
      "Sí, si el conductor circula despacio",
      "No, los cierres deben impedir aperturas involuntarias"
    ],
    "optionsRu": [
      "Да, если рядом с дверью нет пассажира",
      "Да, если водитель едет медленно",
      "Нет, замки должны предотвращать непроизвольное открывание"
    ],
    "explanationEs": "Los mecanismos de cierre deben impedir que las puertas se abran de manera no deseada. Reducir la velocidad o dejar libre un asiento no corrige el defecto.",
    "explanation": "Замки и фиксаторы дверей должны предотвращать непроизвольное открывание. Низкая скорость и отсутствие пассажира не устраняют техническую неисправность.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#a12",
    "article": "RGV, art. 12.3",
    "effective": "1999-07-26",
    "reviewed": "2026-12-11",
    "answer": 2,
    "revision": "0.24.0",
    "status": "published",
    "visualReview": {
      "reason": "Все признаки и условия, необходимые для ответа, заданы словами; изображение не добавляет информации."
    }
  },
  {
    "id": "equip-fuel-filler-location",
    "chapter": 11,
    "subtopic": "Топливная система",
    "es": "Al revisar una transformación de un turismo, se comprueba que la boca de llenado del depósito de combustible se ha instalado dentro del espacio destinado a los pasajeros. ¿Es admisible según el requisito general?",
    "ru": "При проверке переоборудованного легкового автомобиля выяснилось, что заливная горловина топливного бака находится внутри пассажирского салона. Допустимо ли это согласно общему требованию?",
    "options": [
      "Sí, si se abre con llave",
      "No, la boca o el tapón deben situarse fuera de los recintos de ocupantes y del motor",
      "Sí, si solo se llena el depósito con el vehículo parado"
    ],
    "optionsRu": [
      "Да, если горловина открывается ключом",
      "Нет, горловина или крышка должны располагаться вне отсеков для людей и двигателя",
      "Да, если бак заправляют только на неподвижной машине"
    ],
    "explanationEs": "La ubicación exterior de la boca o del tapón forma parte de las exigencias destinadas a reducir los riesgos relacionados con el combustible.",
    "explanation": "Топливная горловина или крышка бака должна находиться вне отсеков водителя, пассажиров и двигателя. Это требование снижает опасность, связанную с горючим.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#a11",
    "article": "RGV, art. 11.10",
    "effective": "1999-07-26",
    "reviewed": "2026-12-11",
    "answer": 1,
    "revision": "0.24.0",
    "status": "published",
    "visualReview": {
      "reason": "Все признаки и условия, необходимые для ответа, заданы словами; изображение не добавляет информации."
    }
  },
  {
    "id": "equip-trailer-inertia-braking",
    "chapter": 11,
    "subtopic": "Инерционный тормоз прицепа",
    "es": "Al decelerar el turismo, el remolque se aproxima al vehículo tractor y esa fuerza acciona el sistema de frenado del remolque. ¿Qué tipo de frenado describe la situación?",
    "ru": "При замедлении легкового автомобиля прицеп сближается с тягачом, и возникающее усилие приводит в действие тормозную систему прицепа. Как называется такой тип торможения?",
    "options": [
      "Frenado de estacionamiento",
      "Frenado de socorro del turismo",
      "Frenado por inercia"
    ],
    "optionsRu": [
      "Стояночное торможение",
      "Запасное торможение легкового автомобиля",
      "Инерционное торможение"
    ],
    "explanationEs": "El freno de inercia aprovecha el esfuerzo generado cuando el remolque tiende a acercarse al vehículo que lo arrastra al decelerar.",
    "explanation": "Инерционный тормоз прицепа (freno de inercia) использует усилие, возникающее при сближении прицепа с буксирующим автомобилем во время замедления.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#anviii",
    "article": "RGV, anexo VIII.1.6",
    "effective": "1999-07-26",
    "reviewed": "2026-12-11",
    "answer": 2,
    "revision": "0.24.0",
    "status": "published",
    "visualReview": {
      "reason": "Все признаки и условия, необходимые для ответа, заданы словами; изображение не добавляет информации."
    }
  },
  {
    "id": "equip-light-trailer-secondary-coupling",
    "chapter": 11,
    "subtopic": "Дополнительная сцепка прицепа",
    "es": "Un remolque de 600 kg de MMA carece de un sistema que lo frene si se rompe el enganche principal. Además de ese enganche, ¿qué dispositivo debe llevar?",
    "ru": "У прицепа с MMA 600 кг нет системы, которая автоматически тормозит его при разрушении основной сцепки. Какое устройство должно быть дополнительно к основной сцепке?",
    "options": [
      "Un segundo permiso de circulación en el parabrisas",
      "Un acoplamiento secundario que evite que la barra toque el suelo y conserve cierta guía del remolque",
      "Un segundo neumático de repuesto fijado a la lanza"
    ],
    "optionsRu": [
      "Второе свидетельство о регистрации на лобовом стекле",
      "Дополнительную сцепку, не позволяющую дышлу коснуться земли и частично сохраняющую управляемость прицепа",
      "Вторую запасную шину, закреплённую на дышле"
    ],
    "explanationEs": "Para un remolque de hasta 1.500 kg de MMA sin frenado en caso de rotura del enganche, se exige un acoplamiento secundario adecuado, como un cable o una cadena.",
    "explanation": "Для прицепа с MMA до 1500 кг включительно, у которого нет торможения при разрушении сцепки, требуется дополнительное соединение (acoplamiento secundario), например подходящий трос или цепь. Оно помогает удержать дышло над дорогой и частично сохранить управляемость прицепа.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#a13",
    "article": "RGV, art. 13.4",
    "effective": "1999-07-26",
    "reviewed": "2026-12-11",
    "answer": 1,
    "revision": "0.24.0",
    "status": "published",
    "visualReview": {
      "reason": "Масса прицепа и отсутствие автоматического торможения заданы; требуется понять назначение дополнительной сцепки, а не распознать её расположение."
    }
  },
  {
    "id": "equip-trailer-automatic-brake",
    "chapter": 11,
    "subtopic": "Автоматическое торможение прицепа",
    "es": "Un remolque dispone de un dispositivo reglamentario de frenado automático en caso de desenganche. ¿Qué debe hacer ese dispositivo si se rompe el acoplamiento durante la marcha?",
    "ru": "Прицеп оснащён предусмотренным регламентом устройством автоматического торможения при расцеплении. Что это устройство должно сделать, если сцепка разрушится во время движения?",
    "options": [
      "Asegurar automáticamente la detención del remolque",
      "Desconectar las luces del vehículo tractor",
      "Acelerar el remolque para evitar que quede atrás"
    ],
    "optionsRu": [
      "Автоматически обеспечить остановку прицепа",
      "Отключить световые приборы буксирующего автомобиля",
      "Ускорить прицеп, чтобы он не отставал"
    ],
    "explanationEs": "La finalidad del frenado automático es detener el remolque si se separa durante la circulación. No debe depender de una acción posterior del conductor.",
    "explanation": "Автоматическое торможение предназначено для остановки прицепа при его отсоединении во время движения. Оно не должно зависеть от последующего действия водителя.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#a12",
    "article": "RGV, art. 12.8.3",
    "effective": "1999-07-26",
    "reviewed": "2026-12-11",
    "answer": 0,
    "revision": "0.24.0",
    "status": "published",
    "visualReview": {
      "reason": "Все признаки и условия, необходимые для ответа, заданы словами; изображение не добавляет информации."
    }
  },
  {
    "id": "equip-caravan-fire-extinguisher",
    "chapter": 11,
    "subtopic": "Огнетушитель для состава",
    "es": "Conduce un turismo con una caravana remolcada, formando un conjunto no especial autorizado. ¿Qué equipo de extinción de incendios debe llevar el conjunto?",
    "ru": "Вы едете на легковом автомобиле с прицепом-дачей, образующим разрешённый состав транспортных средств, не относящийся к специальным. Какое противопожарное оснащение обязательно для состава?",
    "options": [
      "Un equipo homologado, adecuado y en condiciones de uso",
      "Ninguno, por tratarse de un turismo como vehículo tractor",
      "Únicamente una botella de agua"
    ],
    "optionsRu": [
      "Одобренное, подходящее и исправное средство пожаротушения",
      "Никакое, поскольку тягачом является легковой автомобиль",
      "Только бутылка воды"
    ],
    "explanationEs": "El requisito de un equipo de extinción alcanza a los conjuntos no especiales. No desaparece porque el vehículo tractor sea un turismo.",
    "explanation": "Для составов транспортных средств, не относящихся к специальным, требуется подходящее одобренное средство пожаротушения в исправном состоянии. То, что прицеп буксирует легковой автомобиль, не освобождает от требования.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#anxii",
    "article": "RGV, anexo XII.2",
    "effective": "2010-01-24",
    "reviewed": "2026-12-11",
    "answer": 0,
    "revision": "0.24.0",
    "status": "published",
    "visualReview": {
      "reason": "Все признаки и условия, необходимые для ответа, заданы словами; изображение не добавляет информации."
    }
  },
  {
    "id": "equip-temporary-spare-limit",
    "chapter": 11,
    "subtopic": "Временное запасное колесо",
    "es": "Tras un pinchazo coloca una rueda de uso temporal autorizada. Su utilización está limitada a 80 km/h. En una autovía con límite de 120 km/h, ¿qué velocidad no debe superar por razón de esa rueda?",
    "ru": "После прокола вы установили разрешённое временное запасное колесо, ограничение для которого составляет 80 км/ч. На autovía с ограничением 120 км/ч какую скорость нельзя превышать из-за этого колеса?",
    "options": [
      "120 km/h",
      "100 km/h",
      "80 km/h"
    ],
    "optionsRu": [
      "120 км/ч",
      "100 км/ч",
      "80 км/ч"
    ],
    "explanationEs": "Hay que respetar las limitaciones de uso de la rueda temporal. El límite de la vía no permite superar el límite propio de ese equipamiento. Los 80 km/h son el límite de esta rueda concreta.",
    "explanation": "При использовании временного запасного колеса (rueda de uso temporal) соблюдают его собственные эксплуатационные ограничения. Здесь предел 80 км/ч задан в условии, а не является универсальной цифрой для всех запасных колёс.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#anxii",
    "article": "RGV, anexo XII.1.c",
    "effective": "2010-01-24",
    "reviewed": "2026-12-11",
    "answer": 2,
    "revision": "0.24.0",
    "status": "published",
    "visualReview": {
      "reason": "Все признаки и условия, необходимые для ответа, заданы словами; изображение не добавляет информации."
    }
  },
  {
    "id": "equip-exhaust-missing-silencer",
    "chapter": 11,
    "subtopic": "Выпускная система и шум",
    "es": "Un turismo de gasolina tiene instalado un escape que carece del silenciador preceptivo. ¿Puede circular así por una carretera interurbana abierta al tráfico?",
    "ru": "На бензиновом легковом автомобиле установлена выхлопная система без обязательного глушителя. Разрешено ли ездить в таком состоянии по загородной дороге, открытой для движения?",
    "options": [
      "Sí, si circula fuera de poblado",
      "Sí, si circula únicamente durante el día",
      "No, la prohibición se aplica tanto en vías urbanas como interurbanas"
    ],
    "optionsRu": [
      "Да, если он движется за городом",
      "Да, если он движется только днём",
      "Нет, запрет действует и в городе, и за городом"
    ],
    "explanationEs": "No se permite circular con escape libre cuando falta el silenciador exigido. La prohibición rige en vías públicas urbanas e interurbanas.",
    "explanation": "Движение с прямым выхлопом без обязательного глушителя (silenciador) запрещено на городских и загородных дорогах. Время суток не создаёт исключения.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a7",
    "article": "RGC, art. 7.2",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 2,
    "revision": "0.24.0",
    "status": "published",
    "visualReview": {
      "reason": "Все признаки и условия, необходимые для ответа, заданы словами; изображение не добавляет информации."
    }
  },
  {
    "id": "equip-motorcycle-reflective-vest",
    "chapter": 11,
    "subtopic": "Обязательное оснащение мотоцикла",
    "es": "En diciembre de 2026, ¿debe llevar una motocicleta matriculada en España que circula por el país un chaleco reflectante de alta visibilidad conforme a los requisitos de protección individual?",
    "ru": "В декабре 2026 года должен ли мотоцикл, зарегистрированный и используемый в Испании, быть оснащён светоотражающим жилетом повышенной видимости, соответствующим требованиям к средствам индивидуальной защиты?",
    "options": [
      "No, esta dotación solo se exige a los turismos",
      "Sí, desde el 1 de octubre de 2026 es obligatorio llevarlo en la motocicleta",
      "Solo cuando lleva pasajero"
    ],
    "optionsRu": [
      "Нет, такое оснащение требуется только легковым автомобилям",
      "Да, с 1 октября 2026 года его обязательно иметь на мотоцикле",
      "Только при перевозке пассажира"
    ],
    "explanationEs": "El apartado 3 del anexo XII exige que las motocicletas lleven ese chaleco desde el 1 de octubre de 2026. La pregunta se refiere a llevarlo, no a las circunstancias en que debe ponerse.",
    "explanation": "С 1 октября 2026 года приложение XII.3 RGV требует иметь на мотоцикле светоотражающий жилет повышенной видимости. Здесь спрашивается об обязательном наличии, а не о конкретных случаях его надевания.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#anxii",
    "article": "RGV, anexo XII.3",
    "effective": "2026-10-01",
    "reviewed": "2026-12-11",
    "answer": 1,
    "revision": "0.24.0",
    "status": "published",
    "visualReview": {
      "reason": "Все признаки и условия, необходимые для ответа, заданы словами; изображение не добавляет информации."
    }
  },
  {
    "id": "restraint-height-boundary",
    "chapter": 13,
    "subtopic": "Детские удерживающие устройства",
    "es": "Un menor mide exactamente 135 cm y viaja en un turismo particular con cinturones instalados. ¿Qué sistema de retención necesita?",
    "ru": "Рост несовершеннолетнего — ровно 135 см. Он едет в обычной легковой машине с ремнями безопасности. Какое удерживающее устройство ему требуется?",
    "options": [
      "Solo el cinturón de adulto, por haber alcanzado 135 cm",
      "Un sistema infantil homologado adecuado a su talla y peso",
      "Ningún sistema si ocupa una plaza trasera"
    ],
    "optionsRu": [
      "Только взрослый ремень, поскольку достигнут рост 135 см",
      "Одобренное детское удерживающее устройство, соответствующее росту и весу",
      "Никакое, если он сидит сзади"
    ],
    "explanationEs": "El límite de 135 cm es inclusivo. En un turismo particular, un menor de esa estatura sigue necesitando un sistema infantil apropiado.",
    "explanation": "Граница 135 см включается в требование. Для несовершеннолетнего такого роста в обычной легковой машине детское устройство ещё обязательно.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a117",
    "article": "RGC, art. 117.1 y 117.3",
    "effective": "2015-10-01",
    "reviewed": "2026-12-11",
    "answer": 1,
    "revision": "0.25.0",
    "status": "published",
    "visualReview": {
      "reason": "Рост и тип автомобиля полностью заданы."
    }
  },
  {
    "id": "restraint-rear-all-minors",
    "chapter": 13,
    "subtopic": "Исключения при размещении детей",
    "es": "En un turismo de cinco plazas, tres niños que miden 120 cm cada uno ocupan las tres plazas traseras con sus sistemas infantiles. Llega otro menor de 125 cm. ¿Puede viajar delante con un sistema homologado adecuado?",
    "ru": "В пятиместном автомобиле три ребёнка ростом 120 см заняли все задние места со своими детскими устройствами. Нужно подвезти ещё одного ребёнка ростом 125 см. Может ли он ехать спереди с подходящим одобренным детским устройством?",
    "options": [
      "Sí, porque las tres plazas traseras ya están ocupadas por menores de hasta 135 cm",
      "No, aunque todas las plazas traseras estén ocupadas por esos menores",
      "Sí, pero únicamente sin sistema infantil"
    ],
    "optionsRu": [
      "Да, поскольку все три задних места уже заняты детьми ростом до 135 см включительно",
      "Нет, даже если все задние места заняты такими детьми",
      "Да, но только без детского устройства"
    ],
    "explanationEs": "La ocupación de todas las plazas traseras por menores sujetos a la regla es una excepción que permite usar la delantera con la retención adecuada. Si la silla va a contramarcha, debe desactivarse el airbag frontal.",
    "explanation": "Если все задние места заняты детьми, подпадающими под это правило, ещё одного ребёнка можно разместить спереди в подходящем устройстве. При установке против хода движения переднюю подушку нужно отключить.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a117",
    "article": "RGC, art. 117.3, 2.º",
    "effective": "2015-10-01",
    "reviewed": "2026-12-11",
    "answer": 0,
    "revision": "0.25.0",
    "status": "published",
    "visualReview": {
      "reason": "Количество мест и рост детей указаны; расположение понятно без схемы."
    }
  },
  {
    "id": "restraint-rear-fit-impossible",
    "chapter": 13,
    "subtopic": "Исключения при установке кресел",
    "es": "Un turismo tiene tres plazas traseras, pero no admite la instalación segura de los tres sistemas infantiles necesarios a la vez en esas plazas. ¿Qué solución permite la norma?",
    "ru": "У легкового автомобиля три задних места, но на них невозможно безопасно установить одновременно три необходимых детских устройства. Какое решение допускается?",
    "options": [
      "Instalar un sistema infantil adecuado en la plaza delantera, cumpliendo las condiciones de seguridad",
      "Colocar al tercer menor detrás sin sistema infantil",
      "Transportar a dos menores en un único sistema"
    ],
    "optionsRu": [
      "Установить подходящее детское устройство на переднем месте, соблюдая условия безопасности",
      "Посадить третьего ребёнка сзади без детского устройства",
      "Перевозить двух детей в одном устройстве"
    ],
    "explanationEs": "La imposibilidad de instalar todos los sistemas infantiles detrás permite usar la plaza delantera con un sistema adecuado. No permite prescindir de la retención. Si se instala delante una silla a contramarcha y hay airbag frontal, debe desactivarse.",
    "explanation": "Если все необходимые детские устройства сзади установить невозможно, разрешено использовать переднее место с подходящим устройством. Отказаться от детского устройства нельзя. Если кресло установлено спереди против хода движения, фронтальную подушку этого места при её наличии нужно отключить.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a117",
    "article": "RGC, art. 117.3, 3.º",
    "effective": "2015-10-01",
    "reviewed": "2026-12-11",
    "answer": 0,
    "revision": "0.25.0",
    "status": "published",
    "visualReview": {
      "reason": "Ограничение по установке задано в тексте."
    }
  },
  {
    "id": "restraint-manufacturer-fitting",
    "chapter": 13,
    "subtopic": "Установка детских устройств",
    "es": "Compra un sistema infantil homologado y desconoce cómo fijarlo en su modelo de coche. ¿Qué instrucciones debe seguir para instalarlo?",
    "ru": "Вы купили одобренное детское устройство и не знаете, как закрепить его в своей модели автомобиля. Какими инструкциями следует руководствоваться?",
    "options": [
      "Las del fabricante del sistema infantil",
      "Las que recuerde el vendedor, aunque contradigan el manual",
      "Las de cualquier silla de aspecto parecido"
    ],
    "optionsRu": [
      "Инструкциями изготовителя детского устройства",
      "Советами продавца, даже если они противоречат руководству",
      "Инструкциями любого внешне похожего кресла"
    ],
    "explanationEs": "La homologación no garantiza una instalación correcta por sí sola. El fabricante especifica el montaje y la compatibilidad con los vehículos.",
    "explanation": "Одного одобрения устройства недостаточно для правильной установки. Изготовитель определяет способ монтажа и совместимость с автомобилями.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a117",
    "article": "RGC, art. 117.4",
    "effective": "2015-10-01",
    "reviewed": "2026-12-11",
    "answer": 0,
    "revision": "0.25.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется источник инструкции, не конструкция крепления."
    }
  },
  {
    "id": "restraint-coach-information",
    "chapter": 13,
    "subtopic": "Ремни в автобусах",
    "es": "Un autocar de 40 plazas dispone de cinturones en los asientos. ¿Cómo puede informarse a los viajeros de la obligación de utilizarlos?",
    "ru": "В туристическом автобусе на 40 мест установлены ремни безопасности. Каким способом можно сообщить пассажирам об обязанности пристёгиваться?",
    "options": [
      "Solo mediante un aviso verbal del conductor antes de cada viaje",
      "No es necesario informar si los cinturones están instalados",
      "Mediante pictogramas visibles en cada asiento, conforme al modelo reglamentario"
    ],
    "optionsRu": [
      "Только устным объявлением водителя перед каждой поездкой",
      "Информировать не нужно, если ремни установлены",
      "С помощью предусмотренных регламентом пиктограмм, видимых на каждом месте"
    ],
    "explanationEs": "En los vehículos de más de nueve plazas se debe informar de la obligación. Los pictogramas reglamentarios visibles son una de las formas admitidas.",
    "explanation": "В транспортных средствах более чем на девять мест пассажиров необходимо информировать. Видимые пиктограммы установленного образца — один из разрешённых способов.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a117",
    "article": "RGC, art. 117.2",
    "effective": "2015-10-01",
    "reviewed": "2026-12-11",
    "answer": 2,
    "revision": "0.25.0",
    "status": "published",
    "visualReview": {
      "reason": "Тип транспорта и способ информирования сформулированы словами."
    }
  },
  {
    "id": "restraint-coach-child-belt",
    "chapter": 13,
    "subtopic": "Дети в автобусах",
    "es": "Un niño de cuatro años y 110 cm viaja en un autocar de 30 plazas. No hay un sistema infantil disponible, pero el cinturón instalado es adecuado a su talla y peso. ¿Qué debe utilizar?",
    "ru": "Четырёхлетний ребёнок ростом 110 см едет в автобусе на 30 мест. Детского устройства нет, но установленный ремень подходит ему по росту и весу. Чем он должен пользоваться?",
    "options": [
      "Ningún dispositivo, por ser menor de edad",
      "El cinturón de seguridad adecuado",
      "El cinturón de otro pasajero compartido entre ambos"
    ],
    "optionsRu": [
      "Никаким устройством, поскольку он несовершеннолетний",
      "Подходящим ремнём безопасности",
      "Одним ремнём на двоих с другим пассажиром"
    ],
    "explanationEs": "Para estos vehículos existe una alternativa al sistema infantil cuando no está disponible: el cinturón, si se adapta al menor de al menos tres años.",
    "explanation": "Для такого транспорта предусмотрена альтернатива при отсутствии детского устройства: ремень, подходящий ребёнку от трёх лет по росту и весу.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a117",
    "article": "RGC, art. 117.2",
    "effective": "2015-10-01",
    "reviewed": "2026-12-11",
    "answer": 1,
    "revision": "0.25.0",
    "status": "published",
    "visualReview": {
      "reason": "Возраст, рост, вместимость и пригодность ремня заданы."
    }
  },
  {
    "id": "restraint-driver-reverse-exemption",
    "chapter": 13,
    "subtopic": "Исключения из обязанности пристёгиваться",
    "es": "El conductor de un turismo realiza una maniobra de marcha atrás permitida. ¿Existe una excepción reglamentaria a su obligación de llevar el cinturón durante esa maniobra?",
    "ru": "Водитель легковой машины выполняет разрешённый манёвр задним ходом. Предусмотрено ли исключение из обязанности пристёгиваться на время этого манёвра?",
    "options": [
      "Sí, y puede continuar sin cinturón durante todo el trayecto posterior",
      "No, la excepción se aplica únicamente en un garaje privado",
      "Sí, puede prescindir del cinturón durante la maniobra"
    ],
    "optionsRu": [
      "Да, и затем может ехать без ремня до конца поездки",
      "Нет, исключение действует только в частном гараже",
      "Да, на время манёвра он вправе не пользоваться ремнём"
    ],
    "explanationEs": "La exención se aplica al conductor durante la maniobra. Al reanudar la circulación normal, debe volver a utilizar el cinturón.",
    "explanation": "Исключение касается водителя во время самого манёвра. При возвращении к обычному движению нужно пристегнуться.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a119",
    "article": "RGC, art. 119.1.a",
    "effective": "2006-09-06",
    "reviewed": "2026-12-11",
    "answer": 2,
    "revision": "0.25.0",
    "status": "published",
    "visualReview": {
      "reason": "Роль водителя и вид манёвра указаны."
    }
  },
  {
    "id": "restraint-passenger-parking",
    "chapter": 13,
    "subtopic": "Исключения из обязанности пристёгиваться",
    "es": "Mientras el conductor estaciona marcha atrás, un pasajero adulto quiere desabrocharse el cinturón antes de terminar la maniobra. No tiene otra causa de exención. ¿Le alcanza la excepción del estacionamiento?",
    "ru": "Пока водитель паркуется задним ходом, взрослый пассажир хочет отстегнуть ремень до завершения манёвра. Других оснований для освобождения у него нет. Распространяется ли на него исключение для парковки?",
    "options": [
      "No, la excepción de la maniobra corresponde al conductor",
      "Sí, si el pasajero ocupa un asiento delantero",
      "Sí, se extiende a todos los ocupantes"
    ],
    "optionsRu": [
      "Нет, исключение для манёвра касается водителя",
      "Да, если пассажир сидит спереди",
      "Да, оно распространяется на всех находящихся в машине"
    ],
    "explanationEs": "La dispensa por aparcar o retroceder no se extiende automáticamente a los pasajeros.",
    "explanation": "Освобождение на время парковки или движения задним ходом не распространяется автоматически на пассажиров.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a119",
    "article": "RGC, art. 119.1.a y 117.1",
    "effective": "2015-10-01",
    "reviewed": "2026-12-11",
    "answer": 0,
    "revision": "0.25.0",
    "status": "published",
    "visualReview": {
      "reason": "Различаются водитель и пассажир; рисунок не нужен."
    }
  },
  {
    "id": "restraint-eu-medical-translation",
    "chapter": 13,
    "subtopic": "Медицинское освобождение от ремня",
    "es": "Una viajera tiene un certificado de exención del cinturón por motivos médicos graves expedido por la autoridad competente de otro Estado de la UE. ¿Qué debe acompañar al certificado para que sea válido en España?",
    "ru": "У пассажирки есть справка об освобождении от ремня по серьёзным медицинским причинам, выданная компетентным органом другой страны ЕС. Что должно прилагаться к справке, чтобы она признавалась в Испании?",
    "options": [
      "Una traducción informal hecha por un familiar",
      "Un justificante del pago del seguro del vehículo",
      "Su traducción oficial"
    ],
    "optionsRu": [
      "Неофициальный перевод, сделанный родственником",
      "Подтверждение оплаты страховки автомобиля",
      "Её официальный перевод"
    ],
    "explanationEs": "Se reconoce el certificado de la autoridad competente de otro país de la UE cuando está acompañado de una traducción oficial. Debe mostrarse si lo solicita el agente.",
    "explanation": "Справка компетентного органа другой страны ЕС признаётся при наличии официального перевода. По требованию инспектора её нужно предъявить.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a119",
    "article": "RGC, art. 119.1.b",
    "effective": "2006-09-06",
    "reviewed": "2026-12-11",
    "answer": 2,
    "revision": "0.25.0",
    "status": "published",
    "visualReview": {
      "reason": "Документ и страна выдачи описаны полностью."
    }
  },
  {
    "id": "restraint-taxi-urban-child",
    "chapter": 13,
    "subtopic": "Детские устройства в такси",
    "es": "Un taxi realiza un servicio exclusivamente por calles urbanas de una gran ciudad, sin utilizar autopistas, autovías ni carreteras convencionales. Un niño de 130 cm ocupa una plaza trasera. ¿Permite la norma que viaje sin sistema infantil?",
    "ru": "Такси выполняет поездку исключительно по городским улицам крупного города, без выезда на автомагистрали, скоростные и обычные загородные дороги. Ребёнок ростом 130 см занимает заднее место. Допускается ли поездка без детского удерживающего устройства?",
    "options": [
      "Sí, pero solo si el niño pasa al asiento delantero",
      "No, la excepción solo existe en carreteras interurbanas",
      "Sí, en ese supuesto urbano existe una excepción específica"
    ],
    "optionsRu": [
      "Да, но только если ребёнок пересядет вперёд",
      "Нет, исключение существует только на загородных дорогах",
      "Да, для этого городского случая предусмотрено отдельное исключение"
    ],
    "explanationEs": "La excepción del taxi exige una estatura inferior a 135 cm y una plaza trasera en el ámbito urbano indicado. Utilizar un sistema infantil adecuado sigue siendo la opción más segura.",
    "explanation": "Исключение для такси касается пассажира ростом менее 135 см на заднем месте при указанной городской поездке. Подходящее детское устройство по-прежнему безопаснее.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a119",
    "article": "RGC, art. 119.2, párrafo tercero",
    "effective": "2026-10-01",
    "reviewed": "2026-12-11",
    "answer": 2,
    "revision": "0.25.0",
    "status": "published",
    "visualReview": {
      "reason": "Рост, место и тип маршрута заданы словами."
    }
  },
  {
    "id": "restraint-taxi-height-exact",
    "chapter": 13,
    "subtopic": "Граница исключения в такси",
    "es": "Un menor mide exactamente 135 cm y ocupa una plaza trasera de un taxi en tráfico urbano. ¿Se le permite viajar sin sistema infantil por la excepción específica de los taxis?",
    "ru": "Несовершеннолетний ростом ровно 135 см занимает заднее место в городском такси. Разрешено ли ему ехать без детского устройства по специальному исключению для такси?",
    "options": [
      "Sí, porque cualquier menor en un taxi queda exento",
      "Sí, porque el límite de la dispensa incluye 135 cm",
      "No, esa dispensa no incluye a quien mide exactamente 135 cm"
    ],
    "optionsRu": [
      "Да, поскольку любой ребёнок в такси освобождён от этого требования",
      "Да, поскольку граница исключения включает 135 см",
      "Нет, исключение не включает пассажира ростом ровно 135 см"
    ],
    "explanationEs": "El precepto especial del taxi utiliza un límite estricto, mientras que la regla general de retención infantil incluye exactamente 135 cm.",
    "explanation": "Для исключения в такси используется строгая граница ниже 135 см. Общее требование к детскому устройству включает рост ровно 135 см.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a119",
    "article": "RGC, arts. 119.2, párrafo tercero, y 117.1",
    "effective": "2026-10-01",
    "reviewed": "2026-12-11",
    "answer": 2,
    "revision": "0.25.0",
    "status": "published",
    "visualReview": {
      "reason": "Заданы точный рост, место и вид поездки."
    }
  },
  {
    "id": "restraint-taxi-driver-current",
    "chapter": 13,
    "subtopic": "Ремень водителя такси",
    "es": "Un taxista en servicio circula normalmente por una calle urbana con cinturón instalado. No realiza ninguna maniobra de estacionamiento ni tiene exención médica. ¿Puede viajar sin abrocharlo por el mero hecho de conducir un taxi?",
    "ru": "Водитель такси на линии едет по городской улице на автомобиле с установленным ремнём. Он не паркуется и не имеет медицинского освобождения. Может ли он не пристёгиваться только потому, что работает в такси?",
    "options": [
      "Sí, siempre que lleve pasajeros",
      "No, la profesión de taxista ya no es por sí sola una excepción",
      "Sí, si no sale del poblado"
    ],
    "optionsRu": [
      "Да, если он везёт пассажиров",
      "Нет, сама работа водителем такси больше не является основанием для исключения",
      "Да, если он не выезжает из населённого пункта"
    ],
    "explanationEs": "Desde octubre de 2026 la exención por estar de servicio como taxista ha desaparecido del artículo 119. La regla general del cinturón se aplica salvo otra excepción válida.",
    "explanation": "С октября 2026 года из статьи 119 исключено освобождение работающих водителей такси. Действует общее требование к ремню, если нет другого законного исключения.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a119",
    "article": "RGC, arts. 119.2 y 117.1",
    "effective": "2026-10-01",
    "reviewed": "2026-12-11",
    "answer": 1,
    "revision": "0.25.0",
    "status": "published",
    "visualReview": {
      "reason": "Режим работы и отсутствие других исключений указаны."
    }
  },
  {
    "id": "restraint-ambulance-care-interurban",
    "chapter": 13,
    "subtopic": "Освобождение для медперсонала",
    "es": "En una ambulancia asistencial en servicio urgente por una autovía fuera de poblado, una sanitaria ocupa el compartimento del paciente para prestarle asistencia en ruta. ¿Existe una exención del cinturón para esa situación?",
    "ru": "На загородном участке autovía машина скорой помощи выполняет срочный вызов. Медработница оказывает помощь пациенту в оборудованном для этого отсеке во время движения. Действует ли для неё исключение из обязанности пристёгиваться?",
    "options": [
      "Sí, la excepción específica alcanza también a las vías interurbanas",
      "Sí, y por ello cualquier pasajero de cualquier vehículo urgente está exento en autovía",
      "No, todas las exenciones de ambulancia terminan al salir del poblado"
    ],
    "optionsRu": [
      "Да, специальное исключение действует и на загородных дорогах",
      "Да, поэтому любой пассажир любого спецтранспорта освобождён от ремня на скоростной дороге",
      "Нет, все исключения для скорой помощи перестают действовать за пределами населённого пункта"
    ],
    "explanationEs": "La excepción especial comprende al personal que atiende al paciente en el compartimento asistencial de una ambulancia acondicionada para ello durante un servicio urgente. No es una dispensa general para todos los ocupantes.",
    "explanation": "Специальное исключение охватывает медперсонал, оказывающий помощь пациенту в оборудованном для этого отсеке скорой помощи при срочном вызове. Это не общее освобождение всех находящихся в спецтранспорте.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a119",
    "article": "RGC, art. 119.2, párrafo segundo",
    "effective": "2026-10-01",
    "reviewed": "2026-12-11",
    "answer": 0,
    "revision": "0.25.0",
    "status": "published",
    "visualReview": {
      "reason": "Вид машины, срочность, место и функция медработника указаны."
    }
  },
  {
    "id": "protect-moto-interurban-gloves",
    "chapter": 13,
    "subtopic": "Экипировка мотоциклиста",
    "es": "En una carretera interurbana, el pasajero de una motocicleta convencional lleva casco y calzado cerrado. ¿Qué otro elemento de protección debe llevar en las manos?",
    "ru": "На загородной дороге пассажир обычного мотоцикла носит шлем и закрытую обувь. Какое дополнительное средство защиты рук обязательно?",
    "options": [
      "Ninguno, porque los guantes solo son obligatorios para el conductor",
      "Guantes de protección",
      "Cualquier pulsera reflectante"
    ],
    "optionsRu": [
      "Никакое, поскольку перчатки обязательны только для водителя",
      "Защитные перчатки",
      "Любой светоотражающий браслет"
    ],
    "explanationEs": "La obligación de guantes de protección en vías interurbanas afecta también al pasajero de la motocicleta.",
    "explanation": "На загородных дорогах требование защитных перчаток относится и к пассажиру мотоцикла.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a118",
    "article": "RGC, art. 118.1.b",
    "effective": "2026-10-01",
    "reviewed": "2026-12-11",
    "answer": 1,
    "revision": "0.25.0",
    "status": "published",
    "visualReview": {
      "reason": "Тип дороги и роль участника однозначны."
    }
  },
  {
    "id": "protect-moto-urban-footwear",
    "chapter": 13,
    "subtopic": "Экипировка мотоциклиста",
    "es": "Una persona va a conducir una motocicleta convencional solo por calles urbanas. Lleva casco, pero piensa hacerlo con sandalias abiertas. ¿Cumple el requisito relativo al calzado?",
    "ru": "Человек собирается управлять обычным мотоциклом только по городским улицам. Шлем есть, но он хочет ехать в открытых сандалиях. Соответствует ли это требованию к обуви?",
    "options": [
      "Sí, si no abandona el casco urbano",
      "No, se exige calzado cerrado que cubra el pie completo",
      "Sí, si las sandalias llevan una correa trasera"
    ],
    "optionsRu": [
      "Да, если он не выезжает из города",
      "Нет, требуется закрытая обувь, покрывающая всю стопу",
      "Да, если у сандалий есть задний ремешок"
    ],
    "explanationEs": "La exigencia de calzado cerrado no se limita a las carreteras interurbanas. También se aplica en ciudad.",
    "explanation": "Требование закрытой обуви не ограничивается загородными дорогами. Оно действует и в городе.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a118",
    "article": "RGC, art. 118.1.c",
    "effective": "2026-10-01",
    "reviewed": "2026-12-11",
    "answer": 1,
    "revision": "0.25.0",
    "status": "published",
    "visualReview": {
      "reason": "Открытая обувь прямо названа; внешний вид не требуется показывать."
    }
  },
  {
    "id": "protect-quad-structure-belt",
    "chapter": 13,
    "subtopic": "Исключение для защитной конструкции",
    "es": "Un cuadriciclo dispone de estructura de autoprotección y cinturones, circunstancia que consta en su tarjeta ITV. ¿Qué sistema debe utilizar su conductor en lugar de casco, guantes y calzado cerrado conforme a esta excepción?",
    "ru": "Квадрицикл имеет защитную конструкцию и ремни безопасности, что указано в его карте ITV. Какое устройство водитель обязан использовать вместо шлема, перчаток и закрытой обуви согласно этому исключению?",
    "options": [
      "Únicamente el casco, incluso si lleva cinturón",
      "Ninguno, por disponer de estructura de protección",
      "El cinturón de seguridad"
    ],
    "optionsRu": [
      "Только шлем, даже если есть ремень",
      "Никакое, поскольку есть защитная конструкция",
      "Ремень безопасности"
    ],
    "explanationEs": "La exención de esos tres elementos requiere la estructura y los cinturones documentados. A cambio, el cinturón resulta obligatorio en cualquier vía.",
    "explanation": "Для освобождения от этих трёх средств защиты требуются защитная конструкция и ремни, указанные в документации. В таком случае ремень обязателен на любой дороге.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a118",
    "article": "RGC, art. 118.1, último párrafo",
    "effective": "2026-10-01",
    "reviewed": "2026-12-11",
    "answer": 2,
    "revision": "0.25.0",
    "status": "published",
    "visualReview": {
      "reason": "Все технические условия и документальное подтверждение заданы."
    }
  },
  {
    "id": "moto-passenger-eight-mother",
    "chapter": 13,
    "subtopic": "Перевозка детей на мотоцикле",
    "es": "Una madre quiere llevar a su hijo de ocho años en una motocicleta autorizada para dos plazas. El menor lleva la protección obligatoria, incluido el casco homologado, y puede sentarse detrás con los pies en los reposapiés. ¿Está permitido por la regla de edad?",
    "ru": "Мать хочет перевезти восьмилетнего сына на мотоцикле, допущенном к перевозке двух человек. Ребёнок в обязательной защитной экипировке, включая одобренный шлем, может сидеть позади водителя, опираясь ногами на подножки. Разрешено ли это по возрастному правилу?",
    "options": [
      "No, siempre es necesario que tenga más de doce años",
      "Sí, puede aplicarse la excepción para hijos mayores de siete años",
      "Sí, pero solo si se sienta delante de la conductora"
    ],
    "optionsRu": [
      "Нет, ребёнку всегда должно быть больше двенадцати лет",
      "Да, может применяться исключение для детей старше семи лет",
      "Да, но только если он сидит перед водителем"
    ],
    "explanationEs": "La regla admite excepcionalmente a menores mayores de siete años cuando conduce su progenitor, tutor o adulto autorizado y se cumplen las condiciones de seguridad.",
    "explanation": "Исключение допускает перевозку детей старше семи лет родителем, опекуном или уполномоченным совершеннолетним при соблюдении условий безопасности.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a12",
    "article": "RGC, art. 12.2",
    "effective": "2026-10-01",
    "reviewed": "2026-12-11",
    "answer": 1,
    "revision": "0.25.0",
    "status": "published",
    "visualReview": {
      "reason": "Родство, возраст и оснащение описаны."
    }
  },
  {
    "id": "moto-passenger-ten-unauthorised",
    "chapter": 13,
    "subtopic": "Перевозка детей на мотоцикле",
    "es": "Un adulto quiere llevar en su motocicleta a un niño de diez años. No es su padre ni tutor y tampoco ha recibido autorización de sus progenitores o tutor. Aunque el niño lleva casco y la moto admite pasajero, ¿puede transportarlo?",
    "ru": "Совершеннолетний хочет перевезти на мотоцикле десятилетнего ребёнка. Он не является его родителем или опекуном и не получил от них разрешения. У ребёнка есть шлем, мотоцикл допускает пассажира. Может ли он его перевозить?",
    "options": [
      "Sí, cualquier adulto puede llevar a un niño mayor de siete años",
      "No, no reúne las condiciones de la excepción por edad",
      "Sí, si el trayecto es inferior a cinco kilómetros"
    ],
    "optionsRu": [
      "Да, любой совершеннолетний может перевозить ребёнка старше семи лет",
      "Нет, условия возрастного исключения не соблюдены",
      "Да, если поездка короче пяти километров"
    ],
    "explanationEs": "Con diez años no se cumple la edad general. Para la excepción se requiere el vínculo o autorización previstos, además de las condiciones de protección.",
    "explanation": "В десять лет общий возрастной порог ещё не достигнут. Для исключения необходимы предусмотренное родство, опекунство или разрешение, а также соблюдение требований защиты.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a12",
    "article": "RGC, art. 12.1 y 12.2",
    "effective": "2026-10-01",
    "reviewed": "2026-12-11",
    "answer": 1,
    "revision": "0.25.0",
    "status": "published",
    "visualReview": {
      "reason": "Возраст и отсутствие полномочий прямо указаны."
    }
  },
  {
    "id": "moto-passenger-front-forbidden",
    "chapter": 13,
    "subtopic": "Размещение пассажира мотоцикла",
    "es": "Una motocicleta tiene plaza para un pasajero de quince años con casco homologado. El conductor propone que se siente entre él y el manillar. ¿Es una posición permitida?",
    "ru": "На мотоцикле есть место для пятнадцатилетнего пассажира в одобренном шлеме. Водитель предлагает сесть между ним и рулём. Разрешено ли такое положение?",
    "options": [
      "No, debe usar el asiento de pasajero situado detrás",
      "Sí, si el pasajero lleva un casco integral",
      "Sí, si el conductor conserva acceso a los mandos"
    ],
    "optionsRu": [
      "Нет, он должен занимать пассажирское место позади водителя",
      "Да, если у пассажира закрытый шлем",
      "Да, если водитель может пользоваться органами управления"
    ],
    "explanationEs": "El pasajero de una motocicleta convencional no puede situarse entre el conductor y el manillar. La plaza correspondiente está detrás del conductor.",
    "explanation": "Пассажиру обычного мотоцикла запрещено находиться между водителем и рулём. Для него предусмотрено место позади водителя.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a12",
    "article": "RGC, art. 12.1.b y último párrafo",
    "effective": "2026-10-01",
    "reviewed": "2026-12-11",
    "answer": 0,
    "revision": "0.25.0",
    "status": "published",
    "visualReview": {
      "reason": "Положение пассажира описано без пространственной неопределённости."
    }
  },
  {
    "id": "moto-passenger-footrests",
    "chapter": 13,
    "subtopic": "Посадка пассажира мотоцикла",
    "es": "Un pasajero de dieciséis años ocupa el asiento trasero de una motocicleta convencional autorizada. ¿Cómo debe colocar las piernas durante la marcha?",
    "ru": "Шестнадцатилетний пассажир занимает заднее место обычного мотоцикла, допущенного к перевозке пассажира. Как он должен расположить ноги во время движения?",
    "options": [
      "Con los pies colgando sin apoyarlos, siempre que no toquen el suelo",
      "Con ambas piernas en el mismo lado del vehículo",
      "A ambos lados, con los pies apoyados en los reposapiés laterales"
    ],
    "optionsRu": [
      "Со свободно свисающими ногами без опоры, если они не касаются земли",
      "Обе ноги с одной стороны мотоцикла",
      "По обе стороны мотоцикла, опираясь ногами на боковые подножки"
    ],
    "explanationEs": "La postura reglamentaria es a horcajadas y con apoyo de los pies en los reposapiés previstos.",
    "explanation": "По правилам пассажир сидит верхом и опирается ногами на предусмотренные подножки.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a12",
    "article": "RGC, art. 12.1.a",
    "effective": "2026-10-01",
    "reviewed": "2026-12-11",
    "answer": 2,
    "revision": "0.25.0",
    "status": "published",
    "visualReview": {
      "reason": "Требование к посадке сформулировано однозначно; вопрос не зависит от изображения."
    }
  },
  {
    "id": "load-tourism-front-projection",
    "chapter": 13,
    "subtopic": "Габариты груза легкового автомобиля",
    "es": "Una tabla indivisible sobre la baca de un turismo particular sobresale 20 cm por delante del vehículo. ¿Permite el margen del 15 por ciento llevarla así?",
    "ru": "Неделимая доска на багажнике крыши обычной легковой машины выступает на 20 см вперёд за её габарит. Допускает ли правило 15 процентов такую перевозку?",
    "options": [
      "No, ese margen para turismos se refiere al extremo posterior",
      "Sí, siempre que se coloque una señal V-20 delante",
      "Sí, el 15 por ciento se aplica por igual delante y detrás"
    ],
    "optionsRu": [
      "Нет, этот допуск для легковых автомобилей относится к выступу сзади",
      "Да, если спереди установить знак V-20",
      "Да, допуск 15 процентов одинаково действует спереди и сзади"
    ],
    "explanationEs": "En un turismo la excepción por carga indivisible permite un saliente posterior, no delantero. La señalización no convierte un saliente prohibido en permitido.",
    "explanation": "В легковой машине исключение для неделимого груза допускает выступ сзади, а не спереди. Обозначение выступа не делает запрещённое положение разрешённым.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a15",
    "article": "RGC, art. 15.1 y 15.3",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 0,
    "revision": "0.25.0",
    "status": "published",
    "illustration": {
      "src": "figures/load-front-projection.svg",
      "alt": "Вид сбоку на легковой автомобиль с доской на крыше. Передний конец доски выступает за бампер на 20 см.",
      "solution": false
    },
    "artworkRevision": "0.25.0",
    "visualReview": {
      "src": "figures/load-front-projection.svg",
      "alt": "Вид сбоку на легковой автомобиль с доской на крыше. Передний конец доски выступает за бампер на 20 см."
    }
  },
  {
    "id": "load-narrow-moto-rear-limit",
    "chapter": 13,
    "subtopic": "Габариты груза двухколёсного транспорта",
    "es": "Una motocicleta de 85 cm de anchura lleva una carga en su parte trasera. ¿Cuánto puede sobresalir como máximo por el extremo posterior, sin perjuicio de los demás límites aplicables?",
    "ru": "Мотоцикл шириной 85 см перевозит груз сзади. На сколько максимально груз может выступать за задний габарит мотоцикла при соблюдении остальных требований?",
    "options": [
      "50 cm",
      "25 cm",
      "40 cm"
    ],
    "optionsRu": [
      "50 см",
      "25 см",
      "40 см"
    ],
    "explanationEs": "En vehículos de menos de un metro de anchura, el límite de saliente posterior es de 0,25 m. No debe confundirse con los límites laterales.",
    "explanation": "Для транспортных средств шириной менее метра задний выступ ограничен 0,25 м. Не следует путать это с боковыми пределами.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a15",
    "article": "RGC, art. 15.4",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 1,
    "revision": "0.25.0",
    "status": "published",
    "visualReview": {
      "reason": "Ширина машины и направление измерения заданы; требуется знать числовой предел."
    }
  },
  {
    "id": "load-plate-visibility",
    "chapter": 13,
    "subtopic": "Видимость регистрационного знака",
    "es": "Un portaequipajes trasero con cajas deja visibles todas las luces del turismo, pero impide leer su placa de matrícula. No hay otra placa trasera visible. ¿Puede circular así?",
    "ru": "Заднее багажное крепление с коробками не закрывает ни одного светового прибора легковой машины, но не позволяет прочитать её регистрационный номер. Другого видимого знака сзади нет. Можно ли ехать в таком виде?",
    "options": [
      "No, la matrícula también debe quedar visible conforme a la normativa",
      "Sí, si solo circula de día",
      "Sí, porque las luces no están tapadas"
    ],
    "optionsRu": [
      "Нет, регистрационный знак также должен быть видим согласно правилам",
      "Да, если ехать только днём",
      "Да, поскольку световые приборы не закрыты"
    ],
    "explanationEs": "La carga y sus accesorios no deben ocultar los elementos identificativos obligatorios. Que los intermitentes y las luces estén libres no basta.",
    "explanation": "Груз и его крепления не должны закрывать обязательные идентификационные элементы. Одной видимости поворотников и фонарей недостаточно.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a14",
    "article": "RGC, art. 14.1.d",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 0,
    "revision": "0.25.0",
    "status": "published",
    "visualReview": {
      "reason": "Закрытие номера задано прямо; не нужно искать его на рисунке."
    }
  },
  {
    "id": "load-protrusion-end-protection",
    "chapter": 13,
    "subtopic": "Защита выступающего груза",
    "es": "Una pieza metálica sobresale por detrás de un turismo dentro de los límites de longitud permitidos y lleva la señalización exigida. Su extremo tiene un borde duro y está sin proteger. ¿Qué medida exige el reglamento además de respetar las dimensiones?",
    "ru": "Металлическая деталь выступает сзади легкового автомобиля в пределах допустимой длины и обозначена требуемым образом. Её выступающий конец имеет жёсткий незащищённый край. Какую меру требует регламент помимо соблюдения габаритов?",
    "options": [
      "Retirar la señalización para que el extremo se vea mejor",
      "Ninguna medida adicional si el saliente está dentro del límite",
      "Proteger la extremidad saliente para reducir los daños en caso de contacto"
    ],
    "optionsRu": [
      "Убрать обозначение, чтобы край был лучше виден",
      "Никакой дополнительной меры, если выступ в пределах допуска",
      "Защитить выступающий конец, чтобы уменьшить вред при возможном контакте"
    ],
    "explanationEs": "Respetar los límites y señalizar el saliente no elimina la obligación de reducir el peligro físico de su extremo.",
    "explanation": "Соблюдение предельных размеров и обозначение выступа не отменяют обязанность уменьшить физическую опасность его конца.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a15",
    "article": "RGC, art. 15.5",
    "effective": "2004-01-23",
    "reviewed": "2026-12-11",
    "answer": 2,
    "revision": "0.25.0",
    "status": "published",
    "visualReview": {
      "reason": "Материал, наличие обозначения и отсутствие защиты описаны."
    }
  },
  {
    "id": "urban-cycle-plaza-pedestrians",
    "chapter": 10,
    "subtopic": "Пешеходные зоны",
    "es": "Una ordenanza permite circular en bicicleta por una plaza peatonal. En un tramo de la plaza hay personas caminando. ¿Quién tiene prioridad de paso?",
    "ru": "Муниципальные правила разрешают езду на велосипеде по пешеходной площади. На одном из участков площади идут люди. У кого преимущество?",
    "options": [
      "Los ciclistas, por circular sobre un vehículo",
      "Los peatones",
      "Quien se desplace a mayor velocidad"
    ],
    "optionsRu": [
      "У велосипедистов, поскольку они управляют транспортным средством",
      "У пешеходов",
      "У того, кто движется быстрее"
    ],
    "explanationEs": "La autorización para circular en bicicleta por una zona peatonal distinta de la acera no elimina la prioridad de las personas que caminan. Hay que adaptar la marcha para no ponerlas en peligro.",
    "explanation": "Разрешение ехать по пешеходной зоне, не являющейся тротуаром, не отменяет преимущества пешеходов. Велосипедист должен выбирать скорость так, чтобы не подвергать их опасности.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a1-5",
    "article": "RGC, art. 152.1 y 153.2",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.26.0",
    "status": "published",
    "visualReview": {
      "reason": "Тип зоны, разрешение муниципалитета и наличие пешеходов указаны словами."
    }
  },
  {
    "id": "urban-cycle-child-foot-adult",
    "chapter": 10,
    "subtopic": "Дети на тротуаре",
    "es": "Una ordenanza municipal permite que los niños de diez años circulen en bicicleta por la acera si cumplen las condiciones del reglamento. ¿Cómo debe acompañar al menor la persona adulta que se hace cargo de él?",
    "ru": "Муниципальные правила разрешают десятилетним детям ездить на велосипеде по тротуару при соблюдении требований регламента. Как взрослый, присматривающий за ребёнком, должен его сопровождать?",
    "options": [
      "Circulando en un patinete eléctrico por la acera",
      "Circulando en otra bicicleta por la acera",
      "Caminando"
    ],
    "optionsRu": [
      "На электросамокате по тротуару",
      "На другом велосипеде по тротуару",
      "Пешком"
    ],
    "explanationEs": "La excepción municipal para los niños requiere que estén a cargo de un adulto que vaya a pie. No autoriza a ese adulto a circular montado por la acera.",
    "explanation": "Взрослый должен сопровождать ребёнка пешком. Разрешение ребёнку ехать по тротуару не даёт взрослому права ехать рядом на велосипеде или электросамокате.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a1-5",
    "article": "RGC, art. 152.1",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.26.0",
    "status": "published",
    "visualReview": {
      "reason": "Возраст, наличие местного разрешения и тип сопровождения заданы текстом."
    }
  },
  {
    "id": "urban-cycle-adult-sidewalk",
    "chapter": 10,
    "subtopic": "Тротуар и велосипед",
    "es": "Un ciclista adulto llega a una acera ordinaria, sin vía ciclista señalizada. Está vacía y desea circular por ella sin bajarse de la bicicleta. ¿Puede hacerlo?",
    "ru": "Взрослый велосипедист подъезжает к обычному тротуару без обозначенной велосипедной дорожки. Тротуар пуст, велосипедист хочет проехать по нему, не спешиваясь. Разрешено ли это?",
    "options": [
      "No, la ausencia de peatones no autoriza a circular en bicicleta por la acera",
      "Sí, si deja libre la mitad de la acera",
      "Sí, si mantiene una velocidad inferior a la de un peatón"
    ],
    "optionsRu": [
      "Нет, отсутствие пешеходов не разрешает езду на велосипеде по тротуару",
      "Да, если оставить свободной половину тротуара",
      "Да, если ехать медленнее пешехода"
    ],
    "explanationEs": "La prohibición de circular en bicicleta por una acera ordinaria también se aplica cuando está vacía. La excepción prevista para ciertos niños no se extiende a los ciclistas adultos.",
    "explanation": "По обычному тротуару взрослый не вправе ехать на велосипеде даже при отсутствии пешеходов. Исключение для некоторых детей на взрослых велосипедистов не распространяется.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a1-6",
    "article": "RGC, art. 153.2",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.26.0",
    "status": "published",
    "visualReview": {
      "reason": "Уточнено, что это обычный тротуар, а не обозначенная велодорожка."
    }
  },
  {
    "id": "urban-cycle-lane-preference",
    "chapter": 10,
    "subtopic": "Выбор пути велосипедистом",
    "es": "En una calle hay un carril bici utilizable. No existe señal R-407a ni otra disposición que haga obligatorio su uso. ¿Qué carácter tiene su utilización para el ciclista?",
    "ru": "На городской улице есть пригодная для движения велосипедная полоса. Знака R-407a и других требований, обязывающих пользоваться ею, нет. Как по правилам следует использовать эту полосу?",
    "options": [
      "Está prohibida cuando la calzada está libre",
      "Es obligatoria en todos los casos",
      "Es preferente"
    ],
    "optionsRu": [
      "Запрещено, если проезжая часть свободна",
      "Обязательно во всех случаях",
      "Предпочтительно"
    ],
    "explanationEs": "El uso del carril bici o de la vía específica es preferente. La autoridad competente puede hacerlo obligatorio mediante la señal R-407a.",
    "explanation": "Велосипедисту следует отдавать предпочтение велополосе или велодорожке. Компетентный орган может сделать её использование обязательным с помощью знака R-407a.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a1-6",
    "article": "RGC, art. 153.1",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.26.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется значение правила при прямо указанном отсутствии обязательного знака."
    }
  },
  {
    "id": "urban-cycle-center-lane",
    "chapter": 10,
    "subtopic": "Положение в полосе",
    "es": "Un ciclista circula por una calle urbana de un carril por sentido. No hay vía ciclista y la situación permite rodar con seguridad por el centro de su carril. ¿Es correcta esa posición?",
    "ru": "Велосипедист едет по городской улице с одной полосой в каждом направлении. Велодорожки нет, обстановка позволяет безопасно ехать по центру своей полосы. Правильно ли такое положение?",
    "options": [
      "No, debe circular pegado al bordillo en todo caso",
      "No, solo puede ocupar el centro si está adelantando",
      "Sí, es la posición preferente cuando la seguridad lo permite"
    ],
    "optionsRu": [
      "Нет, всегда нужно ехать вплотную к бордюру",
      "Нет, центр полосы можно занимать только при обгоне",
      "Да, это предпочтительное положение, если безопасность позволяет"
    ],
    "explanationEs": "En el ámbito urbano se favorece la circulación de la bicicleta por el centro del carril siempre que resulte seguro para todos. No existe una obligación general de pegarse al bordillo.",
    "explanation": "В городской среде предпочтительно ехать на велосипеде по центру полосы, когда это безопасно для всех. Общей обязанности прижиматься к бордюру нет.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a1-6",
    "article": "RGC, art. 153.3",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.26.0",
    "status": "published",
    "visualReview": {
      "reason": "Количество полос и положение велосипедиста описаны однозначно."
    }
  },
  {
    "id": "urban-cycle-left-turn-lane",
    "chapter": 10,
    "subtopic": "Выбор полосы перед поворотом",
    "es": "En una avenida urbana con dos carriles por sentido, una ciclista se dispone a girar a la izquierda donde está permitido. Puede desplazarse al carril izquierdo con seguridad. ¿Puede utilizarlo para preparar el giro?",
    "ru": "На городском проспекте с двумя полосами в каждом направлении велосипедистка готовится повернуть налево в разрешённом месте. Она может безопасно перестроиться в левую полосу. Разрешено ли использовать её для подготовки к повороту?",
    "options": [
      "Sí, el cambio de dirección permite utilizar otro carril",
      "Solo si la bicicleta dispone de motor eléctrico auxiliar",
      "No, una bicicleta nunca puede salir del carril derecho"
    ],
    "optionsRu": [
      "Да, для изменения направления можно использовать другую полосу",
      "Только если у велосипеда есть вспомогательный электродвигатель",
      "Нет, велосипеду никогда нельзя покидать правую полосу"
    ],
    "explanationEs": "En vías urbanas con al menos dos carriles por sentido, el ciclista debe usar el derecho. Puede utilizar otro para cambiar de dirección o cuando lo exija la seguridad. Debe respetar las reglas de la maniobra.",
    "explanation": "На городской дороге с двумя или более полосами в каждом направлении велосипедист должен ехать по правой полосе. Другую полосу можно занять для изменения направления или когда этого требует безопасность. Общие правила манёвра сохраняются.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a1-6",
    "article": "RGC, art. 153.3",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.26.0",
    "status": "published",
    "visualReview": {
      "reason": "Заданы городской характер дороги, две полосы и разрешённый левый поворот."
    }
  },
  {
    "id": "urban-cycle-follow-five-metres",
    "chapter": 10,
    "subtopic": "Дистанция до велосипедиста",
    "es": "Un turismo sigue a una bicicleta por el mismo carril de una calle urbana. Aún no va a adelantar. ¿Qué separación mínima específica establece el reglamento para esta situación?",
    "ru": "Легковой автомобиль едет за велосипедом по той же полосе городской улицы. Обгон пока не планируется. Какую специальную минимальную дистанцию устанавливает регламент для этой ситуации?",
    "options": [
      "Un metro y medio",
      "Cinco metros",
      "Tres metros"
    ],
    "optionsRu": [
      "Полтора метра",
      "Пять метров",
      "Три метра"
    ],
    "explanationEs": "La regla urbana exige al conductor de un vehículo a motor dejar al menos cinco metros con el ciclista que le precede en el mismo carril. Si para detenerse con seguridad necesita más espacio, debe ampliarlo. No se trata de la separación lateral al adelantar.",
    "explanation": "В городе водитель механического транспортного средства обязан оставлять не менее пяти метров до велосипедиста, движущегося впереди по той же полосе. Если для безопасной остановки нужно больше места, дистанцию увеличивают. Это не боковой интервал при обгоне.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a1-6",
    "article": "RGC, art. 153.4",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.26.0",
    "status": "published",
    "illustration": {
      "src": "figures/cycle-follow-gap.svg",
      "alt": "Велосипедист и автомобиль движутся по одной полосе. Отмечено продольное расстояние между ними.",
      "solution": false
    },
    "artworkRevision": "0.26.0",
    "visualReview": {
      "src": "figures/cycle-follow-gap.svg",
      "alt": "Велосипедист и автомобиль движутся по одной полосе. Отмечено продольное расстояние между ними."
    }
  },
  {
    "id": "urban-cycle-advanced-waiting",
    "chapter": 10,
    "subtopic": "Зона ожидания велосипедистов",
    "es": "Ante un semáforo urbano en rojo hay coches detenidos y una zona de espera adelantada marcada para bicicletas. Una ciclista puede acceder a ella sin peligro y sin rebasar la línea que le corresponde. ¿Puede pasar junto a los coches detenidos para ocuparla?",
    "ru": "У красного светофора на городской улице стоят автомобили, впереди размечена зона ожидания для велосипедов. Велосипедистка может безопасно добраться до неё, не пересекая предназначенную для неё стоп-линию. Разрешено ли проехать мимо стоящих автомобилей, чтобы занять эту зону?",
    "options": [
      "Sí, y después puede continuar aunque siga el rojo",
      "No, debe permanecer detrás del último coche en todos los casos",
      "Sí, para utilizar correctamente esa zona de espera"
    ],
    "optionsRu": [
      "Да, а затем можно продолжить движение даже на красный",
      "Нет, во всех случаях нужно оставаться за последним автомобилем",
      "Да, для правильного использования зоны ожидания"
    ],
    "explanationEs": "La regulación permite rebasar vehículos detenidos para acceder a las zonas de espera adelantada. Esta posibilidad no permite saltarse el semáforo ni realizar una maniobra peligrosa.",
    "explanation": "Правила позволяют проезжать мимо остановившихся машин для доступа в зону ожидания перед автомобилями. Это не разрешает проезжать на красный сигнал или совершать опасный манёвр.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a1-6",
    "article": "RGC, art. 153.5",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.26.0",
    "status": "published",
    "illustration": {
      "src": "figures/cycle-wait-box.svg",
      "alt": "Велосипедистка рядом со стоящими автомобилями. Между двумя стоп-линиями размечена зона ожидания для велосипедов. Горит красный сигнал.",
      "solution": false
    },
    "artworkRevision": "0.26.0",
    "visualReview": {
      "src": "figures/cycle-wait-box.svg",
      "alt": "Велосипедистка рядом со стоящими автомобилями. Между двумя стоп-линиями размечена зона ожидания для велосипедов. Горит красный сигнал."
    }
  },
  {
    "id": "urban-cycle-contraflow-sign",
    "chapter": 10,
    "subtopic": "Движение велосипеда против общего направления",
    "es": "Una calle urbana de un solo carril tiene un límite de 30 km/h. El ayuntamiento estudia autorizar que las bicicletas circulen en ambos sentidos, aunque los demás vehículos solo circulen en uno. ¿Qué requisito de señalización exige el reglamento para establecer esa autorización?",
    "ru": "На городской улице с одной полосой действует ограничение 30 км/ч. Муниципалитет рассматривает возможность разрешить велосипедам движение в обоих направлениях, хотя остальному транспорту разрешено только одно. Какое требование к обозначению такого разрешения устанавливает регламент?",
    "options": [
      "Debe señalizarse previamente",
      "No hace falta señalizarlo si el límite es de 30 km/h",
      "Basta con que lo decidan los ciclistas de la calle"
    ],
    "optionsRu": [
      "Необходимо предварительно обозначить разрешение соответствующими сигналами",
      "Обозначение не нужно, если предел составляет 30 км/ч",
      "Достаточно решения самих велосипедистов этой улицы"
    ],
    "explanationEs": "La autoridad municipal puede permitir esa circulación en calles de un solo carril con límite de 30 km/h o inferior, pero debe señalizarlo previamente. No es una autorización automática para todas las calles de ese tipo.",
    "explanation": "Муниципалитет вправе разрешить такое движение на улицах с одной полосой и пределом 30 км/ч или ниже, но обязан заранее обозначить его. Само наличие ограничения 30 км/ч не даёт разрешения ехать против общего направления.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a1-6",
    "article": "RGC, art. 153.6",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.26.0",
    "status": "published",
    "visualReview": {
      "reason": "Приведены все параметры улицы и спрашивается условие введения муниципального разрешения."
    }
  },
  {
    "id": "urban-cycle-contraflow-priority",
    "chapter": 10,
    "subtopic": "Разъезд при разрешённом встречном движении велосипедов",
    "es": "En una calle urbana de un solo carril limitada a 30 km/h, debidamente señalizada para permitir bicicletas en ambos sentidos, su turismo circula en el sentido general establecido para la calle. Una bicicleta viene de frente. Si no pueden cruzarse con seguridad orillándose a su derecha, ¿quién tiene prioridad en este encuentro?",
    "ru": "На городской улице с одной полосой и ограничением 30 км/ч соответствующими знаками разрешено движение велосипедов в обоих направлениях. Ваш автомобиль едет в общем установленном для улицы направлении, навстречу движется велосипед. Если разъехаться безопасно, сместившись вправо, невозможно, у кого преимущество при этой встрече?",
    "options": [
      "El vehículo que haya llegado más tarde",
      "El vehículo que circula en el sentido general establecido para la calle",
      "La bicicleta, por ser un usuario vulnerable en cualquier situación"
    ],
    "optionsRu": [
      "У транспорта, который подъехал позже",
      "У транспорта, движущегося в общем установленном для улицы направлении",
      "У велосипеда, поскольку он является уязвимым участником в любой ситуации"
    ],
    "explanationEs": "Ambos deben arrimarse a su derecha para facilitar un cruce seguro. Cuando no sea posible, tiene preferencia el vehículo que circula en el sentido propio de la vía. La preferencia no exime de evitar el peligro.",
    "explanation": "Оба участника должны сместиться каждый к своему правому краю, чтобы безопасно разъехаться. Если это невозможно, преимущество у транспорта, движущегося в основном направлении улицы. Преимущество не освобождает от обязанности избегать опасности.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a1-6",
    "article": "RGC, art. 153.6",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.26.0",
    "status": "published",
    "visualReview": {
      "reason": "Общее направление и невозможность безопасного разъезда заданы текстом, поэтому схема не обязательна."
    }
  },
  {
    "id": "urban-cycle-adult-passenger",
    "chapter": 10,
    "subtopic": "Перевозка пассажиров на велосипеде",
    "es": "Una persona de 17 años quiere llevar a un pasajero en una bicicleta construida para ello. Se cumplen los requisitos técnicos aplicables. ¿Le permite su edad transportar al pasajero según el reglamento?",
    "ru": "Семнадцатилетний человек хочет перевезти пассажира на велосипеде, конструкция которого предусматривает это. Технические требования соблюдены. Позволяет ли его возраст перевозить пассажира по регламенту?",
    "options": [
      "Sí, siempre que el pasajero sea adulto",
      "No, el conductor debe ser mayor de edad",
      "Sí, porque ya ha cumplido dieciséis años"
    ],
    "optionsRu": [
      "Да, если пассажир совершеннолетний",
      "Нет, водитель должен быть совершеннолетним",
      "Да, поскольку ему уже исполнилось шестнадцать лет"
    ],
    "explanationEs": "Para transportar pasajeros en bicicletas y otros ciclos se exige que el conductor sea mayor de edad, además de cumplir las condiciones técnicas. La existencia de una plaza no elimina el requisito de edad.",
    "explanation": "Для перевозки пассажиров на велосипедах и других педальных транспортных средствах водитель должен быть совершеннолетним, помимо соблюдения технических требований. Предусмотренное конструкцией место не отменяет возрастного условия.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a1-7",
    "article": "RGC, art. 154.1",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.26.0",
    "status": "published",
    "visualReview": {
      "reason": "Возраст водителя и техническая пригодность транспорта указаны явно."
    }
  },
  {
    "id": "urban-cycle-child-weight-limit",
    "chapter": 10,
    "subtopic": "Детское кресло на велосипеде",
    "es": "Un adulto quiere transportar a un menor capaz de sentarse por sí solo en un asiento adicional que cumple los requisitos técnicos, montado en una bicicleta construida para una sola persona. ¿Qué límite de peso establece la norma para el menor?",
    "ru": "Взрослый хочет перевезти ребёнка, способного самостоятельно сидеть, в дополнительном кресле, отвечающем техническим требованиям, на велосипеде, рассчитанном на одного человека. Какой предельный вес ребёнка устанавливает правило?",
    "options": [
      "Hasta 15 kg",
      "Hasta 30 kg",
      "Hasta 22 kg"
    ],
    "optionsRu": [
      "До 15 кг включительно",
      "До 30 кг включительно",
      "До 22 кг включительно"
    ],
    "explanationEs": "El límite para el menor transportado en ese tipo de asiento adicional es de 22 kg. Además, debe poder mantenerse sentado por sí solo y el asiento debe cumplir la normativa técnica aplicable. Hasta que entre en vigor la orden de especificaciones técnicas, el asiento adicional debe estar homologado.",
    "explanation": "Предельный вес ребёнка в таком дополнительном кресле — 22 кг. Помимо этого, ребёнок должен уметь самостоятельно сидеть, а кресло — отвечать применимым техническим требованиям. До вступления в силу приказа о технических требованиях дополнительное кресло должно иметь официальное одобрение.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a1-7",
    "article": "RGC, art. 154.2 y RD 518/2026, disp. trans. 2.ª b)",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.26.0",
    "status": "published",
    "visualReview": {
      "reason": "Числовой предел проверяется при явно заданных остальных условиях."
    }
  },
  {
    "id": "urban-cycle-child-sitting-ability",
    "chapter": 10,
    "subtopic": "Условия перевозки ребёнка",
    "es": "Un bebé pesa 8 kg, pero todavía no es capaz de sentarse por sí solo. Un adulto quiere llevarlo en un asiento adicional homologado de una bicicleta de una sola plaza. ¿Basta con que el bebé esté por debajo del límite de peso?",
    "ru": "Младенец весит 8 кг, но ещё не способен самостоятельно сидеть. Взрослый хочет перевозить его в одобренном дополнительном кресле одноместного велосипеда. Достаточно ли того, что вес ребёнка ниже предельного?",
    "options": [
      "Sí, el peso es la única condición relativa al menor",
      "No, también debe ser capaz de sentarse por sí solo",
      "Sí, si el viaje se hace de día"
    ],
    "optionsRu": [
      "Да, вес — единственное требование, касающееся ребёнка",
      "Нет, ребёнок также должен уметь самостоятельно сидеть",
      "Да, если поездка происходит днём"
    ],
    "explanationEs": "El peso permitido y la capacidad de sentarse por sí solo son requisitos distintos y acumulativos. Cumplir uno no sustituye al otro.",
    "explanation": "Допустимый вес и способность самостоятельно сидеть — два разных обязательных условия. Соблюдение одного не заменяет другое.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a1-7",
    "article": "RGC, art. 154.2",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.26.0",
    "status": "published",
    "visualReview": {
      "reason": "Вопрос проверяет отдельное условие, а вес и тип кресла указаны в тексте."
    }
  },
  {
    "id": "urban-cycle-sidewalk-cycleway-regulation",
    "chapter": 10,
    "subtopic": "Велодорожка на тротуаре",
    "es": "Una vía ciclista está señalizada sobre la acera como acera-bici. Un ciclista quiere saber qué norma local regula la circulación por esa infraestructura. ¿Dónde debe consultar las condiciones específicas?",
    "ru": "На тротуаре обозначена велосипедная дорожка типа acera-bici. Велосипедист хочет узнать местные правила движения по ней. В каком документе следует искать конкретные условия?",
    "options": [
      "En la ordenanza municipal",
      "En las instrucciones de su seguro particular",
      "En las normas de la comunidad de propietarios de la calle"
    ],
    "optionsRu": [
      "В муниципальном постановлении",
      "В условиях своего личного страхового полиса",
      "В правилах сообщества собственников домов на этой улице"
    ],
    "explanationEs": "El reglamento remite la circulación por las aceras-bici a la ordenanza municipal. Una acera-bici señalizada no debe confundirse con una acera ordinaria.",
    "explanation": "Порядок движения по acera-bici регламентируется муниципальным постановлением. Обозначенную велосипедную дорожку на тротуаре нельзя путать с обычным тротуаром.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a1-6",
    "article": "RGC, art. 153.7",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.26.0",
    "status": "published",
    "visualReview": {
      "reason": "Тип инфраструктуры задан термином и описанием; узнавание знака не проверяется."
    }
  },
  {
    "id": "urban-cycle-trailer-animal-limit",
    "chapter": 10,
    "subtopic": "Перевозка животных на велосипеде",
    "es": "Un adulto quiere llevar por una calle urbana en un remolque de bicicleta un perro que pesa 16 kg. Los demás requisitos aplicables se cumplen y no hay restricciones municipales adicionales. ¿Permite ese peso la regla general de transporte de animales en estos remolques?",
    "ru": "Взрослый хочет перевезти по городской улице в велосипедном прицепе собаку весом 16 кг. Остальные применимые требования соблюдены, дополнительных муниципальных ограничений нет. Допускает ли общий регламент такой вес животного в велосипедном прицепе?",
    "options": [
      "Sí, no hay límite de peso para los animales",
      "No, el límite de peso del animal es de 15 kg",
      "Sí, si el perro pesa menos de 22 kg"
    ],
    "optionsRu": [
      "Да, вес животных не ограничен",
      "Нет, предельный вес животного составляет 15 кг",
      "Да, если собака весит менее 22 кг"
    ],
    "explanationEs": "La regla para animales en remolques y elementos equivalentes de los ciclos fija un máximo de 15 kg. El límite de 22 kg corresponde a otro supuesto, el de menores en asientos adicionales. La autorización transitoria para usar remolques y semirremolques hasta que entre en vigor la orden técnica mantiene ese límite de 15 kg.",
    "explanation": "Для перевозки животных в велосипедных прицепах и аналогичных устройствах предусмотрен предел 15 кг. Предел 22 кг относится к другому случаю — детям в дополнительных креслах. До вступления в силу технического приказа переходное положение разрешает прицепы и полуприцепы. Предел 15 кг для животного сохраняется.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a1-7",
    "article": "RGC, art. 154.4 y RD 518/2026, disp. trans. 2.ª c)",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.26.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется именно масса животного, не конструкция прицепа."
    }
  },
  {
    "id": "rural-cycle-trailer-after-dark",
    "chapter": 10,
    "subtopic": "Велосипедный прицеп за городом",
    "es": "Un adulto lleva mercancía en un remolque de bicicleta por una carretera interurbana. Cumple las condiciones técnicas, pero ya es de noche. ¿Puede acogerse a la autorización del artículo 154 para transportar esa carga fuera de poblado?",
    "ru": "Взрослый перевозит груз на велосипедном прицепе по загородной дороге. Технические условия соблюдены, но уже наступила ночь. Может ли он воспользоваться разрешением статьи 154 на перевозку такого груза вне населённого пункта?",
    "options": [
      "No, esa autorización interurbana exige que sea de día y que la visibilidad no esté reducida",
      "Sí, siempre que el remolque no lleve pasajeros",
      "Sí, basta con encender la luz delantera"
    ],
    "optionsRu": [
      "Нет, это разрешение за городом требует светлого времени суток и нормальной видимости",
      "Да, если в прицепе нет пассажиров",
      "Да, достаточно включить передний фонарь"
    ],
    "explanationEs": "La autorización transitoria de remolques también está sujeta al artículo 154.5. En vías interurbanas se exige circular de día y sin condiciones que reduzcan la visibilidad. El alumbrado no sustituye estos requisitos.",
    "explanation": "Переходное разрешение пользоваться прицепами сохраняет условия пункта 154.5. За городом такая перевозка допустима в светлое время суток при отсутствии условий, ухудшающих видимость. Включение света не заменяет эти требования.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a1-7",
    "article": "RGC, art. 154.4 y 154.5, RD 518/2026, disp. trans. 2.ª c)",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.26.0",
    "status": "published",
    "visualReview": {
      "reason": "Тип дороги, время суток и соответствие техническим условиям определены в условии."
    }
  },
  {
    "id": "urban-vmp-minimum-age",
    "chapter": 10,
    "subtopic": "Возраст водителя СИМ",
    "es": "Una persona de 14 años quiere conducir un patinete eléctrico clasificado como vehículo de movilidad personal por una calle autorizada para estos vehículos. ¿Puede hacerlo por razón de su edad?",
    "ru": "Четырнадцатилетний подросток хочет управлять электросамокатом, относящимся к средствам индивидуальной мобильности, на улице, где движение таких средств разрешено. Позволяет ли его возраст это делать?",
    "options": [
      "No, debe tener al menos 15 años",
      "Sí, si lo acompaña un adulto que va a pie",
      "Sí, porque no se exige permiso B"
    ],
    "optionsRu": [
      "Нет, ему должно быть не менее 15 лет",
      "Да, если рядом пешком идёт взрослый",
      "Да, поскольку права категории B не требуются"
    ],
    "explanationEs": "El reglamento prohíbe conducir vehículos de movilidad personal a los menores de quince años. Que la calle esté autorizada o que no se exija permiso B no cambia esa edad mínima.",
    "explanation": "Регламент запрещает управление средствами индивидуальной мобильности лицам младше пятнадцати лет. Разрешение движения на улице или отсутствие требования иметь права B не отменяет минимальный возраст.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a1-8",
    "article": "RGC, art. 155.3",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.26.0",
    "status": "published",
    "visualReview": {
      "reason": "Возраст, вид транспорта и разрешённая улица указаны в условии."
    }
  },
  {
    "id": "urban-vmp-arm-manoeuvre",
    "chapter": 10,
    "subtopic": "Сигнал манёвра на СИМ",
    "es": "Un usuario de un vehículo de movilidad personal provisto de indicadores luminosos va a cambiar de dirección en una calle autorizada. Según la regla específica, ¿qué debe utilizar para advertir de la maniobra?",
    "ru": "Водитель средства индивидуальной мобильности, оснащённого световыми указателями, собирается изменить направление на разрешённой для него улице. Что он обязан использовать для предупреждения о манёвре согласно специальному правилу?",
    "options": [
      "Solo el indicador luminoso, en todos los casos",
      "Únicamente una señal acústica",
      "El brazo, en la forma reglamentaria"
    ],
    "optionsRu": [
      "Во всех случаях только световой указатель",
      "Только звуковой сигнал",
      "Руку, подавая установленный правилами сигнал"
    ],
    "explanationEs": "El artículo 155.4 exige que los conductores de estos vehículos anuncien las maniobras con el brazo conforme al artículo 109. La presencia de indicadores luminosos no elimina esa obligación específica.",
    "explanation": "Статья 155.4 требует от водителей таких средств предупреждать о манёврах рукой в соответствии со статьёй 109. Наличие световых указателей не отменяет этой специальной обязанности.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a1-8",
    "article": "RGC, arts. 155.4 y 109.2.a",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.26.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется выбор способа подачи сигнала, а не распознавание конкретного жеста."
    }
  },
  {
    "id": "urban-vmp-reduced-mobility",
    "chapter": 10,
    "subtopic": "Люди с ограниченной подвижностью",
    "es": "Una persona con movilidad reducida se desplaza por una zona urbana en un vehículo de movilidad personal, a paso de persona. ¿Qué consideración le atribuye el reglamento a efectos de circulación?",
    "ru": "Человек с ограниченной подвижностью перемещается по городской зоне на средстве индивидуальной мобильности со скоростью пешехода. Какой статус присваивает ему регламент для целей дорожного движения?",
    "options": [
      "Conductor de ciclomotor",
      "Peatón",
      "Conductor de automóvil"
    ],
    "optionsRu": [
      "Водитель мопеда",
      "Пешеход",
      "Водитель автомобиля"
    ],
    "explanationEs": "En este supuesto específico, el reglamento considera peatón a la persona con movilidad reducida que se desplaza en un VMP al paso de una persona. No es una regla general para cualquier usuario de patinete que circule despacio.",
    "explanation": "В этом особом случае регламент считает пешеходом человека с ограниченной подвижностью, который передвигается на СИМ со скоростью шага. Это правило не распространяется на любого водителя самоката только потому, что он едет медленно.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a1-8",
    "article": "RGC, art. 155.6",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.26.0",
    "status": "published",
    "visualReview": {
      "reason": "Указаны отличительные условия специального правового статуса, без необходимости в рисунке."
    }
  },
  {
    "id": "urban-vmp-night-visible-element",
    "chapter": 10,
    "subtopic": "Видимость водителя СИМ",
    "es": "Un usuario de un patinete eléctrico circula de noche por una vía urbana autorizada. Además del alumbrado exigido al vehículo, ¿a qué distancia mínima debe resultar visible su elemento luminoso o reflectante de protección individual?",
    "ru": "Водитель электросамоката едет ночью по разрешённой городской дороге. Помимо обязательного освещения самого транспорта, с какого минимального расстояния должен быть виден его индивидуальный светящийся или светоотражающий элемент защиты?",
    "options": [
      "A 100 metros",
      "A 50 metros",
      "A 150 metros"
    ],
    "optionsRu": [
      "Со 100 метров",
      "С 50 метров",
      "Со 150 метров"
    ],
    "explanationEs": "Entre el ocaso y la salida del sol o con visibilidad sensiblemente reducida, el conductor de un VMP debe usar al menos un elemento luminoso o reflectante de protección individual visible a 150 m como mínimo. El aplazamiento hasta el 1 de octubre de 2027 solo afecta al uso diurno del alumbrado del vehículo.",
    "explanation": "От заката до восхода или при существенно сниженной видимости водитель СИМ обязан использовать хотя бы один светящийся или светоотражающий элемент индивидуальной защиты, видимый минимум со 150 м. Отсрочка до 1 октября 2027 года касается только использования освещения самого СИМ в дневное время.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a118",
    "article": "RGC, art. 118.3, RD 518/2026, disp. trans. 3.ª",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.26.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется числовая дальность видимости личного элемента, не светотехника транспортного средства."
    }
  },
  {
    "id": "urban-vmp-helmet-short-trip",
    "chapter": 10,
    "subtopic": "Шлем водителя СИМ",
    "es": "Un adulto utiliza un vehículo de movilidad personal en una calle donde está autorizada su circulación. El recorrido es muy corto y lo hace de día. ¿Qué obligación establece el reglamento respecto al casco?",
    "ru": "Взрослый управляет средством индивидуальной мобильности на улице, где его движение разрешено. Поездка очень короткая и происходит днём. Какое требование устанавливает регламент к шлему?",
    "options": [
      "Debe llevar un casco homologado o certificado, correctamente abrochado",
      "Solo debe llevar casco si es menor de dieciséis años",
      "El casco es voluntario en todos los trayectos urbanos cortos"
    ],
    "optionsRu": [
      "Нужно надеть и правильно застегнуть шлем, имеющий одобрение или сертификат",
      "Шлем нужен только лицам младше шестнадцати лет",
      "Во всех коротких городских поездках шлем доброволен"
    ],
    "explanationEs": "Para los conductores de VMP existe una obligación específica de utilizar casco homologado o certificado y abrochado. Ni la duración del trayecto ni la luz del día eliminan esa exigencia.",
    "explanation": "Для водителей СИМ установлено отдельное требование использовать правильно застёгнутый шлем, имеющий одобрение или сертификат. Ни короткая поездка, ни светлое время суток не отменяют обязанность.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a118",
    "article": "RGC, art. 118.3",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.26.0",
    "status": "published",
    "visualReview": {
      "reason": "Вид транспорта, возраст и условия поездки полностью описаны."
    }
  },
  {
    "id": "urban-cycle-professional-helmet",
    "chapter": 10,
    "subtopic": "Шлем профессионального велосипедиста",
    "es": "Una repartidora adulta realiza su trabajo en bicicleta por una vía urbana. No sale del poblado. ¿Está obligada a utilizar un casco de protección homologado o certificado correctamente abrochado?",
    "ru": "Совершеннолетняя женщина работает курьером и развозит заказы на велосипеде по городским улицам. Обязана ли она надевать и правильно застёгивать одобренный или сертифицированный защитный шлем?",
    "options": [
      "Sí, porque desarrolla una actividad profesional circulando en bicicleta",
      "Solo si circula durante la noche",
      "No, porque tiene más de dieciséis años"
    ],
    "optionsRu": [
      "Да, поскольку она осуществляет профессиональную деятельность, передвигаясь на велосипеде",
      "Только если она едет ночью",
      "Нет, поскольку ей больше шестнадцати лет"
    ],
    "explanationEs": "La obligación de casco de los ciclistas profesionales se extiende a vías urbanas y travesías. La edad adulta no los exime de esa regla durante su actividad profesional.",
    "explanation": "Для велосипедистов, осуществляющих профессиональную деятельность, обязанность использовать шлем распространяется на городские дороги и участки дорог через населённые пункты. Совершеннолетие не освобождает от этого требования во время работы.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a118",
    "article": "RGC, art. 118.2",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.26.0",
    "status": "published",
    "visualReview": {
      "reason": "Профессиональный характер поездки, возраст и городская дорога явно указаны."
    }
  },
  {
    "id": "pedestrian-led-group-right",
    "chapter": 10,
    "subtopic": "Организованная группа пешеходов",
    "es": "Un grupo de peatones va dirigido por un monitor a pie por una carretera sin zona peatonal practicable. Los dos arcenes son utilizables. ¿Por qué lado debe circular el grupo en el sentido de su marcha?",
    "ru": "Организованная группа пешеходов под руководством сопровождающего идёт по дороге без пригодной пешеходной зоны. Обе обочины пригодны. По какой стороне по ходу движения должна идти группа?",
    "options": [
      "Por el lado izquierdo, como regla sin excepciones",
      "Por cualquiera de los lados indistintamente",
      "Por el lado derecho"
    ],
    "optionsRu": [
      "По левой стороне, как правило без исключений",
      "По любой стороне без разницы",
      "По правой стороне"
    ],
    "explanationEs": "Los grupos dirigidos por una persona deben circular por la derecha y obedecer las señales y las órdenes de los agentes. Es un supuesto diferente del peatón que camina solo.",
    "explanation": "Организованные группы под руководством одного человека должны идти по правой стороне и выполнять требования сигналов и указания регулировщиков. Это не то же правило, которое применяется к одиночному пешеходу.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a122",
    "article": "RGC, art. 122.2.b",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.26.0",
    "status": "published",
    "visualReview": {
      "reason": "Прямо указано наличие руководителя группы и пригодных обочин."
    }
  },
  {
    "id": "pedestrian-group-night-lights",
    "chapter": 10,
    "subtopic": "Обозначение группы пешеходов",
    "es": "Un grupo de peatones circula por el arcén de una carretera interurbana durante la noche. Además de los elementos individuales exigibles, ¿qué colores deben mostrar las luces que delimitan el grupo hacia delante y hacia atrás?",
    "ru": "Группа пешеходов движется ночью по обочине загородной дороги. Помимо обязательных индивидуальных элементов видимости, какого цвета должны быть огни, обозначающие группу спереди и сзади?",
    "options": [
      "Amarillo hacia delante y hacia atrás, sin posibilidad de usar rojo",
      "Blanco o amarillo hacia delante y rojo hacia atrás",
      "Rojo hacia delante y blanco hacia atrás"
    ],
    "optionsRu": [
      "Жёлтые спереди и сзади, без возможности использовать красный",
      "Белые или жёлтые спереди и красные сзади",
      "Красные спереди и белые сзади"
    ],
    "explanationEs": "Además de los elementos individuales, el grupo debe llevar en el lado más próximo al centro de la calzada las luces que permitan reconocer su posición y dimensiones. Hacia el frente son blancas o amarillas y hacia atrás rojas.",
    "explanation": "Кроме индивидуальных элементов, группа должна нести со стороны, ближайшей к центру проезжей части, огни, позволяющие определить её положение и размеры. Вперёд они светят белым или жёлтым, назад — красным.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a123",
    "article": "RGC, art. 123.2",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.26.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется сочетание цветов при прямо заданном движении группы ночью за городом."
    }
  },
  {
    "id": "illum-width-marker-lights",
    "chapter": 12,
    "subtopic": "Контурные огни широкого транспорта",
    "es": "Un vehículo de 2,20 m de anchura circula de noche. Además de las luces de posición y del alumbrado que corresponda a la vía, ¿qué luces debe llevar encendidas por su anchura?",
    "ru": "Транспортное средство шириной 2,20 м движется ночью. Какие огни, помимо габаритных огней и освещения, соответствующего дороге, необходимо включить из-за его ширины?",
    "options": [
      "Las luces de emergencia",
      "Las luces antiniebla traseras",
      "Las luces de gálibo"
    ],
    "optionsRu": [
      "Аварийную световую сигнализацию",
      "Задние противотуманные огни",
      "Контурные огни (luces de gálibo)"
    ],
    "explanationEs": "La anchura supera 2,10 m. El alumbrado de gálibo permite identificar la anchura del vehículo y se añade al de posición en esta situación.",
    "explanation": "Ширина превышает 2,10 м. В этой ситуации контурные огни (luces de gálibo), обозначающие ширину транспортного средства, дополняют обычные габаритные огни.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a99",
    "article": "RGC, art. 99.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.27.0",
    "status": "published",
    "visualReview": {
      "reason": "Ширина и условия движения указаны числом и текстом."
    }
  },
  {
    "id": "illum-exact-forty-dipped",
    "chapter": 12,
    "subtopic": "Ближний свет при 40 км/ч",
    "es": "De noche, en una carretera interurbana insuficientemente iluminada, conduce un turismo a 40 km/h exactos con las luces de posición y de cruce encendidas. ¿Es correcto circular así sin encender las luces de carretera?",
    "ru": "Ночью вы ведёте легковой автомобиль по недостаточно освещённой загородной дороге со скоростью ровно 40 км/ч. Включены габаритные огни и ближний свет. Разрешено ли ехать так без дальнего света?",
    "options": [
      "No, debe usar solo las luces de posición",
      "No, a partir de 40 km/h es obligatorio el de carretera",
      "Sí, a esa velocidad puede utilizar el de cruce"
    ],
    "optionsRu": [
      "Нет, нужно использовать только габаритные огни",
      "Нет, начиная с 40 км/ч обязателен дальний свет",
      "Да, при такой скорости можно использовать ближний свет"
    ],
    "explanationEs": "A 40 km/h, si no usa las largas, debe llevar el alumbrado de cruce. Por encima de 40 km/h debe usar las largas si dispone de ellas, salvo que corresponda el cruce, por ejemplo por riesgo de deslumbramiento.",
    "explanation": "При скорости ровно 40 км/ч нужен ближний свет, если дальний выключен. На такой дороге при скорости выше 40 км/ч включают дальний свет, если он предусмотрен и нет оснований перейти на ближний, например риска ослепления.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a100",
    "article": "RGC, art. 100.1 y 101.2.b",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.27.0",
    "status": "published",
    "visualReview": {
      "reason": "Порог скорости задан точно; рисунок не меняет условие."
    }
  },
  {
    "id": "illum-combined-high-low",
    "chapter": 12,
    "subtopic": "Совместное использование света",
    "es": "En una carretera interurbana oscura no existe riesgo de deslumbrar. El alumbrado de carretera está permitido y el sistema homologado del turismo permite mantener también el de cruce. ¿Se pueden utilizar ambos simultáneamente?",
    "ru": "На тёмной загородной дороге нет риска ослепления. Дальний свет разрешён, а одобренная система освещения автомобиля позволяет одновременно оставить ближний. Можно ли использовать оба?",
    "options": [
      "Sí",
      "Solo durante una ráfaga de advertencia",
      "No, siempre es obligatorio apagar el de cruce"
    ],
    "optionsRu": [
      "Да",
      "Только при кратковременном световом сигнале",
      "Нет, всегда необходимо выключать ближний"
    ],
    "explanationEs": "El reglamento permite utilizar el alumbrado de carretera junto con el de cruce cuando procede usar las largas.",
    "explanation": "Регламент допускает совместную работу дальнего и ближнего света, когда использование дальнего разрешено.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a100",
    "article": "RGC, art. 100.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.27.0",
    "status": "published",
    "visualReview": {
      "reason": "Вопрос проверяет совместимость двух режимов освещения."
    }
  },
  {
    "id": "illum-glare-other-road",
    "chapter": 12,
    "subtopic": "Ослепление на соседней дороге",
    "es": "Con las luces de carretera encendidas, observa que pueden deslumbrar a un conductor que circula por una vía distinta, paralela y próxima a la suya. ¿Debe pasar a cruce?",
    "ru": "При включённом дальнем свете вы замечаете, что можете ослепить водителя, едущего по другой, близко расположенной параллельной дороге. Нужно ли переключиться на ближний?",
    "options": [
      "Solo si el otro conductor hace una señal luminosa",
      "No, porque no utiliza la misma vía",
      "Sí, tan pronto como advierta esa posibilidad"
    ],
    "optionsRu": [
      "Только если другой водитель подаст световой сигнал",
      "Нет, ведь он едет по другой дороге",
      "Да, как только обнаружится такая возможность"
    ],
    "explanationEs": "La prevención del deslumbramiento protege también a los usuarios de otras vías. No hay que esperar a que el otro conductor avise.",
    "explanation": "Запрет ослепления распространяется и на участников движения на других дорогах. Ждать сигнала от другого водителя не нужно.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a102",
    "article": "RGC, art. 102.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.27.0",
    "status": "published",
    "visualReview": {
      "reason": "Указано, что дороги разные и риск ослепления уже обнаружен."
    }
  },
  {
    "id": "illum-motorcycle-day",
    "chapter": 12,
    "subtopic": "Дневной свет мотоцикла",
    "es": "Una motocicleta circula por una calle urbana a pleno sol. Según la regla de alumbrado diurno del RGC, ¿qué luz debe llevar encendida?",
    "ru": "Мотоцикл движется по городской улице в ясный солнечный день. Какой свет необходимо включить согласно правилу дневного освещения RGC?",
    "options": [
      "La luz antiniebla trasera",
      "La luz de cruce",
      "Únicamente la luz de posición"
    ],
    "optionsRu": [
      "Задний противотуманный огонь",
      "Ближний свет",
      "Только габаритные огни"
    ],
    "explanationEs": "Las motocicletas deben utilizar el alumbrado de cruce también durante el día, tanto en poblado como fuera de él.",
    "explanation": "Мотоциклы должны использовать ближний свет и днём, как в населённых пунктах, так и за их пределами.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a104",
    "article": "RGC, art. 104.a",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.27.0",
    "status": "published",
    "visualReview": {
      "reason": "Тип транспорта и дневное время явно названы."
    }
  },
  {
    "id": "illum-adjacent-contraflow",
    "chapter": 12,
    "subtopic": "Ближний свет рядом с временной встречной полосой",
    "es": "De día conduce el turismo amarillo por un carril de su sentido habitual, inmediatamente contiguo a otro habilitado temporalmente para el sentido contrario. Aunque no entra en ese carril temporal, ¿qué alumbrado mínimo debe utilizar?",
    "ru": "Днём вы едете на жёлтой машине по полосе обычного направления, непосредственно соседней с полосой, временно отведённой для встречного движения. Какое освещение необходимо использовать, даже если вы не въезжаете на временную полосу?",
    "options": [
      "Solo las luces de circulación diurna",
      "Ninguno si hace sol",
      "El de cruce"
    ],
    "optionsRu": [
      "Только дневные ходовые огни",
      "Никакое, если светит солнце",
      "Ближний свет"
    ],
    "explanationEs": "La exigencia de cruce alcanza al carril de sentido normal que está justo al lado del habilitado para el sentido contrario.",
    "explanation": "Требование ближнего света распространяется и на полосу обычного направления, непосредственно соседнюю с временной встречной полосой.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a41",
    "article": "RGC, art. 41.1 y 104.b",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.27.0",
    "status": "published",
    "illustration": {
      "src": "figures/pace-adjacent-two.svg",
      "alt": "Жёлтый автомобиль едет по обычной полосе рядом с конусами. Слева от конусов навстречу едет голубая машина.",
      "solution": false
    },
    "artworkRevision": "0.27.0",
    "visualReview": {
      "src": "figures/pace-adjacent-two.svg",
      "alt": "Жёлтый автомобиль едет по обычной полосе рядом с конусами. Слева от конусов навстречу едет голубая машина."
    }
  },
  {
    "id": "illum-rear-fog-clearing",
    "chapter": 12,
    "subtopic": "Выключение заднего противотуманного света",
    "es": "La niebla espesa desaparece y queda una lluvia ligera que no reduce sensiblemente la visibilidad. ¿Qué debe hacer con el antiniebla trasero que llevaba encendido?",
    "ru": "Густой туман рассеялся, остался слабый дождь, не ухудшающий видимость заметно. Что нужно сделать с ранее включённым задним противотуманным огнём?",
    "options": [
      "Apagarlo",
      "Mantenerlo encendido hasta terminar el viaje",
      "Sustituirlo por las luces de emergencia"
    ],
    "optionsRu": [
      "Выключить его",
      "Оставить включённым до конца поездки",
      "Заменить его аварийной сигнализацией"
    ],
    "explanationEs": "El antiniebla trasero se reserva para condiciones especialmente desfavorables. Cuando estas terminan, debe apagarse para no molestar a los demás.",
    "explanation": "Задний противотуманный огонь предназначен для особенно неблагоприятных условий. Когда они заканчиваются, его следует выключить, чтобы не мешать другим.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a106",
    "article": "RGC, art. 106.2",
    "effective": "2025-07-01",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.27.0",
    "status": "published",
    "visualReview": {
      "reason": "Изменение видимости описано однозначно."
    }
  },
  {
    "id": "illum-front-fog-not-mandatory",
    "chapter": 12,
    "subtopic": "Выбор освещения при ухудшении видимости",
    "es": "Durante el día, una lluvia intensa reduce sensiblemente la visibilidad. Su turismo lleva las luces de posición y de cruce. ¿Es obligatorio añadir los antiniebla delanteros?",
    "ru": "Днём сильный дождь заметно ухудшает видимость. На автомобиле включены габаритные огни и ближний свет. Обязательно ли дополнительно включить передние противотуманные фары?",
    "options": [
      "No, con las luces de posición y de cruce es suficiente para el alumbrado delantero",
      "Sí, pero solo si se apagan las luces de posición",
      "Sí, siempre que llueva intensamente"
    ],
    "optionsRu": [
      "Нет, для освещения спереди достаточно габаритных огней и ближнего света",
      "Да, но только после выключения габаритных огней",
      "Да, всегда при сильном дожде"
    ],
    "explanationEs": "Para estas condiciones, el reglamento permite elegir entre antiniebla delantero, cruce o carretera según proceda. El delantero no es obligatorio si se utiliza el cruce; las luces de posición siguen siendo exigibles.",
    "explanation": "При таких условиях регламент допускает передние противотуманные фары, ближний или дальний свет в зависимости от обстановки. При включённом ближнем передние противотуманные не обязательны; габаритные огни остаются необходимыми.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a106",
    "article": "RGC, art. 99.1 y 106.1 y 2",
    "effective": "2025-07-01",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.27.0",
    "status": "published",
    "visualReview": {
      "reason": "Перечислены работающие фары и погодные условия."
    }
  },
  {
    "id": "illum-urban-stop-position",
    "chapter": 12,
    "subtopic": "Габаритные огни при остановке в городе",
    "es": "De noche hace una parada voluntaria de 40 segundos en la calzada junto al bordillo de una calle urbana bien iluminada, sin que sea travesía. Permanece al volante. ¿Puede apagar las luces de posición amparándose en la excepción prevista para los vehículos estacionados?",
    "ru": "Ночью вы добровольно остановились на 40 секунд на проезжей части у бордюра хорошо освещённой городской улицы, не являющейся travesía. Вы остаётесь за рулём. Можно ли выключить габаритные огни, воспользовавшись исключением для машин на стоянке?",
    "options": [
      "No, esa excepción se refiere al estacionamiento",
      "Sí, porque la parada dura menos de dos minutos",
      "Sí, si deja encendidas solo las luces de emergencia"
    ],
    "optionsRu": [
      "Нет, это исключение относится к стоянке",
      "Да, потому что остановка длится меньше двух минут",
      "Да, если оставить только аварийную сигнализацию"
    ],
    "explanationEs": "La excepción de la calle urbana bien iluminada se aplica a los vehículos estacionados. Una parada voluntaria inferior a dos minutos sin abandonar el vehículo no es estacionamiento.",
    "explanation": "Исключение для хорошо освещённой городской улицы относится к стоянке. Добровольная остановка менее двух минут, при которой водитель не покидает машину, стоянкой не является.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a105",
    "article": "RGC, art. 105.1 y 3",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.27.0",
    "status": "published",
    "visualReview": {
      "reason": "Продолжительность, вид дороги и нахождение водителя заданы."
    }
  },
  {
    "id": "rescue-minor-injury-exception",
    "chapter": 15,
    "subtopic": "Условия вызова полиции при ДТП",
    "es": "En un accidente solo se han producido heridas claramente leves. Ya se ha atendido a los afectados, se ha restablecido la seguridad de la circulación y ninguna persona implicada solicita la presencia de agentes. ¿Es obligatorio avisar a los agentes y permanecer esperando su llegada por ese motivo?",
    "ru": "В ДТП имеются только явно лёгкие травмы. Пострадавшим уже оказана помощь, безопасность движения восстановлена, никто из участников не просит вызвать сотрудников полиции. Обязательно ли по этой причине вызывать их и оставаться в ожидании?",
    "options": [
      "Sí, basta cualquier herida para exigir siempre su presencia",
      "Sí, salvo que ambos vehículos tengan el mismo seguro",
      "No, concurren las condiciones de la excepción"
    ],
    "optionsRu": [
      "Да, при любой травме всегда необходимо их присутствие",
      "Да, кроме случая, когда обе машины застрахованы в одной компании",
      "Нет, выполнены условия исключения"
    ],
    "explanationEs": "La excepción exige lesiones claramente leves, circulación segura y que ningún implicado solicite a los agentes. No elimina las demás obligaciones de auxilio e identificación.",
    "explanation": "Исключение требует явно лёгких травм, восстановленной безопасности движения и отсутствия просьбы участников о вызове полиции. Другие обязанности по помощи и предоставлению данных сохраняются.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a129",
    "article": "RGC, art. 129.2.e",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.27.0",
    "status": "published",
    "visualReview": {
      "reason": "Все три условия исключения описаны."
    }
  },
  {
    "id": "rescue-vehicle-data-request",
    "chapter": 15,
    "subtopic": "Обмен данными автомобиля",
    "es": "Tras un choque con daños materiales ya ha comunicado su identidad al otro implicado. Este le pide además los datos de su vehículo. ¿Debe proporcionárselos?",
    "ru": "После столкновения с материальным ущербом вы уже сообщили другому участнику свои личные данные. Он просит также данные вашего транспортного средства. Нужно ли их предоставить?",
    "options": [
      "Sí, si se los solicita otra persona implicada",
      "Solo después de que una aseguradora determine la culpa",
      "No, basta con haber comunicado el nombre"
    ],
    "optionsRu": [
      "Да, если их просит другой участник ДТП",
      "Только после установления виновного страховой компанией",
      "Нет, достаточно уже сообщённого имени"
    ],
    "explanationEs": "La identificación personal y la entrega de datos del vehículo a petición de otro implicado son obligaciones distintas.",
    "explanation": "Сообщение личных данных и предоставление данных машины по просьбе другого участника — отдельные обязанности.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a129",
    "article": "RGC, art. 129.2.g",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.27.0",
    "status": "published",
    "visualReview": {
      "reason": "Отличие между личными данными и данными машины указано прямо."
    }
  },
  {
    "id": "rescue-evidence-safety-exception",
    "chapter": 15,
    "subtopic": "Безопасность важнее сохранения следов",
    "es": "Hay un herido grave tras un accidente. Una pieza desprendida crea peligro inmediato para la circulación. Es posible retirarla sin ponerse en peligro, pero se modificará una prueba útil. ¿Qué criterio debe seguir?",
    "ru": "После ДТП есть тяжелораненый. Отделившаяся деталь создаёт непосредственную опасность для движения. Её можно безопасно убрать, но при этом изменится полезное для расследования вещественное доказательство. Как поступить?",
    "options": [
      "Moverla únicamente si lo autoriza la aseguradora",
      "Eliminar el peligro; la conservación de pruebas no debe comprometer la seguridad",
      "Mantener la pieza en su sitio aunque pueda provocar otro accidente"
    ],
    "optionsRu": [
      "Убрать её только с разрешения страховой компании",
      "Устранить опасность: сохранение доказательств не должно угрожать безопасности",
      "Оставить деталь на месте, даже если она может вызвать новое ДТП"
    ],
    "explanationEs": "La conservación del estado de las cosas tiene una excepción cuando perjudica la seguridad de los heridos o de la circulación. Debe evitarse un segundo siniestro.",
    "explanation": "Сохранение обстановки ДТП имеет исключение, если оно угрожает пострадавшим или движению. Необходимо предотвратить новое происшествие.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a129",
    "article": "RGC, art. 129.2.c",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.27.0",
    "status": "published",
    "visualReview": {
      "reason": "Противопоставление безопасности и доказательств задано текстом."
    }
  },
  {
    "id": "rescue-witness-necessary-aid",
    "chapter": 15,
    "subtopic": "Обязанность свидетеля помочь",
    "es": "Presencia un accidente con un herido. No hay agentes ni servicios de emergencia y nadie parece haber pedido ayuda. Desde un lugar seguro puede telefonear al 112. ¿Qué debe hacer?",
    "ru": "Вы стали свидетелем ДТП с пострадавшим. Полиции и экстренных служб нет, и, судя по всему, помощь ещё никто не вызвал. Из безопасного места можно позвонить по номеру 112. Что необходимо сделать?",
    "options": [
      "Solicitar ayuda y colaborar en lo que sea seguro y posible",
      "Continuar porque solo deben ayudar los implicados",
      "Esperar a que llegue un familiar del herido"
    ],
    "optionsRu": [
      "Вызвать помощь и содействовать в безопасных и доступных пределах",
      "Продолжить движение: помогать обязаны только участники ДТП",
      "Ждать приезда родственника пострадавшего"
    ],
    "explanationEs": "El deber de auxilio no se limita a los implicados. También afecta a quienes presencian el accidente cuando su colaboración es necesaria.",
    "explanation": "Обязанность помощи распространяется не только на участников ДТП, но и на свидетелей, когда их содействие необходимо.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a129",
    "article": "RGC, art. 129.1 y 3",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.27.0",
    "status": "published",
    "visualReview": {
      "reason": "Необходимость помощи и безопасная возможность звонка указаны."
    }
  },
  {
    "id": "rescue-driveable-no-assistance",
    "chapter": 15,
    "subtopic": "Продолжение движения после неисправности",
    "es": "Ha sufrido una incidencia mecánica ya resuelta. Su turismo puede continuar con total seguridad, no necesita servicio de auxilio ni queda ningún obstáculo. ¿Qué procede?",
    "ru": "Возникшая техническая неисправность устранена. Автомобиль может совершенно безопасно продолжать движение, техническая помощь не нужна, препятствий нет. Как поступить?",
    "options": [
      "Esperar obligatoriamente una grúa",
      "Mantener el turismo inmóvil hasta que llegue un agente",
      "Reanudar la marcha de inmediato cuando pueda hacerlo con seguridad"
    ],
    "optionsRu": [
      "Обязательно ждать эвакуатора",
      "Оставаться на месте до прибытия сотрудника полиции",
      "Незамедлительно возобновить движение, когда это безопасно"
    ],
    "explanationEs": "Un vehículo que puede seguir circulando con seguridad después de una avería debe reanudar la marcha sin demora innecesaria.",
    "explanation": "Транспортное средство, способное безопасно продолжать движение после неисправности, должно возобновить его без лишней задержки.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a130",
    "article": "RGC, art. 130.2",
    "effective": "2021-07-01",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.27.0",
    "status": "published",
    "visualReview": {
      "reason": "Неисправность устранена и помощь не требуется."
    }
  },
  {
    "id": "rescue-driveable-needs-assistance",
    "chapter": 15,
    "subtopic": "Съезд с дороги при необходимости техпомощи",
    "es": "En una autovía detecta una avería que requiere asistencia. Puede llegar con seguridad a la primera salida disponible y los dos arcenes están libres. ¿Por dónde debe dirigirse a esa salida?",
    "ru": "На дороге autovía вы обнаружили неисправность, требующую технической помощи. До первого доступного съезда можно безопасно доехать, обе обочины свободны. Как следует добраться до съезда?",
    "options": [
      "Por el arcén izquierdo hasta encontrar un taller",
      "Por el arcén derecho, dejando cuanto antes los carriles de circulación",
      "Por el carril izquierdo con las luces de emergencia"
    ],
    "optionsRu": [
      "По левой обочине до ближайшей мастерской",
      "По правой обочине, как можно скорее освободив полосы движения",
      "По левой полосе с аварийной сигнализацией"
    ],
    "explanationEs": "Cuando hace falta auxilio pero se puede llegar a la salida con seguridad, el reglamento dispone abandonar los carriles y usar el arcén derecho hasta la primera salida disponible. Si no puede hacerlo, debe detenerse en el arcén derecho o donde menos obstaculice la circulación.",
    "explanation": "Если нужна техническая помощь, но можно безопасно добраться до съезда, регламент требует освободить полосы и двигаться по правой обочине до первого доступного съезда. Если это невозможно, нужно остановиться на правой обочине или там, где автомобиль создаст наименьшую помеху движению.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a130",
    "article": "RGC, art. 130.2",
    "effective": "2021-07-01",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.27.0",
    "status": "published",
    "visualReview": {
      "reason": "Указана безопасная возможность доехать до первого съезда."
    }
  },
  {
    "id": "beacon-connected-domestic",
    "chapter": 15,
    "subtopic": "Обязательная подключённая V-16",
    "es": "En diciembre de 2026, un turismo matriculado en España queda inmovilizado por avería en la calzada de una carretera española. ¿Qué baliza debe utilizar el conductor para señalizarlo?",
    "ru": "В декабре 2026 года зарегистрированный в Испании легковой автомобиль из-за поломки остановился на проезжей части в Испании и не может продолжить движение. Каким маячком водитель должен обозначить автомобиль?",
    "options": [
      "Una V-16 sin conexión certificada antes de 2021",
      "Cualquier baliza que emita luz amarilla",
      "Una V-16 conectada de modelo certificado y con servicio de conectividad vigente"
    ],
    "optionsRu": [
      "Маячком V-16 без связи, сертифицированным до 2021 года",
      "Любым маячком с жёлтым светом",
      "Маячком V-16 сертифицированной модели с действующей услугой связи"
    ],
    "explanationEs": "Desde el 1 de enero de 2026 este turismo debe usar una V-16 conectada. La DGT publica la lista de modelos certificados. Una baliza sin conexión ya no cumple el requisito, aunque se hubiera certificado antes.",
    "explanation": "С 1 января 2026 года для такого автомобиля нужен подключённый маячок V-16. DGT публикует перечень сертифицированных моделей. Прежняя сертификация маячка без связи больше не даёт права использовать его для этой цели.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#v-16",
    "article": "RGV, anexo XI, V-16.4 y 7, anexo XII.1.a, RD 159/2021, disp. trans. 1.ª",
    "effective": "2026-01-01",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.27.0",
    "status": "published",
    "visualReview": {
      "reason": "Страна регистрации, тип автомобиля, дата и варианты оснащения заданы текстом."
    }
  },
  {
    "id": "beacon-high-visible-placement",
    "chapter": 15,
    "subtopic": "Размещение V-16",
    "es": "Con el turismo inmovilizado, puede colocar la baliza V-16 desde el interior sobre su techo sin exponerse al tráfico. ¿Qué criterio debe guiar su colocación?",
    "ru": "Автомобиль обездвижен. Вы можете установить маячок V-16 из салона на крыше, не подвергаясь опасности от движения. Каким критерием нужно руководствоваться при размещении?",
    "options": [
      "Ocultarla detrás del parabrisas para que no se moje",
      "Colocarla en la parte más alta posible del vehículo y garantizar su máxima visibilidad",
      "Colocarla a ras del suelo junto a una rueda"
    ],
    "optionsRu": [
      "Спрятать за лобовым стеклом, чтобы не намокла",
      "Установить на автомобиле как можно выше и обеспечить максимальную видимость",
      "Поставить у колеса на уровне земли"
    ],
    "explanationEs": "La posición alta y visible permite que los demás usuarios detecten la señal. En el supuesto es posible colocarla de forma segura sin salir.",
    "explanation": "Высокое и хорошо видимое положение помогает другим участникам заметить сигнал. В указанной ситуации маячок можно безопасно установить, не выходя из машины.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#v-16",
    "article": "RGV, anexo XI, V-16.2",
    "effective": "2021-07-01",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.27.0",
    "status": "published",
    "visualReview": {
      "reason": "Возможность установки на крыше без выхода описана."
    }
  },
  {
    "id": "beacon-independent-phone",
    "chapter": 15,
    "subtopic": "Автономная связь V-16",
    "es": "El teléfono móvil del conductor está descargado. ¿Puede una V-16 conectada reglamentaria y operativa realizar su función de comunicación sin ese teléfono?",
    "ru": "Телефон водителя разряжен. Может ли исправный подключённый V-16, соответствующий требованиям, передавать данные без этого телефона?",
    "options": [
      "No, necesita una aplicación móvil obligatoriamente",
      "Sí, debe disponer de sus propios elementos de comunicación",
      "No, solo transmite si está emparejada por Bluetooth"
    ],
    "optionsRu": [
      "Нет, обязательно требуется мобильное приложение",
      "Да, он должен иметь собственные средства связи",
      "Нет, передача возможна только через Bluetooth"
    ],
    "explanationEs": "La V-16 incorpora sus propios elementos de comunicación. No necesita el móvil ni una aplicación para transmitir la posición. Activarla no llama al 112.",
    "explanation": "Для передачи координат у V-16 есть собственные средства связи. Телефон и приложение не требуются. Включение маячка не вызывает экстренные службы по номеру 112.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#v-16",
    "article": "RGV, anexo XI, V-16.6",
    "effective": "2021-07-01",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.27.0",
    "status": "published",
    "visualReview": {
      "reason": "Условие касается автономности связи, а не внешнего вида."
    }
  },
  {
    "id": "beacon-deactivation-location",
    "chapter": 15,
    "subtopic": "Передача местоположения V-16",
    "es": "El vehículo averiado ya ha sido retirado a un lugar seguro y se desactiva correctamente la V-16. ¿Qué sucede con el envío periódico de la ubicación una vez comunicada la desactivación?",
    "ru": "Неисправный автомобиль уже убран в безопасное место, маячок V-16 правильно выключен. Что происходит с периодической передачей местоположения после отправки сообщения о выключении?",
    "options": [
      "Cesa el envío de la ubicación",
      "Continúa durante el resto del día",
      "Continúa permanentemente hasta agotar la batería"
    ],
    "optionsRu": [
      "Передача местоположения прекращается",
      "Продолжается до конца дня",
      "Продолжается до полного разряда батареи"
    ],
    "explanationEs": "La V-16 comunica su activación, desactivación y posición. Envía la ubicación cada 100 segundos y deja de enviarla tras comunicar la desactivación.",
    "explanation": "Маячок V-16 сообщает о включении и выключении и передаёт координаты каждые 100 секунд. После отправки сообщения о выключении передача координат прекращается.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#v-16",
    "article": "RGV, anexo XI, V-16.4",
    "effective": "2021-07-01",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.27.0",
    "status": "published",
    "visualReview": {
      "reason": "Состояние устройства и момент прекращения передачи заданы."
    }
  },
  {
    "id": "beacon-service-expiry-device",
    "chapter": 15,
    "subtopic": "Срок действия связи V-16",
    "es": "Al comprar una V-16 conectada quiere comprobar hasta qué fecha está incluido el servicio de conectividad. ¿Dónde exige la norma que figure esa fecha?",
    "ru": "При покупке подключённого V-16 вы хотите проверить, до какой даты включена услуга связи. Где по правилам должна быть указана эта дата?",
    "options": [
      "En el envase y en el propio dispositivo",
      "Únicamente en la factura de compra",
      "Solo en una aplicación del fabricante"
    ],
    "optionsRu": [
      "На упаковке и на самом устройстве",
      "Только в чеке о покупке",
      "Только в приложении производителя"
    ],
    "explanationEs": "El precio incluye al menos 12 años de conectividad. La fecha de caducidad del servicio debe figurar tanto en el envase como en la baliza.",
    "explanation": "В цену включено не менее 12 лет связи. Дату окончания этой услуги обязательно указывают и на упаковке, и на самом маячке.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#v-16",
    "article": "RGV, anexo XI, V-16.5 y 8",
    "effective": "2022-12-22",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.27.0",
    "status": "published",
    "visualReview": {
      "reason": "Вопрос о местах нанесения информации, а не о конкретной модели."
    }
  },
  {
    "id": "general-private-public-carpark",
    "chapter": 1,
    "subtopic": "Сфера действия ПДД",
    "es": "El aparcamiento de un centro comercial es de propiedad privada, pero está abierto a cualquier cliente. A falta de otras normas específicas, ¿se aplican allí las normas de circulación?",
    "ru": "Парковка торгового центра находится в частной собственности, но открыта для любого покупателя. Действуют ли на ней правила дорожного движения при отсутствии иных специальных норм?",
    "options": [
      "Sí, porque la utiliza una colectividad indeterminada de usuarios",
      "No, porque el titular es una empresa privada",
      "Solo cuando hay un agente de tráfico presente"
    ],
    "optionsRu": [
      "Да, поскольку ею пользуется неопределённый круг лиц",
      "Нет, поскольку собственник — частная компания",
      "Только в присутствии регулировщика"
    ],
    "explanationEs": "La titularidad privada no excluye por sí sola la aplicación del reglamento. Importa que el espacio esté abierto a un conjunto indeterminado de usuarios.",
    "explanation": "Частная собственность сама по себе не исключает применение ПДД. В данном случае парковкой может пользоваться неопределённый круг лиц.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a1",
    "article": "RGC, art. 1.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.28.0",
    "status": "published",
    "visualReview": {
      "reason": "Правовой статус и доступность парковки заданы словами."
    }
  },
  {
    "id": "general-emission-test-duty",
    "chapter": 1,
    "subtopic": "Контроль выбросов и шума",
    "es": "Un agente encargado de la vigilancia del tráfico requiere al conductor de un turismo que colabore en una prueba reglamentaria para comprobar si el ruido del vehículo supera los límites permitidos. ¿Qué debe hacer el conductor?",
    "ru": "Инспектор дорожной полиции требует от водителя легкового автомобиля содействовать проверке уровня шума машины на соответствие установленным нормам. Как должен поступить водитель?",
    "options": [
      "Colaborar únicamente si admite que el vehículo hace demasiado ruido",
      "Colaborar en la prueba de comprobación",
      "Negarse si la ITV está todavía en vigor"
    ],
    "optionsRu": [
      "Содействовать только если признаёт, что машина шумит слишком сильно",
      "Содействовать проведению проверки",
      "Отказаться, если срок действия ITV ещё не истёк"
    ],
    "explanationEs": "El conductor debe colaborar en las comprobaciones reglamentarias, incluidas las del nivel de ruido. Una ITV vigente no elimina ese deber.",
    "explanation": "Водитель обязан содействовать предусмотренным правилами проверкам, в том числе проверке уровня шума. Действующий техосмотр ITV не освобождает от этой обязанности.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a7",
    "article": "RGC, art. 7.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.28.0",
    "status": "published",
    "visualReview": {
      "reason": "Действие сотрудника и предмет проверки описаны полностью."
    }
  },
  {
    "id": "driver-radar-detector-carriage",
    "chapter": 9,
    "subtopic": "Отвлечение и устройства контроля",
    "es": "Un conductor lleva en su turismo un detector de radares apagado, distinto de un avisador basado únicamente en la ubicación de los controles. ¿Está permitido llevar el detector en el vehículo?",
    "ru": "Водитель возит в легковой машине выключенный детектор радаров, а не устройство, которое лишь сообщает известное расположение средств контроля. Разрешено ли возить такой детектор?",
    "options": [
      "Sí, siempre que permanezca apagado",
      "No, la prohibición alcanza también a llevar el detector",
      "Sí, porque solo se prohíben los inhibidores"
    ],
    "optionsRu": [
      "Да, пока он выключен",
      "Нет, запрещено даже иметь такой детектор в машине",
      "Да, поскольку запрещены только устройства подавления сигналов"
    ],
    "explanationEs": "Un detector de radar está prohibido aunque no se encuentre en uso. Un avisador que únicamente informa de la ubicación de los controles queda fuera de esta prohibición.",
    "explanation": "В автомобиле нельзя держать радар-детектор, даже выключенный. Запрет не распространяется на устройство, которое лишь сообщает о расположении средств контроля.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a18",
    "article": "RGC, art. 18.3",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.28.0",
    "status": "published",
    "visualReview": {
      "reason": "Различие между типами устройств указано прямо."
    }
  },
  {
    "id": "general-snow-motorway-no-passing",
    "chapter": 1,
    "subtopic": "Движение при снегопаде",
    "es": "En una autopista la nieve dificulta la circulación por el estado de la calzada. Conduce un turismo con equipamiento invernal adecuado y ve un vehículo más lento delante. ¿Puede adelantarlo?",
    "ru": "Из-за снега на проезжей части автомагистрали движение затруднено. Вы едете на легковом автомобиле с подходящим зимним оснащением. Можно ли обогнать более медленную машину впереди?",
    "options": [
      "No, en esa situación está prohibido adelantar",
      "Sí, si el turismo lleva neumáticos de invierno",
      "Sí, siempre que utilice el carril izquierdo"
    ],
    "optionsRu": [
      "Нет, в этой ситуации обгон запрещён",
      "Да, если на машине установлены зимние шины",
      "Да, при условии использования левой полосы"
    ],
    "explanationEs": "Si la nieve en la calzada dificulta la circulación en una autopista o autovía, está prohibido adelantar, incluso con neumáticos de invierno.",
    "explanation": "Если снег на проезжей части автомагистрали или скоростной дороги затрудняет движение, обгон запрещён даже с зимними шинами.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a32",
    "article": "RGC, art. 32.2",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.28.0",
    "status": "published",
    "visualReview": {
      "reason": "Условия применения специального запрета полностью указаны."
    }
  },
  {
    "id": "general-fire-cigarette-verge",
    "chapter": 1,
    "subtopic": "Предотвращение пожаров",
    "es": "Un pasajero del coche quiere tirar una colilla encendida hacia la vegetación del margen de la carretera, sin que caiga en la calzada. ¿Está permitido?",
    "ru": "Пассажир хочет выбросить непотушенный окурок в растительность у края дороги так, чтобы он не попал на проезжую часть. Разрешено ли это?",
    "options": [
      "Sí, si no hay otros vehículos cerca",
      "Sí, si no cae sobre la calzada",
      "No, también está prohibido arrojar objetos capaces de provocar incendios en las inmediaciones de la vía"
    ],
    "optionsRu": [
      "Да, если поблизости нет других машин",
      "Да, если окурок не попадает на проезжую часть",
      "Нет, выбрасывать способные вызвать пожар предметы запрещено и вблизи дороги"
    ],
    "explanationEs": "La prohibición protege tanto la vía como su entorno frente a objetos que pueden provocar incendios. Que la colilla caiga fuera de la calzada no la hace admisible.",
    "explanation": "Запрет распространяется и на прилегающую к дороге территорию. То, что окурок не попадёт на проезжую часть, не устраняет риск пожара и не делает действие разрешённым.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a6",
    "article": "RGC, art. 6.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.28.0",
    "status": "published",
    "visualReview": {
      "reason": "Место падения и характер предмета прямо указаны."
    }
  },
  {
    "id": "driver-rear-curtains-mirrors",
    "chapter": 9,
    "subtopic": "Обзор из автомобиля",
    "es": "Quiere circular con cortinillas contra el sol en las ventanillas laterales posteriores de su turismo. ¿Qué retrovisores necesita para poder hacerlo?",
    "ru": "Вы хотите ездить с солнцезащитными шторками на задних боковых стёклах легкового автомобиля. Какие зеркала необходимы в этом случае?",
    "options": [
      "Únicamente un espejo interior de mayor tamaño",
      "Un solo retrovisor exterior en el lado izquierdo",
      "Dos retrovisores exteriores que cumplan las especificaciones técnicas"
    ],
    "optionsRu": [
      "Только увеличенное внутреннее зеркало",
      "Одно наружное зеркало с левой стороны",
      "Два наружных зеркала, соответствующих техническим требованиям"
    ],
    "explanationEs": "Las cortinillas en las ventanillas posteriores se admiten con dos retrovisores exteriores reglamentarios. Un único espejo exterior no satisface esa condición.",
    "explanation": "Шторки на задних боковых стёклах допустимы при наличии двух наружных зеркал, соответствующих нормам. Одного наружного зеркала недостаточно.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a19",
    "article": "RGC, art. 19.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.28.0",
    "status": "published",
    "visualReview": {
      "reason": "Расположение шторок и требуемые устройства названы без пространственной неопределённости."
    }
  },
  {
    "id": "driver-alcohol-injury-medical-choice",
    "chapter": 9,
    "subtopic": "Освидетельствование на алкоголь",
    "es": "Las lesiones graves de un conductor trasladado al hospital impiden realizar la prueba ordinaria de alcohol mediante aire espirado. ¿Quién decide qué pruebas deben practicarse en esa situación?",
    "ru": "Тяжёлые травмы доставленного в больницу водителя не позволяют провести обычную проверку алкоголя в выдыхаемом воздухе. Кто решает, какие исследования необходимо выполнить в данной ситуации?",
    "options": [
      "El conductor, sin intervención sanitaria",
      "El titular del vehículo",
      "El personal facultativo del centro médico"
    ],
    "optionsRu": [
      "Сам водитель без участия медицинских специалистов",
      "Владелец автомобиля",
      "Врачи медицинского учреждения"
    ],
    "explanationEs": "Cuando la gravedad de una lesión o enfermedad impide la prueba ordinaria, corresponde al personal facultativo del centro médico decidir las pruebas a realizar.",
    "explanation": "Если тяжесть травмы или заболевания не позволяет провести обычную проверку, необходимые исследования определяют врачи учреждения, куда доставили водителя.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a22",
    "article": "RGC, art. 22.2",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.28.0",
    "status": "published",
    "visualReview": {
      "reason": "Ограничение способа проверки и доставка в больницу указаны явно."
    }
  },
  {
    "id": "driver-moto-certified-navigation",
    "chapter": 9,
    "subtopic": "Связь и навигация",
    "es": "Un motorista utiliza un dispositivo inalámbrico certificado integrado en su casco protector, exclusivamente para recibir indicaciones de navegación, sin afectar a la seguridad de la conducción. ¿Lo permite el reglamento?",
    "ru": "Мотоциклист использует сертифицированное беспроводное устройство, встроенное в защитный шлем, только для получения навигационных указаний, не ухудшая безопасность управления. Допускает ли это регламент?",
    "options": [
      "Sí, en esas condiciones",
      "No, cualquier dispositivo de audio en un casco está prohibido sin excepción",
      "Solo si la motocicleta está estacionada"
    ],
    "optionsRu": [
      "Да, при указанных условиях",
      "Нет, любое аудиоустройство в шлеме запрещено без исключений",
      "Только когда мотоцикл стоит на стоянке"
    ],
    "explanationEs": "Los conductores de motocicletas y ciclomotores pueden usar dispositivos inalámbricos certificados u homologados integrados en el casco exclusivamente para intercomunicación o navegación si no comprometen la seguridad.",
    "explanation": "Водителям мотоциклов и мопедов разрешено использовать встроенные в шлем сертифицированные или официально одобренные беспроводные устройства исключительно для переговоров по интеркому или навигации, если это безопасно для движения.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a18",
    "article": "RGC, art. 18.2 a)",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.28.0",
    "status": "published",
    "visualReview": {
      "reason": "Тип устройства, его назначение и условия использования определены в тексте."
    }
  },
  {
    "id": "general-container-permission",
    "chapter": 1,
    "subtopic": "Размещение объектов на дороге",
    "es": "Una empresa quiere colocar durante unas horas un contenedor de obra en una calle pública. ¿Qué debe obtener antes de instalarlo?",
    "ru": "Компания хочет на несколько часов поставить строительный контейнер на улице общего пользования. Что необходимо получить до его установки?",
    "options": [
      "La conformidad de cualquier conductor que circule por la calle",
      "La autorización previa del titular de la vía",
      "Únicamente el permiso del propietario del contenedor"
    ],
    "optionsRu": [
      "Согласие любого водителя, проезжающего по улице",
      "Предварительное разрешение владельца дороги",
      "Только разрешение собственника контейнера"
    ],
    "explanationEs": "La ocupación temporal de una vía con un contenedor requiere autorización de su titular y debe ajustarse a las normas aplicables. La corta duración no elimina ese requisito.",
    "explanation": "Для временного размещения контейнера требуется предварительное разрешение владельца дороги и соблюдение применимых норм. Краткий срок установки не отменяет этого требования.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a4",
    "article": "RGC, art. 4.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.28.0",
    "status": "published",
    "visualReview": {
      "reason": "Вопрос о разрешении, геометрия дороги значения не имеет."
    }
  },
  {
    "id": "general-contraflow-roadworks-trailer",
    "chapter": 1,
    "subtopic": "Временная организация движения",
    "es": "Por obras en una autovía se habilita un carril en sentido contrario al habitual. Su turismo con remolque está autorizado a circular por esa vía y no existe prohibición expresa para el conjunto. ¿Puede utilizar ese carril temporal?",
    "ru": "Из-за дорожных работ на скоростной дороге открыта полоса для движения против её обычного направления. Ваш легковой автомобиль с прицепом допущен к движению по этой дороге, отдельного запрета для состава нет. Можно ли использовать временную полосу?",
    "options": [
      "No, en ningún carril de sentido contrario al habitual se permiten remolques",
      "Sí, pero solo si el remolque está vacío",
      "Sí, al habilitarse por obras, respetando las condiciones de circulación del carril"
    ],
    "optionsRu": [
      "Нет, прицепы запрещены на любой полосе с временно изменённым направлением",
      "Да, но только с пустым прицепом",
      "Да, поскольку полоса открыта из-за работ, при соблюдении условий движения по ней"
    ],
    "explanationEs": "La habilitación por obras tiene una excepción respecto de la destinada únicamente a mejorar la fluidez: pueden usarla los vehículos autorizados en la vía afectada, salvo prohibición expresa.",
    "explanation": "При открытии полосы из-за работ действует исключение из ограничения, установленного для борьбы с заторами: допускаются транспортные средства, разрешённые на этой дороге, если нет отдельного запрета.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a41",
    "article": "RGC, art. 41.1, párr. 6",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.28.0",
    "status": "published",
    "visualReview": {
      "reason": "Причина открытия полосы, допуск состава и отсутствие отдельного запрета указаны в условии."
    }
  },
  {
    "id": "driver-obstructive-required-sticker",
    "chapter": 9,
    "subtopic": "Обзор из автомобиля",
    "es": "Un distintivo exigido por una disposición se ha colocado en una zona del parabrisas donde tapa parte de la visión de la vía al conductor. ¿Es correcta esa colocación por tratarse de un distintivo obligatorio?",
    "ru": "Обязательную наклейку разместили на лобовом стекле так, что она частично закрывает водителю обзор дороги. Допустимо ли это из-за того, что наклейка обязательна?",
    "options": [
      "Sí, cualquier distintivo obligatorio puede colocarse en cualquier parte del parabrisas",
      "No, debe colocarse de modo que no impida la correcta visión",
      "Sí, si el conductor puede inclinarse para ver alrededor"
    ],
    "optionsRu": [
      "Да, обязательную наклейку можно размещать в любой части стекла",
      "Нет, её нужно разместить так, чтобы она не мешала обзору",
      "Да, если водитель может наклониться и посмотреть мимо неё"
    ],
    "explanationEs": "La obligación de colocar un distintivo no autoriza a obstaculizar la visión necesaria. Debe respetarse tanto la exigencia del distintivo como la del campo visual.",
    "explanation": "Нужно выполнить оба требования — разместить обязательную наклейку и сохранить водителю необходимый обзор дороги.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a19",
    "article": "RGC, art. 19.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.28.0",
    "status": "published",
    "visualReview": {
      "reason": "Нарушение обзора задано непосредственно; точное место наклейки не спрашивается."
    }
  },
  {
    "id": "driver-alcohol-negative-contrast-deposit",
    "chapter": 9,
    "subtopic": "Освидетельствование на алкоголь",
    "es": "Un conductor solicita una prueba de contraste de alcoholemia en un centro sanitario y deposita previamente su importe. El resultado del contraste es negativo. ¿Qué ocurre con el depósito?",
    "ru": "Водитель запросил контрольное исследование на алкоголь в медицинском учреждении и предварительно внёс его стоимость. Результат контрольного исследования отрицательный. Что происходит с внесённой суммой?",
    "options": [
      "Se le devuelve el depósito",
      "Lo pierde aunque el contraste sea negativo",
      "Se destina a pagar los gastos de traslado al centro sanitario"
    ],
    "optionsRu": [
      "Внесённую сумму ему возвращают",
      "Он теряет её даже при отрицательном результате",
      "Сумму направляют на оплату доставки в медицинское учреждение"
    ],
    "explanationEs": "Con un resultado de contraste negativo se devuelve al interesado el importe depositado; el coste corresponde a la administración competente. Si es positivo, el pago se atiende con el depósito.",
    "explanation": "При отрицательном результате контрольного исследования внесённую сумму возвращают, а расходы несёт компетентный орган. При положительном результате стоимость оплачивается из внесённой суммы.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a23",
    "article": "RGC, art. 23.4, párr. 2",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.28.0",
    "status": "published",
    "visualReview": {
      "reason": "Вопрос о последствиях отрицательного результата, схема ничего не добавляет."
    }
  },
  {
    "id": "general-emergency-corridor-middle",
    "chapter": 1,
    "subtopic": "Аварийный коридор",
    "es": "En una autovía con tres carriles en su sentido, una retención obliga a avanzar a paso de peatón. Conduce el turismo amarillo por el carril central. ¿Hacia qué lado debe orillarse para formar el carril de emergencia?",
    "ru": "На скоростной дороге с тремя полосами в вашем направлении из-за затора движение замедлилось до скорости пешехода. Вы за рулём жёлтой машины на средней полосе. К какой стороне следует сместиться для формирования аварийного коридора?",
    "options": [
      "Hacia la izquierda, junto a los vehículos del carril izquierdo",
      "Debe permanecer en el centro de su carril hasta ver una ambulancia",
      "Hacia la derecha"
    ],
    "optionsRu": [
      "Влево, к машинам левой полосы",
      "Оставаться в центре своей полосы, пока не появится скорая помощь",
      "Вправо"
    ],
    "explanationEs": "En una autopista o autovía con tres o más carriles por sentido, si la retención obliga a parar o avanzar a paso de peatón, los vehículos del carril izquierdo se apartan todo lo posible a la izquierda y los demás, incluido el del centro, todo lo posible a la derecha.",
    "explanation": "Если на автомагистрали или скоростной дороге с тремя и более попутными полосами затор вынуждает остановиться или ехать со скоростью пешехода, машины крайней левой полосы смещаются как можно левее, а остальные, включая машину на средней полосе, — как можно правее.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a32",
    "article": "RGC, art. 32.1",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.28.0",
    "status": "published",
    "illustration": {
      "src": "figures/emergency-corridor-middle.svg",
      "alt": "Затор на трёх попутных полосах. Жёлтый автомобиль находится на средней полосе.",
      "solution": false
    },
    "artworkRevision": "0.28.0",
    "visualReview": {
      "src": "figures/emergency-corridor-middle.svg",
      "alt": "Затор на трёх попутных полосах. Жёлтый автомобиль находится на средней полосе."
    }
  },
  {
    "id": "driver-alcohol-pedestrian-crash",
    "chapter": 9,
    "subtopic": "Освидетельствование на алкоголь",
    "es": "Un peatón está directamente implicado como posible responsable en un accidente de circulación. Un agente de tráfico le requiere que se someta a una prueba de alcoholemia. ¿Está obligado a someterse a ella?",
    "ru": "Пешеход непосредственно причастен к ДТП и считается его возможным виновником. Инспектор дорожной полиции требует пройти проверку на алкоголь. Обязан ли пешеход её пройти?",
    "options": [
      "Sí, la obligación alcanza también a usuarios de la vía implicados en accidentes",
      "No, las pruebas solo son obligatorias para conductores",
      "No, salvo que tenga un permiso de conducir vigente"
    ],
    "optionsRu": [
      "Да, обязанность распространяется и на участников движения, причастных к ДТП",
      "Нет, проверки обязательны только для водителей",
      "Нет, за исключением случаев, когда у него есть действующее водительское удостоверение"
    ],
    "explanationEs": "La obligación de someterse a estas pruebas no se limita a conductores. También comprende a otros usuarios de la vía implicados en accidentes de circulación.",
    "explanation": "Обязанность проходить освидетельствование касается не только водителей. Она распространяется и на других участников движения, причастных к ДТП.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a21",
    "article": "RGC, art. 21, párr. 1 y letra a)",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.28.0",
    "status": "published",
    "visualReview": {
      "reason": "Статус пешехода и его причастность к ДТП явно определены."
    }
  },
  {
    "id": "driver-alcohol-symptoms-second-test",
    "chapter": 9,
    "subtopic": "Освидетельствование на алкоголь",
    "es": "En un control, el resultado de la primera prueba de aire espirado está por debajo del límite aplicable al conductor, pero este presenta síntomas evidentes de estar bajo la influencia del alcohol. ¿Qué prueba debe practicar el agente tras informarle?",
    "ru": "При первой проверке содержание алкоголя в выдыхаемом воздухе оказалось ниже установленного для водителя предела, но у него явные признаки опьянения. Какую проверку обязан провести инспектор, предварительно уведомив водителя?",
    "options": [
      "Ninguna, porque no se ha superado el límite",
      "Una segunda prueba de alcohol mediante aire espirado",
      "Solo una comprobación de la documentación del vehículo"
    ],
    "optionsRu": [
      "Никакую, поскольку предел не превышен",
      "Вторую проверку алкоголя в выдыхаемом воздухе",
      "Только проверку документов автомобиля"
    ],
    "explanationEs": "Si hay síntomas evidentes, el agente debe informar al conductor y realizar una segunda prueba de aire espirado aunque el primer resultado esté por debajo del límite.",
    "explanation": "При явных признаках опьянения инспектор обязан предупредить водителя и повторить проверку выдыхаемого воздуха, даже если первый результат ниже предела.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a23",
    "article": "RGC, art. 23.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.28.0",
    "status": "published",
    "visualReview": {
      "reason": "Результат ниже предела и наличие симптомов заданы словами, схема не нужна."
    }
  },
  {
    "id": "overtake-central-tram",
    "chapter": 5,
    "subtopic": "Обгон трамвая",
    "es": "En una calle de doble sentido, alcanza a un tranvía que circula en su mismo sentido por la zona central. Existe espacio suficiente para adelantarlo por la derecha y la maniobra es segura. ¿Por qué lado corresponde adelantarlo?",
    "ru": "На двусторонней улице вы догнали попутный трамвай, идущий в центре дороги. Справа достаточно места для безопасного обгона. С какой стороны следует его обгонять?",
    "options": [
      "Por la izquierda, como a cualquier otro vehículo",
      "Por la derecha, extremando las precauciones",
      "Por cualquiera de los lados, a elección del conductor"
    ],
    "optionsRu": [
      "Слева, как любое другое транспортное средство",
      "Справа, соблюдая особую осторожность",
      "С любой стороны по выбору водителя"
    ],
    "explanationEs": "En una vía de doble sentido, si el tranvía circula por el centro y hay espacio suficiente, se le adelanta por la derecha con la máxima precaución.",
    "explanation": "На двусторонней дороге трамвай, идущий по центру, при наличии места обгоняют справа с особой осторожностью.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a82",
    "article": "RGC, art. 82.2",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.29.0",
    "status": "published",
    "illustration": {
      "src": "figures/pass-tram-centre.svg",
      "alt": "Двусторонняя улица. Трамвай в центре и жёлтая машина движутся в одном направлении.",
      "solution": false
    },
    "artworkRevision": "0.29.0",
    "visualReview": {
      "src": "figures/pass-tram-centre.svg",
      "alt": "Двусторонняя улица. Трамвай в центре и жёлтая машина движутся в одном направлении."
    }
  },
  {
    "id": "overtake-two-wheel-driver-gap",
    "chapter": 5,
    "subtopic": "Боковой интервал для мотоцикла",
    "es": "Fuera de poblado, el conductor de una motocicleta de dos ruedas va a adelantar a un turismo en una carretera de un carril por sentido. ¿Qué separación lateral mínima debe dejar respecto a las partes más salientes del turismo?",
    "ru": "Вне населённого пункта водитель двухколёсного мотоцикла собирается обогнать легковой автомобиль на дороге с одной полосой в каждом направлении. Какой минимальный боковой интервал он должен оставить до наиболее выступающих частей автомобиля?",
    "options": [
      "1,5 m",
      "0,5 m",
      "1 m"
    ],
    "optionsRu": [
      "1,5 м",
      "0,5 м",
      "1 м"
    ],
    "explanationEs": "La obligación de dejar al menos metro y medio también se aplica al conductor de un vehículo de dos ruedas que adelanta fuera de poblado a cualquier otro vehículo.",
    "explanation": "Обязанность сохранять не менее полутора метров действует и для водителя двухколёсного транспорта, обгоняющего другое транспортное средство вне населённого пункта.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a85",
    "article": "RGC, art. 85.5",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.29.0",
    "status": "published",
    "visualReview": {
      "reason": "Спрашивается числовой интервал. Типы транспорта и место обгона заданы."
    }
  },
  {
    "id": "overtake-cycle-group-unit",
    "chapter": 5,
    "subtopic": "Группа велосипедистов при обгоне",
    "es": "Al preparar el adelantamiento de varios ciclistas que circulan juntos formando un grupo, ¿cómo debe considerarlos a efectos de esa maniobra?",
    "ru": "Вы собираетесь обогнать велосипедистов, которые едут группой. Как следует учитывать их при планировании обгона?",
    "options": [
      "Como vehículos independientes entre los que siempre puede intercalarse",
      "Como una unidad móvil solo si circulan en fila de uno",
      "Como una sola unidad móvil"
    ],
    "optionsRu": [
      "Как отдельные транспортные средства, между которыми всегда можно вклиниться",
      "Как единое целое только при движении в один ряд",
      "Как единое целое"
    ],
    "explanationEs": "La evaluación del adelantamiento debe tener en cuenta el grupo completo. No se debe contar con un hueco dentro del grupo como si sus integrantes fueran unidades separadas.",
    "explanation": "При оценке обгона учитывают всю группу целиком. Нельзя рассчитывать на промежутки внутри неё как на свободные места между независимыми транспортными средствами.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a85",
    "article": "RGC, art. 85.4, último párrafo",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.29.0",
    "status": "published",
    "visualReview": {
      "reason": "Вопрос о статусе группы при обгоне, число рядов не определяет ответ."
    }
  },
  {
    "id": "overtake-middle-lane-occupied",
    "chapter": 5,
    "subtopic": "Общая центральная полоса",
    "es": "Una carretera de doble sentido tiene tres carriles delimitados por líneas discontinuas. Un vehículo que viene de frente ya utiliza el central para adelantar. ¿Puede iniciar usted otro adelantamiento ocupando ese mismo carril?",
    "ru": "На двусторонней дороге три полосы разделены прерывистыми линиями. Встречный автомобиль уже занял центральную полосу для обгона. Можно ли начать свой обгон, выезжая на ту же полосу?",
    "options": [
      "Sí, si pone el intermitente antes de que el otro conductor termine de adelantar",
      "Sí, si hay una línea discontinua y cabe junto al otro vehículo",
      "No, debe esperar a que el carril central quede disponible y sea seguro utilizarlo"
    ],
    "optionsRu": [
      "Да, если подать сигнал до завершения обгона встречным автомобилем",
      "Да, если линия прерывистая и можно поместиться рядом с другим автомобилем",
      "Нет, нужно дождаться освобождения центральной полосы и убедиться в безопасности"
    ],
    "explanationEs": "La línea discontinua no reserva el carril central para uno de los sentidos. No puede iniciarse el adelantamiento por él mientras el tráfico contrario ya lo ocupa con ese fin.",
    "explanation": "Прерывистая линия не закрепляет центральную полосу за одним направлением. Нельзя начинать обгон по ней, пока встречный транспорт уже использует её для этой цели.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a84",
    "article": "RGC, art. 84.1, último párrafo",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.29.0",
    "status": "published",
    "illustration": {
      "src": "figures/pass-shared-middle.svg",
      "alt": "На трёхполосной дороге встречная машина обгоняет по средней полосе. Жёлтая машина едет за белой.",
      "solution": false
    },
    "artworkRevision": "0.29.0",
    "visualReview": {
      "src": "figures/pass-shared-middle.svg",
      "alt": "На трёхполосной дороге встречная машина обгоняет по средней полосе. Жёлтая машина едет за белой."
    }
  },
  {
    "id": "overtake-passed-right-edge",
    "chapter": 5,
    "subtopic": "Положение обгоняемого",
    "es": "Conduce un turismo por una carretera convencional y se da cuenta de que el coche que le sigue quiere adelantarle por la izquierda. No va a girar ni a parar y puede ajustar su posición sin riesgo. ¿Qué debe hacer respecto al borde de la calzada?",
    "ru": "Вы едете на легковом автомобиле по обычной загородной дороге и замечаете, что автомобиль сзади собирается обогнать вас слева. Вы не собираетесь поворачивать или останавливаться и можете безопасно изменить положение. Какое положение нужно занять на проезжей части?",
    "options": [
      "Ceñirse al borde derecho de la calzada",
      "Circular por el arcén en todo caso",
      "Desplazarse hacia el centro para mejorar la visibilidad del otro"
    ],
    "optionsRu": [
      "Прижаться к правому краю проезжей части",
      "В любом случае выехать на обочину",
      "Сместиться к центру для улучшения обзора другому водителю"
    ],
    "explanationEs": "El conductor adelantado facilita el paso situándose hacia el borde derecho en este supuesto. Esta obligación no equivale a circular necesariamente por el arcén.",
    "explanation": "В этой ситуации обгоняемый облегчает манёвр, располагаясь у правого края проезжей части. Это не означает обязательного выезда на обочину.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a86",
    "article": "RGC, art. 86.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.29.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется обязанность обгоняемого. Сторона обгона задана, поворот и остановка исключены."
    }
  },
  {
    "id": "overtake-passed-danger-reduce",
    "chapter": 5,
    "subtopic": "Обязанность снизить скорость при опасности",
    "es": "Conduce el turismo azul. El amarillo ya le está adelantando cuando surge un peligro. El otro conductor no da señales de desistir y usted puede facilitarle el paso reduciendo la velocidad sin crear otro riesgo. ¿Qué debe hacer?",
    "ru": "Вы за рулём синего автомобиля. Жёлтый автомобиль уже обгоняет вас, когда возникает опасность. Его водитель не показывает намерения отказаться от обгона. Вы можете без дополнительного риска облегчить ему проезд, снизив скорость. Как поступить?",
    "options": [
      "Acelerar para alejarse cuanto antes",
      "Disminuir la velocidad",
      "Mantener la velocidad sin excepción"
    ],
    "optionsRu": [
      "Ускориться, чтобы быстрее отдалиться",
      "Снизить скорость",
      "Сохранять скорость без исключений"
    ],
    "explanationEs": "Si surge un peligro durante el adelantamiento, en este caso es obligatorio reducir la velocidad. Si quien adelanta frena para desistir de forma inequívoca y reducir también la marcha sería peligroso, hay que facilitarle el regreso sin esa obligación de reducir.",
    "explanation": "В описанной ситуации обгоняемый обязан замедлиться. Если же обгоняющий явно отказывается от манёвра и снижает скорость, а ваше замедление создаст опасность, снижать скорость не обязательно. Помочь ему вернуться на полосу нужно и тогда.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a86",
    "article": "RGC, art. 86.2",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.29.0",
    "status": "published",
    "illustration": {
      "src": "figures/overtake.svg",
      "alt": "Жёлтый автомобиль обгоняет синий на двусторонней дороге.",
      "solution": false
    },
    "artworkRevision": "0.29.0",
    "visualReview": {
      "src": "figures/overtake.svg",
      "alt": "Жёлтый автомобиль обгоняет синий на двусторонней дороге."
    }
  },
  {
    "id": "overtake-heavy-facilitate",
    "chapter": 5,
    "subtopic": "Облегчение обгона крупногабаритного транспорта",
    "es": "Un vehículo de grandes dimensiones lleva varios turismos detrás. La estrechez de la calzada dificulta que lo adelanten con seguridad. ¿Qué conducta exige el reglamento a su conductor?",
    "ru": "За крупногабаритным транспортным средством скопилось несколько легковых автомобилей. Узкая проезжая часть затрудняет безопасный обгон. Какого поведения регламент требует от его водителя?",
    "options": [
      "Aumentar su velocidad por encima de su límite específico",
      "Mantener su posición y velocidad hasta llegar a una población",
      "Reducir la marcha o, si el arcén es practicable, apartarse a él cuanto antes para facilitar el paso"
    ],
    "optionsRu": [
      "Увеличить скорость сверх установленного для него ограничения",
      "Сохранять положение и скорость до ближайшего населённого пункта",
      "Снизить скорость или при первой возможности сместиться на пригодную обочину, чтобы облегчить проезд"
    ],
    "explanationEs": "La norma impone a los vehículos pesados, grandes o sujetos a límites específicos una colaboración activa cuando las características de la vía dificultan adelantarlos. El arcén solo se utiliza en este supuesto si es practicable.",
    "explanation": "Когда условия дороги затрудняют обгон тяжёлого, крупногабаритного или ограниченного по скорости транспорта, его водитель обязан облегчить проезд. Обочину в этом случае используют только если она пригодна.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a86",
    "article": "RGC, art. 86.3",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.29.0",
    "status": "published",
    "visualReview": {
      "reason": "Решение зависит от габаритов и пригодности обочины, измерять ширину по рисунку не требуется."
    }
  },
  {
    "id": "overtake-priority-signed-junction",
    "chapter": 5,
    "subtopic": "Исключение на перекрёстке",
    "es": "Se acerca a una intersección sin paso de peatones ni cruce ciclista. La señal R-3 indica que su calzada tiene prioridad en ella. Si se cumplen todos los demás requisitos y no hay otra prohibición, ¿puede adelantar allí al turismo azul?",
    "ru": "Вы приближаетесь к перекрёстку без пешеходного или велосипедного перехода. Знак R-3 указывает на преимущество вашей дороги на этом перекрёстке. При соблюдении всех остальных требований и отсутствии других запретов можно ли там обогнать синий автомобиль?",
    "options": [
      "Sí, pero solo si el vehículo adelantado se detiene",
      "Sí, la prioridad indicada expresamente es una excepción a la prohibición general en intersecciones",
      "No, nunca se puede adelantar en ninguna intersección"
    ],
    "optionsRu": [
      "Да, но лишь если обгоняемое транспортное средство остановится",
      "Да, явно обозначенное преимущество является исключением из общего запрета на перекрёстках",
      "Нет, на любом перекрёстке обгон всегда запрещён"
    ],
    "explanationEs": "Una de las excepciones del artículo 87 es la intersección en la que una señal indica expresamente que la calzada utilizada tiene prioridad. Las restantes condiciones de seguridad siguen siendo obligatorias.",
    "explanation": "Одно из исключений статьи 87 — перекрёсток, на котором знак прямо обозначает преимущество используемой дороги. Остальные условия безопасного обгона сохраняются.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a87",
    "article": "RGC, art. 87.1 c), 3.º",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.29.0",
    "status": "published",
    "illustration": {
      "src": "figures/pass-junction-r3.svg",
      "alt": "Перед перекрёстком справа установлен знак R-3. Жёлтый автомобиль следует за синим.",
      "solution": false
    },
    "artworkRevision": "0.29.0",
    "visualReview": {
      "src": "figures/pass-junction-r3.svg",
      "alt": "Перед перекрёстком справа установлен знак R-3. Жёлтый автомобиль следует за синим."
    }
  },
  {
    "id": "overtake-blind-curve-separated",
    "chapter": 5,
    "subtopic": "Обгон на повороте с разделёнными направлениями",
    "es": "Una autovía tiene dos carriles para su sentido y una mediana con vegetación separa ambos sentidos. En una curva, la visibilidad hacia el sentido contrario es reducida, pero dispone de visibilidad y espacio suficientes en sus dos carriles. No existe otra prohibición. ¿Puede adelantar sin salir de su calzada?",
    "ru": "На скоростной дороге две полосы в вашем направлении, а встречный поток отделён зелёной разделительной полосой. На повороте встречное направление плохо просматривается, но на ваших двух полосах видимости и пространства достаточно. Других запретов нет. Можно ли обогнать, не покидая свою проезжую часть?",
    "options": [
      "Sí, si puede hacerlo con seguridad sin invadir el sentido contrario",
      "No, toda curva prohíbe el adelantamiento incluso con sentidos separados",
      "Sí, aunque no vea suficiente espacio en los carriles de su sentido"
    ],
    "optionsRu": [
      "Да, если можно безопасно обогнать, не выезжая на встречное направление",
      "Нет, любой поворот запрещает обгон даже при разделённых направлениях",
      "Да, даже если на полосах вашего направления недостаточно обзора"
    ],
    "explanationEs": "La excepción exige que los sentidos estén claramente delimitados y que no se invada la zona de circulación contraria. La maniobra sigue necesitando visibilidad suficiente y seguridad.",
    "explanation": "Исключение действует при чётком разделении направлений и отсутствии выезда на встречную часть дороги. Для самого манёвра по-прежнему нужны достаточная видимость и безопасность.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a87",
    "article": "RGC, art. 87.1 a), párr. 1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.29.0",
    "status": "published",
    "illustration": {
      "src": "figures/pass-separated-bend.svg",
      "alt": "На повороте две попутные полосы. Между проезжими частями расположена разделительная полоса.",
      "solution": false
    },
    "artworkRevision": "0.29.0",
    "visualReview": {
      "src": "figures/pass-separated-bend.svg",
      "alt": "На повороте две попутные полосы. Между проезжими частями расположена разделительная полоса."
    }
  },
  {
    "id": "overtake-traffic-stopped-exception",
    "chapter": 5,
    "subtopic": "Объезд очереди и препятствия",
    "es": "En una carretera de doble sentido con línea continua, varios coches están detenidos en su carril por un semáforo rojo. ¿Permite el artículo 88 rebasarlos ocupando el sentido contrario por el mero hecho de estar inmovilizados?",
    "ru": "На двусторонней дороге со сплошной линией несколько машин стоят на вашей полосе перед красным светофором. Разрешает ли статья 88 объехать их по встречной полосе только потому, что они неподвижны?",
    "options": [
      "Sí, siempre que active las luces de emergencia",
      "No, porque su inmovilización obedece a necesidades del tráfico",
      "Sí, si no aparece ningún vehículo de frente"
    ],
    "optionsRu": [
      "Да, если включить аварийную сигнализацию",
      "Нет, поскольку они остановились по условиям движения",
      "Да, если нет встречных машин"
    ],
    "explanationEs": "La excepción para rebasar un vehículo inmovilizado donde se prohíbe adelantar no ampara a los vehículos detenidos por las necesidades de la circulación.",
    "explanation": "Исключение для объезда неподвижного транспорта в зоне запрета обгона не распространяется на машины, остановившиеся по условиям движения.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a88",
    "article": "RGC, art. 88.2, párr. 1",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.29.0",
    "status": "published",
    "visualReview": {
      "reason": "Решающую роль играет причина остановки перед красным светом."
    }
  },
  {
    "id": "overtake-agricultural-exception",
    "chapter": 5,
    "subtopic": "Исключение для сельскохозяйственной техники",
    "es": "En una recta con prohibición de adelantamiento, un vehículo especial agrícola avanza a muy baja velocidad. La visibilidad es completa y puede adelantarlo sin riesgo para él ni para los demás, respetando las demás condiciones aplicables. ¿Contempla el reglamento una excepción para este tipo de vehículo?",
    "ru": "На прямом участке, где обгон запрещён, специальное сельскохозяйственное транспортное средство движется очень медленно. Обзор полный, его можно обогнать без риска для него и остальных, соблюдая все другие применимые условия. Предусмотрено ли исключение для такого транспорта?",
    "options": [
      "Sí, cuando la maniobra reúna las condiciones de seguridad exigidas",
      "No, la excepción solo comprende vehículos averiados",
      "Sí, por tratarse de un vehículo lento aunque falte visibilidad"
    ],
    "optionsRu": [
      "Да, когда манёвр отвечает установленным требованиям безопасности",
      "Нет, исключение касается только неисправных машин",
      "Да, потому что он движется медленно, даже при недостаточной видимости"
    ],
    "explanationEs": "Desde el 1 de octubre de 2026 el artículo 88.2 incluye los vehículos especiales agrícolas y sus conjuntos. Hay que comprobar antes que su velocidad permite adelantarlos sin riesgo para ellos ni para el resto del tráfico.",
    "explanation": "С 1 октября 2026 года статья 88.2 прямо упоминает специальную сельхозтехнику и составы с ней. До обгона нужно убедиться, что скорость такой техники позволяет обогнать её без риска для неё и остальных участников движения.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a88",
    "article": "RGC, art. 88.2, párr. 2",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.29.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется применимость исключения к указанному типу техники."
    }
  },
  {
    "id": "overtake-fallen-obstacle",
    "chapter": 5,
    "subtopic": "Объезд предмета на дороге",
    "es": "Una roca desprendida bloquea su carril en una carretera de doble sentido con prohibición de adelantamiento. Solo es posible pasar por el carril contrario. Puede comprobar con claridad que no existe peligro ni otra orden que impida el paso. ¿Se permite rebasar la roca en esas condiciones?",
    "ru": "Упавший камень перекрывает вашу полосу двусторонней дороги, где обгон запрещён. Проехать можно только по встречной полосе. Вы можете достоверно убедиться в отсутствии опасности и иных запрещающих проезд указаний. Разрешено ли объехать камень в этих условиях?",
    "options": [
      "Sí, incluso sin comprobar el tráfico contrario",
      "No, debe esperar siempre a que se retire el obstáculo",
      "Sí, la norma prevé el rebasamiento seguro de obstáculos"
    ],
    "optionsRu": [
      "Да, даже без проверки встречного движения",
      "Нет, всегда необходимо дождаться устранения препятствия",
      "Да, правила предусматривают безопасный объезд препятствий"
    ],
    "explanationEs": "Si el obstáculo obliga a ocupar el sentido contrario, puede rebasarlo incluso donde está prohibido adelantar, pero solo después de comprobar que puede hacerlo sin peligro.",
    "explanation": "Если объезд препятствия требует выезда на встречную полосу, он допускается даже на участке с запретом обгона. Сначала нужно убедиться в безопасности объезда.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a89",
    "article": "RGC, art. 89.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.29.0",
    "status": "published",
    "illustration": {
      "src": "figures/pass-fallen-rock.svg",
      "alt": "На дороге с двусторонним движением камень перекрывает полосу жёлтого автомобиля.",
      "solution": false
    },
    "artworkRevision": "0.29.0",
    "visualReview": {
      "src": "figures/pass-fallen-rock.svg",
      "alt": "На дороге с двусторонним движением камень перекрывает полосу жёлтого автомобиля."
    }
  },
  {
    "id": "drive-efficient-roof-rack",
    "chapter": 14,
    "subtopic": "Экономичное вождение: багажник на крыше",
    "es": "Ha terminado las vacaciones y ya no necesita el cofre de techo. ¿Qué conviene hacer para ahorrar combustible antes del siguiente viaje?",
    "ru": "Отпуск закончился, и багажный бокс на крыше больше не нужен. Что рекомендуется сделать перед новой поездкой для экономичного вождения?",
    "options": [
      "Mantenerlo instalado para reducir la resistencia al aire",
      "Mantenerlo vacío, porque solo influye el peso de su contenido",
      "Retirarlo cuando no lo necesite"
    ],
    "optionsRu": [
      "Оставить его установленным, чтобы уменьшить сопротивление воздуха",
      "Оставить его пустым, поскольку влияет только вес содержимого",
      "Снять его, когда он не нужен"
    ],
    "explanationEs": "Incluso vacío, el cofre puede aumentar la resistencia del aire y el consumo. Por eso conviene retirarlo cuando no se utiliza.",
    "explanation": "Даже пустой бокс на крыше может увеличить сопротивление воздуха и расход топлива. Поэтому, когда он не нужен, его лучше снять.",
    "source": "https://revista.dgt.es/es/educacion-formacion/conducir-mejor/2017/0213-Conduccion-eficiente-diez-claves-para-consumir-menos.shtml",
    "article": "Recomendación / Рекомендация · 10, carga y portaequipajes",
    "effective": "2017-03-31",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.29.0",
    "status": "published",
    "visualReview": {
      "reason": "Выбор касается расхода топлива с ненужным боксом на крыше."
    }
  },
  {
    "id": "drive-efficient-steady-speed",
    "chapter": 14,
    "subtopic": "Экономичное вождение: равномерность",
    "es": "Dos conductores completan el mismo recorrido despejado a velocidades legales. Uno mantiene una marcha uniforme y el otro alterna aceleraciones y frenadas innecesarias. ¿Cuál aplica mejor la conducción eficiente?",
    "ru": "Два водителя проезжают один и тот же свободный маршрут с разрешённой скоростью. Один движется равномерно, второй постоянно без необходимости разгоняется и тормозит. Кто лучше применяет принципы экономичного вождения?",
    "options": [
      "El que alterna aceleraciones y frenadas",
      "El que mantiene una velocidad uniforme",
      "Los dos necesariamente consumen lo mismo"
    ],
    "optionsRu": [
      "Тот, кто чередует разгоны и торможения",
      "Тот, кто поддерживает равномерную скорость",
      "Оба обязательно расходуют одинаковое количество топлива"
    ],
    "explanationEs": "Las variaciones innecesarias de velocidad desperdician energía. Una marcha regular, compatible con la seguridad, reduce la necesidad de volver a acelerar.",
    "explanation": "Ненужные изменения скорости приводят к потерям энергии. Равномерное движение при соблюдении безопасности уменьшает необходимость повторных разгонов.",
    "source": "https://revista.dgt.es/es/educacion-formacion/conducir-mejor/2017/0213-Conduccion-eficiente-diez-claves-para-consumir-menos.shtml",
    "article": "Recomendación / Рекомендация · 5, velocidad constante",
    "effective": "2017-03-31",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.29.0",
    "status": "published",
    "visualReview": {
      "reason": "Сопоставляются режимы движения, маршрут одинаков."
    }
  },
  {
    "id": "drive-efficient-gear-choice",
    "chapter": 14,
    "subtopic": "Экономичное вождение: выбор передачи",
    "es": "En un turismo de cambio manual circula por un tramo llano y despejado. El motor puede responder bien tanto en cuarta como en quinta sin vibraciones ni esfuerzo excesivo. A la misma velocidad, ¿qué elección favorece normalmente el ahorro?",
    "ru": "На легковой машине с механической коробкой вы едете по ровному свободному участку. Двигатель уверенно работает и на четвёртой, и на пятой передаче без вибраций и чрезмерной нагрузки. При одинаковой скорости какой выбор обычно экономичнее?",
    "options": [
      "La quinta, mientras conserve una respuesta adecuada",
      "La cuarta, buscando siempre el régimen de giro más alto",
      "El punto muerto durante todo el tramo"
    ],
    "optionsRu": [
      "Пятая, пока сохраняется достаточная отзывчивость двигателя",
      "Четвёртая, чтобы всегда поддерживать более высокие обороты",
      "Нейтральная передача на всём участке"
    ],
    "explanationEs": "Una relación más larga suele reducir el régimen y el consumo, pero no se debe forzar el motor ni perder capacidad de respuesta.",
    "explanation": "Более высокая передача обычно уменьшает обороты и расход, но нельзя перегружать двигатель или лишать себя возможности уверенно ускориться.",
    "source": "https://revista.dgt.es/es/educacion-formacion/conducir-mejor/2017/0213-Conduccion-eficiente-diez-claves-para-consumir-menos.shtml",
    "article": "Recomendación / Рекомендация · 4, marchas largas",
    "effective": "2017-03-31",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.29.0",
    "status": "published",
    "visualReview": {
      "reason": "Условия работы двигателя и две передачи указаны в тексте."
    }
  },
  {
    "id": "drive-efficient-engine-start",
    "chapter": 14,
    "subtopic": "Экономичное вождение: пуск двигателя",
    "es": "Va a arrancar un turismo moderno de inyección electrónica cuyo fabricante no exige accionar el acelerador. ¿Qué práctica aconseja la DGT para no gastar combustible innecesariamente?",
    "ru": "Вы запускаете современный легковой автомобиль с электронным впрыском, для которого производитель не требует нажатия педали газа. Какой способ рекомендует DGT, чтобы не расходовать топливо напрасно?",
    "options": [
      "Arrancar sin pisar el acelerador",
      "Mantener el acelerador a fondo durante el arranque",
      "Dar varias aceleraciones antes de arrancar"
    ],
    "optionsRu": [
      "Запустить двигатель без нажатия педали газа",
      "Удерживать педаль газа полностью нажатой во время запуска",
      "Несколько раз нажать педаль газа перед запуском"
    ],
    "explanationEs": "En las condiciones descritas, la gestión electrónica prepara el arranque sin que el conductor necesite aportar aceleración. Se siguen siempre las indicaciones del fabricante.",
    "explanation": "В указанных условиях электроника управляет запуском без необходимости нажимать газ. При этом всегда соблюдают указания производителя.",
    "source": "https://revista.dgt.es/es/educacion-formacion/conducir-mejor/2017/0213-Conduccion-eficiente-diez-claves-para-consumir-menos.shtml",
    "article": "Recomendación / Рекомендация · 1, arranque",
    "effective": "2017-03-31",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.29.0",
    "status": "published",
    "visualReview": {
      "reason": "Вопрос о педали газа при запуске двигателя."
    }
  },
  {
    "id": "drive-understeer-definition",
    "chapter": 14,
    "subtopic": "Недостаточная поворачиваемость",
    "es": "En una curva, las ruedas delanteras pierden adherencia y el coche describe una trayectoria más abierta que la indicada por el volante. ¿Cómo se llama este fenómeno?",
    "ru": "На повороте передние колёса теряют сцепление, и автомобиль движется по более широкой траектории, чем задано рулём. Как называется это явление?",
    "options": [
      "Bloqueo del diferencial",
      "Sobreviraje",
      "Subviraje"
    ],
    "optionsRu": [
      "Блокировка дифференциала",
      "Избыточная поворачиваемость",
      "Недостаточная поворачиваемость"
    ],
    "explanationEs": "La pérdida de agarre delantero hace que el vehículo gire menos de lo previsto. En el subviraje se tiende a abrir la trayectoria.",
    "explanation": "Потеря сцепления передних колёс приводит к меньшему повороту автомобиля, чем ожидается. При недостаточной поворачиваемости траектория расширяется. В данном случае это снос передней оси.",
    "source": "https://revista.dgt.es/es/educacion-formacion/conducir-mejor/2026/0624-N278-CM-Reaccionar-en-emergencias.shtml",
    "article": "Definición / Определение · 1, subviraje",
    "effective": "2026-06-24",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.29.0",
    "status": "published",
    "illustration": {
      "src": "figures/drive-front-slip.svg",
      "alt": "На правом повороте жёлтая машина движется по более широкой дуге, чем пунктирная траектория.",
      "solution": false
    },
    "artworkRevision": "0.29.0",
    "visualReview": {
      "src": "figures/drive-front-slip.svg",
      "alt": "На правом повороте жёлтая машина движется по более широкой дуге, чем пунктирная траектория."
    }
  },
  {
    "id": "drive-oversteer-definition",
    "chapter": 14,
    "subtopic": "Избыточная поворачиваемость",
    "es": "Durante una curva se pierde primero la adherencia del eje trasero. La parte posterior del coche se desplaza hacia el exterior y el vehículo gira más de lo previsto. ¿Qué fenómeno se está produciendo?",
    "ru": "Во время поворота сцепление сначала теряет задняя ось. Задняя часть машины смещается наружу, а автомобиль поворачивает сильнее, чем планировалось. Какое явление происходит?",
    "options": [
      "Frenado regenerativo",
      "Sobreviraje",
      "Subviraje"
    ],
    "optionsRu": [
      "Рекуперативное торможение",
      "Избыточная поворачиваемость",
      "Недостаточная поворачиваемость"
    ],
    "explanationEs": "En el sobreviraje el deslizamiento del eje posterior aumenta el giro del vehículo y puede terminar en una pérdida de control.",
    "explanation": "При избыточной поворачиваемости скольжение задней оси усиливает поворот автомобиля и может привести к потере управления. В данном случае это занос задней оси.",
    "source": "https://revista.dgt.es/es/educacion-formacion/conducir-mejor/2026/0624-N278-CM-Reaccionar-en-emergencias.shtml",
    "article": "Definición / Определение · 2, sobreviraje",
    "effective": "2026-06-24",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.29.0",
    "status": "published",
    "illustration": {
      "src": "figures/drive-rear-slip.svg",
      "alt": "На правом повороте задняя часть жёлтой машины смещается наружу относительно пунктирной траектории.",
      "solution": false
    },
    "artworkRevision": "0.29.0",
    "visualReview": {
      "src": "figures/drive-rear-slip.svg",
      "alt": "На правом повороте задняя часть жёлтой машины смещается наружу относительно пунктирной траектории."
    }
  },
  {
    "id": "drive-abs-vibration",
    "chapter": 14,
    "subtopic": "Экстренное торможение с ABS",
    "es": "En una recta debe realizar una frenada de emergencia con un turismo dotado de ABS. Nota pulsaciones en el pedal mientras frena. ¿Qué aconseja la DGT para aprovechar el sistema?",
    "ru": "На прямом участке вам необходимо экстренно затормозить на автомобиле с ABS. Во время торможения педаль пульсирует. Как рекомендует действовать DGT, чтобы использовать возможности системы?",
    "options": [
      "Bombear el freno voluntariamente para sustituir al ABS",
      "Soltar el pedal cada vez que perciba una pulsación",
      "Pisar el freno a fondo y mantener la presión"
    ],
    "optionsRu": [
      "Самостоятельно нажимать и отпускать тормоз, заменяя работу ABS",
      "Отпускать педаль при каждой пульсации",
      "Нажать педаль тормоза до упора и удерживать её нажатой"
    ],
    "explanationEs": "Las pulsaciones pueden indicar que el antibloqueo está actuando. En una frenada de emergencia no se debe interrumpir la presión por ese motivo.",
    "explanation": "Пульсация может означать работу антиблокировочной системы. При экстренном торможении по этой причине не следует ослаблять нажатие.",
    "source": "https://revista.dgt.es/es/educacion-formacion/conducir-mejor/2026/0624-N278-CM-Reaccionar-en-emergencias.shtml",
    "article": "Recomendación / Рекомендация · 3, frenada de emergencia",
    "effective": "2026-06-24",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.29.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется реакция на пульсацию педали при работе ABS."
    }
  },
  {
    "id": "drive-curve-preparation",
    "chapter": 14,
    "subtopic": "Подготовка к повороту",
    "es": "Se aproxima a una curva que exige disminuir la velocidad. Aún circula por un tramo recto y tiene margen suficiente. ¿Cuándo conviene realizar la reducción principal de velocidad?",
    "ru": "Вы приближаетесь к повороту, требующему снижения скорости. Пока автомобиль на прямом участке, и расстояния достаточно. Когда предпочтительно выполнить основное замедление?",
    "options": [
      "Antes de entrar en la curva, con suavidad y anticipación",
      "Solo al salir de la curva",
      "Después de comenzar el giro, mediante una frenada brusca"
    ],
    "optionsRu": [
      "До входа в поворот, плавно и заблаговременно",
      "Только на выходе из поворота",
      "После начала поворота резким торможением"
    ],
    "explanationEs": "La velocidad debe adaptarse a las condiciones de la vía. Como técnica preventiva, la DGT aconseja reducirla con antelación antes de girar para evitar maniobras bruscas en plena curva.",
    "explanation": "Водитель обязан выбирать скорость с учётом дорожных условий. DGT рекомендует замедляться заранее, до входа в поворот, чтобы избежать резких действий на дуге.",
    "source": "https://revista.dgt.es/es/educacion-formacion/conducir-mejor/2026/0624-N278-CM-Reaccionar-en-emergencias.shtml",
    "article": "Recomendación / Рекомендация · 1 y 2, prevención en curva",
    "effective": "2026-06-24",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.29.0",
    "status": "published",
    "visualReview": {
      "reason": "Требуется определить момент замедления при известном запасе расстояния."
    }
  },
  {
    "id": "drive-first-rain",
    "chapter": 14,
    "subtopic": "Первые капли дождя",
    "es": "Tras varios días secos empiezan a caer unas pocas gotas de lluvia. Todavía no hay charcos. ¿Puede disminuir la adherencia del pavimento en ese momento?",
    "ru": "После нескольких сухих дней начинается небольшой дождь. Луж ещё нет. Может ли уже в этот момент уменьшиться сцепление с дорожным покрытием?",
    "options": [
      "No, la adherencia solo empeora cuando aparecen charcos profundos",
      "Sí, el agua puede mezclarse con polvo y residuos presentes en el firme",
      "No, las primeras gotas aumentan siempre la adherencia"
    ],
    "optionsRu": [
      "Нет, сцепление ухудшается только при появлении глубоких луж",
      "Да, вода может смешиваться с пылью и загрязнениями на покрытии",
      "Нет, первые капли всегда улучшают сцепление"
    ],
    "explanationEs": "El inicio de la lluvia puede volver deslizante el pavimento aunque no haya agua acumulada. Conviene anticipar la pérdida de adherencia.",
    "explanation": "Начало дождя может сделать покрытие скользким ещё до появления скоплений воды. Следует заранее учитывать ухудшение сцепления.",
    "source": "https://revista.dgt.es/es/reportajes/2022/12DICIEMBRE/1202-INVIERNO-Lluvia.shtml",
    "article": "Riesgo vial / Фактор риска · Lluvia, primeras gotas",
    "effective": "2022-12-01",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.29.0",
    "status": "published",
    "visualReview": {
      "reason": "Спрашивается причина потери сцепления при первых каплях дождя."
    }
  },
  {
    "id": "drive-shadow-ice",
    "chapter": 14,
    "subtopic": "Риск гололёда в тени",
    "es": "En invierno circula con temperatura próxima a cero. La carretera al sol parece seca, pero va a entrar en una zona húmeda y sombreada. ¿Qué riesgo merece especial atención?",
    "ru": "Зимой вы едете при температуре около нуля. На солнце дорога выглядит сухой, но впереди влажный участок в тени. Какой риск требует особого внимания?",
    "options": [
      "La presencia de placas de hielo difíciles de ver",
      "El aquaplaning por la humedad del aire, aunque no haya agua acumulada",
      "Solo una reducción de visibilidad, sin riesgo adicional de pérdida de adherencia"
    ],
    "optionsRu": [
      "Наличие плохо заметных участков льда",
      "Аквапланирование из-за влажности воздуха даже без слоя воды на дороге",
      "Только ухудшение видимости, без дополнительного риска потери сцепления"
    ],
    "explanationEs": "El hielo puede persistir en lugares húmedos y protegidos del sol aunque otros tramos estén secos. Su presencia puede no ser evidente desde el vehículo.",
    "explanation": "Лёд может сохраняться во влажных затенённых местах, даже если другие участки сухие. Из автомобиля его не всегда можно заметить.",
    "source": "https://revista.dgt.es/es/educacion-formacion/conducir-mejor/2024/1217-Conduccion-invernal.shtml",
    "article": "Riesgo vial / Фактор риска · Hielo, anticipación",
    "effective": "2024-12-17",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.29.0",
    "status": "published",
    "visualReview": {
      "reason": "Риск скрытого льда оценивается по влажности, тени и температуре."
    }
  },
  {
    "id": "drive-crosswind-tunnel",
    "chapter": 14,
    "subtopic": "Боковой ветер на выезде из тоннеля",
    "es": "En un día de fuerte viento lateral se aproxima a la salida de un túnel. ¿Qué precaución es especialmente adecuada?",
    "ru": "В день сильного бокового ветра вы приближаетесь к выезду из тоннеля. Какая мера предосторожности особенно уместна?",
    "options": [
      "Acelerar al salir para que el viento no afecte a la trayectoria",
      "Girar el volante de antemano de forma brusca hacia el lado del viento",
      "Anticipar la ráfaga, moderar la velocidad y mantener el control de la dirección"
    ],
    "optionsRu": [
      "Ускориться на выезде, чтобы ветер не влиял на траекторию",
      "Заранее резко повернуть руль в сторону ветра",
      "Быть готовым к порыву, снизить скорость и сохранять контроль над направлением движения"
    ],
    "explanationEs": "Al salir de una zona protegida la fuerza lateral puede cambiar de forma repentina. Una velocidad moderada ayuda a mantener la trayectoria.",
    "explanation": "При выезде с защищённого участка боковое воздействие ветра может внезапно измениться. Умеренная скорость помогает сохранить траекторию.",
    "source": "https://revista.dgt.es/es/educacion-formacion/conducir-mejor/2024/1217-Conduccion-invernal.shtml",
    "article": "Recomendación / Рекомендация · Viento lateral",
    "effective": "2024-12-17",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.29.0",
    "status": "published",
    "visualReview": {
      "reason": "Сильный боковой ветер и момент выезда указаны, траектория не выбирается."
    }
  },
  {
    "id": "drive-snow-uphill-gear",
    "chapter": 14,
    "subtopic": "Подъём по снегу",
    "es": "Sube una pendiente nevada con un turismo de cambio manual y equipamiento de invierno adecuado. Puede avanzar con seguridad sin que el motor se ahogue. ¿Qué elección ayuda a evitar que patinen las ruedas motrices?",
    "ru": "Вы поднимаетесь по заснеженному уклону на автомобиле с механической коробкой и подходящим зимним оснащением. Можно безопасно двигаться без перегрузки двигателя. Какой выбор поможет избежать пробуксовки ведущих колёс?",
    "options": [
      "La marcha más corta posible con aceleraciones fuertes",
      "Una marcha lo más larga posible que permita mantener el control, acelerando suavemente",
      "El punto muerto con el motor acelerado"
    ],
    "optionsRu": [
      "Самая низкая передача с резкими разгонами",
      "Максимально высокая подходящая передача при сохранении контроля и плавном нажатии газа",
      "Нейтральная передача при повышенных оборотах двигателя"
    ],
    "explanationEs": "En una subida nevada una marcha larga compatible con el esfuerzo necesario reduce la tendencia al patinamiento. La entrega de fuerza debe ser progresiva.",
    "explanation": "При подъёме по снегу подходящая более высокая передача уменьшает склонность колёс к пробуксовке. Тягу следует увеличивать плавно.",
    "source": "https://revista.dgt.es/es/educacion-formacion/conducir-mejor/2024/1217-Conduccion-invernal.shtml",
    "article": "Recomendación / Рекомендация · Nieve, pendientes ascendentes",
    "effective": "2024-12-17",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.29.0",
    "status": "published",
    "visualReview": {
      "reason": "Выбор передачи для подъёма по снегу не зависит от вида дороги на рисунке."
    }
  },
  {
    "id": "general-vmp-rural-cyclepath",
    "chapter": 1,
    "subtopic": "СИМ на загородной велодорожке",
    "es": "Un adulto quiere circular con un VMP certificado por la pista bici de la imagen, fuera de poblado y con trazado independiente de la carretera. Cumple los demás requisitos y ninguna señal prohíbe allí los VMP. ¿Puede usar esa pista bici?",
    "ru": "Взрослый хочет проехать на сертифицированном средстве индивидуальной мобильности (VMP) по показанной на схеме загородной велодорожке (pista bici). Она проложена отдельно от дороги. Остальные требования соблюдены, запрещающих VMP знаков нет. Можно ли ехать по этой велодорожке?",
    "options": [
      "No, cualquier vía fuera de poblado está prohibida sin excepciones",
      "Sí, esa vía ciclista está entre las excepciones previstas",
      "Solo si la carretera paralela no tiene arcén"
    ],
    "optionsRu": [
      "Нет, любые дороги вне населённых пунктов запрещены без исключений",
      "Да, такая велосипедная дорожка относится к предусмотренным исключениям",
      "Только если у соседней дороги нет обочины"
    ],
    "explanation": "С 1 октября 2026 года для VMP на загородных дорогах действует ряд исключений. По отдельной велодорожке (pista bici) ехать можно, если это не запрещено знаками. Исключение не распространяется на обычную загородную проезжую часть.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a38",
    "article": "RGC, art. 38.4.c",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.31.0",
    "status": "published",
    "illustration": {
      "src": "figures/vmp-rural-cyclepath.svg",
      "alt": "Загородная дорога и отдельная велосипедная дорожка с собственной трассой за зелёной полосой.",
      "solution": false
    },
    "artworkRevision": "0.31.0",
    "visualReview": {
      "src": "figures/vmp-rural-cyclepath.svg",
      "alt": "Загородная дорога и отдельная велосипедная дорожка с собственной трассой за зелёной полосой."
    }
  },
  {
    "id": "general-vmp-travesia",
    "chapter": 1,
    "subtopic": "СИМ на travesía",
    "es": "Un adulto quiere circular con un VMP certificado por la calzada ordinaria de una travesía. No hay itinerario ciclista segregado. ¿Está permitido por la norma general?",
    "ru": "Совершеннолетний хочет проехать на сертифицированном средстве индивидуальной мобильности (VMP) по обычной проезжей части travesía (участка дороги, проходящего через населённый пункт). Обособленного велосипедного маршрута нет. Разрешено ли это по общему правилу?",
    "options": [
      "No, la circulación de VMP por travesías está prohibida",
      "Sí, porque se encuentra dentro de poblado",
      "Sí, si no supera los 15 km/h"
    ],
    "optionsRu": [
      "Нет, движение VMP по travesías запрещено",
      "Да, поскольку участок находится в населённом пункте",
      "Да, если не превышать 15 км/ч"
    ],
    "explanation": "Для VMP установлен отдельный запрет движения по travesías. То, что участок находится в населённом пункте, не делает его обычной разрешённой городской улицей. Снижение скорости само по себе запрет не отменяет.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a38",
    "article": "RGC, art. 38.4.b",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.31.0",
    "status": "published",
    "visualReview": {
      "reason": "Запрет зависит от статуса участка travesía, а не от расположения полос."
    }
  },
  {
    "id": "driver-radar-location-warning",
    "chapter": 9,
    "subtopic": "Уведомления о расположении радаров",
    "es": "Antes de salir, configura un navegador que avisa de la ubicación de los radares fijos mediante una base de datos. No detecta emisiones ni interfiere con los equipos de vigilancia. ¿Está prohibido ese tipo de avisador por la Ley de Tráfico?",
    "ru": "Перед поездкой вы настраиваете навигатор, который предупреждает о расположении стационарных камер контроля скорости по базе данных. Он не обнаруживает их излучение и не мешает работе оборудования. Запрещён ли такой оповещатель законом о дорожном движении?",
    "options": [
      "Sí, como cualquier detector de radar",
      "Sí, aunque se configure antes de conducir",
      "No, los avisadores de ubicación están excluidos de esa prohibición"
    ],
    "optionsRu": [
      "Да, как любой радар-детектор",
      "Да, даже если его настроить до начала движения",
      "Нет, уведомления о расположении исключены из этого запрета"
    ],
    "explanation": "Предупреждение о местоположении стационарных камер по базе данных разрешено. Такой навигатор не обнаруживает сигналы радаров и не создаёт помех работе оборудования.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a13",
    "article": "LSV, art. 13.6",
    "effective": "2022-03-21",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.31.0",
    "status": "published",
    "visualReview": {
      "reason": "Достаточно описания работы навигатора без обнаружения сигналов и создания помех."
    }
  },
  {
    "id": "general-sport-event-authorisation",
    "chapter": 1,
    "subtopic": "Разрешение на спортивное мероприятие",
    "es": "Un club quiere organizar una carrera ciclista cronometrada en carreteras públicas. Antes de celebrar la prueba, ¿qué trámite exige el reglamento?",
    "ru": "Клуб хочет организовать велосипедную гонку на время по дорогам общего пользования. Что необходимо сделать до проведения соревнования?",
    "options": [
      "Obtener la autorización previa correspondiente",
      "Avisar únicamente a los participantes",
      "Contratar un seguro sin solicitar ninguna autorización"
    ],
    "optionsRu": [
      "Получить соответствующее предварительное разрешение",
      "Уведомить только участников",
      "Оформить страховку, не запрашивая разрешения"
    ],
    "explanation": "Для организованных спортивных соревнований на дорогах, подпадающих под правила дорожного движения, необходимо предварительное разрешение согласно приложению II RGC. Оповещение участников или страхование не заменяет разрешение.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a55",
    "article": "RGC, art. 55.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.31.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется требование предварительного разрешения на соревнование."
    }
  },
  {
    "id": "alcohol-refusal-immobilisation",
    "chapter": 9,
    "subtopic": "Отказ от освидетельствования",
    "es": "El conductor de su propio turismo se niega a realizar una prueba de alcoholemia que un agente de tráfico le exige legalmente. ¿Puede el agente inmovilizar el coche por la negativa aunque no haya obtenido una medición?",
    "ru": "Водитель за рулём собственного автомобиля отказывается выполнить законное требование инспектора пройти проверку на алкоголь. Вправе ли инспектор запретить дальнейшее движение автомобиля из-за отказа, даже если результат измерения не получен?",
    "options": [
      "No, hace falta una medición positiva",
      "Solo si el coche presenta una avería grave",
      "Sí, la negativa es un supuesto de inmovilización"
    ],
    "optionsRu": [
      "Нет, нужен положительный результат измерения",
      "Только если у автомобиля имеется серьёзная неисправность",
      "Да, сам отказ даёт основание для такой меры"
    ],
    "explanation": "При отказе от обязательной проверки инспектор вправе временно запретить движение автомобиля. Положительная проба для этого не нужна. Для арендованной машины закон предусматривает другую меру — запрет нарушителю пользоваться ею.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a25",
    "article": "RGC, art. 25.2",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.31.0",
    "status": "published",
    "visualReview": {
      "reason": "Правовое последствие отказа не зависит от дорожной обстановки."
    }
  },
  {
    "id": "general-bike-motorway-prohibition",
    "chapter": 1,
    "subtopic": "Велосипед на autopista",
    "es": "Un ciclista de 30 años llega al acceso a una autopista interurbana. Tiene un arcén ancho y no hay una señal específica de prohibición para bicicletas. ¿Puede entrar por el arcén?",
    "ru": "Велосипедист 30 лет подъезжает к въезду на загородную автомагистраль autopista. Обочина широкая, отдельного запрещающего велосипедам знака нет. Разрешено ли ему ехать по обочине этой автомагистрали?",
    "options": [
      "Sí, si circula exclusivamente por el arcén",
      "Sí, porque tiene más de 14 años",
      "No, la excepción para bicicletas no se aplica a las autopistas"
    ],
    "optionsRu": [
      "Да, если будет ехать исключительно по обочине",
      "Да, поскольку он старше 14 лет",
      "Нет, исключение для велосипедов не распространяется на autopistas"
    ],
    "explanation": "Запрет для велосипедистов на автомагистрали (autopista) распространяется и на обочину. Исключение для велосипедистов старше 14 лет касается обочин скоростных дорог (autovías), если там нет специального запрета.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a38",
    "article": "RGC, art. 38.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.31.0",
    "status": "published",
    "visualReview": {
      "reason": "Важен тип дороги autopista, а не ширина обочины или распознавание знака."
    }
  },
  {
    "id": "alcohol-positive-replacement",
    "chapter": 9,
    "subtopic": "Отстранение и замена водителя",
    "es": "Tras superar la tasa de alcohol permitida, un conductor pide que conduzca su acompañante. Este está sobrio, tiene permiso válido para ese coche y reúne las demás condiciones para conducir. No hay orden judicial ni otro impedimento. ¿Puede el agente autorizar el relevo?",
    "ru": "Водитель превысил допустимый предел алкоголя и просит передать управление пассажиру. Пассажир трезв, имеет действующие права нужной категории и соответствует остальным требованиям. Судебных распоряжений и других препятствий нет. Вправе ли инспектор разрешить замену водителя?",
    "options": [
      "Sí, si el agente comprueba que puede hacerse cargo de la conducción",
      "No, el vehículo debe quedar inmovilizado necesariamente hasta el día siguiente",
      "No, solo el titular del vehículo puede retirarlo"
    ],
    "optionsRu": [
      "Да, если инспектор убедится, что пассажир вправе и в состоянии управлять автомобилем",
      "Нет, автомобиль обязательно должен оставаться обездвиженным до следующего дня",
      "Нет, забрать автомобиль может только его владелец"
    ],
    "explanation": "Водителю, превысившему допустимый предел, продолжать движение нельзя. По его просьбе автомобиль может вести другой водитель с подходящими правами, если инспектор убедится, что тот может безопасно управлять машиной.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a25",
    "article": "RGC, art. 25.1 y 25.3",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.31.0",
    "status": "published",
    "visualReview": {
      "reason": "Все условия допуска другого водителя перечислены в тексте."
    }
  },
  {
    "id": "alcohol-goods-exact-mass",
    "chapter": 9,
    "subtopic": "Граница массы грузового автомобиля",
    "es": "Un conductor adulto con ocho años de permiso conduce una furgoneta de mercancías de exactamente 3.500 kg de MMA, sin mercancías peligrosas ni servicios sujetos a una tasa especial. ¿Se le aplica la tasa reducida de alcoholemia solo por la MMA de la furgoneta?",
    "ru": "Совершеннолетний водитель со стажем восемь лет управляет грузовым фургоном с разрешённой максимальной массой ровно 3500 кг. Опасных грузов и иных оснований для специальной нормы нет. Действует ли пониженный предел алкоголя только из-за разрешённой максимальной массы фургона?",
    "options": [
      "Sí, desde 3.000 kg de MMA",
      "No, ese supuesto exige superar los 3.500 kg de MMA",
      "Sí, a partir de 3.500 kg de MMA, incluidos"
    ],
    "optionsRu": [
      "Да, начиная с 3000 кг разрешённой максимальной массы",
      "Нет, это основание требует массы свыше 3500 кг",
      "Да, начиная с 3500 кг включительно"
    ],
    "explanation": "Для перевозки обычных грузов пониженный предел по признаку массы применяется при MMA свыше 3500 кг. Ровно 3500 кг не превышает порог. При отсутствии других оснований действует общая норма.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a20",
    "article": "RGC, art. 20, párrafo segundo",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.31.0",
    "status": "published",
    "visualReview": {
      "reason": "Точное значение разрешённой максимальной массы задано числом."
    }
  },
  {
    "id": "alcohol-new-driver-breath-limit",
    "chapter": 9,
    "subtopic": "Алкоголь у начинающего водителя",
    "es": "Un conductor de 24 años conduce un turismo particular. Hace ocho meses obtuvo el permiso B, su primer permiso de conducción. ¿Qué tasa máxima de alcohol en aire espirado se le aplica?",
    "ru": "Водителю личного легкового автомобиля 24 года. Восемь месяцев назад он получил своё первое водительское удостоверение — категории B. Какой максимальный уровень алкоголя в выдыхаемом воздухе установлен для него?",
    "options": [
      "0,25 mg/l",
      "0,30 mg/l",
      "0,15 mg/l"
    ],
    "optionsRu": [
      "0,25 мг/л",
      "0,30 мг/л",
      "0,15 мг/л"
    ],
    "explanation": "В первые два года после получения первого водительского удостоверения для этого совершеннолетнего водителя предел составляет 0,15 мг/л в выдыхаемом воздухе или 0,3 г/л в крови.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a20",
    "article": "RGC, art. 20, párrafo tercero",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.31.0",
    "status": "published",
    "visualReview": {
      "reason": "Значимы возраст и дата получения первого удостоверения."
    }
  },
  {
    "id": "general-race-public-road",
    "chapter": 1,
    "subtopic": "Соревнования на открытой дороге",
    "es": "Dos conductores quieren competir para ver quién llega antes a una localidad por una carretera pública abierta al tráfico. Proponen no superar los límites de velocidad. ¿Está permitida esa competición?",
    "ru": "Два водителя хотят посоревноваться, кто быстрее доедет до населённого пункта по открытой для движения дороге общего пользования. Они обещают не превышать ограничения скорости. Разрешено ли такое соревнование?",
    "options": [
      "Sí, si no exceden la velocidad máxima",
      "Sí, si circulan por separado",
      "No, las competiciones de velocidad requieren un tramo excepcionalmente acotado por la autoridad competente"
    ],
    "optionsRu": [
      "Да, если не превышать максимальную скорость",
      "Да, если ехать раздельно",
      "Нет, для соревнований на скорость необходим участок, специально выделенный компетентным органом"
    ],
    "explanation": "На открытой для движения дороге соревнования на скорость запрещены даже при соблюдении ограничения скорости. Для исключения компетентный орган должен специально отвести и ограничить участок для соревнования.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a55",
    "article": "RGC, art. 55.2",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.31.0",
    "status": "published",
    "visualReview": {
      "reason": "Решает статус открытой дороги, схема маршрута не нужна."
    }
  },
  {
    "id": "alcohol-general-blood-limit",
    "chapter": 9,
    "subtopic": "Общая норма алкоголя в крови",
    "es": "Una conductora adulta tiene el permiso B desde hace diez años y conduce su turismo particular. ¿Qué tasa máxima reglamentaria de alcohol en sangre le corresponde con carácter general?",
    "ru": "Совершеннолетняя водительница получила права B десять лет назад и управляет личным легковым автомобилем. Какой общий максимальный уровень алкоголя в крови установлен для неё?",
    "options": [
      "0,3 g/l",
      "0,5 g/l",
      "0,25 g/l"
    ],
    "optionsRu": [
      "0,3 г/л",
      "0,5 г/л",
      "0,25 г/л"
    ],
    "explanation": "Для совершеннолетнего водителя в описанных условиях общий предел в крови составляет 0,5 г/л, а в выдыхаемом воздухе — 0,25 мг/л. Рекомендация DGT для безопасности — совсем не употреблять алкоголь перед поездкой.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a20",
    "article": "RGC, art. 20, párrafo primero",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.31.0",
    "status": "published",
    "visualReview": {
      "reason": "Нужно определить общий предел в крови по указанным условиям."
    }
  },
  {
    "id": "drug-contrast-positive-payment",
    "chapter": 9,
    "subtopic": "Оплата контрольной пробы на наркотики",
    "es": "Un conductor solicita una prueba de contraste después de un control de drogas. El resultado de ese contraste es positivo. ¿A quién corresponde abonar la prueba de contraste?",
    "ru": "После проверки на наркотики водитель просит провести контрольное исследование. Его результат положительный. Кто оплачивает это контрольное исследование?",
    "options": [
      "Al titular de la carretera",
      "Al interesado que solicitó el contraste",
      "Siempre a la Administración"
    ],
    "optionsRu": [
      "Владелец дороги",
      "Лицо, запросившее контрольное исследование",
      "Всегда государственный орган"
    ],
    "explanation": "Если запрошенное водителем контрольное исследование на наркотики подтверждает положительный результат, его оплачивает сам водитель. Это правило касается именно дополнительного исследования.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a14",
    "article": "LSV, art. 14.5",
    "effective": "2016-01-31",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.31.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется плательщик при положительном результате контрольной пробы."
    }
  },
  {
    "id": "alcohol-taxi-service-limit",
    "chapter": 9,
    "subtopic": "Алкоголь при работе в такси",
    "es": "Un taxista de 45 años, con veinte años de permiso, está prestando un servicio de taxi. ¿Qué tasa máxima reglamentaria de alcohol en aire espirado debe respetar?",
    "ru": "Таксист 45 лет с двадцатилетним водительским стажем выполняет заказ на такси. Какой максимальный уровень алкоголя в выдыхаемом воздухе он обязан соблюдать?",
    "options": [
      "0,15 mg/l",
      "0,25 mg/l",
      "0,50 mg/l"
    ],
    "optionsRu": [
      "0,15 мг/л",
      "0,25 мг/л",
      "0,50 мг/л"
    ],
    "explanation": "Такси относится к транспорту, оказывающему публичные услуги по перевозке пассажиров. При выполнении заказа предел в выдыхаемом воздухе составляет 0,15 мг/л независимо от большого стажа водителя.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a20",
    "article": "RGC, art. 20, párrafo segundo",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.31.0",
    "status": "published",
    "visualReview": {
      "reason": "Для выбора предела достаточно указания на работу в такси."
    }
  },
  {
    "id": "general-bike-autovia-alternative",
    "chapter": 1,
    "subtopic": "Альтернативный маршрут велосипедиста",
    "es": "Por razones de seguridad vial se señaliza una prohibición de circular con bicicletas por una autovía. ¿Qué debe indicar el panel complementario?",
    "ru": "На скоростной дороге (autovía) по обоснованным соображениям безопасности запрещают движение велосипедов. Что должна указывать дополнительная табличка под знаком запрета?",
    "options": [
      "La anchura del arcén de la autovía",
      "El itinerario alternativo",
      "La velocidad máxima de las bicicletas en una autopista"
    ],
    "optionsRu": [
      "Ширина обочины autovía",
      "Альтернативный маршрут",
      "Максимальная скорость велосипедов на autopista"
    ],
    "explanation": "Велосипедистам старше 14 лет в общем случае разрешено ехать по обочине autovía. Если по обоснованным соображениям безопасности движение велосипедов запрещают знаком, его дополняют табличкой с альтернативным маршрутом.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a38",
    "article": "RGC, art. 38.1, párrafo segundo",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.31.0",
    "status": "published",
    "visualReview": {
      "reason": "Спрашивается содержание таблички, её изображение раскрыло бы ответ."
    }
  },
  {
    "id": "driver-untested-tinted-glass",
    "chapter": 9,
    "subtopic": "Неомологированные стёкла",
    "es": "Un taller propone instalar en su turismo cristales tintados que no están homologados. Afirma que el conductor seguirá viendo bien. ¿Es reglamentaria esa instalación?",
    "ru": "Мастерская предлагает установить в легковой автомобиль тонированные стёкла, не имеющие официального одобрения (омологации). Мастер утверждает, что водитель будет хорошо видеть дорогу. Соответствует ли такая установка правилам?",
    "options": [
      "No, los cristales tintados deben estar homologados",
      "Sí, si la visibilidad parece suficiente",
      "Sí, si el vehículo lleva dos retrovisores exteriores"
    ],
    "optionsRu": [
      "Нет, тонированные стёкла должны быть омологированы",
      "Да, если видимость кажется достаточной",
      "Да, если у машины два наружных зеркала"
    ],
    "explanation": "Устанавливать тонированные или окрашенные стёкла без официального одобрения запрещено. Хорошая видимость и наличие двух наружных зеркал этого требования не отменяют.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a19",
    "article": "RGC, art. 19.2",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.31.0",
    "status": "published",
    "visualReview": {
      "reason": "По внешнему виду стекла нельзя определить наличие официального одобрения."
    }
  },
  {
    "id": "def-trolleybus-category",
    "chapter": 0,
    "subtopic": "Троллейбус",
    "es": "Un vehículo de transporte colectivo con 40 plazas recibe electricidad de cables aéreos y circula sobre neumáticos, sin raíles. ¿En qué categoría se incluye?",
    "ru": "Пассажирское транспортное средство на 40 мест получает питание от контактной сети и движется на колёсах с шинами без рельсов. К какой категории оно относится?",
    "options": [
      "Autobús",
      "Vehículo especial agrícola",
      "Tranvía"
    ],
    "optionsRu": [
      "Автобус",
      "Специальное сельскохозяйственное ТС",
      "Трамвай"
    ],
    "explanation": "Закон относит троллейбус к автобусам. Он получает питание от контактной сети, но, в отличие от трамвая, движется без рельсов.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, anexo I, 16",
    "effective": "2016-01-31",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Способ питания, наличие колёс и отсутствие рельсов описаны словами."
    }
  },
  {
    "id": "def-articulated-bus-connection",
    "chapter": 0,
    "subtopic": "Сочленённый автобус",
    "es": "Un autobús tiene dos secciones rígidas unidas por una articulación y los viajeros pueden pasar de una a otra por dentro. ¿Cómo se clasifica?",
    "ru": "Автобус состоит из двух жёстких секций, соединённых шарниром. Пассажиры могут переходить из одной секции в другую внутри салона. Как он называется?",
    "options": [
      "Tren de carretera",
      "Autobús articulado",
      "Autobús con remolque independiente"
    ],
    "optionsRu": [
      "Автопоезд",
      "Сочленённый автобус",
      "Автобус с отдельным прицепом"
    ],
    "explanation": "Сочленённый автобус имеет сообщающиеся пассажирские отсеки. Его секции соединяют и разъединяют только в мастерской.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, anexo I, 17",
    "effective": "2016-01-31",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.32.0",
    "status": "published",
    "illustration": {
      "src": "figures/def-linked-bus.svg",
      "alt": "Две секции автобуса соединены гибким переходом между салонами.",
      "solution": false
    },
    "artworkRevision": "0.32.0",
    "visualReview": {
      "src": "figures/def-linked-bus.svg",
      "alt": "Две секции автобуса соединены гибким переходом между салонами."
    }
  },
  {
    "id": "def-truck-independent-cab",
    "chapter": 0,
    "subtopic": "Грузовой автомобиль",
    "es": "Un automóvil de cuatro ruedas, con tres plazas, está construido para llevar mercancías. La cabina es independiente de la carrocería de carga. ¿Qué denominación le corresponde?",
    "ru": "Четырёхколёсный автомобиль с тремя местами предназначен для перевозки грузов. Кабина отделена от грузового кузова. Как классифицируется такой автомобиль?",
    "options": [
      "Turismo",
      "Camión",
      "Autocar"
    ],
    "optionsRu": [
      "Легковой автомобиль",
      "Грузовой автомобиль",
      "Автобус"
    ],
    "explanation": "Для определения camión важны назначение для перевозки грузов, отдельная кабина, не менее четырёх колёс и не более девяти мест вместе с водителем.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, anexo I, 18",
    "effective": "2016-01-31",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Назначение автомобиля, число колёс и мест, устройство кабины указаны в условии."
    }
  },
  {
    "id": "def-tractor-unit-purpose",
    "chapter": 0,
    "subtopic": "Седельный тягач",
    "es": "En una empresa de transporte hay un automóvil diseñado principalmente para arrastrar semirremolques. Hoy circula sin ninguno. ¿Cómo se denomina el automóvil?",
    "ru": "В транспортной компании есть автомобиль, созданный прежде всего для буксировки полуприцепов. Сегодня он едет без полуприцепа. Как называется сам автомобиль?",
    "options": [
      "Tren de carretera",
      "Tractocamión",
      "Semirremolque"
    ],
    "optionsRu": [
      "Автопоезд",
      "Седельный тягач",
      "Полуприцеп"
    ],
    "explanation": "Седельный тягач предназначен прежде всего для буксировки полуприцепов. Даже при поездке без полуприцепа он остаётся тягачом.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, anexo I, 23",
    "effective": "2016-01-31",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется конструктивное назначение тягача, а не распознавание внешнего вида."
    }
  },
  {
    "id": "def-articulated-combination",
    "chapter": 0,
    "subtopic": "Сочленённое транспортное средство",
    "es": "Un tractocamión lleva acoplado un semirremolque. ¿Qué nombre recibe el conjunto completo?",
    "ru": "К седельному тягачу присоединён полуприцеп. Как называется весь состав?",
    "options": [
      "Vehículo articulado",
      "Tren de carretera",
      "Vehículo mixto adaptable"
    ],
    "optionsRu": [
      "Сочленённое транспортное средство",
      "Автопоезд с прицепом",
      "Комбинированный автомобиль с изменяемым салоном"
    ],
    "explanation": "Тягач с полуприцепом образует сочленённое транспортное средство. Если бы вместо полуприцепа использовался обычный прицеп, состав относился бы к автопоездам с прицепом.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, anexo I, 24 a) y b)",
    "effective": "2016-01-31",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.32.0",
    "status": "published",
    "illustration": {
      "src": "figures/def-semi-unit.svg",
      "alt": "Полуприцеп передней частью опирается на тягач. Виден узел сцепки за кабиной.",
      "solution": false
    },
    "artworkRevision": "0.32.0",
    "visualReview": {
      "src": "figures/def-semi-unit.svg",
      "alt": "Полуприцеп передней частью опирается на тягач. Виден узел сцепки за кабиной."
    }
  },
  {
    "id": "def-agricultural-trailer-exclusion",
    "chapter": 0,
    "subtopic": "Сельскохозяйственный прицеп",
    "es": "Un remolque de transporte construido y destinado específicamente a ser arrastrado por un tractor agrícola tiene una MMA de 500 kg. ¿Se incluye en la definición general de remolque ligero del anexo I de la Ley de Tráfico?",
    "ru": "Грузовой прицеп, изготовленный специально для буксировки сельскохозяйственным трактором, имеет разрешённую максимальную массу 500 кг. Относится ли он к общему определению лёгкого прицепа из приложения I к Закону о дорожном движении?",
    "options": [
      "No, los agrícolas quedan excluidos de esa clasificación",
      "Sí, siempre que pese menos de 750 kg en vacío",
      "Sí, por tener una MMA inferior a 750 kg"
    ],
    "optionsRu": [
      "Нет, сельскохозяйственные прицепы исключены из этой классификации",
      "Да, если масса без груза меньше 750 кг",
      "Да, поскольку разрешённая максимальная масса меньше 750 кг"
    ],
    "explanation": "Предел 750 кг для понятия remolque ligero не распространяется на сельскохозяйственные прицепы. Для них предусмотрена отдельная категория.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, anexo I, 21 y 34",
    "effective": "2016-01-31",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Тип прицепа и его разрешённая максимальная масса заданы текстом."
    }
  },
  {
    "id": "def-axle-load-measurement",
    "chapter": 0,
    "subtopic": "Масса на ось",
    "es": "Una báscula mide la carga que las dos ruedas de un mismo eje transmiten al pavimento. ¿Qué magnitud obtiene?",
    "ru": "Весы измеряют нагрузку, передаваемую покрытию двумя колёсами одной оси. Как называется эта величина?",
    "options": [
      "Masa máxima autorizada del conjunto",
      "Tara del vehículo",
      "Masa por eje"
    ],
    "optionsRu": [
      "Разрешённая максимальная масса состава",
      "Собственная масса автомобиля без груза (тара)",
      "Масса на ось"
    ],
    "explanation": "Масса на ось характеризует нагрузку на поверхность от всех колёс данной оси. Это не общая масса автомобиля и не установленный документами предел.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, anexo I, 38",
    "effective": "2016-01-31",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Указано, что измеряется нагрузка от колёс одной оси, без необходимости определять ось по рисунку."
    }
  },
  {
    "id": "def-pedestrian-refuge",
    "chapter": 0,
    "subtopic": "Островок безопасности",
    "es": "En mitad de una calzada existe una zona protegida del tráfico rodado donde los peatones pueden esperar al cruzar. ¿Qué término la identifica?",
    "ru": "Посреди проезжей части имеется защищённое от движения автомобилей место, где пешеходы могут подождать при переходе. Как оно называется?",
    "options": [
      "Arcén",
      "Carril de deceleración",
      "Refugio"
    ],
    "optionsRu": [
      "Обочина",
      "Полоса торможения",
      "Островок безопасности"
    ],
    "explanation": "Refugio — защищённая пешеходная зона внутри проезжей части. Она позволяет переходить дорогу поэтапно.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, anexo I, 60",
    "effective": "2016-01-31",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.32.0",
    "status": "published",
    "illustration": {
      "src": "figures/def-pedestrian-island.svg",
      "alt": "Пешеход стоит на защищённом участке между двумя частями перехода.",
      "solution": false
    },
    "artworkRevision": "0.32.0",
    "visualReview": {
      "src": "figures/def-pedestrian-island.svg",
      "alt": "Пешеход стоит на защищённом участке между двумя частями перехода."
    }
  },
  {
    "id": "def-sidewalk-flat",
    "chapter": 0,
    "subtopic": "Тротуар",
    "es": "En una calle, una franja longitudinal destinada al tránsito peatonal está al mismo nivel que la calzada. ¿Puede ser una acera?",
    "ru": "Продольная зона улицы для движения пешеходов расположена на одном уровне с проезжей частью. Может ли она считаться тротуаром?",
    "options": [
      "No, todas las franjas a ese nivel son arcenes",
      "No, una acera siempre debe estar elevada",
      "Sí, no tiene que estar elevada"
    ],
    "optionsRu": [
      "Нет, все зоны на этом уровне являются обочинами",
      "Нет, тротуар всегда должен быть приподнят",
      "Да, тротуар не обязательно приподнят"
    ],
    "explanation": "Определяющим признаком тротуара служит назначение для пешеходов, а не наличие перепада высоты.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, anexo I, 58",
    "effective": "2016-01-31",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Вопрос проверяет назначение тротуара независимо от его высоты."
    }
  },
  {
    "id": "def-junction-grade-level",
    "chapter": 0,
    "subtopic": "Перекрёсток",
    "es": "Dos carreteras se cruzan a distinta altura mediante un puente y no existe conexión entre ellas en ese punto. ¿Es una intersección en el sentido del anexo I de la Ley de Tráfico?",
    "ru": "Одна дорога проходит по мосту над другой. Съездов между ними нет. Считается ли такое пересечение перекрёстком по приложению I к Закону о дорожном движении?",
    "options": [
      "No, los cruces de trayectorias no se producen a nivel",
      "Sí, siempre que haya dos sentidos de circulación",
      "Sí, porque las carreteras se cruzan en el plano"
    ],
    "optionsRu": [
      "Нет, траектории не пересекаются на одном уровне",
      "Да, если движение двустороннее",
      "Да, поскольку дороги пересекаются на плане"
    ],
    "explanation": "В юридическом определении intersección все возможные пересечения траекторий происходят на одном уровне. Простое пересечение дорог через мост этому не соответствует.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, anexo I, 62",
    "effective": "2016-01-31",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.32.0",
    "status": "published",
    "illustration": {
      "src": "figures/def-bridge-levels.svg",
      "alt": "Одна дорога проходит по мосту над другой. Съездов между дорогами нет.",
      "solution": false
    },
    "artworkRevision": "0.32.0",
    "visualReview": {
      "src": "figures/def-bridge-levels.svg",
      "alt": "Одна дорога проходит по мосту над другой. Съездов между дорогами нет."
    }
  },
  {
    "id": "def-split-roundabout",
    "chapter": 0,
    "subtopic": "Разрезная круговая развязка",
    "es": "Una plaza tiene una isleta central atravesada por una calzada que comunica directamente dos vías opuestas, sin rodear la isleta. ¿Es una glorieta propiamente dicha según la Ley de Tráfico?",
    "ru": "На площади центральный остров пересечён проезжей частью, напрямую соединяющей две противоположные дороги без объезда острова. Считается ли это полноценной круговой развязкой по Закону о дорожном движении?",
    "options": [
      "No, se trata de una glorieta partida",
      "Sí, por la existencia de una isleta central",
      "Sí, si la vía que atraviesa la isleta es de doble sentido"
    ],
    "optionsRu": [
      "Нет, это разрезная круговая развязка",
      "Да, поскольку имеется центральный остров",
      "Да, если дорога через остров имеет двустороннее движение"
    ],
    "explanation": "У такой развязки противоположные участки соединены напрямую через центральный остров. Закон исключает её из определения обычной круговой развязки.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, anexo I, 63",
    "effective": "2016-01-31",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.32.0",
    "status": "published",
    "illustration": {
      "src": "figures/def-divided-ring.svg",
      "alt": "Кольцо и прямая проезжая часть между противоположными въездами проходят через одну площадь.",
      "solution": false
    },
    "artworkRevision": "0.32.0",
    "visualReview": {
      "src": "figures/def-divided-ring.svg",
      "alt": "Кольцо и прямая проезжая часть между противоположными въездами проходят через одну площадь."
    }
  },
  {
    "id": "def-rail-crossing-level",
    "chapter": 0,
    "subtopic": "Железнодорожный переезд",
    "es": "Una carretera cruza a la misma altura una línea ferroviaria con plataforma independiente. No hay barreras instaladas. ¿Qué tipo de cruce es?",
    "ru": "Дорога пересекает на одном уровне железнодорожную линию с отдельным полотном. Шлагбаумов нет. Как называется такое пересечение?",
    "options": [
      "Intersección de dos carreteras",
      "Paso a nivel",
      "Paso inferior"
    ],
    "optionsRu": [
      "Перекрёсток двух автомобильных дорог",
      "Железнодорожный переезд",
      "Подземный проезд"
    ],
    "explanation": "Железнодорожный переезд определяется пересечением дороги и железнодорожного полотна на одном уровне. Наличие шлагбаума не является обязательным признаком.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, anexo I, 64",
    "effective": "2016-01-31",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.32.0",
    "status": "published",
    "illustration": {
      "src": "figures/rail-unguarded.svg",
      "alt": "Пересечение дороги и железнодорожного пути без шлагбаума.",
      "solution": false
    },
    "artworkRevision": "0.32.0",
    "visualReview": {
      "src": "figures/rail-unguarded.svg",
      "alt": "Пересечение дороги и железнодорожного пути без шлагбаума."
    }
  },
  {
    "id": "def-motorway-property-access",
    "chapter": 0,
    "subtopic": "Autopista и autovía",
    "es": "Al comparar una autopista con una autovía, ¿qué diferencia establece la definición legal respecto al acceso desde las propiedades colindantes?",
    "ru": "Как по закону различается доступ с прилегающих участков на автомагистраль (autopista) и скоростную дорогу (autovía)?",
    "options": [
      "En la autovía no hay acceso y en la autopista es libre",
      "En ambas se permite libremente el acceso directo",
      "En la autopista no hay acceso directo y en la autovía el acceso está limitado"
    ],
    "optionsRu": [
      "На autovía доступа нет, на autopista он свободный",
      "На обеих дорогах прямой доступ свободный",
      "На autopista прямого доступа нет, на autovía доступ ограничен"
    ],
    "explanation": "Оба типа дороги имеют раздельные проезжие части и не имеют пересечений в одном уровне. Прямой доступ с прилегающих участков для autopista исключён, для autovía ограничен.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, anexo I, 66 a) y 67 a)",
    "effective": "2016-01-31",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Сравниваются нормативные признаки доступа, а не внешний вид дорог."
    }
  },
  {
    "id": "def-motor-vehicle-road-single",
    "chapter": 0,
    "subtopic": "Дорога для автомобилей",
    "es": "Una carretera de una sola calzada está reservada exclusivamente a automóviles, tiene totalmente limitado el acceso desde las fincas colindantes y está delimitada por las señales S-3 y S-4. ¿Qué tipo de vía es?",
    "ru": "Дорога с одной проезжей частью предназначена исключительно для автомобилей, прямой доступ с прилегающих участков полностью ограничен, а её начало и конец обозначены знаками S-3 и S-4. Какой это тип дороги?",
    "options": [
      "Autopista",
      "Autovía",
      "Vía para automóviles"
    ],
    "optionsRu": [
      "Автомагистраль (autopista)",
      "Скоростная дорога (autovía)",
      "Дорога для автомобилей"
    ],
    "explanation": "Vía para automóviles имеет одну проезжую часть и обозначается специальными знаками S-3 и S-4. Autopista и autovía предусматривают раздельные проезжие части для противоположных направлений.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, anexo I, 68",
    "effective": "2016-01-31",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.32.0",
    "status": "published",
    "illustration": {
      "src": "figures/def-road-sign-pair.svg",
      "alt": "Знаки S-3 и S-4 с белым силуэтом автомобиля на синем фоне.",
      "solution": false
    },
    "artworkRevision": "0.32.0",
    "visualReview": {
      "src": "figures/def-road-sign-pair.svg",
      "alt": "Знаки S-3 и S-4 с белым силуэтом автомобиля на синем фоне."
    }
  },
  {
    "id": "def-interurban-outside-town",
    "chapter": 0,
    "subtopic": "Загородная дорога",
    "es": "Después de la señal de salida de poblado continúa por una vía pública situada íntegramente fuera de él. ¿Qué categoría territorial tiene?",
    "ru": "После знака конца населённого пункта вы продолжаете движение по дороге общего пользования за его пределами. Как классифицируется эта дорога по месту расположения?",
    "options": [
      "Vía interurbana",
      "Vía urbana",
      "Travesía"
    ],
    "optionsRu": [
      "Загородная дорога",
      "Городская дорога",
      "Транзитный участок дороги в населённом пункте"
    ],
    "explanation": "Vía interurbana — общедоступная дорога вне населённого пункта. Количество полос и покрытие сами по себе не определяют эту категорию.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, anexo I, 72",
    "effective": "2016-01-31",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "В условии прямо указано расположение за границей населённого пункта."
    }
  },
  {
    "id": "def-urban-travesia-exclusion",
    "chapter": 0,
    "subtopic": "Городская дорога и travesía",
    "es": "Un tramo de carretera está legalmente clasificado como travesía y atraviesa un poblado. ¿Se incluye en la definición de vía urbana del anexo I de la Ley de Tráfico?",
    "ru": "Участок дороги в населённом пункте имеет статус travesía. Относится ли он к городским дорогам (vías urbanas) по приложению I к Закону о дорожном движении?",
    "options": [
      "No, las travesías están excluidas de esa definición",
      "Solo si dispone de dos carriles",
      "Sí, toda vía dentro de poblado es vía urbana"
    ],
    "optionsRu": [
      "Нет, travesías исключены из этого определения",
      "Только при наличии двух полос",
      "Да, любая дорога в населённом пункте является vía urbana"
    ],
    "explanation": "Закон выделяет travesía отдельно. Хотя такой участок находится в населённом пункте, определение vía urbana прямо исключает travesías.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, anexo I, 73",
    "effective": "2016-01-31",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Юридическая классификация участка дана в условии."
    }
  },
  {
    "id": "def-protected-cycle-lane",
    "chapter": 0,
    "subtopic": "Защищённая велополоса",
    "es": "Una vía ciclista discurre junto a la calzada y unos separadores físicos la aíslan tanto del tráfico de automóviles como de la acera. ¿Qué denominación corresponde?",
    "ru": "Велосипедный маршрут проходит вдоль проезжей части и физическими разделителями отделена и от автомобилей, и от тротуара. Как она называется?",
    "options": [
      "Senda ciclable",
      "Carril-bici protegido",
      "Acera-bici"
    ],
    "optionsRu": [
      "Пешеходно-велосипедная дорожка",
      "Защищённая велополоса",
      "Велодорожка на тротуаре"
    ],
    "explanation": "Carril-bici protegido отличается физическим отделением от остальной проезжей части и тротуара. Одна лишь нанесённая линия не является таким разделителем.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, anexo I, 76",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.32.0",
    "status": "published",
    "illustration": {
      "src": "figures/def-cycle-dividers.svg",
      "alt": "Между дорогой и тротуаром проходит велополоса с двумя рядами физических разделителей.",
      "solution": false
    },
    "artworkRevision": "0.32.0",
    "visualReview": {
      "src": "figures/def-cycle-dividers.svg",
      "alt": "Между дорогой и тротуаром проходит велополоса с двумя рядами физических разделителей."
    }
  },
  {
    "id": "def-shared-cycle-path",
    "chapter": 0,
    "subtopic": "Пешеходно-велосипедная дорожка",
    "es": "Un itinerario atraviesa un parque, está separado del tráfico motorizado y se destina conjuntamente a peatones y ciclos. ¿Qué denominación legal le corresponde?",
    "ru": "Маршрут проходит через парк, отделён от моторного транспорта и предназначен одновременно для пешеходов и велосипедов. Как он называется?",
    "options": [
      "Carril VAO",
      "Carril-bici protegido",
      "Senda ciclable"
    ],
    "optionsRu": [
      "Полоса для транспортных средств с высокой заполняемостью (VAO)",
      "Защищённая велополоса",
      "Пешеходно-велосипедная дорожка"
    ],
    "explanation": "Senda ciclable предназначена совместно для пешеходов и велосипедов и проходит вне потока моторного транспорта по открытым пространствам, паркам и подобным территориям.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, anexo I, 79",
    "effective": "2016-01-31",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Назначение для двух групп участников, место и отделение от моторного транспорта указаны текстом."
    }
  },
  {
    "id": "def-single-platform-pedestrian-priority",
    "chapter": 0,
    "subtopic": "Единая платформа",
    "es": "Circula por una zona legalmente acondicionada como plataforma única de calzada y acera. Un peatón cruza por un punto sin paso marcado ni semáforo. No hay un agente que regule el paso. ¿Quién tiene prioridad?",
    "ru": "Вы едете по зоне с единой платформой проезжей части и тротуара. Пешеход пересекает проезжую часть вне обозначенного перехода. Светофора и регулировщика нет. У кого преимущество?",
    "options": [
      "El automóvil, por no haber paso marcado",
      "Quien circule a mayor velocidad",
      "El peatón"
    ],
    "optionsRu": [
      "У автомобиля, поскольку нет разметки перехода",
      "У того, кто движется быстрее",
      "У пешехода"
    ],
    "explanation": "В зоне с единой платформой пешеход обладает преимуществом в любой точке проезжей части, а не только на обозначенном переходе.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, anexo I, 83",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.32.0",
    "status": "published",
    "illustration": {
      "src": "figures/def-level-crossing-person.svg",
      "alt": "Пешеход начал пересекать улицу с тротуаром и проезжей частью на одном уровне. Разметки перехода нет.",
      "solution": false
    },
    "artworkRevision": "0.32.0",
    "visualReview": {
      "src": "figures/def-level-crossing-person.svg",
      "alt": "Пешеход начал пересекать улицу с тротуаром и проезжей частью на одном уровне. Разметки перехода нет."
    }
  },
  {
    "id": "def-residential-priority-zone",
    "chapter": 0,
    "subtopic": "Зона приоритета жителей",
    "es": "El municipio delimita un barrio para limitar el acceso de vehículos de no residentes y favorecer el uso sostenible del espacio. ¿Qué concepto recoge esta finalidad?",
    "ru": "Муниципалитет устанавливает границы квартала и ограничивает въезд автомобилей тех, кто там не живёт, чтобы обеспечить устойчивое использование территории. Как называется такая зона?",
    "options": [
      "Carril reversible",
      "Zona o área de prioridad residencial",
      "Zona de carga y descarga"
    ],
    "optionsRu": [
      "Реверсивная полоса",
      "Зона приоритета жителей",
      "Зона погрузки и разгрузки"
    ],
    "explanation": "Муниципалитет определяет границы зоны приоритета жителей и регулирует её использование. В частности, он может ограничить въезд и движение автомобилей тех, кто не живёт в этой зоне.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#ani",
    "article": "LSV, anexo I, 84",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Цель муниципального ограничения сформулирована в условии."
    }
  },
  {
    "id": "road-vao-occupancy-local",
    "chapter": 1,
    "subtopic": "Полоса VAO: число людей",
    "es": "Quiere utilizar un carril para vehículos de alta ocupación (VAO) en otra provincia. Su turismo no está acogido a ninguna excepción. ¿Cómo sabe qué ocupación mínima se exige?",
    "ru": "Вы хотите воспользоваться полосой для транспорта с высокой заполняемостью (VAO) в другой провинции. На ваш легковой автомобиль исключения не распространяются. Как узнать, сколько человек должно быть в машине?",
    "options": [
      "Consultando las condiciones establecidas para ese tramo",
      "Aplicando siempre un mínimo de tres ocupantes",
      "Contando únicamente las plazas del vehículo"
    ],
    "optionsRu": [
      "Из условий, установленных для данного участка",
      "Всегда исходя из минимума в три человека",
      "Посчитав только число мест автомобиля"
    ],
    "explanation": "Число людей для полосы VAO определяется условиями её использования на конкретном участке. Единого обязательного числа для всех полос нет.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a35",
    "article": "RGC, art. 35.2, primer párrafo y d)",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Число людей устанавливается для участка, конкретного числа на знаке в задаче нет."
    }
  },
  {
    "id": "road-vao-trailer-excluded",
    "chapter": 1,
    "subtopic": "Полоса VAO и прицеп",
    "es": "En un carril VAO se exige un mínimo de dos ocupantes. Su turismo lleva tres personas y un remolque ligero. No hay autorizaciones excepcionales. ¿Puede usarlo?",
    "ru": "Для полосы VAO требуется минимум два человека. В вашем легковом автомобиле три человека и присоединён лёгкий прицеп. Исключительных разрешений нет. Можно ли использовать полосу?",
    "options": [
      "No, los turismos con remolque están excluidos",
      "Sí, siempre que el remolque no supere 750 kg de MMA",
      "Sí, porque supera el número mínimo de ocupantes"
    ],
    "optionsRu": [
      "Нет, автомобили с прицепом исключены",
      "Да, если разрешённая максимальная масса прицепа не превышает 750 кг",
      "Да, поскольку людей больше требуемого минимума"
    ],
    "explanation": "Обычное разрешение на VAO не распространяется на легковые автомобили с прицепом. Количество людей и малая масса прицепа не отменяют запрет.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a35",
    "article": "RGC, art. 35.2 a), párr. 1",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Решающим является наличие прицепа независимо от его размера и числа пассажиров."
    }
  },
  {
    "id": "road-vao-v15-driver-alone",
    "chapter": 1,
    "subtopic": "Полоса VAO: V-15",
    "es": "Una persona con movilidad reducida conduce sola un turismo que lleva reglamentariamente la señal V-15. Ese tramo VAO admite turismos y exige normalmente dos ocupantes. ¿Puede usarlo en estas condiciones?",
    "ru": "Водитель с ограниченной подвижностью едет один в легковом автомобиле с правомерно установленным знаком V-15. На этом участке VAO легковые автомобили допускаются обычно при наличии не менее двух человек. Может ли водитель воспользоваться полосой?",
    "options": [
      "No, necesita siempre un segundo ocupante",
      "Sí, por la excepción prevista para este vehículo",
      "Solo si circula detrás de un autobús"
    ],
    "optionsRu": [
      "Нет, всегда нужен второй человек",
      "Да, для этого автомобиля предусмотрено исключение",
      "Только при движении за автобусом"
    ],
    "explanation": "Для допустимого по категории автомобиля с предусмотренным знаком V-15 разрешено использовать VAO и при одном водителе. Это специальное исключение из общего условия о числе людей.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a35",
    "article": "RGC, art. 35.2 a), párr. 2",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.32.0",
    "status": "published",
    "illustration": {
      "src": "figures/road-vao-v15.svg",
      "alt": "Синий опознавательный знак V-15 с белой пиктограммой человека в инвалидной коляске.",
      "solution": false
    },
    "artworkRevision": "0.32.0",
    "visualReview": {
      "src": "figures/road-vao-v15.svg",
      "alt": "Синий опознавательный знак V-15 с белой пиктограммой человека в инвалидной коляске."
    }
  },
  {
    "id": "road-vao-articulated-bus",
    "chapter": 1,
    "subtopic": "Полоса VAO: сочленённые автобусы",
    "es": "Las condiciones publicadas de un tramo VAO autorizan expresamente el uso simultáneo por autobuses articulados. Uno de ellos circula vacío de pasajeros. ¿Le impide entrar ese hecho?",
    "ru": "По опубликованным условиям на этом участке полосой VAO одновременно с другими допущенными машинами могут пользоваться сочленённые автобусы. В автобусе только водитель. Мешает ли отсутствие пассажиров въехать на полосу?",
    "options": [
      "Sí, solo puede entrar si transporta escolares",
      "No, en ese supuesto no depende del número de ocupantes",
      "Sí, debe llevar al menos dos pasajeros"
    ],
    "optionsRu": [
      "Да, можно въехать только при перевозке школьников",
      "Нет, в этом случае число людей не имеет значения",
      "Да, необходимо хотя бы два пассажира"
    ],
    "explanation": "При соответствующем допуске для данного участка сочленённые автобусы могут использовать VAO независимо от числа пассажиров.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a35",
    "article": "RGC, art. 35.2 a), párr. 2",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Для пустого автобуса важен опубликованный допуск, а не его положение на дороге."
    }
  },
  {
    "id": "road-vao-maintenance-team",
    "chapter": 1,
    "subtopic": "Полоса VAO: дорожная служба",
    "es": "Un vehículo del equipo de mantenimiento de la infraestructura de la vía se dirige a realizar ese trabajo. ¿Puede utilizar el carril VAO aunque solo viaje el conductor?",
    "ru": "Автомобиль бригады обслуживания дорожной инфраструктуры едет к месту работ. В нём только водитель. Может ли он пользоваться полосой VAO?",
    "options": [
      "No, únicamente pueden usarlo los servicios sanitarios",
      "Sí, por pertenecer al equipo de mantenimiento de la vía",
      "Solo si transporta a un segundo trabajador"
    ],
    "optionsRu": [
      "Нет, полосу может использовать только медицинская служба",
      "Да, это автомобиль бригады обслуживания дороги",
      "Только если в машине есть второй работник"
    ],
    "explanation": "Помимо экстренных служб, регламент допускает на выделенные полосы VAO бригады обслуживания дорожных сооружений и инфраструктуры.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a35",
    "article": "RGC, art. 35.2.c",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Право пользования полосой зависит от назначения бригады."
    }
  },
  {
    "id": "road-vao-temporary-schedule",
    "chapter": 1,
    "subtopic": "Время действия VAO",
    "es": "La autoridad de tráfico quiere reservar un carril para VAO solo de lunes a viernes de 7 a 9. ¿Permite el reglamento ese régimen?",
    "ru": "Орган регулирования движения планирует выделять полосу для VAO только по будням с 7 до 9 утра. Допускают ли правила такой режим?",
    "options": [
      "Solo cuando la vía esté cerrada al tráfico",
      "No, una reserva VAO debe durar todo el día",
      "Sí, la reserva puede ser temporal o permanente"
    ],
    "optionsRu": [
      "Только при закрытии дороги для движения",
      "Нет, VAO должна действовать круглосуточно",
      "Да, резервирование может быть временным или постоянным"
    ],
    "explanation": "Власти могут вводить постоянное или временное резервирование VAO, в том числе по расписанию либо в зависимости от дорожной обстановки.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a35",
    "article": "RGC, art. 35.2.b",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется допустимость расписания, часы приведены в условии."
    }
  },
  {
    "id": "road-shoulder-emergency-slow",
    "chapter": 1,
    "subtopic": "Обочина при аварийном замедлении",
    "es": "Por una avería que provoca una situación de emergencia, un turismo de 1.700 kg de MMA circula a una velocidad anormalmente reducida y perturba gravemente el tráfico. El arcén derecho es transitable y suficiente. Mientras pueda avanzar con seguridad, ¿por dónde debe circular?",
    "ru": "Из-за аварийной неисправности легковой автомобиль с разрешённой максимальной массой 1700 кг движется необычно медленно и серьёзно мешает потоку. Правая обочина пригодна и достаточно широка. Пока возможно безопасно продолжать движение, где следует ехать?",
    "options": [
      "Por el arcén derecho",
      "Por el arcén izquierdo",
      "Por el centro de su carril ordinario"
    ],
    "optionsRu": [
      "По правой обочине",
      "По левой обочине",
      "По центру обычной полосы"
    ],
    "explanation": "Если из-за аварийной ситуации машина с разрешённой максимальной массой до 3500 кг включительно едет необычно медленно и серьёзно мешает потоку, нужно использовать пригодную правую обочину достаточной ширины. Продолжать движение можно только при условии безопасности.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a36",
    "article": "RGC, art. 36.1, párr. 2",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Направление движения и пригодность правой обочины заданы. Изображение машины на ней подсказало бы ответ."
    }
  },
  {
    "id": "road-mopeds-parallel-shoulder",
    "chapter": 1,
    "subtopic": "Мопеды на обочине",
    "es": "Según el artículo 36.2 del Reglamento General de Circulación, ¿pueden dos ciclomotores circular habitualmente en paralelo por un arcén ancho, sin adelantar?",
    "ru": "Разрешает ли статья 36.2 Общего регламента дорожного движения двум мопедам постоянно ехать по широкой обочине бок о бок, если они не совершают обгон?",
    "options": [
      "Sí, si no invaden la calzada",
      "No, deben circular uno detrás de otro",
      "Sí, cuando no haya bicicletas"
    ],
    "optionsRu": [
      "Да, если не выезжают на проезжую часть",
      "Нет, должны ехать друг за другом",
      "Да, если нет велосипедистов"
    ],
    "explanation": "Разрешение велосипедистам ехать колонной по двое не относится к мопедам. При обычном движении по обочине мопеды не должны двигаться параллельно.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a36",
    "article": "RGC, art. 36.2",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется допустимость параллельного движения, а не расстояние между мопедами."
    }
  },
  {
    "id": "road-shoulder-overtake-duration",
    "chapter": 1,
    "subtopic": "Обгон ТС, движущихся по обочине",
    "es": "Un conductor de ciclomotor calcula que, al adelantar a otro ciclomotor, ambos permanecerían en paralelo durante 18 segundos, aunque recorrerían menos de 200 m. ¿Puede efectuar ese adelantamiento?",
    "ru": "Водитель мопеда рассчитывает, что при обгоне другого мопеда они будут двигаться параллельно 18 секунд, хотя проедут менее 200 м. Разрешён ли такой обгон?",
    "options": [
      "Sí, porque el recorrido es inferior a 200 m",
      "Sí, si utiliza el intermitente",
      "No, supera el límite de tiempo"
    ],
    "optionsRu": [
      "Да, поскольку расстояние меньше 200 м",
      "Да, если включить указатель поворота",
      "Нет, превышен предел времени"
    ],
    "explanation": "Для мопедов и других транспортных средств из первого абзаца ст. 36.1, кроме велосипедов, обгон запрещён, если движение бок о бок займёт больше 15 секунд или больше 200 метров. Здесь превышен предел времени.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a36",
    "article": "RGC, art. 36.5",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Оба параметра указаны числами, статичный рисунок не показывает длительность."
    }
  },
  {
    "id": "road-moto-shoulder-moving-traffic",
    "chapter": 1,
    "subtopic": "Мотоцикл на специально выделенной обочине",
    "es": "Una motocicleta llega a un tramo señalizado para el uso extraordinario del arcén derecho. El tráfico de los carriles avanza lentamente, pero no está detenido. ¿Puede acogerse a esa autorización?",
    "ru": "Мотоцикл подъезжает к участку, обозначенному для особого использования правой обочины. Поток на полосах движется медленно, но не остановился. Можно ли воспользоваться данным разрешением?",
    "options": [
      "Sí, basta con que el tráfico sea lento",
      "Sí, siempre que avance más rápido que la fila",
      "No, exige que la circulación de los carriles esté detenida por congestión"
    ],
    "optionsRu": [
      "Да, достаточно медленного движения потока",
      "Да, если двигаться быстрее очереди",
      "Нет, требуется остановка потока на полосах из-за затора"
    ],
    "explanation": "Особый режим использования обочины мотоциклами применяется только на специально обозначенных участках при остановившемся из-за затора движении. Просто медленного потока недостаточно.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a36",
    "article": "RGC, art. 36.3, párrs. 1, 2 y 4",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Решающим является продолжающееся движение очереди, которое статичная схема не передаёт."
    }
  },
  {
    "id": "road-moto-shoulder-single-file",
    "chapter": 1,
    "subtopic": "Мотоциклы: движение в один ряд",
    "es": "En un tramo señalizado, el tráfico está detenido por congestión y dos motoristas utilizan legalmente el arcén derecho. Es suficientemente ancho para ambos. ¿Cómo deben circular?",
    "ru": "На обозначенном участке поток остановился из-за затора, и два мотоциклиста законно используют правую обочину. Она достаточно широка для обоих. Как они должны двигаться?",
    "options": [
      "En paralelo si no superan 30 km/h",
      "En zigzag para ganar visibilidad",
      "En columna de a uno, extremando la precaución"
    ],
    "optionsRu": [
      "Параллельно, если скорость не превышает 30 км/ч",
      "Зигзагом для улучшения обзора",
      "В один ряд, с особой осторожностью"
    ],
    "explanation": "Специальный режим для мотоциклов требует движения в один ряд. Ширина обочины не разрешает ехать бок о бок.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a36",
    "article": "RGC, art. 36.3, párr. 3",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Нужно выбрать порядок движения. Расположение двух мотоциклов в ряд подсказало бы ответ."
    }
  },
  {
    "id": "road-moto-shoulder-protect-cyclist",
    "chapter": 1,
    "subtopic": "Безопасность на обочине",
    "es": "En un tramo señalizado y con el tráfico detenido por congestión, un motorista utiliza legalmente el arcén derecho. Alcanza a un ciclista obligado a circular por él. No hay espacio para pasar sin ponerlo en riesgo. ¿Qué debe hacer?",
    "ru": "На специально обозначенном участке из-за затора движение остановилось. Мотоциклист законно едет по правой обочине и догоняет велосипедиста, обязанного ехать по ней. Места для безопасного обгона нет. Как поступить?",
    "options": [
      "Obligarlo a pasar a la calzada",
      "No ponerlo en riesgo y abandonar el arcén si es preciso, cuando pueda hacerlo con seguridad",
      "Mantener su marcha porque tiene prioridad por llevar motor"
    ],
    "optionsRu": [
      "Заставить велосипедиста выехать на проезжую часть",
      "Не подвергать велосипедиста опасности и при необходимости безопасно покинуть обочину",
      "Продолжить движение, поскольку моторное ТС имеет преимущество"
    ],
    "explanation": "Разрешение мотоциклу ехать по обочине не даёт ему преимущества над ТС, обязанными её использовать. Он должен исключить опасность для них и при необходимости безопасно покинуть обочину.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a36",
    "article": "RGC, art. 36.3, párr. 5",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.32.0",
    "status": "published",
    "illustration": {
      "src": "figures/road-shoulder-bicycle.svg",
      "alt": "На правой обочине мотоциклист догнал велосипедиста. На проезжей части стоит очередь.",
      "solution": false
    },
    "artworkRevision": "0.32.0",
    "visualReview": {
      "src": "figures/road-shoulder-bicycle.svg",
      "alt": "На правой обочине мотоциклист догнал велосипедиста. На проезжей части стоит очередь."
    }
  },
  {
    "id": "road-rescue-shoulder-speed",
    "chapter": 1,
    "subtopic": "Служба помощи на обочине",
    "es": "Una grúa de auxilio en vía pública utiliza el arcén para acudir a un servicio de urgencia. Lleva la señalización exigida y no tiene la condición de vehículo prioritario. Sin un límite inferior, ¿qué velocidad máxima específica debe respetar?",
    "ru": "Эвакуатор службы дорожной помощи едет по обочине к месту срочного вызова с включёнными положенными сигналами. Он не относится к приоритетным транспортным средствам. Более низких ограничений нет. Какой специальный предел скорости действует?",
    "options": [
      "60 km/h",
      "30 km/h",
      "50 km/h"
    ],
    "optionsRu": [
      "60 км/ч",
      "30 км/ч",
      "50 км/ч"
    ],
    "explanation": "Для такого выезда по обочине установлен предел 30 км/ч. Исключение действует для приоритетных транспортных средств, выполняющих срочное задание. Срочность вызова сама по себе не даёт эвакуатору такого статуса.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a36",
    "article": "RGC, art. 36.4.b",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Тип службы и статус машины названы. Вопрос о числовом пределе скорости."
    }
  },
  {
    "id": "road-snow-left-lane-clear",
    "chapter": 1,
    "subtopic": "Снег: свободные полосы",
    "es": "En una autovía de cuatro carriles por sentido, la nieve en la calzada dificulta la circulación. Conduce un turismo particular. ¿Qué carriles debe dejar libres para emergencias y quitanieves?",
    "ru": "На скоростной дороге с четырьмя полосами в каждом направлении снег на проезжей части затрудняет движение. Какие полосы водитель обычного легкового автомобиля должен оставить свободными для экстренных служб и снегоуборочной техники?",
    "options": [
      "Los dos carriles situados más a la izquierda",
      "Solo el arcén derecho",
      "Los dos carriles situados más a la derecha"
    ],
    "optionsRu": [
      "Две крайние левые полосы",
      "Только правую обочину",
      "Две крайние правые полосы"
    ],
    "explanation": "Если из-за снега на проезжей части автомагистрали или скоростной дороги движение затруднено, нужно ехать по крайней правой полосе. При трёх и более попутных полосах можно также использовать соседнюю с ней. Здесь свободными оставляют две левые полосы.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a32",
    "article": "RGC, art. 32.2",
    "effective": "2026-10-01",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.32.0",
    "status": "published",
    "illustration": {
      "src": "figures/road-snow-four-lanes.svg",
      "alt": "Четыре попутные полосы на заснеженном участке скоростной дороги.",
      "solution": false
    },
    "artworkRevision": "0.32.0",
    "visualReview": {
      "src": "figures/road-snow-four-lanes.svg",
      "alt": "Четыре попутные полосы на заснеженном участке скоростной дороги."
    }
  },
  {
    "id": "road-closure-works-authority",
    "chapter": 1,
    "subtopic": "Закрытие дороги из-за работ",
    "es": "Es necesario cerrar una carretera por obras que afectan a su infraestructura. ¿A quién corresponde autorizar ese cierre por dicha causa?",
    "ru": "Необходимо закрыть дорогу из-за работ на её инфраструктуре. Кто уполномочен разрешить закрытие именно по этой причине?",
    "options": [
      "A la empresa contratista por sí sola",
      "Al titular de la vía",
      "Siempre a la Jefatura Central de Tráfico"
    ],
    "optionsRu": [
      "Самому подрядчику без согласования",
      "Владельцу дороги",
      "Всегда центральному управлению дорожного движения"
    ],
    "explanation": "Если закрытие вызвано работами или физическими недостатками инфраструктуры, разрешение относится к компетенции владельца дороги. По возможности предусматривается обозначенный альтернативный маршрут.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a37",
    "article": "RGC, art. 37.2, párr. 1",
    "effective": "2026-06-06",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется компетенция по разрешению закрытия дороги, а не схема объезда."
    }
  },
  {
    "id": "lic-b-minimum-age",
    "chapter": 2,
    "subtopic": "Возраст для категории B",
    "es": "Una persona de 17 años y 11 meses reúne los requisitos médicos y desea obtener el permiso B ordinario español. ¿Qué edad mínima debe cumplir para obtenerlo?",
    "ru": "Заявителю 17 лет и 11 месяцев, медицинские требования выполнены. С какого возраста он может получить обычное испанское водительское удостоверение категории B?",
    "options": [
      "18 años",
      "16 años",
      "17 años"
    ],
    "optionsRu": [
      "18 лет",
      "16 лет",
      "17 лет"
    ],
    "explanation": "Обычное удостоверение категории B в Испании выдаётся с 18 лет. Возраст получения удостоверения не следует путать с возможностью начинать подготовку раньше.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481#a4",
    "article": "RGCon, art. 4.2, B, edad mínima",
    "effective": "2020-11-12",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется юридическое условие допуска к управлению или оформления документов; нужные данные заданы текстом."
    }
  },
  {
    "id": "lic-b-moped-entitlement",
    "chapter": 2,
    "subtopic": "Категория B и мопед",
    "es": "Una conductora adulta acaba de obtener el permiso B español. Quiere conducir un ciclomotor de dos ruedas. ¿Debe obtener además un AM para ese vehículo?",
    "ru": "Водительница только что получила испанские права категории B. Нужно ли ей дополнительно получать категорию AM для управления двухколёсным мопедом?",
    "options": [
      "Sí, cualquiera que sea la antigüedad del B",
      "Sí, hasta que el B tenga tres años",
      "No, el B autoriza a conducir ciclomotores"
    ],
    "optionsRu": [
      "Да, независимо от стажа B",
      "Да, пока стаж B не достигнет трёх лет",
      "Нет, B разрешает управлять мопедами"
    ],
    "explanation": "Категория B включает право управления мопедами. Условие стажа, относящееся к отдельным мотоциклам, не распространяется на обычные мопеды.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481#a4",
    "article": "RGCon, art. 4.2, B, punto 4",
    "effective": "2020-11-12",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется юридическое условие допуска к управлению или оформления документов; нужные данные заданы текстом."
    }
  },
  {
    "id": "lic-b-tricycle-age-power",
    "chapter": 2,
    "subtopic": "Категория B: мощный трицикл",
    "es": "Un titular de 20 años tiene un B español en vigor. Quiere conducir un triciclo de motor de 18 kW. ¿Le autoriza ya el B por razón de su edad?",
    "ru": "Водителю 20 лет, испанские права B действительны. Он хочет управлять моторным трициклом мощностью 18 кВт. Разрешает ли B это с учётом возраста?",
    "options": [
      "Sí, si no lleva pasajeros",
      "Sí, desde los 18 años sin límite de potencia",
      "No, para más de 15 kW debe haber cumplido 21 años"
    ],
    "optionsRu": [
      "Да, если не перевозить пассажиров",
      "Да, с 18 лет без ограничения мощности",
      "Нет, для управления трициклом мощностью свыше 15 кВт нужно достичь 21 года"
    ],
    "explanation": "По категории B до достижения 21 года нельзя управлять моторными трициклами мощностью свыше 15 кВт. Отсутствие пассажиров этого ограничения не отменяет.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481#a4",
    "article": "RGCon, art. 4.2, B, punto 3 y excepciones",
    "effective": "2020-11-12",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется юридическое условие допуска к управлению или оформления документов; нужные данные заданы текстом."
    }
  },
  {
    "id": "lic-b-conventional-heavy-van",
    "chapter": 2,
    "subtopic": "Категория B: масса автомобиля",
    "es": "Una furgoneta convencional de gasóleo, sin remolque, tiene una MMA de 3.800 kg y tres plazas. No se aplica ninguna excepción. ¿Basta el B ordinario?",
    "ru": "Обычный дизельный фургон без прицепа имеет разрешённую максимальную массу 3800 кг и три места. Исключения не применяются. Достаточно ли обычных прав B?",
    "options": [
      "Sí, por tener menos de nueve plazas",
      "Sí, si se conduce vacío",
      "No, requiere una categoría que autorice esa masa, como C1"
    ],
    "optionsRu": [
      "Да, поскольку мест меньше девяти",
      "Да, если фургон пуст",
      "Нет, нужна категория, разрешающая такую массу, например C1"
    ],
    "explanation": "Общий предел разрешённой максимальной массы автомобиля для B — 3500 кг. Число мест и фактическая масса пустого фургона не отменяют ограничение.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481#a4",
    "article": "RGCon, art. 4.2, B, punto 1, y C1",
    "effective": "2020-11-12",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется юридическое условие допуска к управлению или оформления документов; нужные данные заданы текстом."
    }
  },
  {
    "id": "lic-b-ten-seats-empty",
    "chapter": 2,
    "subtopic": "Категория B: число мест",
    "es": "Un minibús de 3.200 kg de MMA está construido para transportar nueve pasajeros además del conductor. Hoy solo viaja el conductor. ¿Basta el B ordinario?",
    "ru": "Микроавтобус с разрешённой максимальной массой 3200 кг конструктивно предназначен для девяти пассажиров помимо водителя. Сегодня едет только водитель. Достаточно ли обычных прав B?",
    "options": [
      "Sí, porque no supera 3.500 kg",
      "No, excede el número de plazas que autoriza el B",
      "Sí, porque hoy solo viaja una persona"
    ],
    "optionsRu": [
      "Да, поскольку масса не превышает 3500 кг",
      "Нет, превышено число мест, разрешённое категорией B",
      "Да, поскольку сегодня едет только один человек"
    ],
    "explanation": "B допускает не более восьми пассажиров помимо водителя. Учитывается конструктивное назначение автомобиля, а не число людей в конкретной поездке.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481#a4",
    "article": "RGCon, art. 4.2, B, punto 1",
    "effective": "2020-11-12",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется юридическое условие допуска к управлению или оформления документов; нужные данные заданы текстом."
    }
  },
  {
    "id": "lic-b-special-nonfarm-boundary",
    "chapter": 2,
    "subtopic": "Несельскохозяйственное специальное ТС",
    "es": "Un vehículo especial no agrícola, sin transporte de personas aparte del conductor, tiene MMA de 3.500 kg y velocidad máxima autorizada de 40 km/h. ¿Qué permiso basta según la regla específica?",
    "ru": "Специальное несельскохозяйственное ТС без перевозки людей, кроме водителя, имеет разрешённую максимальную массу 3500 кг и разрешённую максимальную скорость 40 км/ч. Какие права достаточны по специальному правилу?",
    "options": [
      "C obligatoriamente",
      "B",
      "D1 obligatoriamente"
    ],
    "optionsRu": [
      "Обязательно C",
      "B",
      "Обязательно D1"
    ],
    "explanation": "В описанном случае достаточно категории B. Разрешённая максимальная масса не должна превышать 3500 кг, а разрешённая максимальная скорость — 40 км/ч. Оба граничных значения допустимы.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481#a5",
    "article": "RGCon, art. 5.8, párr. 1",
    "effective": "2009-12-08",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется юридическое условие допуска к управлению или оформления документов; нужные данные заданы текстом."
    }
  },
  {
    "id": "lic-farm-fast-vehicle",
    "chapter": 2,
    "subtopic": "Сельскохозяйственное специальное ТС",
    "es": "Un vehículo especial agrícola autopropulsado no excede las masas ni dimensiones ordinarias, pero tiene una velocidad máxima por construcción de 50 km/h. ¿Basta la licencia agrícola específica sin permiso B?",
    "ru": "Самоходное сельскохозяйственное специальное ТС не превышает обычных ограничений массы и габаритов, но его максимальная конструктивная скорость составляет 50 км/ч. Достаточно ли специальной сельскохозяйственной лицензии без B?",
    "options": [
      "Sí, si circula a menos de 45 km/h",
      "Sí, porque la masa es ordinaria",
      "No, en ese caso se requiere el B"
    ],
    "optionsRu": [
      "Да, если ехать медленнее 45 км/ч",
      "Да, поскольку масса в обычных пределах",
      "Нет, в этом случае необходима категория B"
    ],
    "explanation": "При конструктивной скорости сельскохозяйственного специального ТС свыше 45 км/ч требуется B. Ограничение фактической скорости поездки не заменяет требуемые права.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481#a5",
    "article": "RGCon, art. 5.9, párr. 2",
    "effective": "2009-12-08",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется юридическое условие допуска к управлению или оформления документов; нужные данные заданы текстом."
    }
  },
  {
    "id": "lic-a1-power-limit",
    "chapter": 2,
    "subtopic": "Категория A1: мощность",
    "es": "Una motocicleta sin sidecar tiene 125 cm³, una potencia de 12 kW y una relación potencia/peso de 0,09 kW/kg. ¿Está comprendida en la categoría A1?",
    "ru": "Мотоцикл без коляски имеет объём двигателя 125 см³, мощность 12 кВт и отношение мощности к массе 0,09 кВт/кг. Входит ли он в категорию A1?",
    "options": [
      "No, supera el límite de potencia de 11 kW",
      "Sí, basta con que no supere 125 cm³",
      "Sí, porque la relación potencia/peso es inferior a 0,1 kW/kg"
    ],
    "optionsRu": [
      "Нет, превышен предел мощности 11 кВт",
      "Да, достаточно объёма не более 125 см³",
      "Да, поскольку отношение мощности к массе меньше 0,1 кВт/кг"
    ],
    "explanation": "Для мотоцикла категории A1 действуют одновременно три предела — 125 см³, 11 кВт и 0,1 кВт/кг. Здесь мощность 12 кВт превышает допустимую, хотя остальные условия соблюдены.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481#a4",
    "article": "RGCon, art. 4.2, A1, punto 1",
    "effective": "2020-11-12",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется юридическое условие допуска к управлению или оформления документов; нужные данные заданы текстом."
    }
  },
  {
    "id": "lic-a2-ratio-limit",
    "chapter": 2,
    "subtopic": "Категория A2: отношение мощности к массе",
    "es": "Una motocicleta tiene 30 kW y una relación potencia/peso de 0,22 kW/kg. Es un modelo de serie sin limitar. ¿La autoriza un A2 ordinario?",
    "ru": "Серийный мотоцикл без ограничителя мощности имеет мощность 30 кВт и отношение мощности к массе 0,22 кВт/кг. Достаточно ли категории A2 для управления им?",
    "options": [
      "No, excede la relación máxima de 0,2 kW/kg",
      "Sí, su potencia es inferior a 35 kW",
      "Sí, si se usa solo en poblado"
    ],
    "optionsRu": [
      "Нет, превышено максимальное отношение 0,2 кВт/кг",
      "Да, мощность меньше 35 кВт",
      "Да, если ездить только в населённом пункте"
    ],
    "explanation": "Для A2 мощность не должна превышать 35 кВт, а отношение мощности к массе — 0,2 кВт/кг. Здесь превышен второй предел. Кроме того, мотоцикл не должен быть получен из модели, мощность которой более чем вдвое выше его мощности.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481#a4",
    "article": "RGCon, art. 4.2, A2",
    "effective": "2020-11-12",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется юридическое условие допуска к управлению или оформления документов; нужные данные заданы текстом."
    }
  },
  {
    "id": "lic-am-minimum-age",
    "chapter": 2,
    "subtopic": "Возраст для AM",
    "es": "Una adolescente quiere obtener el permiso AM ordinario para ciclomotores. ¿Cuál es la edad mínima reglamentaria?",
    "ru": "Подросток хочет получить обычные права AM для мопедов. Каков минимальный возраст по регламенту?",
    "options": [
      "16 años",
      "15 años",
      "14 años"
    ],
    "optionsRu": [
      "16 лет",
      "15 лет",
      "14 лет"
    ],
    "explanation": "Обычное удостоверение категории AM можно получить с 15 лет. Это отдельная категория, которую не следует путать с лицензией на управление транспортом для людей с ограниченной подвижностью.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481#a4",
    "article": "RGCon, art. 4.2, AM",
    "effective": "2020-11-12",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется юридическое условие допуска к управлению или оформления документов; нужные данные заданы текстом."
    }
  },
  {
    "id": "lic-mobility-passenger-age",
    "chapter": 2,
    "subtopic": "Лицензия для ТС ограниченной подвижности",
    "es": "Un joven de 15 años posee la licencia específica para vehículos para personas de movilidad reducida. El vehículo tiene plaza homologada para un acompañante. ¿Puede transportarlo con esa licencia a su edad?",
    "ru": "Юноше 15 лет. У него есть специальная лицензия на управление транспортом для людей с ограниченной подвижностью. В машине предусмотрено сертифицированное пассажирское место. Разрешает ли лицензия перевозить пассажира в этом возрасте?",
    "options": [
      "Solo si el acompañante es adulto",
      "Sí, desde que obtiene la licencia a los 14 años",
      "No, hasta cumplir 16 años"
    ],
    "optionsRu": [
      "Только если пассажир совершеннолетний",
      "Да, с момента получения лицензии в 14 лет",
      "Нет, до достижения 16 лет"
    ],
    "explanation": "Данная лицензия может быть получена с 14 лет, но до достижения 16 лет она не разрешает перевозить пассажиров. Наличие пассажирского места не отменяет возрастного условия.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481#a6",
    "article": "RGCon, art. 6.1.a",
    "effective": "2009-12-08",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется юридическое условие допуска к управлению или оформления документов; нужные данные заданы текстом."
    }
  },
  {
    "id": "lic-eu-voluntary-exchange",
    "chapter": 2,
    "subtopic": "Обмен европейского удостоверения",
    "es": "Una titular de un permiso alemán vigente ha establecido su residencia normal en España. Desea canjearlo por uno español equivalente sin esperar a que caduque. ¿Puede solicitar el canje?",
    "ru": "Владелица действующего немецкого водительского удостоверения теперь постоянно живёт в Испании. Может ли она подать заявление об обмене на эквивалентное испанское удостоверение до окончания срока действия немецкого?",
    "options": [
      "Sí, puede solicitarlo en cualquier momento",
      "No, debe esperar a la caducidad",
      "Solo después de perder todos los puntos"
    ],
    "optionsRu": [
      "Да, может подать заявление в любое время",
      "Нет, нужно дождаться окончания срока действия",
      "Только после потери всех баллов"
    ],
    "explanation": "Резидент Испании с действующим удостоверением ЕС или ЕЭЗ может добровольно обратиться за обменом на эквивалентное испанское удостоверение. Выдача зависит от проверки документа.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481#a18",
    "article": "RGCon, art. 18.1",
    "effective": "2009-12-08",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется юридическое условие допуска к управлению или оформления документов; нужные данные заданы текстом."
    }
  },
  {
    "id": "lic-eu-lost-resident-duplicate",
    "chapter": 2,
    "subtopic": "Утрата европейского удостоверения",
    "es": "Un residente normal en España pierde su permiso de conducción italiano vigente. ¿Puede solicitar su sustitución ante una Jefatura Provincial de Tráfico española?",
    "ru": "Водитель, обычно проживающий в Испании, потерял действующее итальянское водительское удостоверение. Может ли он запросить замену в испанском провинциальном управлении дорожного движения?",
    "options": [
      "Sí, en cualquier Jefatura Provincial de Tráfico",
      "No, debe repetir el examen teórico español",
      "No, necesariamente debe viajar a Italia"
    ],
    "optionsRu": [
      "Да, в любом провинциальном управлении дорожного движения",
      "Нет, обязательно заново сдавать испанскую теорию",
      "Нет, обязательно нужно ехать в Италию"
    ],
    "explanation": "Если обычное место жительства водителя находится в Испании, при потере удостоверения ЕС или ЕЭЗ он может обратиться за заменой в любое провинциальное управление дорожного движения. Используются данные реестра, а при необходимости — справка от органа страны выдачи.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481#a17",
    "article": "RGCon, art. 17.1",
    "effective": "2009-12-08",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется юридическое условие допуска к управлению или оформления документов; нужные данные заданы текстом."
    }
  },
  {
    "id": "lic-multiple-classes-one-document",
    "chapter": 2,
    "subtopic": "Несколько категорий в одном удостоверении",
    "es": "Una persona ya tiene B español y obtiene posteriormente A2. ¿Cómo deben figurar las clases de permiso de las que es titular?",
    "ru": "Владелец испанского удостоверения категории B получил также категорию A2. Как должны быть оформлены его категории?",
    "options": [
      "En un único documento de permiso de conducción",
      "Solo debe figurar la última clase obtenida",
      "En una tarjeta independiente por cada clase"
    ],
    "optionsRu": [
      "В одном водительском удостоверении",
      "Должна быть указана только последняя полученная категория",
      "В отдельной карточке для каждой категории"
    ],
    "explanation": "Все имеющиеся категории указываются в едином водительском удостоверении. Получение новой категории не требует носить отдельную карточку для каждой категории.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481#a4",
    "article": "RGCon, art. 4.1",
    "effective": "2009-12-08",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется юридическое условие допуска к управлению или оформления документов; нужные данные заданы текстом."
    }
  },
  {
    "id": "lic-damaged-card-duplicate",
    "chapter": 2,
    "subtopic": "Повреждённое удостоверение",
    "es": "La tarjeta de un permiso B español en vigor está deteriorada y parte de los datos ya no se lee. ¿Qué trámite está previsto por ese deterioro?",
    "ru": "Карточка действующего испанского водительского удостоверения категории B повреждена. Часть данных не читается. Что можно сделать в этом случае?",
    "options": [
      "Obtener de nuevo la categoría mediante todos los exámenes",
      "Solicitar un duplicado",
      "Esperar obligatoriamente a que caduque"
    ],
    "optionsRu": [
      "Заново получать категорию со сдачей всех экзаменов",
      "Запросить дубликат",
      "Обязательно ждать истечения срока действия"
    ],
    "explanation": "Повреждение оригинала является основанием для выдачи дубликата. Это замена документа, а не повторное получение водительской категории.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481#a11",
    "article": "RGCon, art. 11.1",
    "effective": "2009-12-08",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.32.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется юридическое условие допуска к управлению или оформления документов; нужные данные заданы текстом."
    }
  },
  {
    "id": "lamp-dipped-purpose",
    "chapter": 12,
    "subtopic": "Назначение ближнего света",
    "es": "¿Qué función distingue a la luz de cruce de la luz de carretera?",
    "ru": "Чем по своему назначению ближний свет отличается от дальнего?",
    "options": [
      "Indicar exclusivamente la anchura del vehículo",
      "Iluminar un tramo largo de la vía por delante",
      "Iluminar por delante sin deslumbrar a los demás usuarios"
    ],
    "optionsRu": [
      "Только обозначать ширину автомобиля",
      "Освещать дорогу на большом расстоянии впереди",
      "Освещать дорогу впереди, не ослепляя других участников"
    ],
    "explanation": "Ближний свет освещает дорогу перед автомобилем, не ослепляя других участников движения и не мешая им. Дальний свет предназначен для освещения более далёких участков.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#anx",
    "article": "RGV, anexo X, 1.2 y 1.3",
    "effective": "1999-07-26",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется назначение света. Изображение освещённой зоны могло бы подсказать ответ."
    }
  },
  {
    "id": "lamp-rear-position-purpose",
    "chapter": 12,
    "subtopic": "Задние габариты",
    "es": "Un turismo circula con las luces de posición traseras encendidas. ¿De qué informan por sí solas estas luces?",
    "ru": "На движущемся автомобиле включены задние габаритные огни. О чём сообщают сами эти огни?",
    "options": [
      "De su presencia y anchura vistas desde atrás",
      "De que se dispone a dar marcha atrás",
      "De que está accionando el freno de servicio"
    ],
    "optionsRu": [
      "О его присутствии и ширине при взгляде сзади",
      "О намерении двигаться задним ходом",
      "О включении рабочего тормоза"
    ],
    "explanation": "Задние габариты помогают распознать автомобиль и его ширину. Торможение и задний ход обозначаются другими световыми приборами.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#anx",
    "article": "RGV, anexo X, 1.5",
    "effective": "1999-07-26",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется функция задних огней, известная из условия группа приборов не требует опознания."
    }
  },
  {
    "id": "lamp-side-position-purpose",
    "chapter": 12,
    "subtopic": "Боковые габариты",
    "es": "Al observar un vehículo largo de perfil, ¿para qué sirven específicamente sus luces de posición laterales?",
    "ru": "Для чего служат боковые габаритные огни длинного автомобиля?",
    "options": [
      "Hacer perceptible la presencia del vehículo desde un lateral",
      "Alumbrar el carril situado delante",
      "Indicar que el vehículo va a girar necesariamente"
    ],
    "optionsRu": [
      "Обозначать присутствие автомобиля при взгляде сбоку",
      "Освещать полосу перед автомобилем",
      "Указывать, что автомобиль обязательно собирается повернуть"
    ],
    "explanation": "Боковые габариты обозначают транспортное средство при взгляде сбоку, в том числе когда передние и задние огни плохо видны.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#anx",
    "article": "RGV, anexo X, 1.6",
    "effective": "1999-07-26",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется назначение уже названных боковых огней."
    }
  },
  {
    "id": "lamp-hazard-all-indicators",
    "chapter": 12,
    "subtopic": "Аварийная сигнализация",
    "es": "¿Qué funcionamiento de los indicadores de dirección caracteriza a la señal de emergencia de un turismo?",
    "ru": "Какой режим работы указателей поворота характеризует аварийную сигнализацию легкового автомобиля?",
    "options": [
      "Se alternan los del lado izquierdo y los del derecho",
      "Todos funcionan simultáneamente",
      "Solo funcionan los traseros"
    ],
    "optionsRu": [
      "Левые и правые работают по очереди",
      "Все работают одновременно",
      "Работают только задние"
    ],
    "explanation": "Аварийная сигнализация — одновременная работа всех указателей поворота. Она предупреждает, что транспортное средство временно представляет опасность.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#anx",
    "article": "RGV, anexo X, 1.9",
    "effective": "1999-07-26",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется одновременность мигания, которую не передаст статичный рисунок."
    }
  },
  {
    "id": "lamp-fog-purpose-contrast",
    "chapter": 12,
    "subtopic": "Различие противотуманных огней",
    "es": "¿Qué diferencia funcional existe entre los antiniebla delanteros y el antiniebla trasero?",
    "ru": "Чем по назначению отличаются передние и задние противотуманные огни?",
    "options": [
      "Los delanteros indican una frenada y el trasero ilumina la calzada",
      "Ambos sirven principalmente para indicar un cambio de dirección",
      "Los delanteros mejoran la iluminación de la vía y el trasero facilita que nos vean desde detrás"
    ],
    "optionsRu": [
      "Передние обозначают торможение, задний освещает проезжую часть",
      "Оба служат преимущественно для обозначения поворота",
      "Передние улучшают освещение дороги, задний помогает заметить нас сзади"
    ],
    "explanation": "При плохой видимости передние противотуманные фары улучшают освещение дороги. Задний противотуманный фонарь помогает водителям сзади заметить автомобиль в густом тумане. Условия их включения различаются.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#anx",
    "article": "RGV, anexo X, 1.12 y 1.13",
    "effective": "1999-07-26",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Нужно сравнить назначение приборов. Схема лучей раскроет различие."
    }
  },
  {
    "id": "lamp-parking-purpose",
    "chapter": 12,
    "subtopic": "Стояночные огни",
    "es": "¿Qué alumbrado está destinado a señalar un vehículo estacionado en una zona edificada y puede sustituir a sus luces de posición cuando lo permite la norma?",
    "ru": "Какое освещение предназначено для обозначения стоящего автомобиля в застроенной зоне и может заменять габариты в разрешённых правилами случаях?",
    "options": [
      "La luz de estacionamiento",
      "La luz de carretera",
      "La luz de marcha atrás"
    ],
    "optionsRu": [
      "Стояночные огни",
      "Дальний свет",
      "Фонарь заднего хода"
    ],
    "explanation": "Стояночные огни обозначают припаркованный автомобиль в застроенной зоне. В предусмотренных правилами случаях они заменяют передние и задние габаритные огни.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#anx",
    "article": "RGV, anexo X, 1.14",
    "effective": "1999-07-26",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Нужно назвать огни по назначению, места парковки сравнивать не требуется."
    }
  },
  {
    "id": "lamp-cabin-no-dazzle",
    "chapter": 12,
    "subtopic": "Освещение салона",
    "es": "Un pasajero necesita consultar un plano de papel por la noche. ¿Qué condición debe respetar el alumbrado interior del vehículo?",
    "ru": "Ночью пассажиру нужно посмотреть бумажную карту. Какое условие должно соблюдаться при освещении салона?",
    "options": [
      "Debe tener la misma intensidad que las luces de carretera",
      "No debe deslumbrar ni molestar indebidamente a los demás usuarios",
      "Debe proyectarse hacia la calzada a través del parabrisas"
    ],
    "optionsRu": [
      "Оно должно иметь ту же яркость, что и дальний свет",
      "Оно не должно ослеплять или неоправданно мешать другим участникам движения",
      "Оно должно направляться на проезжую часть через лобовое стекло"
    ],
    "explanation": "Свет в салоне не должен ослеплять других участников движения или мешать им. Направьте свет на карту, чтобы он не отражался в стёклах.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#anx",
    "article": "RGV, anexo X, 1.18",
    "effective": "1999-07-26",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется допустимое воздействие света на других людей."
    }
  },
  {
    "id": "lamp-car-rear-reflector-shape",
    "chapter": 12,
    "subtopic": "Светоотражатели автомобиля",
    "es": "En la parte posterior de un turismo ordinario se sustituyen los catadióptricos obligatorios. ¿Qué tipo corresponde?",
    "ru": "На задней части обычного легкового автомобиля заменяют обязательные световозвращатели. Какие нужны?",
    "options": [
      "Blancos y triangulares",
      "Rojos y no triangulares",
      "De color amarillo auto y triangulares"
    ],
    "optionsRu": [
      "Белые, треугольной формы",
      "Красные, нетреугольной формы",
      "Янтарные, треугольной формы"
    ],
    "explanation": "Для обычного автомобиля задние обязательные световозвращатели красные и нетреугольные. Красные треугольные отражатели характерны для прицепов.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#anx",
    "article": "RGV, anexo X, 2, tabla de automóviles",
    "effective": "1999-07-26",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.33.0",
    "status": "published",
    "illustration": {
      "src": "figures/reflectors-car-back.svg",
      "alt": "Варианты A, B и C слева направо. Белый треугольник, красный круг и янтарный треугольник.",
      "solution": false
    },
    "artworkRevision": "0.33.0",
    "visualReview": {
      "src": "figures/reflectors-car-back.svg",
      "alt": "Варианты A, B и C слева направо. Белый треугольник, красный круг и янтарный треугольник."
    }
  },
  {
    "id": "lamp-trailer-rear-reflector-shape",
    "chapter": 12,
    "subtopic": "Светоотражатели прицепа",
    "es": "De noche observa los dos catadióptricos obligatorios situados detrás de un remolque no agrícola. ¿Qué forma y color deben tener?",
    "ru": "Ночью вы видите два обязательных световозвращателя сзади несельскохозяйственного прицепа. Какой формы и цвета они должны быть?",
    "options": [
      "Triangulares y rojos",
      "Circulares y blancos",
      "Triangulares de color amarillo auto"
    ],
    "optionsRu": [
      "Треугольные красные",
      "Круглые белые",
      "Треугольные янтарные"
    ],
    "explanation": "На задней части несельскохозяйственного прицепа обязательны два красных треугольных световозвращателя. Они помогают распознать прицеп даже без собственного источника света.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#anx",
    "article": "RGV, anexo X, 2, tabla de remolques y semirremolques",
    "effective": "1999-07-26",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.33.0",
    "status": "published",
    "illustration": {
      "src": "figures/reflectors-trailer-back.svg",
      "alt": "Варианты A, B и C слева направо. Красный треугольник, белый круг и янтарный треугольник.",
      "solution": false
    },
    "artworkRevision": "0.33.0",
    "visualReview": {
      "src": "figures/reflectors-trailer-back.svg",
      "alt": "Варианты A, B и C слева направо. Красный треугольник, белый круг и янтарный треугольник."
    }
  },
  {
    "id": "lamp-trailer-front-reflectors",
    "chapter": 12,
    "subtopic": "Передние отражатели прицепа",
    "es": "Revisa un remolque de equipaje no agrícola antes de engancharlo. ¿De qué color deben ser sus catadióptricos delanteros obligatorios?",
    "ru": "Перед присоединением вы осматриваете несельскохозяйственный багажный прицеп. Какого цвета должны быть его обязательные передние световозвращатели?",
    "options": [
      "Amarillo auto",
      "Rojos",
      "Blancos"
    ],
    "optionsRu": [
      "Янтарные",
      "Красные",
      "Белые"
    ],
    "explanation": "Передние обязательные световозвращатели такого прицепа белые, нетреугольные. Красный цвет используется для задних отражателей.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#anx",
    "article": "RGV, anexo X, 2, tabla de remolques y semirremolques",
    "effective": "1999-07-26",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.33.0",
    "status": "published",
    "illustration": {
      "src": "figures/reflectors-trailer-front.svg",
      "alt": "Варианты A, B и C слева направо. Круглые отражатели янтарного, красного и белого цвета.",
      "solution": false
    },
    "artworkRevision": "0.33.0",
    "visualReview": {
      "src": "figures/reflectors-trailer-front.svg",
      "alt": "Варианты A, B и C слева направо. Круглые отражатели янтарного, красного и белого цвета."
    }
  },
  {
    "id": "lamp-trailer-front-width-boundary",
    "chapter": 12,
    "subtopic": "Передние габариты прицепа",
    "es": "Un remolque no agrícola mide exactamente 1,60 m de ancho. Según la regla general del RGV, ¿qué se establece para sus luces de posición delanteras?",
    "ru": "Ширина несельскохозяйственного прицепа составляет ровно 1,60 м. Что по общему правилу предусмотрено для передних габаритных огней?",
    "options": [
      "Se prohíben",
      "Se permiten, pero son facultativas",
      "Son obligatorias al alcanzar 1,60 m"
    ],
    "optionsRu": [
      "Они запрещены",
      "Они разрешены, но необязательны",
      "Они обязательны при достижении ширины 1,60 м"
    ],
    "explanation": "Передние габариты обязательны при ширине прицепа более 1,60 м. При ширине ровно 1,60 м установка допускается по выбору с учётом требований к конкретной модели.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#a16",
    "article": "RGV, art. 16.5 y 17.5",
    "effective": "1999-07-26",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Решает точное значение ширины, указанное в условии."
    }
  },
  {
    "id": "lamp-front-fog-fitting",
    "chapter": 12,
    "subtopic": "Установка передних противотуманных фар",
    "es": "Un turismo está homologado de origen sin faros antiniebla delanteros. El resto de su alumbrado cumple los requisitos. ¿Debe instalar estos faros solo porque va a utilizar el coche en invierno?",
    "ru": "Легковой автомобиль изначально омологирован без передних противотуманных фар. Остальное освещение соответствует требованиям. Нужно ли устанавливать их только потому, что машина будет использоваться зимой?",
    "options": [
      "Sí, son obligatorios durante todo el invierno",
      "Sí, cuando el vehículo vaya a circular de noche",
      "No, son facultativos con carácter general"
    ],
    "optionsRu": [
      "Да, они обязательны всю зиму",
      "Да, если автомобиль будет ездить ночью",
      "Нет, по общему правилу они необязательны"
    ],
    "explanation": "Передние противотуманные фары для обычного легкового автомобиля необязательны. Зимой дооснащать ими такой автомобиль не требуется.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#a17",
    "article": "RGV, art. 16.1 y 17.1",
    "effective": "1999-07-26",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется обязательность установки, а не распознавание фары."
    }
  },
  {
    "id": "lamp-parking-length-prohibited",
    "chapter": 12,
    "subtopic": "Ограничения стояночных огней",
    "es": "Un camión convencional mide 6,20 m de largo y 1,90 m de ancho. ¿Permite el artículo 17.1 instalarle luces de estacionamiento específicas?",
    "ru": "Обычный грузовой автомобиль имеет длину 6,20 м и ширину 1,90 м. Разрешает ли статья 17.1 установить на него специальные стояночные огни?",
    "options": [
      "No, supera la longitud admitida",
      "Sí, en todos los automóviles son facultativas",
      "Sí, basta con que su anchura sea inferior a 2 m"
    ],
    "optionsRu": [
      "Нет, превышена допустимая длина",
      "Да, на всех автомобилях они необязательны",
      "Да, достаточно ширины менее 2 м"
    ],
    "explanation": "Для предусмотренных статьёй 17.1 стояночных огней необходимо соблюсти одновременно ограничения длины и ширины. Длина 6,20 м превышает предел 6 м, поэтому этот прибор запрещён для описанного автомобиля.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#a17",
    "article": "RGV, art. 17.1",
    "effective": "1999-07-26",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Оба размера даны числами, визуальная оценка не требуется."
    }
  },
  {
    "id": "lamp-side-long-vehicle",
    "chapter": 12,
    "subtopic": "Боковые габариты длинного автомобиля",
    "es": "Un camión con carrocería completa mide 6,40 m de longitud. ¿Exige el RGV luces de posición laterales por superar los 6 m?",
    "ru": "Грузовик с установленным кузовом имеет длину 6,40 м. Обязательны ли при такой длине боковые габаритные огни?",
    "options": [
      "Sí",
      "Solo si transporta mercancías peligrosas",
      "No, nunca son obligatorias en un automóvil"
    ],
    "optionsRu": [
      "Да",
      "Только при перевозке опасных грузов",
      "Нет, они никогда не обязательны на автомобиле"
    ],
    "explanation": "Боковые габаритные огни обязательны при длине свыше 6 м. Исключение для шасси с кабиной без кузова здесь не применяется.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#a16",
    "article": "RGV, art. 16.1",
    "effective": "1999-07-26",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Длина и наличие кузова названы в условии."
    }
  },
  {
    "id": "lamp-rear-fog-single-location",
    "chapter": 12,
    "subtopic": "Расположение задней противотуманной фары",
    "es": "Un turismo lleva un solo antiniebla trasero. Visto desde atrás, ¿qué posiciones permite la tabla general del RGV?",
    "ru": "На легковом автомобиле один задний противотуманный фонарь. Где он может находиться по общей таблице RGV, если смотреть сзади?",
    "options": [
      "En el lado izquierdo o en el centro",
      "Únicamente en el extremo derecho",
      "En cualquiera de los dos extremos, pero no en el centro"
    ],
    "optionsRu": [
      "Слева или по центру",
      "Только на правом краю",
      "С любого края, но не по центру"
    ],
    "explanation": "Один задний противотуманный фонарь можно установить слева или по центру. Два таких фонаря располагают по внешним краям.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#anx",
    "article": "RGV, anexo X, 2, tabla de automóviles",
    "effective": "1999-07-26",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.33.0",
    "status": "published",
    "illustration": {
      "src": "figures/fog-rear-positions.svg",
      "alt": "Вид сзади. На бампере отмечены три места слева, по центру и справа.",
      "solution": false
    },
    "artworkRevision": "0.33.0",
    "visualReview": {
      "src": "figures/fog-rear-positions.svg",
      "alt": "Вид сзади. На бампере отмечены три места слева, по центру и справа."
    }
  },
  {
    "id": "lamp-indicator-colour",
    "chapter": 12,
    "subtopic": "Цвет указателей поворота",
    "es": "Al sustituir un indicador de dirección exterior de un turismo, ¿qué color reglamentario debe emitir?",
    "ru": "При замене наружного указателя поворота легкового автомобиля какой цвет света требуется по правилам?",
    "options": [
      "Rojo",
      "Amarillo auto",
      "Blanco"
    ],
    "optionsRu": [
      "Красный",
      "Янтарный",
      "Белый"
    ],
    "explanation": "Наружные указатели поворота легкового автомобиля излучают янтарный свет с обеих сторон.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#anx",
    "article": "RGV, anexo X, 2, tabla de automóviles",
    "effective": "1999-07-26",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Изображение работающего указателя выдаст его цвет."
    }
  },
  {
    "id": "lamp-motorcycle-position-colour-2025",
    "chapter": 12,
    "subtopic": "Передний габарит мотоцикла",
    "es": "En una motocicleta homologada sin sidecar se sustituye la luz de posición delantera. Según la tabla vigente del RGV, ¿qué colores están admitidos para este dispositivo?",
    "ru": "На омологированном мотоцикле без коляски заменяют передний габаритный огонь. Какие цвета для этого прибора допускает действующая таблица RGV?",
    "options": [
      "Solo blanco",
      "Blanco o ámbar",
      "Blanco o rojo"
    ],
    "optionsRu": [
      "Только белый",
      "Белый или янтарный",
      "Белый или красный"
    ],
    "explanation": "С 24 июля 2025 года таблица RGV допускает белый или янтарный свет переднего габарита мотоцикла. Это правило о цвете габарита, а не ближнего света. При замене прибора следует сохранять соответствие омологации конкретного мотоцикла.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#anx",
    "article": "RGV, anexo X, 2, motocicletas · Orden PJC/780/2025, art. único.3.a",
    "effective": "2025-07-24",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Цвет огня является предметом вопроса."
    }
  },
  {
    "id": "lamp-bicycle-night-colours",
    "chapter": 12,
    "subtopic": "Освещение велосипеда",
    "es": "Una bicicleta está equipada para circular de noche. ¿Qué combinación de colores corresponde a sus luces de posición delantera y trasera?",
    "ru": "Велосипед оснащён для движения ночью. Какое сочетание цветов переднего и заднего габаритных огней соответствует правилам?",
    "options": [
      "Rojo delante y blanco detrás",
      "Amarillo auto en ambos extremos",
      "Blanco delante y rojo detrás"
    ],
    "optionsRu": [
      "Красный спереди, белый сзади",
      "Янтарный с обоих концов",
      "Белый спереди, красный сзади"
    ],
    "explanation": "Передний габарит велосипеда белый, задний красный. Так другие участники могут определить направление движения велосипеда.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#anx",
    "article": "RGV, anexo X, 2, tabla de bicicletas",
    "effective": "1999-07-26",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Раскраска переднего и заднего огней покажет верную комбинацию."
    }
  },
  {
    "id": "lamp-bicycle-pedal-reflectors",
    "chapter": 12,
    "subtopic": "Отражатели на педалях велосипеда",
    "es": "Una bicicleta ordinaria dispone de las luces delantera y trasera reglamentarias y del catadióptrico trasero exigido para circular de noche. ¿Son también obligatorios los catadióptricos de los pedales según el artículo 22.4?",
    "ru": "У обычного велосипеда есть предусмотренные правилами передний и задний огни, а также обязательный задний отражатель для езды ночью. Обязательны ли дополнительно отражатели на педалях по статье 22.4?",
    "options": [
      "Sí, sustituyen a la luz trasera",
      "Sí, pero solo si los pedales son metálicos",
      "No, su instalación es facultativa"
    ],
    "optionsRu": [
      "Да, они заменяют задний фонарь",
      "Да, но только при металлических педалях",
      "Нет, их установка необязательна"
    ],
    "explanation": "Статья 22.4 предусматривает для велосипедов возможность установки отражателей на педалях и спицах. Они повышают заметность, но не заменяют обязательное освещение.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#a22",
    "article": "RGV, art. 22.4",
    "effective": "1999-07-26",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Требуется определить обязательность оборудования, его место указано."
    }
  },
  {
    "id": "lamp-town-dark-dipped",
    "chapter": 12,
    "subtopic": "Освещение в населённом пункте",
    "es": "Circula de noche con un turismo por una calle de un poblado sin iluminación suficiente. No hay niebla ni lluvia. Además de las luces de posición, ¿qué alumbrado debe usar mientras circula?",
    "ru": "Вы едете ночью на легковом автомобиле по плохо освещённой улице населённого пункта. Тумана и дождя нет. Какой свет нужно включить в дополнение к габаритам?",
    "options": [
      "El de carretera como norma general",
      "El de cruce",
      "Basta con las luces de posición"
    ],
    "optionsRu": [
      "Дальний свет по общему правилу",
      "Ближний свет",
      "Достаточно габаритных огней"
    ],
    "explanation": "В населённых пунктах ближний свет необходим ночью даже на недостаточно освещённых улицах. Правило обязательного дальнего света на загородной тёмной дороге здесь не применяется.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a101",
    "article": "RGC, art. 101.1, párrafo segundo",
    "effective": "2004-01-23",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Тип улицы и недостаточность освещения заданы явно. Изображение фар подскажет выбор."
    }
  },
  {
    "id": "tech-reaction-distance-definition",
    "chapter": 14,
    "subtopic": "Путь реакции",
    "es": "Un conductor percibe una caja en su carril. Recorre varios metros antes de pisar el freno. ¿Cómo se llama ese primer tramo del recorrido?",
    "ru": "Водитель замечает коробку на своей полосе. До нажатия педали тормоза машина проезжает несколько метров. Как называется этот первый отрезок?",
    "options": [
      "Distancia de reacción",
      "Distancia de frenado",
      "Distancia de adelantamiento"
    ],
    "optionsRu": [
      "Путь реакции",
      "Тормозной путь",
      "Дистанция обгона"
    ],
    "explanation": "Путь реакции — расстояние от обнаружения опасности до начала торможения. Автомобиль в это время ещё продолжает движение.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/conducir-con-exceso-de-velocidad/",
    "article": "Учебный материал · Путь реакции",
    "effective": "2022-11-30",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.33.0",
    "status": "published",
    "illustration": {
      "src": "figures/distance-notice.svg",
      "alt": "Три момента движения слева направо. Выделен участок от обнаружения опасности до нажатия педали.",
      "solution": false
    },
    "artworkRevision": "0.33.0",
    "visualReview": {
      "src": "figures/distance-notice.svg",
      "alt": "Три момента движения слева направо. Выделен участок от обнаружения опасности до нажатия педали."
    }
  },
  {
    "id": "tech-reaction-distance-calculation",
    "chapter": 14,
    "subtopic": "Расчёт пути реакции",
    "es": "Un turismo circula a 72 km/h y el conductor tarda 1,5 segundos en iniciar la frenada desde que percibe el peligro. Si mantiene esa velocidad durante la reacción, ¿cuántos metros recorre?",
    "ru": "Легковой автомобиль едет со скоростью 72 км/ч. С момента обнаружения опасности до начала торможения проходит 1,5 секунды. Если скорость не меняется, сколько метров проедет машина?",
    "options": [
      "48 m",
      "20 m",
      "30 m"
    ],
    "optionsRu": [
      "48 м",
      "20 м",
      "30 м"
    ],
    "explanation": "72 км/ч — это 20 м/с. За 1,5 секунды автомобиль проедет 30 метров ещё до торможения. Это расчёт для условий задачи, а не универсальная нормативная дистанция.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/conducir-con-exceso-de-velocidad/",
    "article": "Расчёт · Путь реакции",
    "effective": "2022-11-30",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Для расчёта заданы скорость и время."
    }
  },
  {
    "id": "tech-braking-distance-definition",
    "chapter": 14,
    "subtopic": "Тормозной путь",
    "es": "Desde que el conductor empieza a pisar el pedal de freno hasta que el turismo se detiene por completo, ¿qué distancia está recorriendo?",
    "ru": "Как называется расстояние, которое проходит легковой автомобиль от начала нажатия педали тормоза до полной остановки?",
    "options": [
      "Distancia de seguridad",
      "Distancia de frenado",
      "Distancia de reacción"
    ],
    "optionsRu": [
      "Дистанция безопасности",
      "Тормозной путь",
      "Путь реакции"
    ],
    "explanation": "Тормозной путь измеряется от начала торможения до остановки. Путь до нажатия тормоза учитывается отдельно как путь реакции.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/conducir-con-exceso-de-velocidad/",
    "article": "Учебный материал · Тормозной путь",
    "effective": "2022-11-30",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.33.0",
    "status": "published",
    "illustration": {
      "src": "figures/distance-braking.svg",
      "alt": "Три момента движения слева направо. Выделен участок от нажатия педали до остановки.",
      "solution": false
    },
    "artworkRevision": "0.33.0",
    "visualReview": {
      "src": "figures/distance-braking.svg",
      "alt": "Три момента движения слева направо. Выделен участок от нажатия педали до остановки."
    }
  },
  {
    "id": "tech-stopping-distance-sum",
    "chapter": 14,
    "subtopic": "Полный остановочный путь",
    "es": "En una maniobra el turismo recorre 18 m durante la reacción y 32 m desde que el conductor acciona el freno hasta detenerse. ¿Cuál es la distancia total de detención?",
    "ru": "После обнаружения опасности автомобиль проезжает 18 м за время реакции и 32 м от нажатия тормоза до остановки. Чему равен полный остановочный путь?",
    "options": [
      "50 m",
      "32 m",
      "14 m"
    ],
    "optionsRu": [
      "50 м",
      "32 м",
      "14 м"
    ],
    "explanation": "Остановочный путь складывается из пути реакции и тормозного пути. В этом примере 18 м + 32 м = 50 м.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/conducir-con-exceso-de-velocidad/",
    "article": "Расчёт · Остановочный путь",
    "effective": "2022-11-30",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.33.0",
    "status": "published",
    "illustration": {
      "src": "figures/distance-stop.svg",
      "alt": "Три момента движения слева направо. Участки пути до и после нажатия на тормоз составляют 18 и 32 метра.",
      "solution": false
    },
    "artworkRevision": "0.33.0",
    "visualReview": {
      "src": "figures/distance-stop.svg",
      "alt": "Три момента движения слева направо. Участки пути до и после нажатия на тормоз составляют 18 и 32 метра."
    }
  },
  {
    "id": "tech-reaction-delay-same-braking",
    "chapter": 14,
    "subtopic": "Время реакции",
    "es": "Dos conductores circulan a idéntica velocidad con vehículos iguales. Uno tarda más en reaccionar, pero ambos realizan después la misma frenada. ¿Qué componente de la distancia de detención aumenta al reaccionar más tarde?",
    "ru": "Два водителя едут с одинаковой скоростью на одинаковых автомобилях. Один реагирует медленнее, но после начала торможения оба тормозят одинаково. Какая составляющая пути увеличивается у водителя с более поздней реакцией?",
    "options": [
      "Únicamente la distancia de frenado",
      "La distancia de reacción",
      "Ninguna de las dos"
    ],
    "optionsRu": [
      "Только тормозной путь",
      "Путь реакции",
      "Ни одна из двух"
    ],
    "explanation": "При неизменной скорости более длительная реакция означает дополнительные метры до торможения. Даже при одинаковом тормозном пути полный остановочный путь будет больше.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/conducir-con-exceso-de-velocidad/",
    "article": "Учебный материал · Время реакции",
    "effective": "2022-11-30",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Нужно сравнить время реакции при прочих равных условиях."
    }
  },
  {
    "id": "tech-speed-tunnel-vision",
    "chapter": 14,
    "subtopic": "Поле зрения и скорость",
    "es": "Al incrementar mucho la velocidad, un conductor tiene más dificultad para percibir a los usuarios situados en los márgenes de su campo visual. ¿Qué efecto explica ese riesgo?",
    "ru": "При значительном увеличении скорости водителю становится труднее замечать участников движения на периферии поля зрения. Как называется этот эффект?",
    "options": [
      "El aumento de la adherencia",
      "La mejora de la visión periférica",
      "El efecto túnel"
    ],
    "optionsRu": [
      "Увеличение сцепления с дорогой",
      "Улучшение периферического зрения",
      "Туннельный эффект"
    ],
    "explanation": "На высокой скорости полезное поле зрения сужается. Водитель может поздно заметить опасность сбоку. Это называется туннельным эффектом.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/conducir-con-exceso-de-velocidad/",
    "article": "Учебный материал · Туннельный эффект",
    "effective": "2022-11-30",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется название эффекта, рисунок поля зрения подсказал бы его."
    }
  },
  {
    "id": "tech-kinetic-energy-double-speed",
    "chapter": 14,
    "subtopic": "Скорость и энергия столкновения",
    "es": "Si un turismo conserva la misma masa pero duplica su velocidad, ¿qué ocurre con su energía cinética antes de una eventual colisión?",
    "ru": "Если масса автомобиля не меняется, а его скорость удваивается, как изменяется кинетическая энергия перед возможным столкновением?",
    "options": [
      "Se multiplica por dos",
      "Se multiplica por cuatro",
      "Permanece igual"
    ],
    "optionsRu": [
      "Увеличивается в два раза",
      "Увеличивается в четыре раза",
      "Не изменяется"
    ],
    "explanation": "Кинетическая энергия пропорциональна квадрату скорости. При её удвоении энергия увеличивается в четыре раза, что объясняет рост тяжести возможного удара. Это физическая закономерность, не гарантированный прогноз травм.",
    "source": "https://revista.dgt.es/es/reportajes/2019/04ABRIL/0425-Fake-news-velocidad.shtml",
    "article": "Физика · Кинетическая энергия",
    "effective": "2019-04-25",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется зависимость энергии от скорости при постоянной массе."
    }
  },
  {
    "id": "tech-wet-braking-distance",
    "chapter": 14,
    "subtopic": "Торможение на мокром покрытии",
    "es": "Un turismo realiza dos frenadas de emergencia desde la misma velocidad, primero sobre asfalto seco y después sobre el mismo firme mojado. Si la adherencia disminuye con el agua, ¿qué cabe esperar de la segunda frenada?",
    "ru": "Легковой автомобиль экстренно тормозит с одной и той же скорости сначала на сухом, затем на том же мокром асфальте. Если вода уменьшает сцепление, чего следует ожидать во второй попытке?",
    "options": [
      "La misma distancia por mantener la velocidad inicial",
      "Una distancia de frenado mayor",
      "Una distancia de frenado necesariamente menor"
    ],
    "optionsRu": [
      "Того же пути из-за одинаковой начальной скорости",
      "Увеличения тормозного пути",
      "Обязательного уменьшения тормозного пути"
    ],
    "explanation": "Когда сцепление хуже, шины передают меньшую тормозную силу покрытию. Даже при одинаковой начальной скорости для остановки может понадобиться больше пространства.",
    "source": "https://www.dgt.es/comunicacion/noticias/todo-lo-que-necesitas-saber-para-circular-bajo-la-lluvia",
    "article": "Учебный материал · Торможение на мокром покрытии",
    "effective": "2021-12-01",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Показ двух тормозных путей раскроет ответ."
    }
  },
  {
    "id": "tech-aquaplaning-mechanism",
    "chapter": 14,
    "subtopic": "Аквапланирование",
    "es": "Al atravesar agua acumulada, los neumáticos dejan de evacuarla eficazmente y pierden el contacto suficiente con el pavimento. ¿Qué fenómeno describe esa situación?",
    "ru": "При проезде глубокой лужи шины не успевают отводить воду и теряют контакт с дорожным покрытием. Как называется это явление?",
    "options": [
      "Aquaplaning",
      "Fading de los frenos",
      "Efecto túnel"
    ],
    "optionsRu": [
      "Аквапланирование",
      "Снижение эффективности тормозов от перегрева",
      "Туннельный эффект"
    ],
    "explanation": "При аквапланировании слой воды отделяет шину от дорожного покрытия. Возможность передавать силы торможения и поворота резко уменьшается.",
    "source": "https://www.dgt.es/comunicacion/noticias/todo-lo-que-necesitas-saber-para-circular-bajo-la-lluvia",
    "article": "Учебный материал · Аквапланирование",
    "effective": "2021-12-01",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.33.0",
    "status": "published",
    "illustration": {
      "src": "figures/tyre-water-film.svg",
      "alt": "Разрез колеса над покрытием. Между шиной и асфальтом показан слой воды.",
      "solution": false
    },
    "artworkRevision": "0.33.0",
    "visualReview": {
      "src": "figures/tyre-water-film.svg",
      "alt": "Разрез колеса над покрытием. Между шиной и асфальтом показан слой воды."
    }
  },
  {
    "id": "tech-aquaplaning-response",
    "chapter": 14,
    "subtopic": "Действия при аквапланировании",
    "es": "En una recta mojada nota que el coche empieza a flotar sobre una acumulación de agua y no responde bien a la dirección. ¿Qué actuación recomienda la DGT?",
    "ru": "На прямой мокрой дороге автомобиль начинает скользить по скоплению воды и плохо реагирует на руль. Что рекомендует DGT?",
    "options": [
      "Acelerar con fuerza hasta que las ruedas recuperen contacto",
      "Girar el volante de golpe hacia el arcén",
      "Sujetar firmemente el volante, evitar frenar a fondo y corregir suavemente la trayectoria al recuperar el agarre"
    ],
    "optionsRu": [
      "Сильно ускориться до восстановления контакта колёс",
      "Резко повернуть руль к обочине",
      "Крепко держать руль, избегать резкого полного торможения и плавно корректировать траекторию после восстановления сцепления"
    ],
    "explanation": "При аквапланировании DGT рекомендует крепко держать руль, избегать резких поворотов и не нажимать тормоз до упора. После восстановления сцепления плавно скорректируйте траекторию.",
    "source": "https://www.dgt.es/comunicacion/noticias/todo-lo-que-necesitas-saber-para-circular-bajo-la-lluvia",
    "article": "Рекомендация · Аквапланирование",
    "effective": "2021-12-01",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Условия потери сцепления описаны. Вопрос о последовательности действий."
    }
  },
  {
    "id": "tech-wet-leaves-grip",
    "chapter": 14,
    "subtopic": "Мокрая листва",
    "es": "Después de llover, una capa de hojas cubre la entrada a una curva. ¿Por qué conviene extremar la precaución antes de llegar a ella?",
    "ru": "После дождя на входе в поворот лежит мокрая листва. Почему стоит проявить осторожность ещё до поворота?",
    "options": [
      "Aumenta la eficacia del frenado sobre el asfalto",
      "Puede reducir mucho la adherencia de los neumáticos",
      "Garantiza que no hay agua acumulada debajo"
    ],
    "optionsRu": [
      "Она повышает эффективность торможения на асфальте",
      "Она может значительно уменьшить сцепление шин",
      "Она гарантирует отсутствие скопившейся воды под ней"
    ],
    "explanation": "Мокрая листва удерживает влагу и создаёт скользкий слой. Лучше заранее снизить скорость, чтобы не требовать большого сцепления непосредственно на нём.",
    "source": "https://www.dgt.es/comunicacion/noticias/todo-lo-que-necesitas-saber-para-circular-bajo-la-lluvia",
    "article": "Учебный материал · Мокрая листва",
    "effective": "2021-12-01",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Причина риска связана со свойствами мокрой листвы, а не с геометрией поворота."
    }
  },
  {
    "id": "tech-demist-air-conditioning",
    "chapter": 14,
    "subtopic": "Запотевание стекла",
    "es": "Antes de salir en un día frío y lluvioso, el parabrisas está empañado por dentro. El coche dispone de climatización con aire acondicionado. ¿Qué medida ayuda a recuperar la visibilidad?",
    "ru": "Перед выездом в холодный дождливый день лобовое стекло запотело изнутри. В машине есть климатическая система с кондиционером. Что поможет восстановить обзор?",
    "options": [
      "Comenzar a circular mirando solo por una pequeña zona despejada",
      "Dirigir aire templado y deshumidificado hacia el parabrisas",
      "Cerrar todas las salidas de aire y mantener la humedad"
    ],
    "optionsRu": [
      "Начать движение, глядя через маленький незапотевший участок",
      "Направить тёплый осушенный воздух на лобовое стекло",
      "Закрыть все воздуховоды и сохранить влажность"
    ],
    "explanation": "Поток тёплого воздуха с работающим кондиционером помогает убрать влагу со стекла. Начинать движение следует после восстановления достаточного обзора.",
    "source": "https://www.dgt.es/comunicacion/noticias/todo-lo-que-necesitas-saber-para-circular-bajo-la-lluvia",
    "article": "Рекомендация · Запотевание стёкол",
    "effective": "2021-12-01",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Стекло запотело изнутри по условию, положение органов управления зависит от модели."
    }
  },
  {
    "id": "tech-esp-individual-braking",
    "chapter": 14,
    "subtopic": "Электронная стабилизация ESP",
    "es": "Cuando el sistema ESP detecta que el vehículo se aparta de la trayectoria prevista, ¿qué intervención puede realizar para ayudar a estabilizarlo?",
    "ru": "Когда система ESP обнаруживает отклонение автомобиля от заданной траектории, как она может помочь стабилизировать машину?",
    "options": [
      "Accionar selectivamente los frenos de determinadas ruedas",
      "Bloquear de forma permanente la dirección",
      "Aumentar siempre la potencia del motor en todas las ruedas"
    ],
    "optionsRu": [
      "Избирательно тормозить отдельные колёса",
      "Постоянно блокировать рулевое управление",
      "Всегда увеличивать мощность двигателя на всех колёсах"
    ],
    "explanation": "ESP может создавать корректирующий момент с помощью торможения отдельных колёс. Система помогает сохранить устойчивость, но не отменяет физических пределов сцепления.",
    "source": "https://www.dgt.es/comunicacion/noticias/todo-lo-que-necesitas-saber-para-circular-bajo-la-lluvia",
    "article": "Техника · Работа ESP",
    "effective": "2021-12-01",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Выделение колёс на рисунке раскроет принцип работы системы."
    }
  },
  {
    "id": "tech-snow-downhill-engine-brake",
    "chapter": 14,
    "subtopic": "Спуск по снегу",
    "es": "En una bajada nevada transitable, con el turismo equipado para las condiciones y una marcha corta adecuada ya seleccionada, ¿cómo recomienda la DGT controlar la velocidad?",
    "ru": "Спуск покрыт снегом, но открыт для движения. Машина подготовлена к таким условиям, включена подходящая низкая передача. Как DGT рекомендует контролировать скорость?",
    "options": [
      "Bajar en punto muerto y confiar solo en el freno",
      "Acelerar antes de cada curva para mantener el impulso",
      "Aprovechar la retención del motor y frenar con mucha suavidad si hace falta"
    ],
    "optionsRu": [
      "Спускаться на нейтрали, полагаясь только на тормоз",
      "Ускоряться перед каждым поворотом для сохранения инерции",
      "Использовать торможение двигателем и при необходимости очень плавно тормозить"
    ],
    "explanation": "Подходящая низкая передача помогает контролировать скорость двигателем. На скользком спуске следует избегать резких торможений и внезапных переключений.",
    "source": "https://www.dgt.es/comunicacion/noticias/hielo-y-nieve-con-la-adherencia-al-limite/",
    "article": "Рекомендация · Заснеженный спуск",
    "effective": "2021-12-01",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Направление уклона и выбранная передача известны."
    }
  },
  {
    "id": "tech-snowplow-cleared-road",
    "chapter": 14,
    "subtopic": "После снегоочистителя",
    "es": "Una máquina quitanieves acaba de pasar por una carretera de montaña. El pavimento parece más limpio. ¿Qué conviene tener en cuenta?",
    "ru": "По горной дороге только что прошла снегоуборочная машина. Покрытие выглядит чище. Что стоит учесть?",
    "options": [
      "Ya se puede circular como en seco",
      "Conviene seguir de cerca a la máquina para aprovechar su huella",
      "Puede quedar nieve compactada o hielo con escasa adherencia"
    ],
    "optionsRu": [
      "Теперь можно ехать как по сухому покрытию",
      "Лучше держаться вплотную за машиной, чтобы ехать по её следу",
      "Может остаться слой уплотнённого снега или льда с низким сцеплением"
    ],
    "explanation": "После прохода снегоочистителя на дороге может оставаться плотный снег или тонкий лёд. Не считайте внешне очищенное покрытие автоматически безопасным.",
    "source": "https://www.dgt.es/comunicacion/noticias/hielo-y-nieve-con-la-adherencia-al-limite/",
    "article": "Рекомендация · После снегоочистителя",
    "effective": "2021-12-01",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется скрытый риск. Рисунок оставшегося льда раскроет ответ."
    }
  },
  {
    "id": "beacon-amber-all-directions",
    "chapter": 15,
    "subtopic": "Свет аварийного маячка",
    "es": "¿Qué color y cobertura horizontal debe tener la señal luminosa de una baliza V-16 reglamentaria?",
    "ru": "Какого цвета должен быть свет маячка V-16 и какой сектор по горизонтали он должен охватывать?",
    "options": [
      "Luz amarillo auto intermitente con cobertura de 360°",
      "Luz blanca intermitente con cobertura de 360°",
      "Luz amarillo auto intermitente con cobertura de 180°"
    ],
    "optionsRu": [
      "Мигающий янтарный свет с охватом 360°",
      "Мигающий белый свет с охватом 360°",
      "Мигающий янтарный свет с охватом 180°"
    ],
    "explanation": "Маячок V-16 должен излучать мигающий янтарный свет во всех направлениях по горизонтали. Это соответствует охвату 360°.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#v-16",
    "article": "RGV, anexo XI, V-16, 2, 3.a y 3.e",
    "effective": "2021-07-01",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Цвет и сектор света входят в ответ."
    }
  },
  {
    "id": "beacon-minimum-light-duration",
    "chapter": 15,
    "subtopic": "Длительность работы V-16",
    "es": "Una baliza V-16 conectada se activa tras una avería. ¿Durante cuánto tiempo como mínimo debe poder mantener la intensidad luminosa reglamentaria?",
    "ru": "Подключённый маячок V-16 включают после поломки. В течение какого минимального времени он должен сохранять предусмотренную нормой интенсивность света?",
    "options": [
      "5 minutos",
      "10 minutos",
      "30 minutos"
    ],
    "optionsRu": [
      "5 минут",
      "10 минут",
      "30 минут"
    ],
    "explanation": "Технические требования к V-16 предусматривают сохранение нормативной интенсивности не менее 30 минут. Это минимальный показатель прибора, а не установленный срок ожидания помощи.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#v-16",
    "article": "RGV, anexo XI, V-16, 3.b",
    "effective": "2022-12-22",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется продолжительность работы."
    }
  },
  {
    "id": "beacon-autonomous-power",
    "chapter": 15,
    "subtopic": "Питание V-16",
    "es": "El sistema eléctrico del turismo ha quedado inutilizado por una avería. ¿De dónde obtiene energía una V-16 conectada reglamentaria para cumplir su función?",
    "ru": "Электросистема автомобиля перестала работать из-за поломки. Откуда предусмотренный правилами подключённый маячок V-16 получает энергию для выполнения своей функции?",
    "options": [
      "Necesariamente de la batería del turismo mediante un cable",
      "De su propia pila o batería",
      "Exclusivamente de la conexión USB del teléfono"
    ],
    "optionsRu": [
      "Обязательно от аккумулятора автомобиля по кабелю",
      "От собственной батарейки или аккумулятора",
      "Исключительно через USB телефона"
    ],
    "explanation": "Маячок должен иметь автономное питание. Возможность подзарядки в автомобиле не означает, что во время применения устройство зависит от исправности электросети автомобиля.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#v-16",
    "article": "RGV, anexo XI, V-16, 3, alimentación",
    "effective": "2021-07-01",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Разрез маячка покажет источник питания."
    }
  },
  {
    "id": "beacon-official-model-list",
    "chapter": 15,
    "subtopic": "Проверка сертификации V-16",
    "es": "Dos balizas anuncian conectividad y tienen aspecto similar. ¿Qué fuente oficial permite verificar la marca y el modelo de una V-16 antes de comprarla?",
    "ru": "Два похожих маячка рекламируют как подключённые. По какому официальному источнику можно проверить марку и модель V-16 перед покупкой?",
    "options": [
      "En la lista oficial de dispositivos publicada por la DGT",
      "Únicamente en los comentarios de otros compradores",
      "En el listado de los productos más vendidos de una tienda"
    ],
    "optionsRu": [
      "В официальном перечне устройств, опубликованном DGT",
      "Только в отзывах других покупателей",
      "В списке самых продаваемых товаров магазина"
    ],
    "explanation": "DGT публикует перечень марок и моделей, отвечающих требованиям V-16. Перед покупкой полезно сверить с ним точную модель. Одного упоминания связи в рекламе недостаточно.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#v-16",
    "article": "RGV, anexo XI, V-16, 7",
    "effective": "2021-07-01",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Вопрос о проверке модели по перечню."
    }
  },
  {
    "id": "beacon-exclusive-function",
    "chapter": 15,
    "subtopic": "Назначение подключённого маячка",
    "es": "Un fabricante anuncia que la misma baliza V-16 reglamentaria incorpora además una función de alarma antirrobo para el uso cotidiano. ¿Admite el apartado 9 esa función adicional en el dispositivo de preseñalización?",
    "ru": "Производитель заявляет, что нормативный маячок V-16 дополнительно работает как автомобильная противоугонная сигнализация. Допускает ли пункт 9 такую дополнительную функцию в устройстве предупреждения об опасности?",
    "options": [
      "Sí, si la alarma funciona únicamente cuando el motor está apagado",
      "Sí, cualquier función adicional está permitida",
      "No, su finalidad está limitada a señalizar el vehículo y remitir su ubicación"
    ],
    "optionsRu": [
      "Да, если сигнализация работает только при выключенном двигателе",
      "Да, разрешены любые дополнительные функции",
      "Нет, назначение ограничено обозначением автомобиля и передачей его местоположения"
    ],
    "explanation": "Пункт 9 ограничивает функции V-16 обозначением аварийного автомобиля и передачей его координат DGT. Противоугонная сигнализация — другое назначение.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826#v-16",
    "article": "RGV, anexo XI, V-16, 9",
    "effective": "2022-12-22",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется допустимость функции."
    }
  },
  {
    "id": "aid-pas-order",
    "chapter": 15,
    "subtopic": "Алгоритм PAS",
    "es": "Como primer testigo de una colisión, puede actuar sin exponerse a un peligro inmediato. ¿En qué orden se organiza la conducta PAS?",
    "ru": "Вы первый очевидец столкновения и можете действовать без непосредственной опасности для себя. В каком порядке построен алгоритм PAS?",
    "options": [
      "Proteger, avisar y socorrer",
      "Socorrer, proteger y avisar",
      "Avisar, socorrer y proteger"
    ],
    "optionsRu": [
      "Обеспечить безопасность, вызвать помощь, оказать помощь",
      "Оказать помощь, обеспечить безопасность, вызвать помощь",
      "Вызвать помощь, оказать помощь, обеспечить безопасность"
    ],
    "explanation": "По алгоритму PAS сначала обеспечьте безопасность, затем вызовите экстренные службы и окажите посильную помощь с учётом своей подготовки.",
    "source": "https://www.dgt.es/muevete-con-seguridad/que-hacer-ante-un-accidente-de-trafico",
    "article": "Рекомендация PAS · Порядок действий",
    "effective": "2022-11-30",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется последовательность действий."
    }
  },
  {
    "id": "aid-ignition-risk",
    "chapter": 15,
    "subtopic": "Источники возгорания",
    "es": "En una colisión se aprecia olor a combustible. Un acompañante se dispone a encender un cigarrillo cerca de los vehículos. ¿Qué actuación es apropiada?",
    "ru": "После столкновения чувствуется запах топлива. Пассажир собирается закурить рядом с автомобилями. Как поступить?",
    "options": [
      "Pedirle desde un lugar seguro que no fume y avisar al 112 del riesgo",
      "Acercarse para localizar la fuga antes de avisar",
      "Permitirlo mientras no se vea fuego"
    ],
    "optionsRu": [
      "Из безопасного места попросить его не курить и предупредить 112 об опасности",
      "Сначала подойти и найти место утечки, затем предупредить об опасности",
      "Разрешить, пока не видно огня"
    ],
    "explanation": "Пары топлива могут воспламениться даже без видимого огня. Оставаясь в безопасном месте, предупредите окружающих об опасности и сообщите о ней в службу 112.",
    "source": "https://www.dgt.es/muevete-con-seguridad/que-hacer-ante-un-accidente-de-trafico",
    "article": "Рекомендация PAS · Защита, п. 6",
    "effective": "2022-11-30",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Запах топлива и намерение пассажира указаны словами."
    }
  },
  {
    "id": "aid-unstable-vehicle",
    "chapter": 15,
    "subtopic": "Нестабильный автомобиль",
    "es": "Un coche accidentado ha quedado inclinado e inestable junto a un desnivel. Usted carece de formación de rescate y ya ha alertado a emergencias. ¿Debe meterse en él para sacar por su cuenta a una persona atrapada?",
    "ru": "Автомобиль после ДТП накренился на краю обрыва и может опрокинуться. Вы не обучены спасательным работам и уже вызвали экстренные службы. Следует ли самостоятельно залезать внутрь, чтобы извлечь застрявшего человека?",
    "options": [
      "Sí, si otra persona sostiene la puerta",
      "Sí, aunque el vehículo pueda volcar",
      "No, espere en un lugar seguro y comunique la inestabilidad"
    ],
    "optionsRu": [
      "Да, если другой человек держит дверь",
      "Да, даже если автомобиль может опрокинуться",
      "Нет, оставайтесь в безопасном месте и сообщите о неустойчивости"
    ],
    "explanation": "Неустойчивый автомобиль может сместиться и травмировать очевидца и пострадавшего. Сообщите об опасности диспетчеру и дождитесь спасателей в безопасном месте.",
    "source": "https://www.dgt.es/muevete-con-seguridad/que-hacer-ante-un-accidente-de-trafico",
    "article": "Рекомендация PAS · Помощь, п. 3",
    "effective": "2022-11-30",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.33.0",
    "status": "published",
    "illustration": {
      "src": "figures/rescue-unstable-car.svg",
      "alt": "Автомобиль накренился на краю обрыва. Под правой частью машины откос.",
      "solution": false
    },
    "artworkRevision": "0.33.0",
    "visualReview": {
      "src": "figures/rescue-unstable-car.svg",
      "alt": "Автомобиль накренился на краю обрыва. Под правой частью машины откос."
    }
  },
  {
    "id": "aid-external-bleeding-pressure",
    "chapter": 15,
    "subtopic": "Наружное кровотечение",
    "es": "El lugar ya es seguro y ha avisado al 112. Una persona tiene una herida en el antebrazo que sangra abundantemente, sin objetos clavados. Tiene formación en primeros auxilios, guantes puestos y gasas limpias. ¿Qué medida inicial es adecuada para controlar el sangrado?",
    "ru": "Место ДТП безопасно, служба 112 вызвана. У пострадавшего сильное кровотечение из раны предплечья без застрявших предметов. Вы обучены первой помощи, надели перчатки и подготовили чистую марлю. С чего начать остановку кровотечения?",
    "options": [
      "Retirar continuamente el apósito para comprobar si sigue sangrando",
      "Lavar la herida durante varios minutos antes de controlar el sangrado",
      "Aplicar presión directa sobre la herida con material limpio"
    ],
    "optionsRu": [
      "Постоянно снимать повязку для проверки кровотечения",
      "Промывать рану несколько минут до остановки кровотечения",
      "Прижать рану чистым материалом"
    ],
    "explanation": "В этой ситуации прижмите рану через чистую марлю. Сохраняйте давление, не приподнимайте марлю для постоянных проверок и следуйте указаниям диспетчера 112.",
    "source": "https://www.dgt.es/muevete-con-seguridad/que-hacer-ante-un-accidente-de-trafico",
    "article": "Первая помощь · PAS, п. 5",
    "effective": "2022-11-30",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Все условия для выбора меры первой помощи заданы. Показ приёма выдаст ответ."
    }
  },
  {
    "id": "aid-cold-protection",
    "chapter": 15,
    "subtopic": "Защита пострадавшего от холода",
    "es": "Una persona herida permanece inmóvil esperando al equipo sanitario. Hace frío y dispone de una manta que puede colocar sin moverla ni dificultar su respiración. ¿Es conveniente utilizarla?",
    "ru": "Пострадавший неподвижно ожидает медиков. Холодно, и у вас есть одеяло, которое можно накинуть, не перемещая человека и не затрудняя дыхание. Стоит ли его использовать?",
    "options": [
      "Sí, para proteger a la víctima del frío",
      "Solo después de sentarla",
      "No, conviene dejarla destapada hasta que llegue el equipo sanitario"
    ],
    "optionsRu": [
      "Да, чтобы защитить пострадавшего от холода",
      "Только после того, как пострадавшего посадят",
      "Нет, до прибытия медиков лучше оставить пострадавшего без одеяла"
    ],
    "explanation": "Пострадавшего следует защищать от переохлаждения, не перемещая без необходимости. Не закрывайте дыхательные пути и наблюдайте за состоянием до прибытия помощи.",
    "source": "https://www.dgt.es/muevete-con-seguridad/que-hacer-ante-un-accidente-de-trafico",
    "article": "Первая помощь · PAS, п. 8",
    "effective": "2022-11-30",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Вопрос о целесообразности укрывания. Положение пострадавшего определено."
    }
  },
  {
    "id": "aid-call-trapped-person",
    "chapter": 15,
    "subtopic": "Информация диспетчеру 112",
    "es": "Al llamar al 112 ya ha indicado dónde ocurrió la colisión. Observa que una persona está atrapada en el habitáculo. ¿Debe comunicar también ese dato?",
    "ru": "При звонке 112 вы уже сообщили место столкновения. Вы замечаете, что один человек заблокирован в салоне. Нужно ли сообщить и об этом?",
    "options": [
      "No, hasta que se conozca el nombre de la víctima",
      "No, solo interesa la dirección",
      "Sí, permite prever medios de rescate adecuados"
    ],
    "optionsRu": [
      "Нет, пока неизвестно имя пострадавшего",
      "Нет, важен только адрес",
      "Да, это позволяет направить подходящие средства спасения"
    ],
    "explanation": "Информация о заблокированном человеке помогает определить необходимость специального спасательного оборудования. Сообщайте наблюдаемые факты, не подвергая себя риску.",
    "source": "https://www.dgt.es/muevete-con-seguridad/que-hacer-ante-un-accidente-de-trafico",
    "article": "Рекомендация · 112, особые обстоятельства",
    "effective": "2022-11-30",
    "reviewed": "2026-12-12",
    "answer": 2,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Факт блокировки известен, проверяется содержание сообщения."
    }
  },
  {
    "id": "aid-call-contact-number",
    "chapter": 15,
    "subtopic": "Обратная связь с 112",
    "es": "Después de dar los datos del accidente, el operador del 112 puede necesitar aclaraciones. ¿Qué dato de contacto recomienda facilitar la DGT?",
    "ru": "После передачи сведений о ДТП оператору 112 могут понадобиться уточнения. Какие контактные данные рекомендует предоставить DGT?",
    "options": [
      "Solo el número de la póliza del vehículo accidentado",
      "Un número de teléfono por el que puedan volver a contactar",
      "Solo el número de teléfono de la compañía de seguros"
    ],
    "optionsRu": [
      "Только номер страхового полиса аварийного автомобиля",
      "Номер телефона для обратной связи",
      "Только номер телефона страховой компании"
    ],
    "explanation": "Номер для обратной связи позволяет диспетчеру запросить уточнения или дать дополнительные указания. Номер полиса или страховой компании не заменяет контакт с очевидцем.",
    "source": "https://www.dgt.es/muevete-con-seguridad/que-hacer-ante-un-accidente-de-trafico",
    "article": "Рекомендация · 112, обратная связь",
    "effective": "2022-11-30",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется состав контактных данных."
    }
  },
  {
    "id": "aid-call-count-observed",
    "chapter": 15,
    "subtopic": "Количество пострадавших",
    "es": "Desde un lugar seguro ve dos vehículos implicados y tres personas aparentemente heridas. Al informar al 112 no puede saber aún si hay más víctimas. ¿Cómo debe transmitirlo?",
    "ru": "Из безопасного места вы видите два автомобиля, участвовавших в ДТП, и трёх предположительно пострадавших. Пока неизвестно, есть ли ещё пострадавшие. Как сообщить это 112?",
    "options": [
      "Indicar lo que ha observado y aclarar que el número puede ser provisional",
      "Esperar a conocer el número definitivo antes de dar cifras",
      "Dar el número de vehículos y omitir los posibles heridos hasta confirmar sus lesiones"
    ],
    "optionsRu": [
      "Сообщить наблюдаемые данные и уточнить, что количество может быть предварительным",
      "Дождаться точного подсчёта и только тогда называть числа",
      "Назвать число машин, но умолчать о возможных пострадавших до подтверждения травм"
    ],
    "explanation": "Диспетчеру нужны число вовлечённых автомобилей и сведения о пострадавших. Если информация неполная, обозначьте неопределённость, не придумывая фактов.",
    "source": "https://www.dgt.es/muevete-con-seguridad/que-hacer-ante-un-accidente-de-trafico",
    "article": "Рекомендация · 112, машины и пострадавшие",
    "effective": "2022-11-30",
    "reviewed": "2026-12-12",
    "answer": 0,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Числа даны. Вопрос о передаче предварительных данных."
    }
  },
  {
    "id": "aid-professional-handover",
    "chapter": 15,
    "subtopic": "Передача помощи специалистам",
    "es": "Ya ha llegado el equipo de emergencias y ha asumido la atención a los heridos. Como testigo que estaba ayudando, ¿qué actuación recomienda la DGT?",
    "ru": "Экстренные службы прибыли и уже помогают пострадавшим. Как DGT рекомендует действовать очевидцу, который до этого оказывал помощь?",
    "options": [
      "Mover a las víctimas antes de que los sanitarios las valoren",
      "Dejar que los profesionales dirijan la intervención y colaborar según sus indicaciones",
      "Continuar las maniobras por su cuenta aunque le pidan que se aparte"
    ],
    "optionsRu": [
      "Переместить пострадавших до оценки медиками",
      "Предоставить специалистам руководство работами и содействовать по их указаниям",
      "Продолжать самостоятельные действия, даже если просят отойти"
    ],
    "explanation": "После прибытия профессиональных служб они руководят медицинской и спасательной помощью. Очевидец передаёт нужную информацию и не мешает работе.",
    "source": "https://www.dgt.es/muevete-con-seguridad/que-hacer-ante-un-accidente-de-trafico",
    "article": "Рекомендация PAS · Прибытие спасателей",
    "effective": "2022-11-30",
    "reviewed": "2026-12-12",
    "answer": 1,
    "revision": "0.33.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется роль очевидца после передачи помощи специалистам."
    }
  },
  {
    "id": "signrule-temporary-before-signal",
    "chapter": 8,
    "subtopic": "Приоритет временных знаков",
    "es": "En unas obras, una barrera provisional cierra el paso aunque el semáforo sigue en verde. No hay agente. ¿Qué indicación prevalece?",
    "ru": "На участке дорожных работ временное ограждение закрывает проезд, хотя светофор показывает зелёный. Регулировщика нет. Какое указание имеет приоритет?",
    "options": [
      "El semáforo verde en todo caso",
      "La del semáforo si no hay operarios en la calzada",
      "La del balizamiento circunstancial"
    ],
    "optionsRu": [
      "Зелёному светофору в любом случае",
      "Светофора, если на проезжей части нет рабочих",
      "Временного ограждения"
    ],
    "explanation": "Временное ограждение, меняющее обычный порядок движения, имеет приоритет перед светофором. Даже при зелёном сигнале въезжать на закрытый участок нельзя.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a133",
    "article": "RGC, art. 133.1.b–c y 133.2",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/works-signal-barrier.svg",
      "alt": "Зелёный сигнал светофора и поперечное временное ограждение у дорожных работ.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/works-signal-barrier.svg",
      "alt": "Зелёный сигнал светофора и поперечное временное ограждение у дорожных работ."
    }
  },
  {
    "id": "signrule-vertical-over-mark",
    "chapter": 8,
    "subtopic": "Знак и разметка",
    "es": "Fuera de poblado, una señal vertical fija de 40 y una marca vial blanca de 60 coinciden en el mismo punto y se aplican al mismo carril. Sin otra limitación, ¿qué máximo rige para un turismo?",
    "ru": "За городом в одном месте на одной полосе действуют постоянный вертикальный знак 40 и белая разметка 60. Других ограничений нет. Какова максимальная скорость легкового автомобиля?",
    "options": [
      "50 km/h",
      "60 km/h",
      "40 km/h"
    ],
    "optionsRu": [
      "50 км/ч",
      "60 км/ч",
      "40 км/ч"
    ],
    "explanation": "При противоречии вертикального знака и обычной дорожной разметки приоритет имеет вертикальный знак. Действует ограничение 40 км/ч.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a133",
    "article": "RGC, art. 133.1.d–e y 133.2",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/limit-sign-and-mark.svg",
      "alt": "Вертикальный знак 40 и белая разметка 60 на одном поперечном сечении дороги.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/limit-sign-and-mark.svg",
      "alt": "Вертикальный знак 40 и белая разметка 60 на одном поперечном сечении дороги."
    }
  },
  {
    "id": "signrule-same-type-strict",
    "chapter": 8,
    "subtopic": "Противоречие однотипных знаков",
    "es": "Dos señales verticales fijas del mismo tipo se contradicen. Ambas son aplicables a la vez al mismo carril fuera de poblado. Una limita a 50 y la otra a 70 km/h. Sin otras restricciones, ¿qué límite prevalece?",
    "ru": "Два постоянных вертикальных знака одного типа за городом противоречат друг другу. Оба одновременно относятся к одной полосе. Один ограничивает скорость до 50 км/ч, другой до 70 км/ч. Других ограничений нет. Какой предел действует?",
    "options": [
      "70 km/h",
      "50 km/h",
      "60 km/h"
    ],
    "optionsRu": [
      "70 км/ч",
      "50 км/ч",
      "60 км/ч"
    ],
    "explanation": "При противоречии сигналов одного типа применяется более строгое требование. В данном случае это 50 км/ч.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a133",
    "article": "RGC, art. 133.2",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.34.0",
    "status": "published",
    "visualReview": {
      "reason": "Заданы одновременно действующие ограничения одного типа. Рисунок с разными местами установки ввёл бы лишнее условие."
    }
  },
  {
    "id": "signrule-left-straight-conflict",
    "chapter": 8,
    "subtopic": "Сигналы по сторонам дороги",
    "es": "Se dispone a seguir de frente en un cruce. Los semáforos circulares situados inmediatamente a su izquierda y derecha muestran rojo y verde respectivamente. No hay agente ni señales elevadas sobre la calzada. ¿Qué señal le corresponde obedecer?",
    "ru": "Вы собираетесь ехать прямо на перекрёстке. Слева от вас горит круглый красный сигнал светофора, справа — круглый зелёный. Над проезжей частью сигналов нет, регулировщика нет. Какому светофору подчиниться?",
    "options": [
      "Al de la derecha, que está verde",
      "A cualquiera de los dos al seguir de frente",
      "Al de la izquierda, que está rojo"
    ],
    "optionsRu": [
      "Правому, показывающему зелёный",
      "Любому из двух при движении прямо",
      "Левому, показывающему красный"
    ],
    "explanation": "Если правый и левый светофоры дают разные указания, для движения прямо или налево соблюдают указание слева. Для правого поворота в этой ситуации применяется правый сигнал.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a132",
    "article": "RGC, art. 132.3",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/two-side-lights.svg",
      "alt": "Слева горит красный сигнал, справа зелёный. Автомобиль подъезжает снизу.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/two-side-lights.svg",
      "alt": "Слева горит красный сигнал, справа зелёный. Автомобиль подъезжает снизу."
    }
  },
  {
    "id": "signrule-panel-period",
    "chapter": 8,
    "subtopic": "Табличка времени действия",
    "es": "Una señal de prohibición de estacionar lleva un panel que limita expresamente su aplicación a los lunes de 8 a 14 h. Es martes a las 10 h. No hay ninguna otra restricción. ¿Prohíbe esa señal estacionar ahora?",
    "ru": "Под знаком запрета стоянки табличка прямо ограничивает его действие понедельником с 8 до 14 часов. Сейчас вторник, 10 утра. Других ограничений нет. Запрещает ли этот знак стоянку сейчас?",
    "options": [
      "Sí, la señal siempre prohíbe estacionar",
      "No, está fuera del período indicado",
      "Sí, porque son las diez"
    ],
    "optionsRu": [
      "Да, знак запрещает стоянку постоянно",
      "Нет, сейчас запрет не действует",
      "Да, поскольку сейчас десять часов"
    ],
    "explanation": "Дополнительная табличка может ограничивать действие знака определёнными днями и часами. Во вторник указанное ограничение не действует, но общие правила стоянки сохраняются.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a137",
    "article": "RGC, art. 137.2",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/parking-hours-panel.svg",
      "alt": "Знак запрета стоянки и табличка LUNES 8–14 h.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/parking-hours-panel.svg",
      "alt": "Знак запрета стоянки и табличка LUNES 8–14 h."
    }
  },
  {
    "id": "signrule-advertising-obscures",
    "chapter": 8,
    "subtopic": "Видимость сигнализации",
    "es": "El dueño de un comercio quiere colocar un anuncio que tapa parcialmente una señal oficial de tráfico. ¿Puede hacerlo si el anuncio no ocupa espacio de la calzada?",
    "ru": "Владелец магазина хочет установить рекламу, частично закрывающую официальный дорожный знак. Можно ли это сделать, если реклама не занимает проезжую часть?",
    "options": [
      "Sí, si el anuncio solo se ilumina de día",
      "Sí, porque no invade la calzada",
      "No, no debe reducir la visibilidad de la señal"
    ],
    "optionsRu": [
      "Да, если реклама освещается только днём",
      "Да, поскольку она не занимает проезжую часть",
      "Нет, нельзя ухудшать видимость знака"
    ],
    "explanation": "Нельзя размещать предметы и объявления, которые делают дорожные сигналы хуже видимыми или создают путаницу. Наличие свободной проезжей части не отменяет запрета.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a140",
    "article": "RGC, art. 140.3",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.34.0",
    "status": "published",
    "visualReview": {
      "reason": "Факт частичного закрытия знака задан. Распознавать его тип для ответа не нужно."
    }
  },
  {
    "id": "marking-roadworks-new-yellow",
    "chapter": 8,
    "subtopic": "Разметка при ремонте",
    "es": "En una carretera en obras van a pintar nuevas marcas para organizar el tráfico provisionalmente. ¿De qué color deben ser esas nuevas marcas según el catálogo?",
    "ru": "На ремонтируемой дороге наносят новую разметку для временной организации движения. Какого цвета она должна быть согласно каталогу?",
    "options": [
      "Azul",
      "Amarillo",
      "Blanco obligatoriamente"
    ],
    "optionsRu": [
      "Синего",
      "Жёлтого",
      "Обязательно белого"
    ],
    "explanation": "В зоне дорожных работ новую разметку наносят жёлтым цветом. Прежняя белая разметка может остаться, если продолжает действовать.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#ani",
    "article": "RGC, anexo I, 5.2, § 2",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.34.0",
    "status": "published",
    "visualReview": {
      "reason": "Цвет будущей разметки и есть предмет вопроса. Изображение готовой линии выдало бы ответ."
    }
  },
  {
    "id": "marking-dashed-straddle",
    "chapter": 8,
    "subtopic": "Движение по прерывистой линии",
    "es": "Su carril es suficientemente ancho. Quiere continuar durante varios kilómetros pisando la línea discontinua que lo separa del siguiente carril, sin realizar ninguna maniobra. ¿Es correcto?",
    "ru": "Ваша полоса достаточно широкая. Вы хотите несколько километров ехать по прерывистой линии между полосами, не выполняя манёвр. Правильно ли это?",
    "options": [
      "No, debe circular dentro de su carril",
      "Sí, porque la línea no es continua",
      "Sí, si no hay vehículos detrás"
    ],
    "optionsRu": [
      "Нет, нужно ехать в пределах своей полосы",
      "Да, потому что линия прерывистая",
      "Да, если сзади нет машин"
    ],
    "explanation": "Прерывистую линию можно пересечь при разрешённом манёвре. Ехать по ней можно лишь тогда, когда это необходимо из-за ширины полос и безопасно.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#ani",
    "article": "RGC, anexo I, 5.2, § 4.1 M-1.1–M-1.3",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/dashed-straddle.svg",
      "alt": "Автомобиль движется вдоль прерывистой линии между двумя широкими полосами.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/dashed-straddle.svg",
      "alt": "Автомобиль движется вдоль прерывистой линии между двумя широкими полосами."
    }
  },
  {
    "id": "marking-double-continuous-equivalence",
    "chapter": 8,
    "subtopic": "Двойная сплошная",
    "es": "¿Qué diferencia existe, en cuanto a su significado general, entre dos líneas longitudinales continuas paralelas y una sola línea longitudinal continua que separa sentidos?",
    "ru": "Различается ли общее значение одинарной и двойной сплошных линий, разделяющих встречные направления?",
    "options": [
      "Tienen el mismo significado general",
      "La doble se aplica únicamente a camiones",
      "La doble permite adelantar a motos"
    ],
    "optionsRu": [
      "Имеют одинаковое общее значение",
      "Двойная относится только к грузовикам",
      "Двойная разрешает обгонять мотоциклы"
    ],
    "explanation": "У одинарной и двойной сплошных линий одинаковое значение. Пересекать их можно лишь в предусмотренных правилами исключительных случаях.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#ani",
    "article": "RGC, anexo I, 5.2, § 4.1 M-2.1–M-2.3",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/solid-line-pair.svg",
      "alt": "Две дороги с противоположными направлениями движения. Слева одна осевая линия, справа две.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/solid-line-pair.svg",
      "alt": "Две дороги с противоположными направлениями движения. Слева одна осевая линия, справа две."
    }
  },
  {
    "id": "marking-edge-emergency-crossing",
    "chapter": 8,
    "subtopic": "Краевая сплошная",
    "es": "Una avería obliga a sacar el turismo de la calzada. Puede hacerlo con seguridad hacia el arcén, delimitado por una línea continua de borde. ¿Puede cruzar esa línea por la emergencia?",
    "ru": "Поломка требует вывести автомобиль с проезжей части. Можно безопасно съехать на обочину, отделённую сплошной краевой линией. Разрешено ли пересечь её в аварийной ситуации?",
    "options": [
      "No, nunca puede cruzar una línea de borde continua",
      "Solo si se convierte en discontinua",
      "Sí, si es necesario por la emergencia"
    ],
    "optionsRu": [
      "Нет, сплошную краевую линию нельзя пересекать никогда",
      "Только если она становится прерывистой",
      "Да, если это необходимо из-за аварийной ситуации"
    ],
    "explanation": "Сплошная краевая линия не равнозначна осевой сплошной. Её можно пересечь при необходимости занять обочину из-за аварийной ситуации. Это не разрешает обычную езду по обочине.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#ani",
    "article": "RGC, anexo I, 5.2, § 4.1 M-2.1–M-2.3 y M-2.5–M-2.7",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/solid-edge-shoulder.svg",
      "alt": "Справа от жёлтого автомобиля проходит сплошная краевая линия. За ней широкая обочина.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/solid-edge-shoulder.svg",
      "alt": "Справа от жёлтого автомобиля проходит сплошная краевая линия. За ней широкая обочина."
    }
  },
  {
    "id": "marking-paired-return-after-pass",
    "chapter": 8,
    "subtopic": "Возвращение после обгона",
    "es": "El turismo amarillo inició legalmente un adelantamiento desde el lado discontinuo de una marca formada por una línea continua y otra discontinua que separan sentidos. Al terminar, el conductor debe atravesar la línea continua para regresar. ¿Está permitido atravesarla si el regreso es seguro?",
    "ru": "Жёлтый автомобиль законно начал обгон со стороны прерывистой линии комбинированной разметки, разделяющей встречные направления. Для возвращения в свою полосу после обгона нужно пересечь сплошную. Разрешено ли это, если возвращение безопасно?",
    "options": [
      "No, debe seguir en sentido contrario hasta otra marca",
      "Sí, para volver al carril tras ese adelantamiento",
      "Solo cuando otro conductor le haga señales"
    ],
    "optionsRu": [
      "Нет, нужно продолжать движение по встречной полосе до другой разметки",
      "Да, чтобы вернуться в свою полосу после этого обгона",
      "Только если другой водитель подаст сигнал"
    ],
    "explanation": "При таком сочетании линий разрешено вернуться в исходную полосу после обгона, законно начатого со стороны прерывистой. То же относится к отказу от начатого обгона. Возвращение должно быть безопасным.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#ani",
    "article": "RGC, anexo I, 5.2, § 4.1 M-3.1–M-3.3",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/paired-return.svg",
      "alt": "Жёлтый автомобиль обгоняет синий. Слева от оси сплошная линия, справа прерывистая. Оба едут вверх.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/paired-return.svg",
      "alt": "Жёлтый автомобиль обгоняет синий. Слева от оси сплошная линия, справа прерывистая. Оба едут вверх."
    }
  },
  {
    "id": "marking-guide-access-interruption",
    "chapter": 8,
    "subtopic": "Разрыв сплошной для въезда",
    "es": "Una marca discontinua de interrupción de línea continua M-1.12 está dispuesta en el acceso a una finca. El giro hacia la finca está permitido y es seguro. ¿Puede atravesarla para girar?",
    "ru": "Короткие штрихи M-1.12 заменяют сплошную линию у въезда на частный участок. Поворот разрешён и безопасен. Можно ли пересечь эту разметку для поворота?",
    "options": [
      "No, todo el tramo se considera continuo",
      "Solo para adelantar, no para girar",
      "Sí, permite atravesar la marca para ese giro"
    ],
    "optionsRu": [
      "Нет, весь участок считается сплошной линией",
      "Только для обгона, но не для поворота",
      "Да, эта разметка позволяет пересечь её для такого поворота"
    ],
    "explanation": "Специальные прерывания сплошной могут обозначать разрешённый въезд или выезд. Они не означают, что весь участок дороги открыт для любого манёвра.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#ani",
    "article": "RGC, anexo I, 5.2, § 4.1 M-1.12",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/access-gap.svg",
      "alt": "У въезда справа сплошная краевая линия сменяется короткими штрихами.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/access-gap.svg",
      "alt": "У въезда справа сплошная краевая линия сменяется короткими штрихами."
    }
  },
  {
    "id": "marking-raised-crosswalk-triangles",
    "chapter": 8,
    "subtopic": "Приподнятый переход",
    "es": "En un paso peatonal, cada franja blanca se prolonga con un triángulo según la marca M-4.3b. ¿Qué característica del paso indica esa marca?",
    "ru": "На пешеходном переходе каждая белая полоса продолжена треугольником согласно разметке M-4.3b. Какую особенность перехода она обозначает?",
    "options": [
      "Que los peatones pierden su prioridad",
      "Que el paso está sobreelevado",
      "Que es de uso exclusivo para bicicletas"
    ],
    "optionsRu": [
      "Что пешеходы теряют преимущество",
      "Что переход приподнят над проезжей частью",
      "Что он предназначен только для велосипедов"
    ],
    "explanation": "Треугольные продолжения полос обозначают приподнятый пешеходный переход. Водителю следует заранее адаптировать скорость и соблюдать приоритет пешеходов.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#ani",
    "article": "RGC, anexo I, 5.2, § 4.2 M-4.3b",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/raised-stripes.svg",
      "alt": "Белые полосы перехода имеют треугольные продолжения со стороны приближающихся машин.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/raised-stripes.svg",
      "alt": "Белые полосы перехода имеют треугольные продолжения со стороны приближающихся машин."
    }
  },
  {
    "id": "marking-arrow-straight-lane-change",
    "chapter": 8,
    "subtopic": "Стрелка прямо",
    "es": "La flecha pintada en su carril indica seguir de frente. El carril contiguo también permite seguir de frente, la separación es discontinua y puede cambiar sin peligro. ¿Prohíbe esa flecha por sí sola el cambio de carril?",
    "ru": "Стрелка на вашей полосе указывает движение прямо. Соседняя полоса также позволяет ехать прямо, разделительная линия прерывистая, перестроение безопасно. Запрещает ли сама стрелка перестроение?",
    "options": [
      "No, si mantiene la dirección y respeta las marcas",
      "Sí, desde la primera flecha de frente",
      "Sí, salvo al acercarse a una intersección"
    ],
    "optionsRu": [
      "Нет, если сохранять направление и соблюдать разметку",
      "Да, начиная с первой стрелки прямо",
      "Да, кроме случая приближения к перекрёстку"
    ],
    "explanation": "Стрелка прямо не запрещает перестроение, если направление движения сохраняется, а продольная разметка и дорожная обстановка позволяют манёвр. Приоритет остаётся за транспортом на занимаемой полосе.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#ani",
    "article": "RGC, anexo I, 5.2, § 4.3 M-5.1, M-5.2 y M-5.6",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/arrows-through-lanes.svg",
      "alt": "В обеих попутных полосах стрелки прямо. Полосы разделены прерывистой линией.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/arrows-through-lanes.svg",
      "alt": "В обеих попутных полосах стрелки прямо. Полосы разделены прерывистой линией."
    }
  },
  {
    "id": "marking-lane-ending-no-priority",
    "chapter": 8,
    "subtopic": "Окончание полосы",
    "es": "La flecha de fin de carril le indica que se desplace a la izquierda. Un turismo circula a su altura por el carril izquierdo. ¿Le concede la flecha prioridad para incorporarse delante de él?",
    "ru": "Стрелка окончания полосы указывает перестроение налево. По левой полосе на вашем уровне едет автомобиль. Даёт ли стрелка преимущество для перестроения перед ним?",
    "options": [
      "Sí, porque su carril termina",
      "No, debe respetar la prioridad del otro vehículo",
      "Sí, en cuanto activa el intermitente"
    ],
    "optionsRu": [
      "Да, поскольку ваша полоса заканчивается",
      "Нет, нужно соблюдать преимущество другого автомобиля",
      "Да, как только включите поворотник"
    ],
    "explanation": "Стрелка показывает, в какую сторону нужно покинуть заканчивающуюся полосу. При перестроении уступите транспорту на соседней полосе и дождитесь безопасного промежутка.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#ani",
    "article": "RGC, anexo I, 5.2, § 4.3 M-5.4",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/lane-taper-left.svg",
      "alt": "Правая полоса заканчивается, на ней стрелка влево. Рядом с жёлтым автомобилем слева едет синий.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/lane-taper-left.svg",
      "alt": "Правая полоса заканчивается, на ней стрелка влево. Рядом с жёлтым автомобилем слева едет синий."
    }
  },
  {
    "id": "marking-return-arrow-no-start",
    "chapter": 8,
    "subtopic": "Стрелка возврата",
    "es": "En una carretera de doble sentido ve una flecha de retorno M-5.5 que anuncia una próxima línea continua. Todavía no ha iniciado el adelantamiento previsto por el carril contrario. ¿Qué debe hacer?",
    "ru": "На дороге с двусторонним движением вы видите стрелку возврата M-5.5, предупреждающую о приближении сплошной линии. Запланированный обгон с выездом на встречную полосу ещё не начат. Что сделать?",
    "options": [
      "Empezar si aún ve una línea discontinua",
      "Desistir de iniciar el adelantamiento",
      "Empezar si el vehículo de delante reduce la velocidad"
    ],
    "optionsRu": [
      "Начать, если пока видна прерывистая линия",
      "Отказаться от начала обгона",
      "Начать, если автомобиль впереди снижает скорость"
    ],
    "explanation": "Стрелка возврата предупреждает о близком начале сплошной. Не начинайте обгон. Если он уже начат, завершите его или безопасно откажитесь от него как можно скорее.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#ani",
    "article": "RGC, anexo I, 5.2, § 4.3 M-5.5",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/return-ahead.svg",
      "alt": "Между встречными полосами изогнутая белая стрелка. Дальше начинается сплошная осевая линия.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/return-ahead.svg",
      "alt": "Между встречными полосами изогнутая белая стрелка. Дальше начинается сплошная осевая линия."
    }
  },
  {
    "id": "marking-stop-single-lane",
    "chapter": 8,
    "subtopic": "STOP на одной полосе",
    "es": "En una calzada de dos carriles delimitados, solo el carril derecho lleva una inscripción STOP. Usted sigue por el izquierdo, que dispone de una ordenación independiente y no tiene ninguna señal de detención. ¿Le obliga a detenerse esa inscripción del carril derecho?",
    "ru": "На дороге две попутные полосы. Надпись STOP и стоп-линия нанесены только на правой. Вы едете по левой, где нет других требований остановиться. Обязывает ли вас остановиться надпись справа?",
    "options": [
      "Sí, pero solo si hay otro turismo en el carril derecho",
      "Sí, afecta siempre a toda la calzada",
      "No, afecta al carril donde está pintada"
    ],
    "optionsRu": [
      "Да, но только если на правой полосе есть автомобиль",
      "Да, она всегда относится ко всей проезжей части",
      "Нет, она относится к полосе, на которой нанесена"
    ],
    "explanation": "Горизонтальный STOP действует на полосу, где нанесён. Другие применимые знаки и общие правила приоритета всё равно необходимо соблюдать.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#ani",
    "article": "RGC, anexo I, 5.2, § 4.4 M-6.3 y M-6.4",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/stop-right-only.svg",
      "alt": "Две попутные полосы. Стоп-линия и надпись STOP находятся справа. Автомобиль едет слева.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/stop-right-only.svg",
      "alt": "Две попутные полосы. Стоп-линия и надпись STOP находятся справа. Автомобиль едет слева."
    }
  },
  {
    "id": "marking-speed-single-lane",
    "chapter": 8,
    "subtopic": "Ограничение на полосе",
    "es": "Conduce un vehículo mixto adaptable sin remolque por una autovía fuera de poblado. Al adelantar por la izquierda ve una marca de 80 solo en el carril derecho. Sin otras restricciones, ¿qué máximo rige en el izquierdo?",
    "ru": "Вы обгоняете по левой полосе загородной скоростной дороги (autovía) на грузопассажирском автомобиле (vehículo mixto adaptable) без прицепа. Разметка 80 нанесена только на правой полосе. Других ограничений нет. Какая максимальная скорость действует на левой?",
    "options": [
      "100 km/h",
      "80 km/h",
      "90 km/h"
    ],
    "optionsRu": [
      "100 км/ч",
      "80 км/ч",
      "90 км/ч"
    ],
    "explanation": "Разметка 80 действует только на правой полосе. Для указанного типа грузопассажирского автомобиля на левой сохраняется общий предел 100 км/ч. Обгон не разрешает превышать этот предел.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#ani",
    "article": "RGC, anexo I, 5.2, § 4.4 M-6.6 y M-6.7 · art. 48.1.a",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/limit-right-only.svg",
      "alt": "Белая разметка 80 в правой полосе. Жёлтое транспортное средство движется в левой полосе.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/limit-right-only.svg",
      "alt": "Белая разметка 80 в правой полосе. Жёлтое транспортное средство движется в левой полосе."
    }
  },
  {
    "id": "marking-chevron-zone-shortcut",
    "chapter": 8,
    "subtopic": "Заштрихованная зона",
    "es": "En una bifurcación, una zona de franjas oblicuas está rodeada por una línea continua. Conduce un turismo sin ninguna emergencia. ¿Puede atravesarla para tomar una salida más directamente?",
    "ru": "На развилке зона косой штриховки обведена сплошной линией. Вы едете на легковом автомобиле, аварийной ситуации нет. Можно ли пересечь её, чтобы напрямую попасть на съезд?",
    "options": [
      "Sí, si usa el intermitente",
      "Sí, si no hay otros vehículos",
      "No, debe seguir por la zona habilitada para circular"
    ],
    "optionsRu": [
      "Да, если включить поворотник",
      "Да, если нет других автомобилей",
      "Нет, нужно двигаться по предназначенной для движения зоне"
    ],
    "explanation": "Въезд на заштрихованную зону, ограниченную сплошной, обычно запрещён. Исключение для обязанных двигаться по обочине к обычному автомобилю в этой ситуации не относится.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#ani",
    "article": "RGC, anexo I, 5.2, § 4.6 M-7.1 y M-7.2",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/exit-hatched-gore.svg",
      "alt": "Между прямым направлением и съездом справа находится заштрихованная зона в сплошном контуре.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/exit-hatched-gore.svg",
      "alt": "Между прямым направлением и съездом справа находится заштрихованная зона в сплошном контуре."
    }
  },
  {
    "id": "marking-yellow-dashed-brief-stop",
    "chapter": 8,
    "subtopic": "Жёлтая прерывистая у бордюра",
    "es": "Junto al bordillo hay una línea longitudinal amarilla discontinua. No hay otras restricciones y puede dejar a un pasajero sin obstaculizar ni crear peligro. ¿Prohíbe esa marca por sí sola una parada de 30 segundos sin abandonar el puesto de conducción?",
    "ru": "У бордюра жёлтая продольная прерывистая линия. Других ограничений нет, высадка пассажира не создаст опасности или помех. Запрещает ли эта разметка сама по себе остановку на 30 секунд без ухода с места водителя?",
    "options": [
      "Sí, salvo que sea una parada para recoger a un pasajero",
      "Sí, prohíbe tanto parada como estacionamiento",
      "No, prohíbe el estacionamiento, no toda parada"
    ],
    "optionsRu": [
      "Да, кроме остановки для посадки пассажира",
      "Да, она запрещает и остановку, и стоянку",
      "Нет, она запрещает стоянку, а не любую остановку"
    ],
    "explanation": "Жёлтая прерывистая линия запрещает стоянку. Высадка за 30 секунд без ухода водителя считается остановкой и допустима при соблюдении остальных требований.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#ani",
    "article": "RGC, anexo I, 5.2, § 4.7 M-7.7",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/kerb-broken.svg",
      "alt": "Вдоль правого бордюра проходит жёлтая прерывистая линия.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/kerb-broken.svg",
      "alt": "Вдоль правого бордюра проходит жёлтая прерывистая линия."
    }
  },
  {
    "id": "marking-yellow-solid-dropoff",
    "chapter": 8,
    "subtopic": "Жёлтая сплошная у бордюра",
    "es": "Una línea longitudinal amarilla continua está junto al bordillo. No hay excepción aplicable. ¿Puede detenerse voluntariamente diez segundos para recoger a una persona?",
    "ru": "У бордюра нанесена жёлтая продольная сплошная линия. Применимых исключений нет. Можно ли добровольно остановиться на десять секунд для посадки пассажира?",
    "options": [
      "No, también está prohibida la parada",
      "Sí, si no se baja del coche",
      "Sí, si dura menos de dos minutos"
    ],
    "optionsRu": [
      "Нет, остановка также запрещена",
      "Да, если не выходить из автомобиля",
      "Да, если это длится менее двух минут"
    ],
    "explanation": "Жёлтая сплошная линия указанного типа запрещает и остановку, и стоянку. Малое время посадки не делает добровольную остановку разрешённой.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#ani",
    "article": "RGC, anexo I, 5.2, § 4.7 M-7.8",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/kerb-continuous.svg",
      "alt": "Вдоль правого бордюра проходит жёлтая сплошная линия.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/kerb-continuous.svg",
      "alt": "Вдоль правого бордюра проходит жёлтая сплошная линия."
    }
  },
  {
    "id": "marking-zigzag-private-parking",
    "chapter": 8,
    "subtopic": "Жёлтый зигзаг",
    "es": "Una zona de la calzada tiene una marca amarilla en zigzag reservada a un uso especial. No existe autorización para su turismo particular. ¿Puede estacionarlo allí?",
    "ru": "Участок проезжей части с жёлтой зигзагообразной разметкой предназначен для специального использования. У вашего легкового автомобиля нет соответствующего разрешения. Можно ли оставить его на стоянке?",
    "options": [
      "No, el estacionamiento general está prohibido",
      "Sí, con las luces de emergencia encendidas",
      "Sí, si no se aproxima ningún autobús"
    ],
    "optionsRu": [
      "Нет, обычная стоянка запрещена",
      "Да, с включённой аварийной сигнализацией",
      "Да, если автобус не приближается"
    ],
    "explanation": "Жёлтый зигзаг обозначает место для специального использования, например для погрузки или остановки автобуса. В период действия ограничения обычная стоянка запрещена даже с включённой аварийной сигнализацией.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#ani",
    "article": "RGC, anexo I, 5.2, § 4.7 M-7.9",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/kerb-zigzag.svg",
      "alt": "Вдоль правого бордюра проходит жёлтая зигзагообразная линия.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/kerb-zigzag.svg",
      "alt": "Вдоль правого бордюра проходит жёлтая зигзагообразная линия."
    }
  },
  {
    "id": "marking-escape-bed-rest",
    "chapter": 8,
    "subtopic": "Аварийный тормозной карман",
    "es": "En una bajada ve un acceso a un lecho de frenado señalizado mediante cuadrados blancos y rojos. Su turismo funciona correctamente. ¿Puede entrar para descansar unos minutos?",
    "ru": "На спуске виден въезд в аварийный тормозной карман, обозначенный белыми и красными квадратами. Автомобиль исправен. Можно ли заехать туда отдохнуть несколько минут?",
    "options": [
      "Sí, cuando no se acerca ningún camión",
      "Sí, si deja libre la parte central",
      "No, está reservado para la frenada de emergencia"
    ],
    "optionsRu": [
      "Да, когда не приближается грузовик",
      "Да, если оставить свободной середину",
      "Нет, он предназначен для аварийного торможения"
    ],
    "explanation": "Аварийный тормозной карман предназначен для вынужденного экстренного торможения. Его нельзя использовать для отдыха, остановки, стоянки или других целей.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#ani",
    "article": "RGC, anexo I, 5.2, § 4.7 M-7.11",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/braking-bed-checker.svg",
      "alt": "Справа от дороги виден въезд с красно-белой шахматной разметкой и гравийным покрытием.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/braking-bed-checker.svg",
      "alt": "Справа от дороги виден въезд с красно-белой шахматной разметкой и гравийным покрытием."
    }
  },
  {
    "id": "marking-distance-reference",
    "chapter": 8,
    "subtopic": "Разметка дистанции",
    "es": "¿Para qué sirve la marca blanca en forma de ángulo (M-7.12) que se repite en el centro del carril?",
    "ru": "Для чего служит белая разметка в форме угла (M-7.12), которая повторяется посередине полосы?",
    "options": [
      "Indicar plazas de estacionamiento temporal",
      "Señalar dónde termina cada carril",
      "Servir de referencia para conservar la separación de seguridad"
    ],
    "optionsRu": [
      "Обозначать места временной стоянки",
      "Обозначать окончание каждой полосы",
      "Служить ориентиром для соблюдения безопасной дистанции"
    ],
    "explanation": "Такие отметки помогают оценивать расстояние до впереди идущей машины. Водитель всё равно обязан учитывать дорожные условия и соблюдать необходимую дистанцию.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#ani",
    "article": "RGC, anexo I, 5.2, § 4.7 M-7.12",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/gap-reference-chevron.svg",
      "alt": "На оси полосы между автомобилями видна вытянутая белая отметка в форме угла.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/gap-reference-chevron.svg",
      "alt": "На оси полосы между автомобилями видна вытянутая белая отметка в форме угла."
    }
  },
  {
    "id": "marking-advanced-reserved-car",
    "chapter": 8,
    "subtopic": "Зона ожидания перед светофором",
    "es": "Ante un semáforo rojo hay una zona entre dos líneas de detención con el pictograma de una bicicleta. Conduce un turismo particular. ¿Puede ocupar ese espacio mientras espera?",
    "ru": "Перед красным светофором между двумя стоп-линиями нанесён символ велосипеда. Можно ли занять это место на легковом автомобиле в ожидании зелёного сигнала?",
    "options": [
      "No, debe respetar la línea de detención que le corresponde",
      "Sí, si va a girar a la derecha",
      "Sí, si la zona está vacía"
    ],
    "optionsRu": [
      "Нет, нужно соблюдать относящуюся к вам стоп-линию",
      "Да, если собираетесь повернуть направо",
      "Да, если зона пуста"
    ],
    "explanation": "При красном сигнале эту зону могут занимать только обозначенные категории транспорта. Водитель легкового автомобиля должен остановиться перед первой по ходу движения стоп-линией.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#ani",
    "article": "RGC, anexo I, 5.2, § 4.7 Avanza-bici/avanza-motos",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/cycle-wait-box.svg",
      "alt": "Красный сигнал и зона с символом велосипеда между двумя стоп-линиями.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/cycle-wait-box.svg",
      "alt": "Красный сигнал и зона с символом велосипеда между двумя стоп-линиями."
    }
  },
  {
    "id": "junction-stop-blocked-cycle-crossing",
    "chapter": 7,
    "subtopic": "Не блокировать велопереезд",
    "es": "Circula por una vía con prioridad. Aunque todavía no hay nadie en el paso para ciclistas, la cola le obligaría a quedarse detenido sobre él y bloquearlo. ¿Debe entrar en el paso?",
    "ru": "Вы едете по главной дороге. На велопереезде пока никого нет, но из-за затора вам придётся остановиться прямо на нём и перекрыть его. Следует ли въезжать на велопереезд?",
    "options": [
      "Sí, porque tiene prioridad",
      "No, espere hasta disponer de espacio para dejarlo libre",
      "Sí, si aún no hay ciclistas sobre el paso"
    ],
    "optionsRu": [
      "Да, поскольку у вас преимущество",
      "Нет, дождитесь свободного места для проезда без блокирования",
      "Да, если велосипедисты ещё не находятся на переезде"
    ],
    "explanation": "Преимущество не разрешает въезжать на перекрёсток или переход, если предполагаемая остановка заблокирует поперечное движение. Это относится и к велопереездам.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a59",
    "article": "RGC, art. 59.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/cycle-crossing-queue.svg",
      "alt": "Синий автомобиль стоит сразу за велопереездом, по которому слева приближается велосипедист.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/cycle-crossing-queue.svg",
      "alt": "Синий автомобиль стоит сразу за велопереездом, по которому слева приближается велосипедист."
    }
  },
  {
    "id": "junction-cycle-near-turn",
    "chapter": 7,
    "subtopic": "Поворот рядом с велосипедистом",
    "es": "Va a girar a la derecha con su turismo para entrar en otra calle. A su derecha se aproxima una bicicleta muy próxima que circula por la calzada en su mismo sentido, cuya trayectoria recta cortaría con el giro. No hay señal que modifique la prioridad. ¿A quién corresponde el paso?",
    "ru": "Вы поворачиваете направо на другую улицу. Рядом справа по проезжей части в том же направлении едет велосипедист, прямую траекторию которого пересечёт ваш поворот. Знаков, меняющих приоритет, нет. Кто имеет преимущество?",
    "options": [
      "Al turismo por llevar intermitente",
      "Al vehículo de mayor tamaño",
      "A la bicicleta"
    ],
    "optionsRu": [
      "Автомобиль, поскольку включён поворотник",
      "Транспортное средство большего размера",
      "Велосипедист"
    ],
    "explanation": "При разрешённом повороте моторного транспорта на другую дорогу велосипедист поблизости имеет преимущество. Указатель поворота предупреждает о манёвре, но не даёт права пересечь его путь.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a64",
    "article": "RGC, art. 64.2.b",
    "effective": "2026-10-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/right-turn-beside-cycle.svg",
      "alt": "Жёлтый автомобиль у правого поворота. Справа в том же направлении движется велосипедист.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/right-turn-beside-cycle.svg",
      "alt": "Жёлтый автомобиль у правого поворота. Справа в том же направлении движется велосипедист."
    }
  },
  {
    "id": "junction-pedestrian-driveway-crossing",
    "chapter": 7,
    "subtopic": "Пересечение тротуара",
    "es": "Para entrar en un garaje debe cruzar la acera por un acceso habilitado. Una peatona camina por la acera hacia ese acceso. ¿Quién tiene prioridad?",
    "ru": "Для въезда в гараж нужно пересечь тротуар по оборудованному въезду. По тротуару к этому месту приближается пешеход. Кто имеет преимущество?",
    "options": [
      "La peatona",
      "El turismo, si ya ha puesto el intermitente",
      "El turismo, porque tiene un acceso habilitado"
    ],
    "optionsRu": [
      "Пешеход",
      "Автомобиль, если уже включён поворотник",
      "Автомобиль, поскольку въезд оборудован"
    ],
    "explanation": "Разрешённый въезд через тротуар не отменяет преимущество пешеходов. Водитель обязан пропустить их перед пересечением пешеходной зоны.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a65",
    "article": "RGC, art. 65.1.a y 65.2",
    "effective": "2026-10-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/garage-pavement.svg",
      "alt": "Справа за тротуаром въезд в гараж. По тротуару к въезду подходит пешеход.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/garage-pavement.svg",
      "alt": "Справа за тротуаром въезд в гараж. По тротуару к въезду подходит пешеход."
    }
  },
  {
    "id": "junction-pedestrian-shoulder",
    "chapter": 7,
    "subtopic": "Пешеход на обочине",
    "es": "Quiere entrar en una propiedad desde una carretera y para ello cruzará el arcén. Por ese arcén camina una persona que no dispone de zona peatonal. Sus trayectorias se cortan. ¿Quién debe ceder?",
    "ru": "Вы хотите въехать на участок с дороги и для этого пересечь обочину. По ней идёт человек, у которого нет доступной пешеходной зоны. Траектории пересекаются. Кто должен уступить?",
    "options": [
      "El que circule más despacio",
      "El conductor del turismo",
      "El peatón siempre"
    ],
    "optionsRu": [
      "Тот, кто движется медленнее",
      "Водитель автомобиля",
      "Всегда пешеход"
    ],
    "explanation": "Если у пешехода нет пешеходной зоны и он идёт по обочине, водитель, пересекающий эту обочину, обязан уступить ему дорогу.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a65",
    "article": "RGC, art. 65.1.c",
    "effective": "2026-10-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/access-shoulder-pedestrian.svg",
      "alt": "На обочине у въезда на участок находится пешеход. Жёлтый автомобиль подъезжает снизу.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/access-shoulder-pedestrian.svg",
      "alt": "На обочине у въезда на участок находится пешеход. Жёлтый автомобиль подъезжает снизу."
    }
  },
  {
    "id": "junction-school-group-priority",
    "chapter": 7,
    "subtopic": "Организованная группа школьников",
    "es": "Una fila escolar organizada cruza su trayectoria por una vía sin semáforo ni señal que altere la prioridad. ¿Debe dejarla pasar aunque no exista un paso peatonal marcado?",
    "ru": "Организованная колонна школьников пересекает вашу траекторию на дороге без светофора и знаков, меняющих приоритет. Нужно ли пропустить её, даже если нет обозначенного перехода?",
    "options": [
      "Sí, la fila escolar tiene prioridad",
      "No, solo en pasos marcados",
      "No, salvo si un agente ordena detenerse"
    ],
    "optionsRu": [
      "Да, колонна школьников имеет преимущество",
      "Нет, только на обозначенных переходах",
      "Нет, кроме случая, когда регулировщик требует остановиться"
    ],
    "explanation": "Организованные школьные колонны относятся к особым случаям преимущества пешеходов. При необходимости остановитесь и пропустите всю группу.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a65",
    "article": "RGC, art. 65.1.e",
    "effective": "2026-10-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.34.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется статус организованной школьной колонны. Траектории пересекаются по условию."
    }
  },
  {
    "id": "junction-livestock-marked-cattleway",
    "chapter": 7,
    "subtopic": "Обозначенный перегон скота",
    "es": "Un rebaño atraviesa la carretera por una cañada debidamente señalizada. Conduce un turismo y no hay agente ni semáforo que altere la prioridad. ¿A quién corresponde el paso?",
    "ru": "Стадо пересекает дорогу по надлежащим образом обозначенному перегону скота. Вы едете на автомобиле. Регулировщика и светофора, меняющих приоритет, нет. Кто имеет преимущество?",
    "options": [
      "Al rebaño",
      "Al turismo si aún no ha llegado el resto del rebaño",
      "Al turismo porque circula por la calzada"
    ],
    "optionsRu": [
      "Стадо",
      "Автомобиль, если подошло ещё не всё стадо",
      "Автомобиль, поскольку он едет по проезжей части"
    ],
    "explanation": "На обозначенном скотопрогонном пути животные имеют преимущество. На такой переход указывает предупреждающий знак с табличкой «CAÑADA». При необходимости остановитесь и пропустите стадо.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a66",
    "article": "RGC, art. 66.1.a y 66.2",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/cattle-track-crossing.svg",
      "alt": "Стадо пересекает дорогу. Справа знак с силуэтом коровы и табличкой CAÑADA.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/cattle-track-crossing.svg",
      "alt": "Стадо пересекает дорогу. Справа знак с силуэтом коровы и табличкой CAÑADA."
    }
  },
  {
    "id": "junction-animals-shoulder-crossing",
    "chapter": 7,
    "subtopic": "Животные на обочине",
    "es": "Al acceder a una finca va a cruzar un arcén por el que circula ganado sin disponer de cañada. ¿Debe dejarlo pasar?",
    "ru": "При въезде на участок вы собираетесь пересечь обочину, по которой идёт скот, не имеющий доступного скотопрогонного пути. Нужно ли его пропустить?",
    "options": [
      "No, los animales nunca tienen prioridad en el arcén",
      "Sí, cuando cruza ese arcén",
      "Solo si el ganado ya ha entrado en la calzada"
    ],
    "optionsRu": [
      "Нет, животные никогда не имеют преимущества на обочине",
      "Да, при пересечении этой обочины",
      "Только если скот уже вышел на проезжую часть"
    ],
    "explanation": "Если скот движется по обочине из-за отсутствия скотопрогонного пути, водитель при пересечении этой обочины должен пропустить животных.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a66",
    "article": "RGC, art. 66.1.c",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/access-shoulder-livestock.svg",
      "alt": "На обочине у въезда на участок находится скот. Жёлтый автомобиль подъезжает снизу.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/access-shoulder-livestock.svg",
      "alt": "На обочине у въезда на участок находится скот. Жёлтый автомобиль подъезжает снизу."
    }
  },
  {
    "id": "junction-narrow-heavy-caravan",
    "chapter": 7,
    "subtopic": "Разъезд с тяжёлым прицепом",
    "es": "En un estrechamiento llano se encuentran un turismo con remolque de 1.200 kg de MMA y un autobús. No pueden cruzarse, se desconoce quién entró primero y no hay señalización ni regulación del paso. ¿Quién tiene preferencia por su clase?",
    "ru": "На ровном сужении встретились автобус и легковой автомобиль с прицепом. Разрешённая максимальная масса прицепа 1200 кг. Разъехаться невозможно, кто въехал первым, неизвестно. Знаков и регулирования нет. Кто имеет преимущество по типу транспорта?",
    "options": [
      "El que tenga más pasajeros",
      "El conjunto formado por el turismo y el remolque",
      "El autobús"
    ],
    "optionsRu": [
      "Тот, у кого больше пассажиров",
      "Состав из легкового автомобиля и прицепа",
      "Автобус"
    ],
    "explanation": "Прицеп с разрешённой максимальной массой 1200 кг превышает порог 750 кг. Такой состав относится к пункту b и имеет преимущество перед автобусом из пункта e. Для легковых автомобилей с прицепом до 750 кг включительно предусмотрен отдельный пункт d.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a62",
    "article": "RGC, art. 62.1.b, d, e y 60.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.34.0",
    "status": "published",
    "visualReview": {
      "reason": "Масса прицепа и неизвестная очерёдность въезда заданы словами. По виду прицепа массу не определить."
    }
  },
  {
    "id": "junction-narrow-car-motorcycle",
    "chapter": 7,
    "subtopic": "Разъезд автомобиля и мотоцикла",
    "es": "En un paso estrecho y llano se encuentran un turismo y una motocicleta de dos ruedas. Es imposible cruzarse, no hay señales ni regulación y no se sabe cuál entró primero. ¿Cuál tiene prioridad por su clase?",
    "ru": "На ровном сужении без знаков и регулирования встретились легковой автомобиль и двухколёсный мотоцикл. Разъехаться невозможно, кто въехал первым, неизвестно. У кого преимущество по типу транспорта?",
    "options": [
      "El turismo",
      "El que circule más cerca del borde",
      "La motocicleta"
    ],
    "optionsRu": [
      "Легковой автомобиль",
      "Тот, кто едет ближе к краю дороги",
      "Мотоцикл"
    ],
    "explanation": "Если на ровном сужении нет регулирования и неизвестно, кто въехал первым, легковой автомобиль имеет преимущество перед двухколёсным мотоциклом.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a62",
    "article": "RGC, art. 62.1.g, j y 60.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.34.0",
    "status": "published",
    "visualReview": {
      "reason": "Определяющим является класс транспорта. Геометрия ровного сужения и отсутствие регулирования заданы."
    }
  },
  {
    "id": "junction-narrow-animal-bus",
    "chapter": 7,
    "subtopic": "Разъезд с гужевым транспортом",
    "es": "Un autobús y un vehículo de tracción animal se encuentran en un paso estrecho llano. No caben a la vez, se desconoce quién entró primero y no hay regulación ni señales. ¿Cuál tiene preferencia en el orden reglamentario?",
    "ru": "На ровном сужении встречаются автобус и гужевое транспортное средство. Одновременно они не помещаются, неизвестно, кто въехал первым, знаков и регулирования нет. Кто имеет преимущество по установленной очередности?",
    "options": [
      "El que lleve más personas",
      "El autobús",
      "El vehículo de tracción animal"
    ],
    "optionsRu": [
      "Тот, кто перевозит больше людей",
      "Автобус",
      "Гужевое транспортное средство"
    ],
    "explanation": "Если на ровном сужении нет регулирования и неизвестно, кто въехал первым, гужевое транспортное средство имеет преимущество перед автобусом.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a62",
    "article": "RGC, art. 62.1.c, e y 60.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.34.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется место двух категорий в очередности. Рисунок мог бы создать впечатление, что кто-то въехал первым."
    }
  },
  {
    "id": "manoeuvre-acceleration-no-gap",
    "chapter": 4,
    "subtopic": "Въезд на полосу разгона",
    "es": "Al principio de un carril de aceleración comprueba que la corriente de tráfico no ofrece ninguna posibilidad segura de incorporación y es necesario esperar. ¿Qué permite el reglamento en ese momento?",
    "ru": "В начале полосы разгона вы установили, что поток не позволяет безопасно влиться и требуется подождать. Что разрешают правила в этот момент?",
    "options": [
      "Detenerse si es necesario",
      "Entrar en la calzada y obligar a frenar a los demás",
      "Acelerar sin comprobar de nuevo el tráfico"
    ],
    "optionsRu": [
      "Остановиться при необходимости",
      "Выехать на дорогу, заставив других тормозить",
      "Ускоряться без повторной проверки потока"
    ],
    "explanation": "В начале полосы разгона водитель должен проверить, можно ли безопасно влиться в поток. Если нужно подождать, остановитесь в начале полосы. Затем разгонитесь до подходящей для въезда скорости.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a72",
    "article": "RGC, art. 72.4",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/accel-no-gap.svg",
      "alt": "Автомобиль в начале полосы разгона. По основной полосе рядом движется плотный поток.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/accel-no-gap.svg",
      "alt": "Автомобиль в начале полосы разгона. По основной полосе рядом движется плотный поток."
    }
  },
  {
    "id": "manoeuvre-exit-no-deceleration-lane",
    "chapter": 4,
    "subtopic": "Подготовка съезда без полосы торможения",
    "es": "En una vía de varios carriles para su sentido quiere tomar una salida situada a la derecha que no dispone de carril de deceleración. ¿Dónde debe situarse con suficiente antelación?",
    "ru": "На дороге с несколькими полосами вашего направления вы хотите воспользоваться съездом справа, у которого нет полосы торможения. Где нужно расположиться заблаговременно?",
    "options": [
      "En cualquier carril hasta llegar a la salida",
      "En el carril más alejado de la salida",
      "En el carril más próximo a la salida"
    ],
    "optionsRu": [
      "На любой полосе вплоть до самого съезда",
      "На самой дальней от съезда полосе",
      "На ближайшей к съезду полосе"
    ],
    "explanation": "Перед выездом с дороги нужно заблаговременно занять ближайшую к съезду полосу. Если полосы торможения нет, это требование всё равно действует. Перестраиваться следует безопасно и с соблюдением приоритета.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a77",
    "article": "RGC, art. 77",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/exit-direct-right.svg",
      "alt": "Две попутные полосы, справа прямой съезд без дополнительной полосы.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/exit-direct-right.svg",
      "alt": "Две попутные полосы, справа прямой съезд без дополнительной полосы."
    }
  },
  {
    "id": "manoeuvre-uturn-underpass",
    "chapter": 4,
    "subtopic": "Разворот в подземном проезде",
    "es": "En un paso inferior con espacio suficiente no viene ningún otro vehículo. Quiere invertir el sentido de marcha de su turismo. ¿Está permitido hacerlo dentro del paso inferior?",
    "ru": "В подземном проезде достаточно места, других автомобилей нет. Вы хотите развернуться. Разрешён ли разворот внутри подземного проезда?",
    "options": [
      "Sí, si activa las luces de emergencia",
      "No, el cambio de sentido está prohibido allí",
      "Sí, siempre que no haya tráfico"
    ],
    "optionsRu": [
      "Да, если включить аварийную сигнализацию",
      "Нет, разворот там запрещён",
      "Да, если нет движения"
    ],
    "explanation": "Разворот запрещён в туннелях и подземных проездах независимо от того, есть ли сейчас встречный транспорт. Следует найти разрешённое место.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a79",
    "article": "RGC, art. 79.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.34.0",
    "status": "published",
    "visualReview": {
      "reason": "Тип сооружения известен. Оценивается запрет независимо от ширины и наличия транспорта."
    }
  },
  {
    "id": "manoeuvre-uturn-express-authorisation",
    "chapter": 4,
    "subtopic": "Разрешённое исключение для разворота",
    "es": "En un tramo donde está prohibido adelantar existe un lugar expresamente señalizado y autorizado para cambiar de sentido. La maniobra es segura. ¿Impide la prohibición de adelantar utilizar ese lugar?",
    "ru": "На участке с запретом обгона есть специально обозначенное место, где разворот прямо разрешён. Манёвр безопасен. Мешает ли запрет обгона развернуться в этом месте?",
    "options": [
      "No, el cambio de sentido está expresamente autorizado",
      "Sí, excepto para motocicletas",
      "Sí, nunca se puede cambiar de sentido si no se puede adelantar"
    ],
    "optionsRu": [
      "Нет, разворот прямо разрешён",
      "Да, кроме мотоциклов",
      "Да, разворот невозможен везде, где запрещён обгон"
    ],
    "explanation": "Общий запрет разворота на участке запрета обгона имеет исключение, если разворот прямо разрешён. Водитель всё равно должен соблюдать безопасность и остальные ограничения.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a79",
    "article": "RGC, art. 79.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.34.0",
    "status": "published",
    "visualReview": {
      "reason": "Прямое разрешение разворота в конкретном месте дано. Проверяется действие исключения."
    }
  },
  {
    "id": "manoeuvre-arm-same-side",
    "chapter": 4,
    "subtopic": "Сигнал рукой в сторону руки",
    "es": "Un conductor sin intermitentes va a advertir con el brazo izquierdo un desplazamiento hacia la izquierda. ¿Qué posición corresponde a esa maniobra?",
    "ru": "При отсутствии указателей поворота водитель предупреждает левой рукой о смещении влево. Какой жест соответствует этому манёвру?",
    "options": [
      "Horizontal, con la palma hacia atrás",
      "Doblado hacia arriba con el puño cerrado",
      "Horizontal, con la palma extendida hacia abajo"
    ],
    "optionsRu": [
      "Горизонтально, ладонью назад",
      "Согнуть вверх со сжатым кулаком",
      "Горизонтально, с раскрытой ладонью вниз"
    ],
    "explanation": "Для смещения в сторону выставленной руки её вытягивают горизонтально ладонью вниз. Сигнал должен быть хорошо виден окружающим и подаваться заблаговременно.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a109",
    "article": "RGC, art. 109.2.a",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/hand-choices-left.svg",
      "alt": "Вид сзади. Варианты A, B и C. Горизонтально ладонью назад, согнутая рука с кулаком, горизонтально ладонью вниз.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/hand-choices-left.svg",
      "alt": "Вид сзади. Варианты A, B и C. Горизонтально ладонью назад, согнутая рука с кулаком, горизонтально ладонью вниз."
    }
  },
  {
    "id": "manoeuvre-left-turn-guided-centre",
    "chapter": 4,
    "subtopic": "Особая организация поворота налево",
    "es": "El turismo amarillo va a girar a la izquierda en esta intersección acondicionada con marcas de guía. ¿Cómo debe efectuar el giro?",
    "ru": "Жёлтый автомобиль поворачивает налево на перекрёстке с направляющей разметкой. Как выполнить поворот?",
    "options": [
      "La trayectoria señalizada, dejando el centro a la derecha",
      "La trayectoria ordinaria, dejando siempre el centro a la izquierda",
      "Cualquiera de las dos, aunque contradiga las marcas"
    ],
    "optionsRu": [
      "Обозначенную траекторию, оставляя центр справа",
      "Обычную траекторию, всегда оставляя центр слева",
      "Любую из двух, даже если она противоречит разметке"
    ],
    "explanation": "Обычно при левом повороте центр перекрёстка оставляют слева. Здесь разметка задаёт другой путь. Следуя между направляющими линиями, водитель оставит центр справа.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a75",
    "article": "RGC, art. 75.1.c",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/junction-guided-left.svg",
      "alt": "Автомобиль приближается снизу. Внутри перекрёстка короткие штрихи образуют коридор левого поворота.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/junction-guided-left.svg",
      "alt": "Автомобиль приближается снизу. Внутри перекрёстка короткие штрихи образуют коридор левого поворота."
    }
  },
  {
    "id": "manoeuvre-arm-reverse-no-lamp",
    "chapter": 4,
    "subtopic": "Задний ход без фонаря",
    "es": "Un vehículo autorizado que no dispone de luz de marcha atrás va a efectuar una maniobra de retroceso permitida. ¿Cómo puede advertirla su conductor con el brazo?",
    "ru": "Допущенное к движению транспортное средство не имеет фонаря заднего хода и выполняет разрешённый манёвр задним ходом. Как водитель может обозначить его рукой?",
    "options": [
      "Con el brazo horizontal y la palma hacia abajo",
      "Doblándolo hacia arriba con la palma extendida",
      "Extendiendo el brazo horizontalmente con la palma hacia atrás"
    ],
    "optionsRu": [
      "Вытянув руку горизонтально ладонью вниз",
      "Согнув руку вверх с раскрытой ладонью",
      "Вытянув руку горизонтально ладонью назад"
    ],
    "explanation": "Если фонарь заднего хода отсутствует, предусмотренный сигнал — горизонтально вытянутая рука ладонью назад. Нужно также убедиться в безопасности манёвра.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a109",
    "article": "RGC, art. 109.2.b",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/hand-choices-reversing.svg",
      "alt": "Вид сзади. Варианты A, B и C. Горизонтально ладонью вниз, согнутая вверх рука, горизонтально ладонью назад.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/hand-choices-reversing.svg",
      "alt": "Вид сзади. Варианты A, B и C. Горизонтально ладонью вниз, согнутая вверх рука, горизонтально ладонью назад."
    }
  },
  {
    "id": "manoeuvre-arm-braking",
    "chapter": 4,
    "subtopic": "Сигнал рукой при замедлении",
    "es": "Un conductor puede advertir con el brazo que va a reducir considerablemente la velocidad. ¿Qué movimiento corresponde a esta advertencia?",
    "ru": "Водитель может предупредить рукой о значительном снижении скорости. Какое движение соответствует этому сигналу?",
    "options": [
      "Movimientos cortos y rápidos alternativamente de arriba abajo",
      "Doblar el brazo hacia arriba y mantenerlo fijo",
      "Mantener el brazo horizontal con la palma hacia abajo"
    ],
    "optionsRu": [
      "Короткие быстрые движения попеременно вверх и вниз",
      "Согнуть руку вверх и держать неподвижно",
      "Держать руку горизонтально ладонью вниз"
    ],
    "explanation": "По возможности предупредите о значительном замедлении или остановке. Для этого можно несколько раз включить стоп-сигналы или сделать рукой короткие быстрые движения вверх и вниз.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a109",
    "article": "RGC, art. 109.2.c",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/hand-choices-slowing.svg",
      "alt": "Вид сзади. Варианты A, B и C. Движение вверх и вниз, неподвижная согнутая рука, горизонтальная рука ладонью вниз.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/hand-choices-slowing.svg",
      "alt": "Вид сзади. Варианты A, B и C. Движение вверх и вниз, неподвижная согнутая рука, горизонтальная рука ладонью вниз."
    }
  },
  {
    "id": "manoeuvre-horn-blind-curve-danger",
    "chapter": 4,
    "subtopic": "Звуковое предупреждение об опасности",
    "es": "Circula por una carretera estrecha con curvas cerradas. Existe un riesgo concreto de accidente y un aviso acústico puede ayudar a evitarlo. ¿Está permitido usar brevemente el claxon?",
    "ru": "Вы едете по узкой дороге с крутыми поворотами. Есть конкретная опасность ДТП, которую может помочь предотвратить звуковой сигнал. Можно ли кратко посигналить?",
    "options": [
      "No, el claxon está siempre prohibido",
      "Sí, para evitar un posible accidente",
      "Solo si conduce un vehículo prioritario"
    ],
    "optionsRu": [
      "Нет, звуковой сигнал всегда запрещён",
      "Да, чтобы предотвратить возможное ДТП",
      "Только если управляете приоритетным транспортом"
    ],
    "explanation": "Обычный водитель вправе кратко использовать звуковой сигнал для предотвращения возможной аварии. Беспричинные и чрезмерные сигналы запрещены.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a110",
    "article": "RGC, art. 110.1 y 110.2.a",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.34.0",
    "status": "published",
    "visualReview": {
      "reason": "Задана конкретная опасность. Проверяется цель подачи звукового сигнала."
    }
  },
  {
    "id": "manoeuvre-horn-urban-overtaking",
    "chapter": 4,
    "subtopic": "Звуковой сигнал при обгоне в городе",
    "es": "En una calle urbana quiere adelantar legalmente a otro turismo. No hay ningún riesgo que requiera un aviso acústico. ¿Puede tocar el claxon solo para anunciar el adelantamiento?",
    "ru": "На городской улице вы хотите законно обогнать другой автомобиль. Опасности, требующей звукового предупреждения, нет. Можно ли посигналить исключительно для предупреждения об обгоне?",
    "options": [
      "Sí, si lo hace antes de poner el intermitente",
      "No, ese motivo se admite fuera de poblado",
      "Sí, siempre que sea un adelantamiento permitido"
    ],
    "optionsRu": [
      "Да, если посигналить до включения поворотника",
      "Нет, по этой причине сигнал разрешён вне населённого пункта",
      "Да, если обгон разрешён"
    ],
    "explanation": "Звуковое предупреждение исключительно о намерении обогнать допускается вне населённого пункта. В городе оно не разрешено по одному этому основанию. Предупреждение об опасности — отдельный случай.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a110",
    "article": "RGC, art. 110.2.b",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.34.0",
    "status": "published",
    "visualReview": {
      "reason": "Решающие условия — населённый пункт и цель сигнала. Изображение манёвра не передаст его цель."
    }
  },
  {
    "id": "manoeuvre-horn-impatience",
    "chapter": 4,
    "subtopic": "Необоснованный звуковой сигнал",
    "es": "El turismo que tiene delante tarda en arrancar tras abrirse el semáforo. No existe riesgo de accidente ni otra causa legal de aviso acústico. ¿Puede mantener pulsado el claxon para expresar su impaciencia?",
    "ru": "Автомобиль впереди задержался с началом движения после зелёного сигнала. Опасности ДТП и иных законных оснований для звукового сигнала нет. Можно ли долго сигналить, выражая нетерпение?",
    "options": [
      "No, el uso inmotivado o exagerado está prohibido",
      "Sí, porque el semáforo ya está verde",
      "Sí, si hay una fila detrás de usted"
    ],
    "optionsRu": [
      "Нет, необоснованное или чрезмерное использование запрещено",
      "Да, поскольку светофор уже зелёный",
      "Да, если за вами очередь машин"
    ],
    "explanation": "Клаксон не предназначен для выражения недовольства или принуждения других водителей к движению. Необоснованные и чрезмерные звуковые сигналы запрещены.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a110",
    "article": "RGC, art. 110.1 y 110.2",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.34.0",
    "status": "published",
    "visualReview": {
      "reason": "Мотив и продолжительность сигнала заданы словами. Светофор опознавать не требуется."
    }
  },
  {
    "id": "manoeuvre-light-warning-no-glare",
    "chapter": 4,
    "subtopic": "Световое предупреждение об опасности",
    "es": "En poblado detecta un riesgo de accidente que puede advertir mediante señales luminosas breves, sin deslumbrar. ¿Puede utilizar destellos de los faros con esa finalidad?",
    "ru": "В населённом пункте вы обнаружили опасность ДТП, о которой можно предупредить короткими световыми сигналами, не ослепляя окружающих. Можно ли для этого кратко мигать фарами?",
    "options": [
      "Sí, manteniendo las largas encendidas continuamente",
      "Sí, incluso en poblado, evitando deslumbrar",
      "No, los avisos luminosos solo se permiten fuera de poblado"
    ],
    "optionsRu": [
      "Да, постоянно удерживая дальний свет включённым",
      "Да, даже в населённом пункте, не ослепляя",
      "Нет, световые предупреждения разрешены только вне населённых пунктов"
    ],
    "explanation": "Для предупреждения об опасности вместо звукового сигнала можно подать короткие световые сигналы даже в городе. Используйте ближний или дальний свет либо чередуйте их через очень короткие промежутки, не ослепляя окружающих.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a109",
    "article": "RGC, art. 109.3 y 110.2.a",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.34.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется кратковременное мигание без ослепления. Статичная схема не показывает частоту и длительность."
    }
  },
  {
    "id": "manoeuvre-late-indicator",
    "chapter": 4,
    "subtopic": "Заблаговременное предупреждение",
    "es": "Va a iniciar un desplazamiento lateral autorizado. Los indicadores funcionan correctamente. ¿Cuándo debe encender el correspondiente intermitente?",
    "ru": "Вы собираетесь начать разрешённое боковое смещение. Указатели исправны. Когда нужно включить соответствующий поворотник?",
    "options": [
      "Con suficiente antelación al inicio del desplazamiento",
      "Justo cuando empieza a mover el volante",
      "Al empezar a cruzar la línea que separa los carriles"
    ],
    "optionsRu": [
      "Заблаговременно до начала смещения",
      "Одновременно с началом поворота руля",
      "В момент начала пересечения линии между полосами"
    ],
    "explanation": "Другие участники должны узнать о манёвре заблаговременно. Если включить указатель только в момент начала смещения, времени на предупреждение уже не останется.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a109",
    "article": "RGC, art. 109.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.34.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется время подачи сигнала относительно начала манёвра, а не его сторона."
    }
  },
  {
    "id": "manoeuvre-indicator-side-shift",
    "chapter": 4,
    "subtopic": "Направление перестроения",
    "es": "Conduce un turismo por el carril izquierdo de una calzada de sentido único y necesita pasar al carril derecho para continuar recto. ¿Con qué intermitente debe anunciar ese desplazamiento lateral?",
    "ru": "Вы едете по левой полосе односторонней проезжей части и должны перестроиться на правую для продолжения движения прямо. Каким указателем нужно заранее обозначить это смещение?",
    "options": [
      "Ninguno, porque seguirá de frente",
      "El derecho",
      "El izquierdo, porque procede del carril izquierdo"
    ],
    "optionsRu": [
      "Никакой, поскольку продолжите движение прямо",
      "Правый",
      "Левый, поскольку вы едете с левой полосы"
    ],
    "explanation": "Поворотник указывает сторону смещения, а не конечное направление маршрута. При перестроении направо включают правый указатель, даже если после этого продолжают ехать прямо.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a109",
    "article": "RGC, art. 109.2.a",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.34.0",
    "status": "published",
    "illustration": {
      "src": "figures/lane-change-right-straight.svg",
      "alt": "Жёлтый автомобиль в левой полосе. Обе полосы ведут прямо.",
      "solution": false
    },
    "artworkRevision": "0.34.0",
    "visualReview": {
      "src": "figures/lane-change-right-straight.svg",
      "alt": "Жёлтый автомобиль в левой полосе. Обе полосы ведут прямо."
    }
  },
  {
    "id": "manoeuvre-reverse-heard-warning",
    "chapter": 4,
    "subtopic": "Предупреждение при заднем ходе",
    "es": "Mientras retrocede legalmente para estacionar oye un aviso de peligro de una persona que le guía. Todavía no ve el obstáculo. ¿Qué debe hacer de inmediato?",
    "ru": "Во время разрешённого заднего хода для парковки вы слышите предупреждение об опасности от человека, помогающего маневрировать. Препятствие пока не видно. Что сделать немедленно?",
    "options": [
      "Acelerar para acabar la maniobra",
      "Detener el vehículo rápidamente",
      "Seguir hasta ver personalmente el obstáculo"
    ],
    "optionsRu": [
      "Ускориться, чтобы закончить манёвр",
      "Немедленно остановить автомобиль",
      "Продолжить движение до момента, когда сами увидите препятствие"
    ],
    "explanation": "Услышав предупреждение об опасности при движении задним ходом, сразу остановитесь, даже если препятствие пока не видно. Продолжайте только после проверки безопасности. При необходимости откажитесь от манёвра.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a81",
    "article": "RGC, art. 81.3",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.34.0",
    "status": "published",
    "visualReview": {
      "reason": "Опасность обозначена голосом. Изображение препятствия противоречило бы условию."
    }
  },
  {
    "id": "vertical-014-p-13a",
    "chapter": 8,
    "subtopic": "Curva",
    "es": "Al aproximarse a esta señal, ¿qué debe prever?",
    "ru": "Чего следует ожидать впереди, увидев этот знак?",
    "options": [
      "Una salida situada a la derecha.",
      "Un giro obligatorio a la derecha.",
      "Una curva peligrosa a la derecha."
    ],
    "optionsRu": [
      "Съезда справа.",
      "Обязательного поворота направо.",
      "Опасного поворота направо."
    ],
    "explanation": "Впереди опасный поворот дороги направо. Знак предупреждает об изгибе дороги и не предписывает поворачивать на перекрёстке.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-13a",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-13a.svg",
      "alt": "Треугольный знак с красной каймой. Один изгиб вправо.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-p-13a.svg",
      "alt": "Треугольный знак с красной каймой. Один изгиб вправо."
    }
  },
  {
    "id": "vertical-014-p-13b",
    "chapter": 8,
    "subtopic": "Curva",
    "es": "¿Qué anuncia este triángulo al conductor que se acerca a una curva?",
    "ru": "О чём предупреждает этот треугольный знак при приближении к повороту?",
    "options": [
      "Varias curvas peligrosas, la primera a la izquierda.",
      "Una curva peligrosa hacia la izquierda.",
      "Una curva peligrosa hacia la derecha."
    ],
    "optionsRu": [
      "О нескольких опасных поворотах, первый из которых налево.",
      "Об опасном повороте налево.",
      "Об опасном повороте направо."
    ],
    "explanation": "Впереди одиночный опасный поворот налево. На знаке, предупреждающем о серии поворотов, линия меняет направление несколько раз.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-13b",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-13b.svg",
      "alt": "Треугольный знак с красной каймой. Один изгиб влево.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-p-13b.svg",
      "alt": "Треугольный знак с красной каймой. Один изгиб влево."
    }
  },
  {
    "id": "vertical-014-p-14a",
    "chapter": 8,
    "subtopic": "Curvas",
    "es": "Según el dibujo de la señal, ¿qué trazado encontrará más adelante?",
    "ru": "Какая конфигурация дороги ожидает вас за этим знаком?",
    "options": [
      "Un tramo de curvas peligrosas que comienza a la derecha.",
      "Una sola curva peligrosa a la derecha.",
      "Varias curvas peligrosas, la primera a la izquierda."
    ],
    "optionsRu": [
      "Участок опасных поворотов, первый направо.",
      "Один опасный поворот направо.",
      "Несколько опасных поворотов, первый налево."
    ],
    "explanation": "Впереди несколько опасных поворотов подряд. Если проследить линию снизу вверх, первый изгиб направлен вправо.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-14a",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-14a.svg",
      "alt": "Треугольный знак с красной каймой. Чёрная линия с двумя изгибами. Нижний изгиб направлен вправо.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-p-14a.svg",
      "alt": "Треугольный знак с красной каймой. Чёрная линия с двумя изгибами. Нижний изгиб направлен вправо."
    }
  },
  {
    "id": "vertical-014-p-15",
    "chapter": 8,
    "subtopic": "Perfil",
    "es": "¿Qué peligro para la conducción señala este perfil?",
    "ru": "О какой опасности для водителя предупреждает этот знак?",
    "options": [
      "Irregularidades del pavimento.",
      "Una pendiente descendente prolongada.",
      "Un cambio de anchura de la calzada."
    ],
    "optionsRu": [
      "О неровностях дорожного покрытия.",
      "О затяжном спуске.",
      "Об изменении ширины проезжей части."
    ],
    "explanation": "Впереди может быть выпуклая неровность, впадина или участок с плохим покрытием. Заранее выберите безопасную скорость.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-15",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-15.svg",
      "alt": "Треугольный знак с красной каймой. Чёрный профиль с двумя буграми.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-p-15.svg",
      "alt": "Треугольный знак с красной каймой. Чёрный профиль с двумя буграми."
    }
  },
  {
    "id": "vertical-014-p-16a",
    "chapter": 8,
    "subtopic": "Pendiente",
    "es": "¿A qué se refiere el 10 % indicado en esta señal?",
    "ru": "Что означает число 10 % на этом знаке?",
    "options": [
      "A la reducción obligatoria de velocidad.",
      "A la longitud del descenso respecto del trayecto.",
      "A la inclinación del descenso."
    ],
    "optionsRu": [
      "Обязательное снижение скорости.",
      "Долю спуска в длине маршрута.",
      "Крутизну спуска."
    ],
    "explanation": "Стрелка направлена вниз по склону. В процентах указана крутизна спуска.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-16a",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-16a.svg",
      "alt": "Треугольный знак с красной каймой. Наклон и стрелка вниз направо, надпись 10%.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-p-16a.svg",
      "alt": "Треугольный знак с красной каймой. Наклон и стрелка вниз направо, надпись 10%."
    }
  },
  {
    "id": "vertical-014-p-16b",
    "chapter": 8,
    "subtopic": "Pendiente",
    "es": "¿Qué situación anuncia el símbolo de esta señal?",
    "ru": "О чём предупреждает изображённый знак?",
    "options": [
      "Una bajada de fuerte pendiente.",
      "Una subida de fuerte pendiente.",
      "Una zona con velocidad mínima."
    ],
    "optionsRu": [
      "О крутом спуске.",
      "О крутом подъёме.",
      "Об участке с обязательной минимальной скоростью."
    ],
    "explanation": "Стрелка направлена вверх по склону. Знак предупреждает о крутом подъёме, а число показывает уклон.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-16b",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-16b.svg",
      "alt": "Треугольный знак с красной каймой. Наклон и стрелка вверх направо, надпись 10%.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-p-16b.svg",
      "alt": "Треугольный знак с красной каймой. Наклон и стрелка вверх направо, надпись 10%."
    }
  },
  {
    "id": "vertical-014-p-17a",
    "chapter": 8,
    "subtopic": "Estrechamiento",
    "es": "¿Por qué lado se estrecha la calzada según esta señal?",
    "ru": "С какой стороны сужается проезжая часть согласно этому знаку?",
    "options": [
      "Por ambos lados.",
      "Por la izquierda.",
      "Por la derecha."
    ],
    "optionsRu": [
      "С обеих сторон.",
      "Слева.",
      "Справа."
    ],
    "explanation": "Сужение показано справа. Этот знак также может предупреждать об уменьшении ширины правой обочины. Преимущество при разъезде он не устанавливает.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-17a",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-17a.svg",
      "alt": "Треугольный знак с красной каймой. Левая линия прямая, правая смещается к ней.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-p-17a.svg",
      "alt": "Треугольный знак с красной каймой. Левая линия прямая, правая смещается к ней."
    }
  },
  {
    "id": "vertical-014-p-19",
    "chapter": 8,
    "subtopic": "Adherencia",
    "es": "¿Qué riesgo advierte esta señal en el tramo próximo?",
    "ru": "О какой опасности на ближайшем участке предупреждает этот знак?",
    "options": [
      "Un desnivel junto al borde de la calzada.",
      "Pavimento que puede resultar deslizante.",
      "La proyección de gravilla."
    ],
    "optionsRu": [
      "О перепаде высоты у края проезжей части.",
      "О возможном скользком покрытии.",
      "О возможном выбросе гравия."
    ],
    "explanation": "Впереди может быть скользкое покрытие. Из-за ухудшения сцепления шины легче срываются в скольжение.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-19",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-19.svg",
      "alt": "Треугольный знак с красной каймой. Наклонённая машина с извилистыми следами.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-p-19.svg",
      "alt": "Треугольный знак с красной каймой. Наклонённая машина с извилистыми следами."
    }
  },
  {
    "id": "vertical-014-p-20",
    "chapter": 8,
    "subtopic": "Peatones",
    "es": "¿Qué anuncia esta señal con una persona sobre unas franjas?",
    "ru": "О чём предупреждает знак с пешеходом на полосах?",
    "options": [
      "El comienzo de una vía exclusiva para peatones.",
      "La proximidad de uno o varios pasos de peatones.",
      "El final de una zona residencial."
    ],
    "optionsRu": [
      "Начало дороги только для пешеходов.",
      "О приближении к одному или нескольким пешеходным переходам.",
      "Конец жилой зоны."
    ],
    "explanation": "Впереди один или несколько пешеходных переходов. Полосы под фигурой отличают этот знак от предупреждения об участке с интенсивным движением пешеходов.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-20a",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-20a.svg",
      "alt": "Треугольный знак с красной каймой. Пешеход на белых и чёрных полосах.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-p-20a.svg",
      "alt": "Треугольный знак с красной каймой. Пешеход на белых и чёрных полосах."
    }
  },
  {
    "id": "vertical-014-p-21",
    "chapter": 8,
    "subtopic": "Menores",
    "es": "Al ver estas dos figuras en una señal de peligro, ¿qué debe tener en cuenta?",
    "ru": "Что нужно учитывать, увидев эти две фигуры на предупреждающем знаке?",
    "options": [
      "Una prohibición de acceso a vehículos escolares.",
      "Un paso reservado exclusivamente a menores.",
      "La posible presencia de menores en la vía o sus proximidades."
    ],
    "optionsRu": [
      "Запрет въезда школьного транспорта.",
      "Переход исключительно для детей.",
      "Возможное присутствие детей на дороге или рядом с ней."
    ],
    "explanation": "Рядом место, где часто бывают дети, например школа или игровая площадка. Дети могут неожиданно выйти на дорогу.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-21a",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-21a.svg",
      "alt": "Треугольный знак с красной каймой. Две бегущие детские фигуры, одна с портфелем.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-p-21a.svg",
      "alt": "Треугольный знак с красной каймой. Две бегущие детские фигуры, одна с портфелем."
    }
  },
  {
    "id": "vertical-014-p-22",
    "chapter": 8,
    "subtopic": "Ciclistas",
    "es": "¿Qué indica el símbolo de este triángulo sin marcas transversales bajo las ruedas?",
    "ru": "О чём предупреждает этот треугольный знак без поперечной разметки под колёсами?",
    "options": [
      "La proximidad de un tramo con circulación frecuente de ciclistas.",
      "La proximidad de un paso para ciclistas.",
      "El comienzo de una vía exclusiva para ciclos."
    ],
    "optionsRu": [
      "О приближении к участку с частым движением велосипедистов.",
      "О приближении к велопереезду.",
      "О начале дороги исключительно для велосипедов."
    ],
    "explanation": "Впереди участок, где часто ездят велосипедисты. Для предупреждения о велопереезде служит другой знак, на котором показана и поперечная разметка.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-22b",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-22b.svg",
      "alt": "Треугольный знак с красной каймой. Велосипедист без поперечной разметки.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-p-22b.svg",
      "alt": "Треугольный знак с красной каймой. Велосипедист без поперечной разметки."
    }
  },
  {
    "id": "vertical-014-p-23",
    "chapter": 8,
    "subtopic": "Animales",
    "es": "¿Qué puede encontrarse en la carretera después de esta señal?",
    "ru": "Что может встретиться на дороге после этого знака?",
    "options": [
      "Vehículos agrícolas estacionados.",
      "Animales en libertad, como ciervos.",
      "Animales domésticos que pueden atravesar la vía."
    ],
    "optionsRu": [
      "Припаркованный сельскохозяйственный транспорт.",
      "Дикие животные, например олени.",
      "Домашние животные, которые могут пересекать дорогу."
    ],
    "explanation": "В этом месте дорогу часто пересекают домашние животные или скот. Знак предупреждает водителя о возможном выходе животных на дорогу.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-23",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-23.svg",
      "alt": "Треугольный знак с красной каймой. Силуэт коровы.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-p-23.svg",
      "alt": "Треугольный знак с красной каймой. Силуэт коровы."
    }
  },
  {
    "id": "vertical-014-p-24",
    "chapter": 8,
    "subtopic": "Animales",
    "es": "¿Qué peligro anuncia el animal representado en esta señal?",
    "ru": "О чём предупреждает изображение животного на этом знаке?",
    "options": [
      "Un camino reservado a jinetes.",
      "El paso de ganado doméstico.",
      "El cruce frecuente de animales en libertad."
    ],
    "optionsRu": [
      "О дороге только для всадников.",
      "О перегоне домашнего скота.",
      "О частом пересечении дороги дикими животными."
    ],
    "explanation": "Впереди место, где на дорогу часто выходят дикие животные. Опасность не ограничивается оленями.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-24",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-24.svg",
      "alt": "Треугольный знак с красной каймой. Силуэт прыгающего оленя с рогами.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-p-24.svg",
      "alt": "Треугольный знак с красной каймой. Силуэт прыгающего оленя с рогами."
    }
  },
  {
    "id": "vertical-014-p-25",
    "chapter": 8,
    "subtopic": "Circulación",
    "es": "¿Qué anuncian las flechas de este triángulo?",
    "ru": "Что означают стрелки на этом треугольном знаке?",
    "options": [
      "Prioridad sobre el sentido contrario.",
      "Circulación en ambos sentidos.",
      "Un carril reversible abierto."
    ],
    "optionsRu": [
      "Преимущество перед встречным движением.",
      "Движение в обоих направлениях.",
      "Открытую реверсивную полосу."
    ],
    "explanation": "Впереди участок с движением в обоих направлениях. Знак не устанавливает преимущество перед встречным транспортом.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-25",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-25.svg",
      "alt": "Треугольный знак с красной каймой. Слева вертикальная стрелка вниз, справа вверх.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-p-25.svg",
      "alt": "Треугольный знак с красной каймой. Слева вертикальная стрелка вниз, справа вверх."
    }
  },
  {
    "id": "vertical-014-p-28",
    "chapter": 8,
    "subtopic": "Gravilla",
    "es": "¿De qué peligro advierte esta señal con un automóvil y pequeñas partículas?",
    "ru": "О какой опасности предупреждает знак с автомобилем и мелкими частицами?",
    "options": [
      "Desprendimientos desde un talud.",
      "Salpicaduras de agua acumulada.",
      "Proyección de gravilla al pasar."
    ],
    "optionsRu": [
      "О падении камней со склона.",
      "О брызгах скопившейся на дороге воды.",
      "О вылете мелкого гравия из-под колёс."
    ],
    "explanation": "Из-под колёс может вылетать мелкий гравий. Об опасности падения камней со склона предупреждает другой знак.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-28",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-28.svg",
      "alt": "Треугольный знак с красной каймой. Фрагмент автомобиля слева, мелкие камни разлетаются вправо.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-p-28.svg",
      "alt": "Треугольный знак с красной каймой. Фрагмент автомобиля слева, мелкие камни разлетаются вправо."
    }
  },
  {
    "id": "vertical-014-r-102",
    "chapter": 8,
    "subtopic": "Entrada",
    "es": "¿A quién afecta esta prohibición de entrada sin panel complementario?",
    "ru": "Кому этот знак без дополнительной таблички запрещает въезд?",
    "options": [
      "Solo a los turismos particulares.",
      "Solo a los vehículos de mercancías.",
      "A los vehículos de motor."
    ],
    "optionsRu": [
      "Только личным легковым автомобилям.",
      "Только грузовым автомобилям.",
      "Механическим транспортным средствам."
    ],
    "explanation": "Запрет распространяется на все механические транспортные средства. Двухколёсные мотоциклы также входят в эту категорию.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.3, R-102",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-102.svg",
      "alt": "Круглый знак с красной каймой. Сверху автомобиль, снизу мотоциклист, между ними красная полоса.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-r-102.svg",
      "alt": "Круглый знак с красной каймой. Сверху автомобиль, снизу мотоциклист, между ними красная полоса."
    }
  },
  {
    "id": "vertical-014-r-103",
    "chapter": 8,
    "subtopic": "Entrada",
    "es": "¿Cómo afecta esta señal a los vehículos de motor?",
    "ru": "Как этот знак ограничивает въезд механических транспортных средств?",
    "options": [
      "Prohíbe la entrada a vehículos de motor sin excepción.",
      "Permite entrar a las motocicletas de dos ruedas y a los vehículos de tres ruedas asimilados a motocicletas.",
      "Solo permite la entrada a turismos y vehículos de tres ruedas."
    ],
    "optionsRu": [
      "Запрещает въезд всем механическим транспортным средствам.",
      "Допускает въезд двухколёсных мотоциклов и приравненных к мотоциклам трициклов.",
      "Разрешает въезд только легковым и трёхколёсным транспортным средствам."
    ],
    "explanation": "Из запрета исключены двухколёсные мотоциклы и приравненные к мотоциклам трёхколёсные транспортные средства. Легковой автомобиль под исключение не подпадает.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.3, R-103",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-103.svg",
      "alt": "Круглый знак с красной каймой. Автомобиль спереди.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-r-103.svg",
      "alt": "Круглый знак с красной каймой. Автомобиль спереди."
    }
  },
  {
    "id": "vertical-014-r-104",
    "chapter": 8,
    "subtopic": "Entrada",
    "es": "¿Qué establece esta señal para una motocicleta de dos ruedas?",
    "ru": "Что означает этот знак для двухколёсного мотоцикла?",
    "options": [
      "Entrada prohibida a motocicletas.",
      "Calzada reservada a motocicletas.",
      "Peligro por presencia de motocicletas."
    ],
    "optionsRu": [
      "Въезд мотоциклов запрещён.",
      "Проезжая часть только для мотоциклов.",
      "Опасность из-за присутствия мотоциклов."
    ],
    "explanation": "Въезд мотоциклов запрещён. Запрет распространяется также на трёхколёсные транспортные средства, приравненные к мотоциклам.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.3, R-104",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-104.svg",
      "alt": "Круглый знак с красной каймой. Мотоциклист в шлеме.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-r-104.svg",
      "alt": "Круглый знак с красной каймой. Мотоциклист в шлеме."
    }
  },
  {
    "id": "vertical-014-r-105",
    "chapter": 8,
    "subtopic": "Entrada",
    "es": "¿Qué norma impone este disco de borde rojo a los ciclomotores?",
    "ru": "Какое требование этот знак с красной каймой устанавливает для мопедов?",
    "options": [
      "Deben utilizar esa calzada.",
      "No pueden entrar por este acceso.",
      "Solo pueden entrar por el arcén."
    ],
    "optionsRu": [
      "Они обязаны ехать по этой проезжей части.",
      "Им запрещено въезжать с этой стороны.",
      "Им можно въезжать только по обочине."
    ],
    "explanation": "Знак запрещает въезд мопедов. Запрет также распространяется на специальную категорию транспортных средств для людей с ограниченной подвижностью.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.3, R-105",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-105.svg",
      "alt": "Круглый знак с красной каймой. Силуэт мопеда без водителя.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-r-105.svg",
      "alt": "Круглый знак с красной каймой. Силуэт мопеда без водителя."
    }
  },
  {
    "id": "vertical-014-r-114",
    "chapter": 8,
    "subtopic": "Entrada",
    "es": "¿Puede un ciclista entrar pedaleando por este acceso?",
    "ru": "Можно ли въехать здесь на велосипеде, не спешиваясь?",
    "options": [
      "Sí, circulando por el arcén.",
      "Sí, si lleva casco.",
      "No, la entrada a ciclos está prohibida."
    ],
    "optionsRu": [
      "Да, по обочине.",
      "Да, если надет шлем.",
      "Нет, въезд велосипедов запрещён."
    ],
    "explanation": "Ни движение по обочине, ни шлем не отменяют запрет въезда велосипедов.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.3, R-114",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-114.svg",
      "alt": "Круглый знак с красной каймой. Велосипед без седока.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-r-114.svg",
      "alt": "Круглый знак с красной каймой. Велосипед без седока."
    }
  },
  {
    "id": "vertical-014-r-116",
    "chapter": 8,
    "subtopic": "Entrada",
    "es": "¿Qué acceso prohíbe este disco con una figura humana?",
    "ru": "Какой запрет устанавливает этот круглый знак с фигурой человека?",
    "options": [
      "El adelantamiento a peatones.",
      "La parada de vehículos para recoger viajeros.",
      "La entrada a peatones."
    ],
    "optionsRu": [
      "Обгон пешеходов.",
      "Остановку машин для посадки пассажиров.",
      "Проход пешеходов."
    ],
    "explanation": "Знак относится к пешеходам, а не к остановке автомобилей.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.3, R-116",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-116.svg",
      "alt": "Круглый знак с красной каймой. Идущий человек.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-r-116.svg",
      "alt": "Круглый знак с красной каймой. Идущий человек."
    }
  },
  {
    "id": "vertical-014-r-200",
    "chapter": 8,
    "subtopic": "Control",
    "es": "Al llegar a este control no hay cola. ¿Basta con reducir la velocidad?",
    "ru": "У контрольного пункта с этим знаком нет очереди. Достаточно ли снизить скорость?",
    "options": [
      "No, debe realizarse la detención exigida.",
      "Sí, si se circula a menos de 20 km/h.",
      "Sí, si no hay barrera física."
    ],
    "optionsRu": [
      "Нет, необходимо выполнить требуемую остановку.",
      "Да, при скорости менее 20 км/ч.",
      "Да, если нет физического шлагбаума."
    ],
    "explanation": "Знак требует остановиться. Даже при свободном проезде продолжать движение можно только после выполнения требования на этом пункте.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.4, R-200",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-200.svg",
      "alt": "Круглый знак с красной каймой. Чёрная горизонтальная полоса на белом поле.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-r-200.svg",
      "alt": "Круглый знак с красной каймой. Чёрная горизонтальная полоса на белом поле."
    }
  },
  {
    "id": "vertical-014-r-201",
    "chapter": 8,
    "subtopic": "Masa",
    "es": "La masa en carga de su vehículo es de 3,2 t. ¿Puede pasar por este punto?",
    "ru": "Фактическая масса вашего автомобиля с грузом составляет 3,2 т. Можно ли здесь проехать?",
    "options": [
      "Sí, si su permiso es de clase B.",
      "Sí, si circula sin pasajeros.",
      "No, supera la masa indicada."
    ],
    "optionsRu": [
      "Да, если права категории B.",
      "Да, если он едет без пассажиров.",
      "Нет, масса превышает указанную."
    ],
    "explanation": "На знаке указан предел 3 т. Фактическая масса с грузом составляет 3,2 т и превышает этот предел.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.4, R-201",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-201.svg",
      "alt": "Круглый знак с красной каймой. Надпись 3 t.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-r-201.svg",
      "alt": "Круглый знак с красной каймой. Надпись 3 t."
    }
  },
  {
    "id": "vertical-014-r-203",
    "chapter": 8,
    "subtopic": "Dimensiones",
    "es": "Un conjunto de vehículos mide 11 m en total con la carga. ¿Puede continuar tras esta señal?",
    "ru": "Длина состава транспортных средств вместе с грузом составляет 11 м. Можно ли продолжить движение за знаком?",
    "options": [
      "No, la longitud total excede el límite.",
      "Sí, si cada vehículo mide menos de 10 m.",
      "Sí, si el remolque va vacío."
    ],
    "optionsRu": [
      "Нет, общая длина превышает предел.",
      "Да, если каждое транспортное средство короче 10 м.",
      "Да, если прицеп пустой."
    ],
    "explanation": "Сравнивают общую длину состава вместе с грузом с указанными на знаке 10 м. Состав длиной 11 м не проходит по этому ограничению.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.4, R-203",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-203.svg",
      "alt": "Круглый знак с красной каймой. Грузовик и надпись 10 m между стрелками.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-r-203.svg",
      "alt": "Круглый знак с красной каймой. Грузовик и надпись 10 m между стрелками."
    }
  },
  {
    "id": "vertical-014-r-204",
    "chapter": 8,
    "subtopic": "Dimensiones",
    "es": "El ancho total de un vehículo con su carga es de 2,4 m. ¿Puede franquear este acceso?",
    "ru": "Ширина автомобиля вместе с грузом составляет 2,4 м. Разрешено ли проехать за этот знак?",
    "options": [
      "Sí, si la carrocería sola mide menos de 2,2 m.",
      "Sí, si circula a velocidad de peatón.",
      "No, la anchura total supera la indicada."
    ],
    "optionsRu": [
      "Да, если сам кузов уже 2,2 м.",
      "Да, при скорости пешехода.",
      "Нет, полная ширина превышает указанную."
    ],
    "explanation": "Учитывается полная ширина автомобиля с грузом. Она превышает обозначенный предел 2,2 м.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.4, R-204",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-204.svg",
      "alt": "Круглый знак с красной каймой. Острия направлены внутрь с боков, значение 2,2 м.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-r-204.svg",
      "alt": "Круглый знак с красной каймой. Острия направлены внутрь с боков, значение 2,2 м."
    }
  },
  {
    "id": "vertical-014-r-205",
    "chapter": 8,
    "subtopic": "Dimensiones",
    "es": "Su automóvil mide 2,8 m de alto con el equipaje del techo. ¿Qué debe hacer aquí?",
    "ru": "Высота автомобиля вместе с багажом на крыше составляет 2,8 м. Как поступить у этого знака?",
    "options": [
      "No pasar por ese acceso.",
      "Pasar si no hay otros vehículos.",
      "Pasar despacio por el centro."
    ],
    "optionsRu": [
      "Не проезжать через этот въезд.",
      "Проехать при отсутствии других машин.",
      "Медленно проехать по центру."
    ],
    "explanation": "Высота автомобиля с багажом превышает обозначенный предел 2,5 м. Даже при свободной дороге проезжать нельзя.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.4, R-205",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-205.svg",
      "alt": "Круглый знак с красной каймой. Острия сверху и снизу, значение 2,5 м.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-r-205.svg",
      "alt": "Круглый знак с красной каймой. Острия сверху и снизу, значение 2,5 м."
    }
  },
  {
    "id": "vertical-014-r-302",
    "chapter": 8,
    "subtopic": "Giro",
    "es": "¿Qué maniobra prohíbe la flecha tachada de este disco?",
    "ru": "Какой манёвр запрещает этот знак с перечёркнутой стрелкой?",
    "options": [
      "Girar a la derecha.",
      "Girar a la izquierda.",
      "Continuar de frente."
    ],
    "optionsRu": [
      "Поворот направо.",
      "Поворот налево.",
      "Движение прямо."
    ],
    "explanation": "Запрет касается указанного направления поворота.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.5, R-302",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-302.svg",
      "alt": "Круглый знак с красной каймой. Диагональная красная черта поверх чёрной стрелки направо.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-r-302.svg",
      "alt": "Круглый знак с красной каймой. Диагональная красная черта поверх чёрной стрелки направо."
    }
  },
  {
    "id": "vertical-014-r-303",
    "chapter": 8,
    "subtopic": "Giro",
    "es": "¿Permite esta señal efectuar un cambio de sentido en ese punto?",
    "ru": "Можно ли выполнить разворот в месте действия этого знака?",
    "options": [
      "Sí, si se realiza en una sola maniobra.",
      "No, también prohíbe el cambio de sentido.",
      "Sí, si no hay tráfico contrario."
    ],
    "optionsRu": [
      "Да, если выполнить его за один манёвр.",
      "Нет, разворот также запрещён.",
      "Да, если нет встречного движения."
    ],
    "explanation": "Запрет левого поворота включает запрет разворота.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.5, R-303",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-303.svg",
      "alt": "Круглый знак с красной каймой. Диагональная красная черта поверх чёрной стрелки налево.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-r-303.svg",
      "alt": "Круглый знак с красной каймой. Диагональная красная черта поверх чёрной стрелки налево."
    }
  },
  {
    "id": "vertical-014-r-304",
    "chapter": 8,
    "subtopic": "Giro",
    "es": "¿Prohíbe este disco por sí solo girar a la izquierda hacia otra calle?",
    "ru": "Запрещает ли этот знак сам по себе повернуть налево на другую улицу?",
    "options": [
      "Sí, prohíbe cualquier giro a la izquierda.",
      "No, esa señal no prohíbe por sí sola el giro a la izquierda.",
      "Sí, salvo a los vehículos de dos ruedas."
    ],
    "optionsRu": [
      "Да, он запрещает любой поворот налево.",
      "Нет, сам по себе этот знак не запрещает левый поворот.",
      "Да, кроме двухколёсного транспорта."
    ],
    "explanation": "Знак запрещает разворот. Повернуть налево можно, если это разрешают остальные правила и знаки.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.5, R-304",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-304.svg",
      "alt": "Круглый знак с красной каймой. Перечёркнутая красным чёрная стрелка с изгибом на 180 градусов.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-r-304.svg",
      "alt": "Круглый знак с красной каймой. Перечёркнутая красным чёрная стрелка с изгибом на 180 градусов."
    }
  },
  {
    "id": "vertical-014-r-401",
    "chapter": 8,
    "subtopic": "Paso",
    "es": "Al llegar a una isleta encuentra esta señal. ¿Cómo debe pasar?",
    "ru": "Перед островком установлен этот знак. С какой стороны нужно объехать островок?",
    "options": [
      "Por la derecha de la isleta.",
      "Por cualquiera de los dos lados.",
      "Por la izquierda de la isleta."
    ],
    "optionsRu": [
      "Справа от островка.",
      "С любой стороны.",
      "Слева от островка."
    ],
    "explanation": "Стрелка указывает сторону, с которой нужно объехать островок. Здесь объезд обязателен справа.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.6, R-401a",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-401a.svg",
      "alt": "Синий круг. Белая стрелка по диагонали вниз и вправо.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-r-401a.svg",
      "alt": "Синий круг. Белая стрелка по диагонали вниз и вправо."
    }
  },
  {
    "id": "vertical-014-r-402",
    "chapter": 8,
    "subtopic": "Glorieta",
    "es": "¿Qué indican las tres flechas de este disco azul?",
    "ru": "Что указывают три стрелки на синем круге?",
    "options": [
      "La prioridad de los vehículos que van a entrar.",
      "El sentido de circulación obligatorio alrededor de la isleta.",
      "La obligación de completar una vuelta entera."
    ],
    "optionsRu": [
      "Преимущество въезжающих автомобилей.",
      "Обязательное направление движения вокруг островка.",
      "Обязанность совершить полный круг."
    ],
    "explanation": "Стрелки задают обязательное направление кругового движения. Водитель может выехать с перекрёстка, не совершая полного круга.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.6, R-402",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-402.svg",
      "alt": "Синий круг. Три белые стрелки по кругу.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-r-402.svg",
      "alt": "Синий круг. Три белые стрелки по кругу."
    }
  },
  {
    "id": "vertical-014-r-403",
    "chapter": 8,
    "subtopic": "Dirección",
    "es": "Ante este disco azul, ¿puede girar a la izquierda en la intersección?",
    "ru": "Можно ли на этом перекрёстке повернуть налево при таком знаке?",
    "options": [
      "No, solo se permiten las direcciones indicadas.",
      "Sí, si la calle de la izquierda está vacía.",
      "Sí, si lo señaliza previamente."
    ],
    "optionsRu": [
      "Нет, разрешены только указанные направления.",
      "Да, если улица слева свободна.",
      "Да, если заранее подать сигнал."
    ],
    "explanation": "Стрелки разрешают только два направления движения. Можно ехать прямо или повернуть направо.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.6, R-403a",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-403a.svg",
      "alt": "Синий круг. Белые стрелки прямо и направо.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-r-403a.svg",
      "alt": "Синий круг. Белые стрелки прямо и направо."
    }
  },
  {
    "id": "vertical-014-r-404",
    "chapter": 8,
    "subtopic": "Calzada",
    "es": "¿Está obligado el conductor de un turismo a utilizar la calzada señalizada así?",
    "ru": "Обязан ли водитель легкового автомобиля использовать проезжую часть с этим знаком?",
    "options": [
      "Sí, la señal obliga a los turismos.",
      "No, es únicamente una recomendación.",
      "No, se reserva a camiones."
    ],
    "optionsRu": [
      "Да, предписание распространяется на легковые автомобили.",
      "Нет, это только рекомендация.",
      "Нет, она предназначена для грузовиков."
    ],
    "explanation": "Для легкового автомобиля эта проезжая часть обязательна. Исключение из требования действует для двухколёсных мотоциклов и приравненных к мотоциклам трёхколёсных транспортных средств.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.6, R-404",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-404.svg",
      "alt": "Синий круг. Белый автомобиль спереди.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-r-404.svg",
      "alt": "Синий круг. Белый автомобиль спереди."
    }
  },
  {
    "id": "vertical-014-r-405",
    "chapter": 8,
    "subtopic": "Calzada",
    "es": "¿A qué vehículos obliga esta señal a utilizar la calzada?",
    "ru": "Какие транспортные средства обязаны двигаться по обозначенной этим знаком проезжей части?",
    "options": [
      "A los turismos y a las motocicletas con sidecar.",
      "A las motocicletas de dos ruedas y a los vehículos de tres ruedas asimilados a motocicletas.",
      "A los ciclomotores y a las bicicletas con pedaleo asistido."
    ],
    "optionsRu": [
      "Легковые автомобили и мотоциклы с коляской.",
      "Двухколёсные мотоциклы и приравненные к ним трёхколёсные транспортные средства.",
      "Мопеды и велосипеды с электроприводом, помогающим крутить педали."
    ],
    "explanation": "Этой проезжей частью обязаны пользоваться водители двухколёсных мотоциклов и приравненных к мотоциклам трёхколёсных транспортных средств.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.6, R-405",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-405.svg",
      "alt": "Синий круг. Белый силуэт мотоциклиста.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-r-405.svg",
      "alt": "Синий круг. Белый силуэт мотоциклиста."
    }
  },
  {
    "id": "vertical-014-r-410",
    "chapter": 8,
    "subtopic": "Peatones",
    "es": "¿Puede un turismo utilizar el camino señalizado así para evitar una retención?",
    "ru": "Может ли водитель легкового автомобиля объехать затор по дорожке с этим знаком?",
    "options": [
      "Sí, si circula muy despacio.",
      "Sí, si no hay peatones en ese momento.",
      "No, el camino está reservado a peatones."
    ],
    "optionsRu": [
      "Да, если едет очень медленно.",
      "Да, если в этот момент нет пешеходов.",
      "Нет, дорожка предназначена для пешеходов."
    ],
    "explanation": "Отсутствие пешеходов не превращает выделенную дорожку в автомобильную дорогу.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.6, R-410",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-410.svg",
      "alt": "Синий круг. Белый силуэт пешехода.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-r-410.svg",
      "alt": "Синий круг. Белый силуэт пешехода."
    }
  },
  {
    "id": "vertical-014-r-413",
    "chapter": 8,
    "subtopic": "Alumbrado",
    "es": "Es de día y la visibilidad es buena. ¿Qué alumbrado exige como mínimo esta señal a un turismo?",
    "ru": "День, видимость хорошая. Какое освещение требует этот знак от водителя легкового автомобиля как минимум?",
    "options": [
      "El alumbrado de carretera.",
      "Solo las luces de posición.",
      "El alumbrado de cruce."
    ],
    "optionsRu": [
      "Дальний свет.",
      "Только габаритные огни.",
      "Ближний свет."
    ],
    "explanation": "С места установки знака до отмены требования должен быть включён как минимум ближний свет независимо от освещённости дороги и видимости.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.6, R-413",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-413.svg",
      "alt": "Синий круг. Изображение фары, лучи направлены вниз влево.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-r-413.svg",
      "alt": "Синий круг. Изображение фары, лучи направлены вниз влево."
    }
  },
  {
    "id": "vertical-014-r-418",
    "chapter": 8,
    "subtopic": "Peaje",
    "es": "Llega a un peaje con un turismo sin equipo de telepeaje. ¿Puede usar el carril con este disco azul?",
    "ru": "Вы подъехали к пункту оплаты на автомобиле без устройства электронной оплаты проезда. Можно ли воспользоваться полосой с этим синим знаком?",
    "options": [
      "Sí, si lleva dinero en efectivo.",
      "No, debe elegir otra vía de pago habilitada.",
      "Sí, si tiene una tarjeta bancaria."
    ],
    "optionsRu": [
      "Да, если есть наличные.",
      "Нет, следует выбрать другую доступную полосу оплаты.",
      "Да, если есть банковская карта."
    ],
    "explanation": "Данная полоса требует работающего оборудования электронной оплаты.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.6, R-418",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-418.svg",
      "alt": "Синий круг. Белый стилизованный символ в виде буквы T.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-r-418.svg",
      "alt": "Синий круг. Белый стилизованный символ в виде буквы T."
    }
  },
  {
    "id": "vertical-014-r-421",
    "chapter": 8,
    "subtopic": "Vía reservada",
    "es": "¿Puede el conductor de un turismo tomar esta vía para acortar el recorrido?",
    "ru": "Может ли водитель легкового автомобиля воспользоваться этой дорогой, чтобы сократить путь?",
    "options": [
      "Sí, si no adelanta a nadie.",
      "No, no pertenece a los vehículos autorizados.",
      "Sí, si circula a menos de 10 km/h."
    ],
    "optionsRu": [
      "Да, если никого не обгоняет.",
      "Нет, он не относится к разрешённым транспортным средствам.",
      "Да, если движется медленнее 10 км/ч."
    ],
    "explanation": "Знак предписывает пользоваться этой дорогой водителям велосипедов и средств индивидуальной мобильности. Для остальных участников, в том числе водителей легковых автомобилей, проезд по ней запрещён.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.6, R-421",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-421.svg",
      "alt": "Синий круг. Вверху электросамокат, внизу велосипед.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-r-421.svg",
      "alt": "Синий круг. Вверху электросамокат, внизу велосипед."
    }
  },
  {
    "id": "vertical-014-r-422",
    "chapter": 8,
    "subtopic": "Desmontar",
    "es": "¿Cómo debe continuar el ciclista ante esta señal sin panel complementario?",
    "ru": "Как должен продолжить движение велосипедист, увидев этот знак без дополнительной таблички?",
    "options": [
      "Bajarse de la bicicleta y continuar andando.",
      "Seguir en bicicleta a velocidad de peatón.",
      "Detenerse sin posibilidad de continuar a pie."
    ],
    "optionsRu": [
      "Сойти с велосипеда и продолжить путь пешком.",
      "Продолжить ехать со скоростью пешехода.",
      "Остановиться без возможности продолжить пешком."
    ],
    "explanation": "Нужно спешиться и продолжить путь пешком. Если требование действует только в определённое время, это указывают на дополнительной табличке.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.6, R-422",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-422.svg",
      "alt": "Синий круг. Белый силуэт человека рядом с велосипедом, вид спереди.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-r-422.svg",
      "alt": "Синий круг. Белый силуэт человека рядом с велосипедом, вид спереди."
    }
  },
  {
    "id": "vertical-014-s-1",
    "chapter": 8,
    "subtopic": "Autopista",
    "es": "Esta señal está situada en el punto donde comienza una nueva clase de vía. ¿Qué cambia al rebasarla?",
    "ru": "Этот знак установлен в месте начала дороги другого типа. Что изменится после проезда знака?",
    "options": [
      "Se aplican las normas de circulación de una autopista.",
      "Todos los enlaces pasan a ser de peaje.",
      "Deja de existir un límite general de velocidad."
    ],
    "optionsRu": [
      "Начинают действовать правила движения по автомагистрали.",
      "Все съезды становятся платными.",
      "Перестаёт действовать общее ограничение скорости."
    ],
    "explanation": "В указанном месте начинаются особые правила движения по автомагистрали. Такой знак также может обозначать ведущий к ней съезд.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.8, S-1",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-1.svg",
      "alt": "Синий щит. Две белые расходящиеся полосы и поперечная эстакада.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-s-1.svg",
      "alt": "Синий щит. Две белые расходящиеся полосы и поперечная эстакада."
    }
  },
  {
    "id": "vertical-014-s-2",
    "chapter": 8,
    "subtopic": "Fin",
    "es": "¿Qué indica la franja roja sobre el símbolo de esta vía?",
    "ru": "Что означает красная полоса поверх символа дороги?",
    "options": [
      "Que es obligatorio detener el vehículo.",
      "Que comienza necesariamente una travesía.",
      "Que termina la autopista."
    ],
    "optionsRu": [
      "Что необходимо остановить автомобиль.",
      "Что обязательно начинается участок загородной дороги в населённом пункте.",
      "Что автомагистраль заканчивается."
    ],
    "explanation": "После окончания автомагистрали применяются правила следующего типа дороги и действующие знаки.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.8, S-2",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-2.svg",
      "alt": "Синий щит. Две белые расходящиеся полосы и эстакада перечёркнуты красным.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-s-2.svg",
      "alt": "Синий щит. Две белые расходящиеся полосы и эстакада перечёркнуты красным."
    }
  },
  {
    "id": "vertical-014-s-5",
    "chapter": 8,
    "subtopic": "Túnel",
    "es": "¿Qué indica el panel azul situado en la entrada de este tramo?",
    "ru": "Что обозначает синий знак при въезде на этот участок?",
    "options": [
      "El comienzo de un túnel, un paso inferior o un tramo equiparado a un túnel.",
      "La obligación de detenerse antes de entrar.",
      "La prohibición de entrar durante la noche."
    ],
    "optionsRu": [
      "Начало тоннеля, подземного проезда или приравненного к тоннелю участка.",
      "Требование остановиться перед въездом.",
      "Запрет на въезд в ночное время."
    ],
    "explanation": "Знак обозначает начало тоннеля, подземного проезда или приравненного к тоннелю участка. В нижней части знака также могут указать длину в метрах.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.8, S-5",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-5.svg",
      "alt": "Синий щит. На белом поле виден арочный портал.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-s-5.svg",
      "alt": "Синий щит. На белом поле виден арочный портал."
    }
  },
  {
    "id": "vertical-014-s-7",
    "chapter": 8,
    "subtopic": "Velocidad",
    "es": "En condiciones favorables, ¿qué significa el 60 de esta señal cuadrada?",
    "ru": "Как понимать число 60 на таком квадратном знаке при благоприятных условиях?",
    "options": [
      "Se aconseja no superar los 60 km/h.",
      "Es obligatorio circular al menos a 60 km/h.",
      "Se prohíbe circular a más de 60 km/h."
    ],
    "optionsRu": [
      "Рекомендуется не превышать 60 км/ч.",
      "Обязательно двигаться со скоростью не менее 60 км/ч.",
      "Движение со скоростью выше 60 км/ч запрещено."
    ],
    "explanation": "Даже в благоприятных условиях рекомендуется не превышать 60 км/ч. Обязательные ограничения сохраняют силу, а при ухудшении условий может потребоваться меньшая скорость.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.8, S-7",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-7.svg",
      "alt": "Синий щит. Число 60 белого цвета.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-s-7.svg",
      "alt": "Синий щит. Число 60 белого цвета."
    }
  },
  {
    "id": "vertical-014-s-8",
    "chapter": 8,
    "subtopic": "Velocidad",
    "es": "¿Quedan anulados los límites obligatorios de velocidad al rebasar este panel?",
    "ru": "Отменяются ли обязательные ограничения скорости после проезда этого знака?",
    "options": [
      "Sí, desaparecen todos los límites de velocidad.",
      "Sí, excepto en autopistas.",
      "No, solo termina la recomendación correspondiente."
    ],
    "optionsRu": [
      "Да, отменяются все ограничения скорости.",
      "Да, кроме автомагистралей.",
      "Нет, заканчивается только соответствующая рекомендация."
    ],
    "explanation": "Окончание рекомендации не отменяет самостоятельные обязательные ограничения.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.8, S-8",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-8.svg",
      "alt": "Синий щит. Число 60 перечёркнуто красной диагональю.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-s-8.svg",
      "alt": "Синий щит. Число 60 перечёркнуто красной диагональю."
    }
  },
  {
    "id": "vertical-014-s-11",
    "chapter": 8,
    "subtopic": "Sentido",
    "es": "¿Cómo se organiza la circulación en la calzada de un carril que continúa tras esta señal?",
    "ru": "Как организовано движение на однополосной проезжей части за этим знаком?",
    "options": [
      "Se circula en ambos sentidos por turnos.",
      "Solo se circula en el sentido de la flecha.",
      "El carril es reversible."
    ],
    "optionsRu": [
      "Попеременное движение в обе стороны.",
      "Движение только в направлении стрелки.",
      "Полоса реверсивная."
    ],
    "explanation": "Движение разрешено только в направлении стрелки. Встречное движение по этой проезжей части запрещено.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.8, S-11",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-11.svg",
      "alt": "Синий щит. Одна белая стрелка вверх.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-s-11.svg",
      "alt": "Синий щит. Одна белая стрелка вверх."
    }
  },
  {
    "id": "vertical-014-s-15",
    "chapter": 8,
    "subtopic": "Sin salida",
    "es": "¿Qué anuncia la barra roja al final del trazo blanco?",
    "ru": "О чём сообщает красная перекладина в конце белой линии?",
    "options": [
      "Una calzada sin salida.",
      "Una prohibición de entrada a todos los vehículos.",
      "Una parada obligatoria al principio de la calle."
    ],
    "optionsRu": [
      "О тупиковой дороге.",
      "О запрете въезда всех транспортных средств.",
      "Об обязательной остановке в начале улицы."
    ],
    "explanation": "У обозначенной дороги нет сквозного выезда. Сам знак не запрещает въезжать на эту дорогу.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.8, S-15a",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-15a.svg",
      "alt": "Синий щит. Белая вертикальная линия заканчивается красной перекладиной.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-s-15a.svg",
      "alt": "Синий щит. Белая вертикальная линия заканчивается красной перекладиной."
    }
  },
  {
    "id": "vertical-014-s-17",
    "chapter": 8,
    "subtopic": "Estacionamiento",
    "es": "Sin otros símbolos ni paneles, ¿qué indica esta señal con la letra P?",
    "ru": "Что обозначает знак с буквой P без других символов и табличек?",
    "options": [
      "Un lugar donde está prohibido estacionar.",
      "Un lugar habilitado para estacionar.",
      "Una parada obligatoria para pagar un peaje."
    ],
    "optionsRu": [
      "Место, где стоянка запрещена.",
      "Место, предназначенное для стоянки.",
      "Обязательную остановку для оплаты проезда."
    ],
    "explanation": "Здесь разрешена стоянка. Дополнительные обозначения могут ограничить продолжительность стоянки или круг транспортных средств.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.8, S-17",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-17.svg",
      "alt": "Синий щит. Белая буква P.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-s-17.svg",
      "alt": "Синий щит. Белая буква P."
    }
  },
  {
    "id": "vertical-014-s-18",
    "chapter": 8,
    "subtopic": "Taxi",
    "es": "¿Puede estacionar aquí un conductor particular con un turismo que no es un taxi?",
    "ru": "Можно ли поставить здесь на стоянку личный легковой автомобиль, который не работает как такси?",
    "options": [
      "Sí, si deja las luces de emergencia encendidas.",
      "No, está destinada a los taxis.",
      "Sí, mientras espera dentro del coche."
    ],
    "optionsRu": [
      "Да, если включит аварийную сигнализацию.",
      "Нет, она предназначена для такси.",
      "Да, если ждёт внутри машины."
    ],
    "explanation": "Знак резервирует место для остановки и стоянки свободных такси, находящихся на линии. Аварийная сигнализация не даёт другим автомобилям права занять это место.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.8, S-18",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-18.svg",
      "alt": "Синий щит. Белая надпись TAXI.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-s-18.svg",
      "alt": "Синий щит. Белая надпись TAXI."
    }
  },
  {
    "id": "vertical-014-s-17a",
    "chapter": 8,
    "subtopic": "Estacionamiento de necesidad",
    "es": "Quiere estacionar diez minutos solo para descansar. No va a la farmacia indicada en la señal. ¿Puede ocupar esta plaza?",
    "ru": "Вы хотите припарковаться на десять минут только для отдыха. В указанную на знаке аптеку вы не идёте. Можно ли занять это место?",
    "options": [
      "No, la plaza está reservada para acudir a la farmacia.",
      "Sí, porque no supera los 15 minutos.",
      "Sí, si permanece dentro del coche."
    ],
    "optionsRu": [
      "Нет, место предназначено для посетителей аптеки.",
      "Да, ведь стоянка займёт меньше 15 минут.",
      "Да, если оставаться в автомобиле."
    ],
    "explanation": "Здесь можно припарковаться только для посещения аптеки. Табличка ограничивает время стоянки 15 минутами. Даже более короткая стоянка для отдыха не разрешена.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.8, S-17a",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.35.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-17a.svg",
      "alt": "Белая буква P, зелёный крест, часы и табличка 15 min.",
      "solution": false
    },
    "artworkRevision": "0.35.0",
    "visualReview": {
      "src": "figures/catalog-s-17a.svg",
      "alt": "Белая буква P, зелёный крест, часы и табличка 15 min."
    }
  },
  {
    "id": "risk015-fragmented-sleep",
    "chapter": 9,
    "subtopic": "Качество сна",
    "es": "Un conductor ha pasado ocho horas en la cama, pero ha dormido de forma interrumpida. ¿Cómo puede afectar esto al viaje?",
    "ru": "Водитель провёл восемь часов в постели, но спал с перерывами. Как это может отразиться на поездке?",
    "options": [
      "Puede tener somnolencia durante el día.",
      "Solo afecta a la conducción nocturna.",
      "Ocho horas en la cama bastan para mantener la atención."
    ],
    "optionsRu": [
      "Днём может появиться сонливость.",
      "Это влияет только на ночное вождение.",
      "Восьми часов в постели достаточно для сохранения внимания."
    ],
    "explanation": "Прерывистый сон может не обеспечить полноценного восстановления даже при достаточном времени в постели.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/Conducir-con-sueno-o-cansancio",
    "article": "Учебный материал · El sueño fragmentado",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется состояние водителя или мера профилактики. Геометрия дороги на ответ не влияет."
    }
  },
  {
    "id": "risk015-shift-change",
    "chapter": 9,
    "subtopic": "Смена режима сна",
    "es": "Un conductor acaba de pasar del turno de día al de noche. ¿Qué debe tener en cuenta al volver a casa?",
    "ru": "Водитель перешёл с дневной смены на ночную. Что стоит учесть по дороге домой?",
    "options": [
      "El trayecto habitual compensa la falta de descanso.",
      "El organismo se adapta por completo en la primera noche.",
      "El cambio de horario puede aumentar la somnolencia."
    ],
    "optionsRu": [
      "Привычный маршрут компенсирует нехватку отдыха.",
      "Организм полностью адаптируется за первую ночь.",
      "Смена режима может усилить сонливость."
    ],
    "explanation": "Нарушение привычного режима сна и бодрствования может снизить бдительность.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/Conducir-con-sueno-o-cansancio",
    "article": "Учебный материал · Cambios en el horario de sueño",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется состояние водителя или мера профилактики. Геометрия дороги на ответ не влияет."
    }
  },
  {
    "id": "risk015-midafternoon",
    "chapter": 9,
    "subtopic": "Суточный ритм",
    "es": "Según la DGT, ¿en qué franja diurna aparece el sueño con más facilidad?",
    "ru": "По данным DGT, в какие часы днём чаще возникает сонливость?",
    "options": [
      "Entre las 10 y las 12 horas.",
      "Entre las 14 y las 16 horas.",
      "Entre las 18 y las 20 horas."
    ],
    "optionsRu": [
      "С 10 до 12 часов.",
      "С 14 до 16 часов.",
      "С 18 до 20 часов."
    ],
    "explanation": "В начале второй половины дня сонливость может усиливаться вследствие суточного ритма.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/Conducir-con-sueno-o-cansancio",
    "article": "Учебный материал · La hora del día · 14–16 h",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется состояние водителя или мера профилактики. Геометрия дороги на ответ не влияет."
    }
  },
  {
    "id": "risk015-night-window",
    "chapter": 9,
    "subtopic": "Суточный ритм",
    "es": "Según la DGT, ¿en qué franja de la noche es más fácil sentir sueño al volante?",
    "ru": "По данным DGT, в какие часы ночной поездки особенно вероятна сонливость?",
    "options": [
      "De las 23:00 a la 1:00.",
      "De las 3:00 a las 5:00.",
      "De la 1:00 a las 3:00."
    ],
    "optionsRu": [
      "С 23:00 до 1:00.",
      "С 3:00 до 5:00.",
      "С 1:00 до 3:00."
    ],
    "explanation": "В предрассветные часы естественная склонность ко сну особенно выражена.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/Conducir-con-sueno-o-cansancio",
    "article": "Учебный материал · La hora del día · 3–5 h",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется состояние водителя или мера профилактики. Геометрия дороги на ответ не влияет."
    }
  },
  {
    "id": "risk015-planned-rest",
    "chapter": 9,
    "subtopic": "Профилактические перерывы",
    "es": "En un viaje largo en coche particular y en condiciones normales, ¿qué pauta de descanso recomienda la DGT?",
    "ru": "Какие перерывы DGT рекомендует для дальней поездки на личном автомобиле в обычных условиях?",
    "options": [
      "Cada tres horas o 300 km, al menos 20 minutos.",
      "Cada dos horas o 200 km, unos cinco minutos.",
      "Cada dos horas o 200 km, al menos 20–30 minutos."
    ],
    "optionsRu": [
      "Каждые три часа или 300 км, минимум на 20 минут.",
      "Каждые два часа или 200 км, примерно на пять минут.",
      "Каждые два часа или 200 км, минимум на 20–30 минут."
    ],
    "explanation": "DGT советует прерывать поездку каждые два часа или 200 км, смотря что наступит раньше, и отдыхать хотя бы 20–30 минут. При сонливости остановитесь раньше в безопасном месте.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/Conducir-con-sueno-o-cansancio",
    "article": "Рекомендация · Pausas · 2 h o 200 km",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется состояние водителя или мера профилактики. Геометрия дороги на ответ не влияет."
    }
  },
  {
    "id": "risk015-earlier-rest",
    "chapter": 9,
    "subtopic": "Перерывы в сложных условиях",
    "es": "Si una ruta larga transcurre con niebla y de noche, ¿cómo conviene adaptar las pausas previstas?",
    "ru": "Если длительная поездка проходит ночью и в тумане, как лучше изменить запланированные перерывы?",
    "options": [
      "Espaciarlas más si hay poco tráfico.",
      "Conservar la misma frecuencia que de día con buen tiempo.",
      "Hacerlas con mayor frecuencia."
    ],
    "optionsRu": [
      "Увеличить интервалы, если машин мало.",
      "Делать перерывы так же часто, как днём в хорошую погоду.",
      "Делать их чаще."
    ],
    "explanation": "Сложные условия требуют дополнительных усилий, поэтому план отдыха следует адаптировать.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/Conducir-con-sueno-o-cansancio",
    "article": "Рекомендация · Pausas · noche o niebla",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется состояние водителя или мера профилактики. Геометрия дороги на ответ не влияет."
    }
  },
  {
    "id": "risk015-heavy-meal",
    "chapter": 9,
    "subtopic": "Питание перед поездкой",
    "es": "Antes de conducir varias horas, ¿qué hábito alimentario es menos aconsejable?",
    "ru": "Какой пищевой привычки лучше избегать перед многочасовой поездкой?",
    "options": [
      "Tomar una comida muy abundante.",
      "Elegir una comida ligera.",
      "Repartir las comidas en cantidades moderadas."
    ],
    "optionsRu": [
      "Очень обильно поесть.",
      "Выбрать лёгкую пищу.",
      "Распределить питание на умеренные порции."
    ],
    "explanation": "Обильная еда может усилить сонливость.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/Conducir-con-sueno-o-cansancio",
    "article": "Рекомендация · Comidas copiosas",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется состояние водителя или мера профилактики. Геометрия дороги на ответ не влияет."
    }
  },
  {
    "id": "risk015-caffeine-rebound",
    "chapter": 9,
    "subtopic": "Стимуляторы",
    "es": "Tras tomar café para combatir el sueño, ¿qué puede esperar un conductor?",
    "ru": "Чего ожидать водителю, выпившему кофе, чтобы взбодриться?",
    "options": [
      "Recuperar la misma capacidad de reacción que tras dormir.",
      "Compensar el sueño perdido con varias tazas.",
      "Un efecto temporal, tras el cual puede volver el sueño."
    ],
    "optionsRu": [
      "Такой же реакции, как после сна.",
      "Возможности восполнить недосып несколькими чашками.",
      "Временного эффекта, после которого сонливость может вернуться."
    ],
    "explanation": "Кофеин может ненадолго взбодрить. Когда его действие ослабевает, сонливость иногда возвращается с ещё большей силой.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/Conducir-con-sueno-o-cansancio",
    "article": "Рекомендация · Estimulantes · efecto rebote",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется состояние водителя или мера профилактики. Геометрия дороги на ответ не влияет."
    }
  },
  {
    "id": "risk015-apnea-day",
    "chapter": 9,
    "subtopic": "Апноэ сна",
    "es": "Una persona presenta pausas respiratorias durante el sueño y mucha somnolencia diurna. ¿Qué es prudente hacer antes de conducir?",
    "ru": "У человека возникают остановки дыхания во сне и выраженная дневная сонливость. Что разумно сделать перед вождением?",
    "options": [
      "Conducir solo por carreteras conocidas.",
      "No conducir con sueño y consultar al médico.",
      "Reducir las pausas para mantener la concentración."
    ],
    "optionsRu": [
      "Ездить только по знакомым дорогам.",
      "Не садиться за руль при сонливости и обратиться к врачу.",
      "Сократить перерывы для поддержания внимания."
    ],
    "explanation": "Паузы в дыхании могут нарушать сон и вызывать сонливость днём. Обсудите симптомы с врачом до поездки.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/Conducir-con-sueno-o-cansancio",
    "article": "Рекомендация · Síndrome de apnea obstructiva del sueño",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется состояние водителя или мера профилактики. Геометрия дороги на ответ не влияет."
    }
  },
  {
    "id": "risk015-heat-cabin",
    "chapter": 9,
    "subtopic": "Микроклимат",
    "es": "En un habitáculo excesivamente caluroso, ¿qué medida ayuda a prevenir la somnolencia?",
    "ru": "Какая мера помогает предотвратить сонливость в слишком жарком салоне?",
    "options": [
      "Mantener cerradas las entradas de aire durante todo el viaje.",
      "Ventilar y mantener una temperatura confortable.",
      "Mantener el calor para evitar cambios de temperatura."
    ],
    "optionsRu": [
      "Всю поездку держать воздуховоды закрытыми.",
      "Проветривать салон и поддерживать комфортную температуру.",
      "Сохранять жару, чтобы избежать перепадов температуры."
    ],
    "explanation": "Душный и перегретый салон может способствовать снижению бодрости.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/Conducir-con-sueno-o-cansancio",
    "article": "Рекомендация · Ventilación del habitáculo",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется состояние водителя или мера профилактики. Геометрия дороги на ответ не влияет."
    }
  },
  {
    "id": "risk015-prior-exertion",
    "chapter": 9,
    "subtopic": "Утомление до поездки",
    "es": "Después de realizar un trabajo físico agotador, ¿qué conviene hacer antes de un trayecto largo?",
    "ru": "Что рекомендуется сделать перед длительной поездкой после изнурительной физической работы?",
    "options": [
      "Empezar el viaje y hacer más corta la primera pausa.",
      "Comenzar de inmediato y descansar al llegar.",
      "Descansar antes de iniciar la marcha."
    ],
    "optionsRu": [
      "Выехать и сократить первый перерыв.",
      "Сразу выехать и отдохнуть по прибытии.",
      "Отдохнуть до начала движения."
    ],
    "explanation": "Утомление, накопленное до поездки, также влияет на безопасность вождения.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/conducir-con-fatiga/",
    "article": "Рекомендация · Factores del conductor · actividades previas",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется состояние водителя или мера профилактики. Геометрия дороги на ответ не влияет."
    }
  },
  {
    "id": "risk015-novice-effort",
    "chapter": 9,
    "subtopic": "Опыт и утомление",
    "es": "¿Por qué un conductor novel puede fatigarse antes que uno experimentado en un recorrido semejante?",
    "ru": "Почему начинающий водитель может утомиться раньше опытного на аналогичном маршруте?",
    "options": [
      "Porque suele realizar más tareas de forma automática.",
      "Porque dedica menos atención consciente a cada maniobra.",
      "Porque debe concentrarse en tareas que aún no ha automatizado."
    ],
    "optionsRu": [
      "Обычно он выполняет больше действий автоматически.",
      "Он уделяет меньше внимания каждому манёвру.",
      "Ему нужно сосредоточиться на действиях, ещё не доведённых до автоматизма."
    ],
    "explanation": "При небольшом опыте многие операции ещё требуют повышенной концентрации.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/conducir-con-fatiga/",
    "article": "Учебный материал · Factores del conductor · noveles",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется состояние водителя или мера профилактики. Геометрия дороги на ответ не влияет."
    }
  },
  {
    "id": "risk015-fatigue-vision",
    "chapter": 9,
    "subtopic": "Зрение при утомлении",
    "es": "Durante una conducción prolongada, ¿qué cambio visual puede ser señal de fatiga?",
    "ru": "Какое изменение зрения при длительной поездке может свидетельствовать об утомлении?",
    "options": [
      "Dificultad para enfocar los objetos.",
      "Aumento estable de la agudeza visual.",
      "Mayor facilidad para distinguir detalles lejanos."
    ],
    "optionsRu": [
      "Затруднение фокусировки на предметах.",
      "Устойчивое повышение остроты зрения.",
      "Улучшение различения удалённых деталей."
    ],
    "explanation": "Усталость может ухудшить фокусировку и чёткость зрения.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/conducir-con-fatiga/",
    "article": "Учебный материал · Visión · enfoque",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется состояние водителя или мера профилактики. Геометрия дороги на ответ не влияет."
    }
  },
  {
    "id": "risk015-fatigue-movement",
    "chapter": 9,
    "subtopic": "Координация",
    "es": "¿Qué alteración de los movimientos puede producir la fatiga al volante?",
    "ru": "Как утомление за рулём может повлиять на движения водителя?",
    "options": [
      "Correcciones más precisas del volante.",
      "Mayor coordinación de brazos y piernas.",
      "Menor precisión en las maniobras."
    ],
    "optionsRu": [
      "Более точные движения рулём.",
      "Улучшение координации рук и ног.",
      "Снижение точности манёвров."
    ],
    "explanation": "При утомлении движения становятся медленнее и менее точными, например при работе рулём.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/conducir-con-fatiga/",
    "article": "Учебный материал · Movimientos · precisión",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется состояние водителя или мера профилактики. Геометрия дороги на ответ не влияет."
    }
  },
  {
    "id": "risk015-fatigue-hearing",
    "chapter": 9,
    "subtopic": "Слуховое восприятие",
    "es": "¿Cómo puede afectar la fatiga a la percepción de un aviso acústico en la carretera?",
    "ru": "Как усталость может повлиять на восприятие звукового сигнала на дороге?",
    "options": [
      "Puede disminuir la sensibilidad auditiva.",
      "Solo se ve afectada la percepción visual.",
      "Mejora la capacidad de distinguir el aviso del ruido de fondo."
    ],
    "optionsRu": [
      "Слуховая чувствительность может снизиться.",
      "Меняется только зрительное восприятие.",
      "Становится легче различать сигнал на фоне шума."
    ],
    "explanation": "При утомлении водитель может не заметить часть звуков, в том числе сигнал другого автомобиля.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/conducir-con-fatiga/",
    "article": "Учебный материал · Sensibilidad auditiva",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется состояние водителя или мера профилактики. Геометрия дороги на ответ не влияет."
    }
  },
  {
    "id": "risk015-fatigue-risk",
    "chapter": 9,
    "subtopic": "Оценка риска",
    "es": "¿Cómo puede cambiar la valoración del riesgo cuando el conductor está fatigado?",
    "ru": "Как может измениться оценка риска у утомлённого водителя?",
    "options": [
      "Puede aceptar maniobras que normalmente consideraría peligrosas.",
      "Distingue mejor qué maniobras son peligrosas.",
      "Conserva su criterio aunque reaccione más despacio."
    ],
    "optionsRu": [
      "Он может решиться на манёвры, которые обычно считал бы опасными.",
      "Он лучше различает, какие манёвры опасны.",
      "Даже при замедленной реакции его оценка остаётся прежней."
    ],
    "explanation": "Утомление способно ухудшать самоконтроль и критическую оценку решений.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/conducir-con-fatiga/",
    "article": "Учебный материал · Conducta · asunción de riesgos",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется состояние водителя или мера профилактики. Геометрия дороги на ответ не влияет."
    }
  },
  {
    "id": "risk015-stress-time",
    "chapter": 9,
    "subtopic": "Планирование времени",
    "es": "Para reducir el estrés habitual en el trayecto al trabajo, ¿qué medida es aconsejable?",
    "ru": "Какую меру рекомендуется принять для снижения постоянного стресса по дороге на работу?",
    "options": [
      "Calcular la salida sin margen para imprevistos.",
      "Salir con un margen de tiempo razonable.",
      "Recuperar los retrasos acelerando entre cruces."
    ],
    "optionsRu": [
      "Рассчитывать выезд без запаса на непредвиденные обстоятельства.",
      "Выезжать с разумным запасом времени.",
      "Компенсировать опоздания ускорением между перекрёстками."
    ],
    "explanation": "Запас времени помогает справиться с неожиданными задержками без спешки.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/Conducir-con-estres",
    "article": "Рекомендация · Prevención del estrés · tiempo de salida",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется состояние водителя или мера профилактики. Геометрия дороги на ответ не влияет."
    }
  },
  {
    "id": "risk015-stress-impulse",
    "chapter": 9,
    "subtopic": "Эмоциональная саморегуляция",
    "es": "¿Cómo puede reaccionar un conductor sometido a mucho estrés ante una pequeña demora?",
    "ru": "Как водитель в состоянии сильного стресса может отреагировать на небольшую задержку?",
    "options": [
      "Puede responder de forma impulsiva y agresiva.",
      "El estrés le ayuda a conservar la calma en el atasco.",
      "El enfado mejora su capacidad de anticipar riesgos."
    ],
    "optionsRu": [
      "Может отреагировать импульсивно и агрессивно.",
      "Стресс помогает ему сохранять спокойствие в пробке.",
      "Раздражение помогает ему лучше предвидеть опасности."
    ],
    "explanation": "Сильный стресс может нарушать самоконтроль и способствовать агрессивному поведению.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/Conducir-con-estres",
    "article": "Учебный материал · Estrés · impulsividad",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется состояние водителя или мера профилактики. Геометрия дороги на ответ не влияет."
    }
  },
  {
    "id": "risk015-stress-critical",
    "chapter": 9,
    "subtopic": "Сильный стресс",
    "es": "Si una situación personal provoca un estrés tan intenso que cuesta concentrarse, ¿qué es preferible?",
    "ru": "Если личная ситуация вызывает настолько сильный стресс, что трудно сосредоточиться, что предпочтительнее?",
    "options": [
      "Aplazar la conducción si es posible.",
      "Conducir para intentar olvidar el problema.",
      "Escoger una ruta más exigente para mantener la atención."
    ],
    "optionsRu": [
      "По возможности отложить поездку за рулём.",
      "Сесть за руль, чтобы забыть о проблеме.",
      "Выбрать более сложный маршрут для поддержания внимания."
    ],
    "explanation": "При выраженном стрессе разумно отказаться от управления до восстановления способности концентрироваться.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/Conducir-con-estres",
    "article": "Рекомендация · Fase crítica del estrés",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется состояние водителя или мера профилактики. Геометрия дороги на ответ не влияет."
    }
  },
  {
    "id": "risk015-familiar-road",
    "chapter": 9,
    "subtopic": "Знакомый маршрут",
    "es": "En una carretera que recorre a diario, ¿qué riesgo específico debe evitar el conductor?",
    "ru": "Какого риска следует избегать водителю на дороге, по которой он ездит ежедневно?",
    "options": [
      "Prestar menos atención por conocer bien la vía.",
      "Aumentar la vigilancia de los cruces conocidos.",
      "Prever la presencia de usuarios habituales."
    ],
    "optionsRu": [
      "Снизить внимание из-за хорошего знания дороги.",
      "Повышения бдительности на знакомых перекрёстках.",
      "Ожидания появления привычных участников движения."
    ],
    "explanation": "Знакомая обстановка может создавать ложное ощущение безопасности.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/distracciones-al-conducir/",
    "article": "Учебный материал · Factores externos · vías familiares",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Выбор зависит от того, чем занят водитель. Положение машин несущественно."
    }
  },
  {
    "id": "risk015-radio-passenger",
    "chapter": 9,
    "subtopic": "Управление оборудованием",
    "es": "Si viaja acompañado y desea buscar otra emisora de radio, ¿qué opción reduce la distracción?",
    "ru": "Водитель едет с пассажиром и хочет сменить радиостанцию. Как меньше отвлекаться от дороги?",
    "options": [
      "Mirar la pantalla durante varios segundos seguidos.",
      "Buscarla personalmente mientras circula.",
      "Pedir al acompañante que la seleccione."
    ],
    "optionsRu": [
      "Несколько секунд подряд смотреть на экран.",
      "Искать станцию самостоятельно в движении.",
      "Попросить пассажира выбрать станцию."
    ],
    "explanation": "Передача второстепенной задачи пассажиру помогает сохранить внимание на дороге.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/distracciones-al-conducir/",
    "article": "Рекомендация · Manejo de la radio",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Выбор зависит от того, чем занят водитель. Положение машин несущественно."
    }
  },
  {
    "id": "risk015-handsfree-attention",
    "chapter": 9,
    "subtopic": "Когнитивное отвлечение",
    "es": "Una conversación telefónica por manos libres, ¿puede afectar a la conducción aunque no se toque el teléfono?",
    "ru": "Может ли разговор по громкой связи повлиять на вождение, даже если водитель не касается телефона?",
    "options": [
      "Sí, la conversación puede restar atención al tráfico.",
      "No, si la llamada se inicia antes de arrancar.",
      "No, porque ambas manos quedan disponibles."
    ],
    "optionsRu": [
      "Да, разговор может отвлекать от дорожной обстановки.",
      "Нет, если разговор начался ещё до поездки.",
      "Нет, поскольку обе руки свободны."
    ],
    "explanation": "Даже со свободными руками водитель может пропустить важный сигнал, пока обдумывает разговор. DGT рекомендует воздерживаться от звонков за рулём.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/distracciones-al-conducir/",
    "article": "Рекомендация · Teléfono móvil · manos libres",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Выбор зависит от того, чем занят водитель. Положение машин несущественно."
    }
  },
  {
    "id": "risk015-rubberneck",
    "chapter": 9,
    "subtopic": "Отвлечение при ДТП",
    "es": "Al pasar por un accidente ya atendido y sin necesidad de intervenir, ¿qué conducta debe evitarse?",
    "ru": "Проезжая мимо ДТП, где помощь уже оказывается и вмешательство не требуется, чего следует избегать?",
    "options": [
      "Mantener la atención en la trayectoria.",
      "Desviar la mirada para observar los daños.",
      "Respetar las indicaciones de los agentes."
    ],
    "optionsRu": [
      "Следить за собственной траекторией.",
      "Отводить взгляд, чтобы рассмотреть повреждения.",
      "Выполнять указания регулировщиков."
    ],
    "explanation": "Разглядывание чужого ДТП отвлекает от управления и может привести к новому происшествию.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/distracciones-al-conducir/",
    "article": "Рекомендация · Buscar objetos · accidentes",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Выбор зависит от того, чем занят водитель. Положение машин несущественно."
    }
  },
  {
    "id": "risk015-glovebox",
    "chapter": 9,
    "subtopic": "Поиск предметов",
    "es": "Necesita buscar un objeto en la guantera durante un desplazamiento. Si viaja solo, ¿qué es más seguro?",
    "ru": "Во время поездки нужно найти предмет в бардачке. Что безопаснее, если водитель едет один?",
    "options": [
      "Buscarlo al tacto en un tramo recto.",
      "Buscarlo mientras avanza lentamente.",
      "Buscarlo tras estacionar en un lugar adecuado."
    ],
    "optionsRu": [
      "Искать на ощупь на прямом участке.",
      "Искать при медленном движении.",
      "Искать его после парковки в подходящем месте."
    ],
    "explanation": "Поиск предметов отвлекает взгляд и руки от управления.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/distracciones-al-conducir/",
    "article": "Рекомендация · Buscar objetos · guantera",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Выбор зависит от того, чем занят водитель. Положение машин несущественно."
    }
  },
  {
    "id": "risk015-eating-moving",
    "chapter": 9,
    "subtopic": "Приём пищи",
    "es": "¿Cuándo es preferible comer un bocadillo durante un viaje por carretera?",
    "ru": "Когда предпочтительнее съесть бутерброд во время поездки?",
    "options": [
      "Mientras se circula por un tramo recto.",
      "Durante una pausa en un lugar adecuado.",
      "Al atravesar una retención en movimiento."
    ],
    "optionsRu": [
      "При движении по прямому участку.",
      "Во время перерыва в подходящем месте.",
      "При движении в заторе."
    ],
    "explanation": "Приём пищи в движении может отвлекать и ограничивать действия водителя.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/distracciones-al-conducir/",
    "article": "Рекомендация · Comer o beber dentro del vehículo",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Выбор зависит от того, чем занят водитель. Положение машин несущественно."
    }
  },
  {
    "id": "risk015-dose-change",
    "chapter": 9,
    "subtopic": "Изменение дозы лекарства",
    "es": "El médico le ha aumentado la dosis de un medicamento. ¿Qué precaución recomienda la DGT?",
    "ru": "Врач увеличил дозу лекарства. Какую меру предосторожности рекомендует DGT?",
    "options": [
      "Suponer que los efectos serán idénticos a los de la dosis anterior.",
      "Evitar conducir al cambiar la dosis y consultar las dudas.",
      "Conducir normalmente porque ya conoce el medicamento."
    ],
    "optionsRu": [
      "Считать эффекты полностью одинаковыми с прежней дозой.",
      "Воздержаться от вождения при смене дозы и уточнить возможные риски у специалиста.",
      "Ездить как обычно, поскольку лекарство уже знакомо."
    ],
    "explanation": "При изменении дозы побочные эффекты могут усилиться. DGT советует временно воздержаться от вождения и уточнить возможные последствия у врача или фармацевта.",
    "source": "https://revista.dgt.es/es/salud-vial/2021/0408-Interactuacion-medicamentos.shtml",
    "article": "Рекомендация · Cambios de dosis",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется влияние вещества на водителя, без распознавания маркировки."
    }
  },
  {
    "id": "risk015-otc-effects",
    "chapter": 9,
    "subtopic": "Безрецептурные лекарства",
    "es": "¿Puede un medicamento adquirido sin receta afectar a la capacidad de conducir?",
    "ru": "Может ли лекарство, приобретённое без рецепта, влиять на способность управлять автомобилем?",
    "options": [
      "Sí, incluso a la dosis recomendada.",
      "Solo si se supera la dosis recomendada.",
      "No, los medicamentos sin receta carecen de efectos sobre la atención."
    ],
    "optionsRu": [
      "Да, даже при соблюдении рекомендованной дозы.",
      "Только при превышении рекомендованной дозы.",
      "Нет, безрецептурные средства не влияют на внимание."
    ],
    "explanation": "Отсутствие требования рецепта не гарантирует безопасность при управлении транспортом.",
    "source": "https://revista.dgt.es/es/salud-vial/2021/0408-Interactuacion-medicamentos.shtml",
    "article": "Учебный материал · Medicamentos sin receta",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется влияние вещества на водителя, без распознавания маркировки."
    }
  },
  {
    "id": "risk015-med-pictogram",
    "chapter": 9,
    "subtopic": "Маркировка лекарств",
    "es": "¿Qué significa este símbolo en el envase de un medicamento?",
    "ru": "Что означает этот символ на упаковке лекарства?",
    "options": [
      "Prohíbe automáticamente conducir a cualquier persona que lo tome.",
      "Indica que el riesgo solo existe si se combina con alcohol.",
      "Advierte de un posible riesgo y remite a la información del prospecto."
    ],
    "optionsRu": [
      "Автоматически запрещает вождение любому принимающему препарат.",
      "Указывает на риск только при сочетании лекарства с алкоголем.",
      "Предупреждает о возможном риске и отсылает к инструкции."
    ],
    "explanation": "Символ предупреждает о возможном влиянии лекарства на вождение. Прочитайте инструкцию. Сам по себе знак не устанавливает общего запрета на вождение.",
    "source": "https://revista.dgt.es/es/salud-vial/2021/0408-Interactuacion-medicamentos.shtml",
    "article": "Учебный материал · Pictograma de conducción",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.36.0",
    "status": "published",
    "illustration": {
      "src": "figures/medicine-car-symbol.svg",
      "alt": "Фрагмент маркировки на упаковке лекарства. В красном треугольнике на белом фоне изображён чёрный автомобиль.",
      "solution": false
    },
    "artworkRevision": "0.36.0",
    "visualReview": {
      "src": "figures/medicine-car-symbol.svg",
      "alt": "Фрагмент маркировки на упаковке лекарства. В красном треугольнике на белом фоне изображён чёрный автомобиль."
    }
  },
  {
    "id": "risk015-alcohol-glare",
    "chapter": 9,
    "subtopic": "Алкоголь и зрение",
    "es": "Al conducir de noche, ¿cómo puede afectar el alcohol a la visión ante los faros de otro vehículo?",
    "ru": "Как алкоголь может повлиять на зрение при свете встречных фар ночью?",
    "options": [
      "Aumenta la sensibilidad al deslumbramiento.",
      "Mejora la tolerancia a las luces intensas.",
      "No influye en la percepción visual."
    ],
    "optionsRu": [
      "Повышает чувствительность к ослеплению.",
      "Улучшает переносимость яркого света.",
      "Не влияет на зрительное восприятие."
    ],
    "explanation": "Алкоголь затрудняет адаптацию глаз к смене освещения, поэтому свет фар легче ослепляет водителя.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/consumo-de-alcohol/index.html",
    "article": "Учебный материал · Percepción · deslumbramiento",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется влияние вещества на водителя, без распознавания маркировки."
    }
  },
  {
    "id": "risk015-alcohol-judgement",
    "chapter": 9,
    "subtopic": "Алкоголь и восприятие",
    "es": "¿Puede el alcohol afectar a la precisión con la que se calcula la distancia hasta otro vehículo?",
    "ru": "Может ли алкоголь повлиять на точность оценки расстояния до другого автомобиля?",
    "options": [
      "No, si se circula a baja velocidad.",
      "No, si se tiene suficiente experiencia al volante.",
      "Sí, la estimación puede ser menos precisa."
    ],
    "optionsRu": [
      "Нет, если ехать с небольшой скоростью.",
      "Нет, если у водителя большой стаж.",
      "Да, оценка может стать менее точной."
    ],
    "explanation": "Для оценки расстояния важна согласованная работа глаз. Под действием алкоголя она может нарушиться.",
    "source": "https://www.dgt.es/muevete-con-seguridad/evita-conductas-de-riesgo/consumo-de-alcohol/index.html",
    "article": "Учебный материал · Convergencia ocular y distancias",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется влияние вещества на водителя, без распознавания маркировки."
    }
  },
  {
    "id": "risk015-isa-purpose",
    "chapter": 11,
    "subtopic": "ISA",
    "es": "¿Cuál es la función del sistema ISA?",
    "ru": "Для чего предназначена система ISA?",
    "options": [
      "Ayuda a respetar el límite de velocidad de la vía.",
      "Mantiene la distancia seleccionada con el vehículo precedente.",
      "Avisa si el coche sale del carril sin señalizar."
    ],
    "optionsRu": [
      "Помогает соблюдать ограничение скорости на дороге.",
      "Поддерживает заданную дистанцию до машины впереди.",
      "Предупреждает о выходе из полосы без сигнала поворота."
    ],
    "explanation": "Интеллектуальный ассистент скорости помогает водителю соблюдать ограничение на данном участке дороги.",
    "source": "https://www.dgt.es/muevete-con-seguridad/sistemas-avanzados-ayuda-conduccion/Sistemas-avanzados-de-ayuda-a-la-conduccion-ADAS-/index.html",
    "article": "Описание ADAS · ISA",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется назначение функции или роль водителя. Демонстрация работы системы могла бы выдать ответ."
    }
  },
  {
    "id": "risk015-bsm-purpose",
    "chapter": 11,
    "subtopic": "BSM",
    "es": "¿Para qué sirve el sistema de monitorización BSM?",
    "ru": "Для чего предназначена система BSM?",
    "options": [
      "Para avisar de vehículos en los ángulos muertos.",
      "Para advertir de la salida involuntaria de carril.",
      "Para detectar el nivel de somnolencia."
    ],
    "optionsRu": [
      "Для предупреждения о машинах в слепых зонах.",
      "Для предупреждения о непреднамеренном выходе из полосы.",
      "Для определения уровня сонливости."
    ],
    "explanation": "Система BSM предупреждает о машине в слепой зоне, которую водитель может не увидеть в зеркалах.",
    "source": "https://www.dgt.es/muevete-con-seguridad/sistemas-avanzados-ayuda-conduccion/Sistemas-avanzados-de-ayuda-a-la-conduccion-ADAS-/index.html",
    "article": "Описание ADAS · BSM",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется назначение функции или роль водителя. Демонстрация работы системы могла бы выдать ответ."
    }
  },
  {
    "id": "risk015-ldw-alert",
    "chapter": 11,
    "subtopic": "LDW",
    "es": "El turismo amarillo se desvía de su carril sin activar el intermitente. ¿Qué sistema avisa de esa salida involuntaria?",
    "ru": "Жёлтый автомобиль смещается за границу полосы без включённого поворотника. Какая система предупреждает о таком непреднамеренном выезде?",
    "options": [
      "TSR.",
      "LDW.",
      "RCTA."
    ],
    "optionsRu": [
      "TSR.",
      "LDW.",
      "RCTA."
    ],
    "explanation": "LDW предупреждает о непреднамеренном выходе из полосы. TSR распознаёт знаки, а RCTA следит за поперечным движением сзади.",
    "source": "https://www.dgt.es/muevete-con-seguridad/sistemas-avanzados-ayuda-conduccion/Sistemas-avanzados-de-ayuda-a-la-conduccion-ADAS-/index.html",
    "article": "Описание ADAS · LDW",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.36.0",
    "status": "published",
    "illustration": {
      "src": "figures/car-lane-edge.svg",
      "alt": "Жёлтый автомобиль смещается из правой полосы к прерывистой линии между попутными полосами.",
      "solution": false
    },
    "artworkRevision": "0.36.0",
    "visualReview": {
      "src": "figures/car-lane-edge.svg",
      "alt": "Жёлтый автомобиль смещается из правой полосы к прерывистой линии между попутными полосами."
    }
  },
  {
    "id": "risk015-tsr-purpose",
    "chapter": 11,
    "subtopic": "TSR",
    "es": "¿Qué información muestra el sistema TSR en el cuadro de instrumentos?",
    "ru": "Какие сведения система TSR выводит на приборную панель?",
    "options": [
      "La distancia al vehículo que circula delante.",
      "Las señales de tráfico que ha reconocido.",
      "La posición del coche respecto a las líneas del carril."
    ],
    "optionsRu": [
      "Расстояние до автомобиля впереди.",
      "Распознанные дорожные знаки.",
      "Положение автомобиля относительно границ полосы."
    ],
    "explanation": "TSR помогает распознавать знаки и отображать информацию о них.",
    "source": "https://www.dgt.es/muevete-con-seguridad/sistemas-avanzados-ayuda-conduccion/Sistemas-avanzados-de-ayuda-a-la-conduccion-ADAS-/index.html",
    "article": "Описание ADAS · TSR",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется назначение функции или роль водителя. Демонстрация работы системы могла бы выдать ответ."
    }
  },
  {
    "id": "risk015-ddr-warning",
    "chapter": 11,
    "subtopic": "DDR",
    "es": "Durante el viaje, el sistema DDR muestra este símbolo. ¿Qué significa el aviso?",
    "ru": "Во время поездки система DDR выводит на дисплей этот символ. Что означает предупреждение?",
    "options": [
      "Se ha detectado una velocidad superior a la permitida.",
      "El conductor podría estar perdiendo la concentración.",
      "La distancia al vehículo precedente es insuficiente."
    ],
    "optionsRu": [
      "Зафиксировано превышение разрешённой скорости.",
      "У водителя, возможно, снижается концентрация внимания.",
      "Дистанция до автомобиля впереди слишком мала."
    ],
    "explanation": "DDR может заметить признаки потери внимания, например из-за усталости. Найдите безопасное место для остановки и отдохните до восстановления бдительности.",
    "source": "https://www.dgt.es/muevete-con-seguridad/sistemas-avanzados-ayuda-conduccion/Sistemas-avanzados-de-ayuda-a-la-conduccion-ADAS-/index.html",
    "article": "Описание ADAS · DDR",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.36.0",
    "status": "published",
    "illustration": {
      "src": "figures/instrument-cup.svg",
      "alt": "Фрагмент приборной панели с жёлтым символом чашки и струйками пара.",
      "solution": false
    },
    "artworkRevision": "0.36.0",
    "visualReview": {
      "src": "figures/instrument-cup.svg",
      "alt": "Фрагмент приборной панели с жёлтым символом чашки и струйками пара."
    }
  },
  {
    "id": "risk015-aeb-vulnerable",
    "chapter": 11,
    "subtopic": "AEB с распознаванием уязвимых участников",
    "es": "En la denominación AEB + P + C, ¿a qué usuarios se refiere la detección adicional?",
    "ru": "На обнаружение каких участников движения указывает дополнение P + C в обозначении AEB + P + C?",
    "options": [
      "A peatones y ciclistas.",
      "A peatones y conductores de ciclomotores.",
      "A ciclistas y motociclistas."
    ],
    "optionsRu": [
      "Пешеходов и велосипедистов.",
      "Пешеходов и водителей мопедов.",
      "Велосипедистов и мотоциклистов."
    ],
    "explanation": "Эта версия системы экстренного торможения распознаёт пешеходов и велосипедистов. При непосредственной угрозе наезда она может затормозить, чтобы избежать удара или ослабить его.",
    "source": "https://www.dgt.es/muevete-con-seguridad/sistemas-avanzados-ayuda-conduccion/Sistemas-avanzados-de-ayuda-a-la-conduccion-ADAS-/index.html",
    "article": "Описание ADAS · AEB + P + C",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется назначение функции или роль водителя. Демонстрация работы системы могла бы выдать ответ."
    }
  },
  {
    "id": "risk015-rev-detection",
    "chapter": 11,
    "subtopic": "REV",
    "es": "El turismo amarillo entra marcha atrás en una plaza. ¿Qué hace la función REV descrita por la DGT?",
    "ru": "Жёлтая машина заезжает на парковочное место задним ходом. Что делает система REV в описании DGT?",
    "options": [
      "Gira el volante para centrar el coche en la plaza.",
      "Advierte de personas u objetos situados detrás.",
      "Frena por sí sola al detectar un obstáculo."
    ],
    "optionsRu": [
      "Поворачивает руль, чтобы поставить машину по центру места.",
      "Предупреждает о людях или предметах позади.",
      "Самостоятельно тормозит при обнаружении препятствия."
    ],
    "explanation": "REV подаёт световой или звуковой сигнал, если позади есть люди или предметы. Сама эта функция не управляет рулём и тормозами.",
    "source": "https://www.dgt.es/muevete-con-seguridad/sistemas-avanzados-ayuda-conduccion/Sistemas-avanzados-de-ayuda-a-la-conduccion-ADAS-/index.html",
    "article": "Описание ADAS · REV",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.36.0",
    "status": "published",
    "illustration": {
      "src": "figures/car-into-space.svg",
      "alt": "Жёлтый автомобиль въезжает задним ходом на место между двумя машинами.",
      "solution": false
    },
    "artworkRevision": "0.36.0",
    "visualReview": {
      "src": "figures/car-into-space.svg",
      "alt": "Жёлтый автомобиль въезжает задним ходом на место между двумя машинами."
    }
  },
  {
    "id": "risk015-fcw-vs-braking",
    "chapter": 11,
    "subtopic": "FCW",
    "es": "¿Cuál es la función del FCW ante un riesgo de colisión?",
    "ru": "Что делает система FCW при угрозе столкновения?",
    "options": [
      "Iniciar una frenada de emergencia.",
      "Avisar del tráfico transversal al salir marcha atrás.",
      "Alertar de un peligro de colisión por delante."
    ],
    "optionsRu": [
      "Начинает экстренное торможение.",
      "Предупреждает о поперечном движении при выезде задним ходом.",
      "Предупреждает об угрозе столкновения впереди."
    ],
    "explanation": "FCW предупреждает об угрозе столкновения впереди. За автоматическое торможение отвечает отдельная функция, даже если обе входят в одну систему.",
    "source": "https://www.dgt.es/muevete-con-seguridad/sistemas-avanzados-ayuda-conduccion/Sistemas-avanzados-de-ayuda-a-la-conduccion-ADAS-/index.html",
    "article": "Описание ADAS · FCW + P + C · aviso frontal",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется назначение функции или роль водителя. Демонстрация работы системы могла бы выдать ответ."
    }
  },
  {
    "id": "risk015-aeb-rear-end",
    "chapter": 11,
    "subtopic": "AEB",
    "es": "El coche azul frena y el conductor del amarillo no reacciona al aviso de riesgo de alcance. ¿Qué puede hacer el AEB?",
    "ru": "Синяя машина тормозит. Водитель жёлтой не реагирует на предупреждение об угрозе столкновения. Что может сделать AEB?",
    "options": [
      "Iniciar una frenada de emergencia.",
      "Cambiar de carril para esquivar el vehículo.",
      "Aumentar la velocidad para facilitar la maniobra."
    ],
    "optionsRu": [
      "Начать экстренное торможение.",
      "Перестроиться, чтобы объехать автомобиль.",
      "Увеличить скорость для выполнения манёвра."
    ],
    "explanation": "Система экстренного торможения может сама затормозить, если водитель не реагирует. Предотвратить столкновение удаётся не всегда.",
    "source": "https://www.dgt.es/muevete-con-seguridad/sistemas-avanzados-ayuda-conduccion/Sistemas-avanzados-de-ayuda-a-la-conduccion-ADAS-/index.html",
    "article": "Описание ADAS · AEB · riesgo de alcance",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.36.0",
    "status": "published",
    "illustration": {
      "src": "figures/two-cars-ahead.svg",
      "alt": "Перед жёлтым автомобилем в той же полосе тормозит синий. У него горят стоп-сигналы.",
      "solution": false
    },
    "artworkRevision": "0.36.0",
    "visualReview": {
      "src": "figures/two-cars-ahead.svg",
      "alt": "Перед жёлтым автомобилем в той же полосе тормозит синий. У него горят стоп-сигналы."
    }
  },
  {
    "id": "risk015-rcta-cross",
    "chapter": 11,
    "subtopic": "RCTA",
    "es": "El turismo amarillo sale marcha atrás de una plaza en batería. ¿Qué sistema avisa del coche que se aproxima por el pasillo y va a cruzar por detrás?",
    "ru": "Жёлтая машина выезжает задним ходом с перпендикулярной парковки. Какая система предупредит о машине, приближающейся сбоку по проезду позади неё?",
    "options": [
      "DDR.",
      "RCTA.",
      "ISA."
    ],
    "optionsRu": [
      "DDR.",
      "RCTA.",
      "ISA."
    ],
    "explanation": "RCTA следит за поперечным движением позади машины при выезде задним ходом. Система может предупредить о приближении транспорта сбоку, когда обзор закрыт соседними машинами.",
    "source": "https://www.dgt.es/muevete-con-seguridad/sistemas-avanzados-ayuda-conduccion/Sistemas-avanzados-de-ayuda-a-la-conduccion-ADAS-/index.html",
    "article": "Описание ADAS · RCTA",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.36.0",
    "status": "published",
    "illustration": {
      "src": "figures/car-parking-crossing.svg",
      "alt": "Жёлтый автомобиль выезжает задним ходом между двумя машинами. По проезду слева приближается другой автомобиль.",
      "solution": false
    },
    "artworkRevision": "0.36.0",
    "visualReview": {
      "src": "figures/car-parking-crossing.svg",
      "alt": "Жёлтый автомобиль выезжает задним ходом между двумя машинами. По проезду слева приближается другой автомобиль."
    }
  },
  {
    "id": "risk015-lka-steer",
    "chapter": 11,
    "subtopic": "LKA",
    "es": "El LKA detecta que el turismo amarillo está saliendo involuntariamente de su carril. ¿Cómo puede intervenir?",
    "ru": "LKA обнаруживает, что жёлтый автомобиль непреднамеренно пересекает границу полосы. Как система может вмешаться?",
    "options": [
      "Corrigiendo suavemente la dirección.",
      "Completando el cambio al carril contiguo.",
      "Activando el intermitente para avisar del cambio."
    ],
    "optionsRu": [
      "Плавно скорректировать направление движения рулём.",
      "Завершить перестроение в соседнюю полосу.",
      "Включить поворотник для предупреждения о перестроении."
    ],
    "explanation": "LKA может слегка повернуть руль, чтобы помочь автомобилю вернуться к центру полосы. Водитель сохраняет контроль над управлением.",
    "source": "https://www.dgt.es/muevete-con-seguridad/sistemas-avanzados-ayuda-conduccion/Sistemas-avanzados-de-ayuda-a-la-conduccion-ADAS-/index.html",
    "article": "Описание ADAS · LKA",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.36.0",
    "status": "published",
    "illustration": {
      "src": "figures/car-lane-edge.svg",
      "alt": "Жёлтый автомобиль смещается из правой полосы к прерывистой линии между попутными полосами.",
      "solution": false
    },
    "artworkRevision": "0.36.0",
    "visualReview": {
      "src": "figures/car-lane-edge.svg",
      "alt": "Жёлтый автомобиль смещается из правой полосы к прерывистой линии между попутными полосами."
    }
  },
  {
    "id": "risk015-ess-warning",
    "chapter": 11,
    "subtopic": "ESS",
    "es": "¿A quién va dirigido principalmente el aviso luminoso ESS durante una frenada intensa?",
    "ru": "Для кого в первую очередь предназначен световой сигнал ESS при резком торможении?",
    "options": [
      "A los conductores que circulan detrás.",
      "A los conductores que circulan en sentido contrario.",
      "A los conductores que circulan delante."
    ],
    "optionsRu": [
      "Водителям, движущимся сзади.",
      "Водителям встречных автомобилей.",
      "Водителям, движущимся впереди."
    ],
    "explanation": "Сигнал экстренного торможения помогает следующим сзади водителям быстрее заметить резкое замедление.",
    "source": "https://www.dgt.es/muevete-con-seguridad/sistemas-avanzados-ayuda-conduccion/Sistemas-avanzados-de-ayuda-a-la-conduccion-ADAS-/index.html",
    "article": "Описание ADAS · ESS",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется назначение функции или роль водителя. Демонстрация работы системы могла бы выдать ответ."
    }
  },
  {
    "id": "risk015-assist-responsibility",
    "chapter": 11,
    "subtopic": "Ответственность при использовании ADAS",
    "es": "En un turismo con asistencia para mantener el carril y la distancia, ¿quién debe vigilar el tráfico mientras funcionan ambas ayudas?",
    "ru": "В автомобиле включены ассистенты удержания полосы и дистанции. Кто обязан следить за дорожной обстановкой, пока они работают?",
    "options": [
      "El conductor, solo cuando recibe un aviso.",
      "El sistema, mientras reconoce las líneas del carril.",
      "El conductor, de forma permanente."
    ],
    "optionsRu": [
      "Водитель, только когда поступает предупреждение.",
      "Система, пока она распознаёт границы полосы.",
      "Водитель, постоянно."
    ],
    "explanation": "Водитель обязан постоянно следить за дорогой. Ассистенты удержания полосы и дистанции не снимают с него эту обязанность.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a18",
    "article": "RGC, art. 18.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется назначение функции или роль водителя. Демонстрация работы системы могла бы выдать ответ."
    }
  },
  {
    "id": "risk015-tyre-load",
    "chapter": 11,
    "subtopic": "Давление при нагрузке",
    "es": "Antes de viajar con el maletero lleno, ¿qué referencia debe utilizar para comprobar la presión de los neumáticos?",
    "ru": "На что следует ориентироваться при проверке давления в шинах перед поездкой с полным багажником?",
    "options": [
      "La presión indicada para el vehículo sin carga.",
      "Las indicaciones del fabricante del vehículo para esa carga.",
      "El valor máximo inscrito en el flanco del neumático."
    ],
    "optionsRu": [
      "На давление, указанное для незагруженного автомобиля.",
      "Указания производителя автомобиля для данной нагрузки.",
      "На максимальное значение на боковине шины."
    ],
    "explanation": "У одной машины рекомендуемое давление может отличаться в зависимости от загрузки. Выберите значение для фактической нагрузки в инструкции или на табличке автомобиля.",
    "source": "https://revista.dgt.es/es/motor/noticias/2017/0727Desgaste-neumaticos.shtml",
    "article": "Рекомендация · Valores · plena carga",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется принцип контроля или изменения давления без считывания показаний прибора."
    }
  },
  {
    "id": "risk015-tyre-hot",
    "chapter": 11,
    "subtopic": "Температура шин",
    "es": "Tras circular durante un trayecto largo, la presión medida es superior a la que había en frío. ¿Qué explica normalmente esa diferencia?",
    "ru": "После длительной поездки измеренное давление выше, чем на холодных шинах. Чем обычно объясняется разница?",
    "options": [
      "La disminución de la masa del vehículo.",
      "El calentamiento del neumático y del aire interior.",
      "La disminución de la profundidad del dibujo durante el viaje."
    ],
    "optionsRu": [
      "Уменьшением массы автомобиля.",
      "Нагревом шины и воздуха внутри неё.",
      "Уменьшением глубины протектора за время поездки."
    ],
    "explanation": "Давление растёт при нагреве, поэтому контроль рекомендуют проводить на холодных шинах.",
    "source": "https://revista.dgt.es/es/motor/noticias/2019/07JULIO/0701-Neumaticos.shtml",
    "article": "Рекомендация · Presión en frío",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется принцип контроля или изменения давления без считывания показаний прибора."
    }
  },
  {
    "id": "risk015-tyre-irregular",
    "chapter": 11,
    "subtopic": "Неравномерный износ",
    "es": "Un neumático presenta desgaste irregular que no aparece en los demás. ¿Qué conviene hacer?",
    "ru": "Одна шина изношена неравномерно, в отличие от остальных. Что рекомендуется сделать?",
    "options": [
      "Esperar a que todas las ruedas tengan el mismo desgaste.",
      "Revisar el neumático y las posibles causas mecánicas.",
      "Subir la presión sin comprobar la recomendada."
    ],
    "optionsRu": [
      "Ждать, пока все колёса износятся одинаково.",
      "Проверить шину и возможные механические причины.",
      "Повысить давление, не сверяясь с рекомендацией производителя."
    ],
    "explanation": "Неравномерный износ может быть связан с неправильным давлением, нарушением углов установки колёс или неисправностью подвески. По одному виду шины точную причину не определить.",
    "source": "https://revista.dgt.es/es/motor/noticias/2017/0727Desgaste-neumaticos.shtml",
    "article": "Рекомендация · Desgastes irregulares",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.36.0",
    "status": "published",
    "illustration": {
      "src": "figures/tyre-shoulder-wear.svg",
      "alt": "Две шины. У правой шины рисунок протектора с одного края заметно стёрт.",
      "solution": false
    },
    "artworkRevision": "0.36.0",
    "visualReview": {
      "src": "figures/tyre-shoulder-wear.svg",
      "alt": "Две шины. У правой шины рисунок протектора с одного края заметно стёрт."
    }
  },
  {
    "id": "risk015-tyre-low-heat",
    "chapter": 11,
    "subtopic": "Недостаточное давление",
    "es": "¿Qué consecuencia puede tener circular mucho tiempo con una presión de inflado demasiado baja?",
    "ru": "Какое последствие может иметь длительная езда со слишком низким давлением в шинах?",
    "options": [
      "Una menor temperatura del neumático.",
      "Una mayor resistencia del neumático al desgaste.",
      "Un calentamiento excesivo del neumático."
    ],
    "optionsRu": [
      "Снижение температуры шины.",
      "Повышение износостойкости шины.",
      "Чрезмерный нагрев шины."
    ],
    "explanation": "При недостаточном давлении шина сильнее деформируется и нагревается.",
    "source": "https://revista.dgt.es/es/motor/noticias/2019/07JULIO/0701-Neumaticos.shtml",
    "article": "Учебный материал · Baja presión · sobrecalentamiento",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется принцип контроля или изменения давления без считывания показаний прибора."
    }
  },
  {
    "id": "risk015-tyre-low-consumption",
    "chapter": 11,
    "subtopic": "Сопротивление качению",
    "es": "En las mismas condiciones de marcha, ¿cómo afecta una presión insuficiente de los neumáticos al consumo de combustible?",
    "ru": "Как недостаточное давление в шинах при прочих равных влияет на расход топлива?",
    "options": [
      "No lo modifica si se mantiene la velocidad.",
      "Lo reduce al aumentar la superficie de contacto.",
      "Lo aumenta al elevar la resistencia a la rodadura."
    ],
    "optionsRu": [
      "Не меняет расход при постоянной скорости.",
      "Снижает расход из-за большей площади контакта.",
      "Увеличивает расход из-за роста сопротивления качению."
    ],
    "explanation": "Шина с недостаточным давлением сильнее деформируется. Сопротивление качению растёт, и для движения требуется больше топлива.",
    "source": "https://revista.dgt.es/es/motor/noticias/2017/0727Desgaste-neumaticos.shtml",
    "article": "Учебный материал · Presión inferior · consumo",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется принцип контроля или изменения давления без считывания показаний прибора."
    }
  },
  {
    "id": "risk015-tyre-spare-pretrip",
    "chapter": 11,
    "subtopic": "Запасное колесо",
    "es": "El coche lleva rueda de repuesto. ¿Qué conviene hacer antes del viaje?",
    "ru": "В машине есть запасное колесо. Что стоит сделать перед поездкой?",
    "options": [
      "Dejar la comprobación de la presión para el momento de montarla.",
      "Comprobar la presión indicada para esa rueda y verificar el inflado.",
      "Igualar siempre su presión a la de las ruedas delanteras."
    ],
    "optionsRu": [
      "Отложить проверку давления до установки запасного колеса.",
      "Сверить давление в запаске с указанным для неё значением.",
      "Обязательно накачать запаску до давления в передних шинах."
    ],
    "explanation": "Перед поездкой сверьте давление в запасном колесе со значением, предусмотренным для него. Так вы убедитесь, что колесо накачано правильно.",
    "source": "https://www.dgt.es/conoce-el-estado-del-trafico/recomendaciones-de-trafico",
    "article": "Рекомендация · Antes de salir de viaje · rueda de repuesto",
    "effective": "2026-12-13",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.36.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется принцип контроля или изменения давления без считывания показаний прибора."
    }
  },
  {
    "id": "legal016-identify-number",
    "chapter": 2,
    "subtopic": "Обязанности владельца",
    "es": "Tráfico pide al titular de un turismo que identifique al conductor que cometió una infracción. Si el conductor figura en el registro de la DGT, ¿qué número debe incluir el titular en su respuesta?",
    "ru": "DGT требует от зарегистрированного владельца машины указать, кто был за рулём при нарушении. Водитель есть в реестре DGT. Какой номер владелец должен сообщить?",
    "options": [
      "El del permiso de circulación del turismo",
      "El de la póliza de seguro del turismo",
      "El del permiso de conducción del conductor"
    ],
    "optionsRu": [
      "Номер свидетельства о регистрации автомобиля",
      "Номер страхового полиса автомобиля",
      "Номер водительского удостоверения"
    ],
    "explanation": "Номер водительского удостоверения нужен для идентификации водителя в реестре DGT.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a11",
    "article": "LSV, art. 11.1.a, párr. 1",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Ответ зависит от статуса и обязанностей участников. Положение на дороге роли не играет."
    }
  },
  {
    "id": "legal016-foreign-copy",
    "chapter": 2,
    "subtopic": "Обязанности владельца",
    "es": "Tras una infracción, el titular particular identifica a un conductor que no figura en el Registro de Conductores e Infractores. ¿De qué documento debe disponer de una copia para entregarla si se la piden?",
    "ru": "После нарушения частный владелец сообщил данные водителя, которого нет в реестре водителей и нарушителей. Копию какого документа он должен иметь и предъявить по требованию?",
    "options": [
      "Del permiso de circulación del turismo",
      "De la póliza en la que figura el conductor",
      "De la autorización que habilita al conductor para conducir en España"
    ],
    "optionsRu": [
      "Свидетельства о регистрации автомобиля",
      "Полиса, в который вписан водитель",
      "Документа, дающего водителю право управлять автомобилем в Испании"
    ],
    "explanation": "Владелец должен иметь копию действительного разрешения на управление в Испании и предоставить её по требованию.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a11",
    "article": "LSV, art. 11.1.a, párr. 2",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Ответ зависит от статуса и обязанностей участников. Положение на дороге роли не играет."
    }
  },
  {
    "id": "legal016-never-licensed",
    "chapter": 2,
    "subtopic": "Обязанности владельца",
    "es": "Un amigo adulto nunca ha obtenido permiso de conducir. ¿Puede el titular dejarle conducir su turismo por una vía pública?",
    "ru": "Совершеннолетний друг никогда не получал водительских прав. Может ли владелец разрешить ему вести легковую машину по общественной дороге?",
    "options": [
      "Sí, si el trayecto es corto",
      "Sí, si el titular viaja a su lado",
      "No, debe impedir que conduzca"
    ],
    "optionsRu": [
      "Да, если поездка короткая",
      "Да, если владелец едет рядом",
      "Нет, он обязан не допустить его к управлению"
    ],
    "explanation": "Владелец обязан не допускать к управлению человека, никогда не получавшего соответствующего удостоверения.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a11",
    "article": "LSV, art. 11.1.b",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Ответ зависит от статуса и обязанностей участников. Положение на дороге роли не играет."
    }
  },
  {
    "id": "legal016-habitual-registration",
    "chapter": 2,
    "subtopic": "Обязанности владельца",
    "es": "En una familia, la hija conduce habitualmente el turismo de su padre. ¿Debe el titular inscribirla como conductora habitual en el Registro de Vehículos?",
    "ru": "В семье дочь регулярно водит машину отца. Обязан ли отец как зарегистрированный владелец внести её в реестр транспорта в качестве постоянного водителя?",
    "options": [
      "Sí, desde que ella lo usa más que él",
      "No, puede comunicarlo voluntariamente",
      "Sí, al renovar el seguro del turismo"
    ],
    "optionsRu": [
      "Да, как только она стала пользоваться машиной чаще отца",
      "Нет, он может сообщить это добровольно",
      "Да, при продлении страховки автомобиля"
    ],
    "explanation": "Владелец вправе сообщить данные постоянного водителя. При регистрации на этого водителя переходят обязанности, перечисленные в пункте 1 статьи 11.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a11",
    "article": "LSV, art. 11.2",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Ответ зависит от статуса и обязанностей участников. Положение на дороге роли не играет."
    }
  },
  {
    "id": "legal016-leasing-owner",
    "chapter": 2,
    "subtopic": "Обязанности владельца",
    "es": "Al contratar el alquiler a largo plazo de un coche, ¿quién debe comunicar al Registro de Vehículos la identidad del arrendatario?",
    "ru": "Кто при долгосрочной аренде автомобиля обязан сообщить в реестр транспортных средств данные арендатора?",
    "options": [
      "El arrendatario",
      "El titular del vehículo",
      "La aseguradora del vehículo"
    ],
    "optionsRu": [
      "Арендатор",
      "Зарегистрированный владелец автомобиля",
      "Страховая компания"
    ],
    "explanation": "Данные арендатора сообщает зарегистрированный владелец. После внесения в реестр обязанность указывать, кто управлял машиной при нарушении, возлагается на долгосрочного арендатора.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a11",
    "article": "LSV, art. 11.4 y 11.3",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Ответ зависит от статуса и обязанностей участников. Положение на дороге роли не играет."
    }
  },
  {
    "id": "legal016-direct-author",
    "chapter": 2,
    "subtopic": "Ответственность",
    "es": "Un conductor se salta un semáforo rojo con un coche prestado y es identificado en el acto. Como regla general, ¿quién responde por esa infracción?",
    "ru": "Водитель одолжил машину у знакомого и проехал на красный свет. Инспектор сразу установил личность водителя. Кто по общему правилу отвечает за нарушение?",
    "options": [
      "El titular del vehículo",
      "El conductor del vehículo",
      "El tomador del seguro"
    ],
    "optionsRu": [
      "Зарегистрированный владелец автомобиля",
      "Водитель автомобиля",
      "Страхователь"
    ],
    "explanation": "За нарушение обычно отвечает непосредственно совершивший его человек.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a82",
    "article": "LSV, art. 82, párr. 1",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Ответ зависит от статуса и обязанностей участников. Положение на дороге роли не играет."
    }
  },
  {
    "id": "legal016-passenger-helmet",
    "chapter": 2,
    "subtopic": "Ответственность",
    "es": "Un conductor lleva a un pasajero adulto en una moto prestada. El pasajero no usa el casco obligatorio. ¿Quién responde por esa infracción?",
    "ru": "На одолженном мотоцикле водитель везёт взрослого пассажира без обязательного шлема. Кто отвечает за отсутствие шлема у пассажира?",
    "options": [
      "El conductor",
      "El titular que prestó la moto",
      "El pasajero adulto"
    ],
    "optionsRu": [
      "Водитель",
      "Владелец, давший мотоцикл в пользование",
      "Совершеннолетний пассажир"
    ],
    "explanation": "Ответственность за отсутствие обязательного шлема у пассажира возложена на водителя.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a82",
    "article": "LSV, art. 82.a, párr. 1",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Ответ зависит от статуса и обязанностей участников. Положение на дороге роли не играет."
    }
  },
  {
    "id": "legal016-child-restraint",
    "chapter": 2,
    "subtopic": "Ответственность",
    "es": "En un viaje familiar, el padre conduce un turismo prestado y la madre va junto a su hijo. El niño viaja sin el sistema de retención infantil obligatorio. ¿Quién responde por esa infracción?",
    "ru": "Отец ведёт взятую у знакомого машину, мать сидит рядом с ребёнком. Ребёнок едет без обязательного удерживающего устройства. Кто отвечает за это нарушение?",
    "options": [
      "La madre que acompaña al niño",
      "El titular que prestó el coche",
      "El conductor"
    ],
    "optionsRu": [
      "Мать, сидящая с ребёнком",
      "Владелец, давший машину",
      "Водитель"
    ],
    "explanation": "В семейной поездке отвечает водитель. Для профессиональных водителей, оказывающих услуги общественного транспорта третьим лицам, предусмотрено отдельное исключение.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a82",
    "article": "LSV, art. 82.a, párr. 2 y 13.4",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Ответ зависит от статуса и обязанностей участников. Положение на дороге роли не играет."
    }
  },
  {
    "id": "legal016-minor-fine",
    "chapter": 2,
    "subtopic": "Ответственность",
    "es": "Un joven de 16 años comete una infracción de tráfico. Si sus padres incumplieron su deber de prevenirla, ¿qué responsabilidad tienen respecto de la multa?",
    "ru": "Подросток 16 лет нарушил ПДД. Какую ответственность за уплату штрафа несут родители, если они не выполнили обязанность предотвратить нарушение?",
    "options": [
      "Responden solo si son titulares del vehículo",
      "Responden en lugar del menor",
      "Responden solidariamente con el menor"
    ],
    "optionsRu": [
      "Отвечают, только если они владельцы машины",
      "Отвечают вместо подростка",
      "Отвечают солидарно с подростком"
    ],
    "explanation": "Нарушителю ещё нет 18 лет. При невыполнении обязанности предотвратить нарушение родители отвечают за уплату штрафа солидарно с ним.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a82",
    "article": "LSV, art. 82.b",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Ответ зависит от статуса и обязанностей участников. Положение на дороге роли не играет."
    }
  },
  {
    "id": "legal016-habitual-other",
    "chapter": 2,
    "subtopic": "Ответственность",
    "es": "Un radar registra un exceso de velocidad y no se detiene el vehículo. ¿Puede el conductor habitual inscrito evitar responder por la infracción si acredita que conducía otra persona?",
    "ru": "Камера зафиксировала превышение скорости, машину не остановили. Может ли зарегистрированный постоянный водитель избежать ответственности за это нарушение, доказав, что за рулём был другой человек?",
    "options": [
      "No, la inscripción determina la responsabilidad en todo caso",
      "Sí, la ley admite esa prueba",
      "Solo si el otro conductor ya figuraba en la póliza"
    ],
    "optionsRu": [
      "Нет, запись в реестре всегда определяет ответственность",
      "Да, закон допускает такое доказательство",
      "Только если другой водитель уже был вписан в полис"
    ],
    "explanation": "Если машину не остановили, зарегистрированный постоянный водитель освобождается от ответственности за это нарушение, если докажет, что за рулём был другой человек или что машину похитили.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a82",
    "article": "LSV, art. 82.c",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Ответ зависит от статуса и обязанностей участников. Положение на дороге роли не играет."
    }
  },
  {
    "id": "legal016-itv-owner",
    "chapter": 2,
    "subtopic": "Ответственность",
    "es": "El titular presta su turismo con la ITV periódica caducada. No hay arrendatario a largo plazo inscrito. ¿Quién responde por la infracción relativa a esa inspección?",
    "ru": "Владелец передал знакомому машину с просроченным техосмотром. Долгосрочный арендатор в реестре не указан. Кто отвечает за нарушение срока техосмотра?",
    "options": [
      "El conductor que recibió el coche prestado",
      "El titular",
      "La estación que realizó la última ITV"
    ],
    "optionsRu": [
      "Водитель, взявший машину",
      "Владелец",
      "Станция последнего техосмотра"
    ],
    "explanation": "Ответственность за периодический техосмотр в этом случае несёт владелец.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a82",
    "article": "LSV, art. 82.f",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Ответ зависит от статуса и обязанностей участников. Положение на дороге роли не играет."
    }
  },
  {
    "id": "legal016-workshop-custody",
    "chapter": 2,
    "subtopic": "Ответственность",
    "es": "Su coche está depositado en un taller. Durante una prueba en carretera un radar registra una infracción. ¿A quién corresponde identificar al conductor si el titular del taller no conducía?",
    "ru": "Вы сдали машину в мастерскую. Во время пробной поездки камера зафиксировала нарушение. Кто должен указать водителя, если сам владелец мастерской не был за рулём?",
    "options": [
      "Al titular del taller",
      "Al cliente que dejó el coche",
      "Al tomador del seguro del coche"
    ],
    "optionsRu": [
      "Владелец мастерской",
      "Клиент, сдавший машину",
      "Страхователь автомобиля"
    ],
    "explanation": "Если во время нахождения машины в мастерской нарушение совершил другой водитель, его данные по требованию сообщает владелец мастерской.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a82",
    "article": "LSV, art. 82.e",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Ответ зависит от статуса и обязанностей участников. Положение на дороге роли не играет."
    }
  },
  {
    "id": "legal016-itv-insurance",
    "chapter": 2,
    "subtopic": "Страхование и ITV",
    "es": "En una ITV ordinaria no se puede acreditar el seguro obligatorio del turismo. ¿Puede la inspección obtener resultado favorable mientras falte esa comprobación?",
    "ru": "При очередном техосмотре не удаётся подтвердить обязательное страхование машины. Может ли результат быть положительным до такой проверки?",
    "options": [
      "Sí, si el titular promete presentar el seguro al día siguiente",
      "Sí, si el turismo supera todas las pruebas técnicas",
      "No, debe verificarse que el turismo está asegurado"
    ],
    "optionsRu": [
      "Да, если владелец обещает представить страховку на следующий день",
      "Да, если машина прошла все технические проверки",
      "Нет, необходимо проверить наличие страховки"
    ],
    "explanation": "Положительный результат ITV невозможен, пока не подтверждено обязательное страхование.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a78",
    "article": "LSV, art. 78.2",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется требование к документам, сумме или процедуре. Изображение не требуется."
    }
  },
  {
    "id": "legal016-minor-fine-limit",
    "chapter": 2,
    "subtopic": "Штрафы",
    "es": "Sin aplicar incrementos ni reducciones, ¿cuál es el límite general de la multa por una infracción leve de tráfico?",
    "ru": "Каков общий верхний предел штрафа за лёгкое нарушение ПДД без повышения суммы и скидок?",
    "options": [
      "100 euros",
      "200 euros",
      "500 euros"
    ],
    "optionsRu": [
      "100 евро",
      "200 евро",
      "500 евро"
    ],
    "explanation": "За лёгкое нарушение базовый штраф составляет до 100 евро. При наличии оснований статья 81 допускает повышение суммы на 30 %.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a80",
    "article": "LSV, art. 80.1 y 81, párr. 1",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется требование к документам, сумме или процедуре. Изображение не требуется."
    }
  },
  {
    "id": "legal016-serious-fine",
    "chapter": 2,
    "subtopic": "Штрафы",
    "es": "¿Cuál es la multa base por una infracción grave de tráfico sin una cuantía especial?",
    "ru": "Каков базовый штраф за серьёзное нарушение ПДД, если для него не установлена особая сумма?",
    "options": [
      "200 euros",
      "100 euros",
      "500 euros"
    ],
    "optionsRu": [
      "200 евро",
      "100 евро",
      "500 евро"
    ],
    "explanation": "Базовая сумма составляет 200 евро. Для превышения скорости предусмотрена отдельная таблица штрафов.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a80",
    "article": "LSV, art. 80.1",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется требование к документам, сумме или процедуре. Изображение не требуется."
    }
  },
  {
    "id": "legal016-very-serious-fine",
    "chapter": 2,
    "subtopic": "Штрафы",
    "es": "¿Cuál es la multa base por una infracción muy grave de tráfico sin una cuantía especial?",
    "ru": "Каков базовый штраф за очень серьёзное нарушение ПДД, если для него не установлена особая сумма?",
    "options": [
      "200 euros",
      "500 euros",
      "100 euros"
    ],
    "optionsRu": [
      "200 евро",
      "500 евро",
      "100 евро"
    ],
    "explanation": "Общая ставка составляет 500 евро. Для некоторых нарушений закон устанавливает особые суммы.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a80",
    "article": "LSV, art. 80.1",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется требование к документам, сумме или процедуре. Изображение не требуется."
    }
  },
  {
    "id": "legal016-identify-double",
    "chapter": 2,
    "subtopic": "Штрафы",
    "es": "Tras recibir el requerimiento, el titular obligado a identificar al conductor no lo hace en plazo. La infracción inicial era leve. ¿Qué multa se impone por no identificarlo?",
    "ru": "Владелец обязан сообщить данные водителя, но после официального требования не сделал этого в срок. Исходное нарушение было лёгким. Каков отдельный штраф за непредоставление данных?",
    "options": [
      "El doble de la multa originaria",
      "El triple de la multa originaria",
      "La mitad de la multa originaria"
    ],
    "optionsRu": [
      "Двойной размер первоначального штрафа",
      "Тройной размер первоначального штрафа",
      "Половина первоначального штрафа"
    ],
    "explanation": "За неисполнение требования назначают отдельный штраф в двойном размере суммы, предусмотренной за исходное лёгкое нарушение.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a80",
    "article": "LSV, art. 80.2.b y 77.j",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется требование к документам, сумме или процедуре. Изображение не требуется."
    }
  },
  {
    "id": "legal016-identify-triple",
    "chapter": 2,
    "subtopic": "Штрафы",
    "es": "El titular obligado a identificar al conductor no responde en plazo a un requerimiento válido. Si la infracción inicial era grave, ¿a cuánto asciende la multa por no identificarlo?",
    "ru": "Владелец обязан сообщить данные водителя, но не ответил на официальное требование в срок. Каков отдельный штраф за это, если исходное нарушение было серьёзным?",
    "options": [
      "Al doble de la multa prevista inicialmente",
      "Al triple de la multa prevista inicialmente",
      "Al mismo importe que la multa inicial"
    ],
    "optionsRu": [
      "Двойная сумма исходного штрафа",
      "Тройная сумма исходного штрафа",
      "Та же сумма, что за исходное нарушение"
    ],
    "explanation": "Если исходное нарушение серьёзное или очень серьёзное, за непредоставление данных водителя назначают отдельный штраф в тройном размере исходного.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a80",
    "article": "LSV, art. 80.2.b y 77.j",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется требование к документам, сумме или процедуре. Изображение не требуется."
    }
  },
  {
    "id": "legal016-complaint-time",
    "chapter": 2,
    "subtopic": "Уведомления",
    "es": "Al describir una infracción de circulación en la denuncia, ¿qué debe indicar el agente además del lugar o tramo?",
    "ru": "Что помимо места или участка дороги инспектор должен указать в протоколе при описании нарушения ПДД?",
    "options": [
      "La fecha y la hora del hecho",
      "Solo la fecha, salvo en infracciones nocturnas",
      "La hora de entrega de la notificación en lugar de la del hecho"
    ],
    "optionsRu": [
      "Дату и время нарушения",
      "Только дату, кроме нарушений в ночное время",
      "Время вручения уведомления вместо времени нарушения"
    ],
    "explanation": "Описание нарушения включает место, дату и время.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a87",
    "article": "LSV, art. 87.2.c",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется требование к документам, сумме или процедуре. Изображение не требуется."
    }
  },
  {
    "id": "legal016-agent-evidence",
    "chapter": 2,
    "subtopic": "Уведомления",
    "es": "Un agente de tráfico en servicio denuncia una infracción. ¿Qué valor tienen los hechos que recoge en la denuncia?",
    "ru": "Инспектор при исполнении обязанностей составил протокол о нарушении ПДД. Какое значение имеют указанные в нём факты?",
    "options": [
      "Los hechos no se pueden rebatir",
      "Tienen valor probatorio, salvo prueba en contrario",
      "Solo tienen valor si hay una fotografía"
    ],
    "optionsRu": [
      "Описанные факты нельзя оспорить",
      "Они имеют доказательственную силу, пока не доказано обратное",
      "Они имеют силу только при наличии фотографии"
    ],
    "explanation": "Протокол инспектора служит доказательством. Водитель вправе представить доказательства обратного.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a88",
    "article": "LSV, art. 88",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется требование к документам, сумме или процедуре. Изображение не требуется."
    }
  },
  {
    "id": "legal016-later-risk",
    "chapter": 2,
    "subtopic": "Уведомления",
    "es": "Detener inmediatamente un vehículo infractor crearía un riesgo para la circulación. ¿Puede notificarse después la denuncia?",
    "ru": "Остановка машины на месте нарушения создала бы опасность для движения. Можно ли уведомить водителя о нарушении позже?",
    "options": [
      "Solo si otro agente confirma la infracción",
      "No, la notificación debe hacerse en el acto",
      "Sí, indicando el motivo concreto de no detenerlo"
    ],
    "optionsRu": [
      "Только если другой инспектор подтвердит нарушение",
      "Нет, уведомить нужно на месте",
      "Да, с указанием конкретной причины отказа от остановки"
    ],
    "explanation": "Уведомить водителя можно позже. Инспектор обязан указать конкретные причины, по которым остановка была опасна.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a89",
    "article": "LSV, art. 89.2.a",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется требование к документам, сумме или процедуре. Изображение не требуется."
    }
  },
  {
    "id": "legal016-discount",
    "chapter": 2,
    "subtopic": "Оплата штрафов",
    "es": "En una infracción que admite el procedimiento abreviado, ¿qué reducción tiene la multa si se paga voluntariamente dentro del plazo legal?",
    "ru": "На сколько уменьшается штраф при добровольной оплате в установленный срок, если применима сокращённая процедура?",
    "options": [
      "Un 50 %",
      "Un 25 %",
      "Un 75 %"
    ],
    "optionsRu": [
      "На 50 %",
      "На 25 %",
      "На 75 %"
    ],
    "explanation": "При сокращённой процедуре добровольная оплата в срок уменьшает штраф на 50 %.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a94",
    "article": "LSV, art. 94.a",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется требование к документам, сумме или процедуре. Изображение не требуется."
    }
  },
  {
    "id": "legal016-payment-days",
    "chapter": 2,
    "subtopic": "Оплата штрафов",
    "es": "Para una multa que admite pago reducido, ¿qué plazo se cuenta desde el día siguiente a la notificación?",
    "ru": "Какой срок для оплаты штрафа со скидкой отсчитывается со дня, следующего за уведомлением?",
    "options": [
      "Veinte días hábiles",
      "Veinte días naturales",
      "Treinta días naturales"
    ],
    "optionsRu": [
      "Двадцать рабочих дней",
      "Двадцать календарных дней",
      "Тридцать календарных дней"
    ],
    "explanation": "Для сокращённой процедуры предусмотрены двадцать календарных дней.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a94",
    "article": "LSV, art. 94, párr. inicial",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется требование к документам, сумме или процедуре. Изображение не требуется."
    }
  },
  {
    "id": "legal016-payment-allegations",
    "chapter": 2,
    "subtopic": "Оплата штрафов",
    "es": "Si paga la multa con reducción por el procedimiento abreviado, ¿qué ocurre con las alegaciones que presente en ese procedimiento?",
    "ru": "Вы оплатили штраф со скидкой в рамках сокращённой процедуры. Что произойдёт с возражениями, которые вы подадите в этом административном производстве?",
    "options": [
      "Se tienen por no presentadas",
      "Se estudian si se presentan en los veinte días siguientes",
      "Se tramitan como recurso judicial"
    ],
    "optionsRu": [
      "Их считают неподанными",
      "Их рассмотрят, если они поданы в следующие двадцать дней",
      "Их автоматически рассматривают как обращение в суд"
    ],
    "explanation": "Оплата со скидкой означает отказ от административных возражений. Право обратиться в суд сохраняется.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a94",
    "article": "LSV, art. 94.b y d",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется требование к документам, сумме или процедуре. Изображение не требуется."
    }
  },
  {
    "id": "legal016-no-authorisation",
    "chapter": 2,
    "subtopic": "Иммобилизация",
    "es": "Un particular circula con su propio coche, que nunca ha obtenido autorización para circular. ¿Pueden los agentes inmovilizarlo?",
    "ru": "Водитель едет на своей машине, которой никогда не выдавали разрешение на участие в дорожном движении. Вправе ли инспекторы запретить дальнейшее движение машины?",
    "options": [
      "Sí, pero solo si también carece de seguro",
      "No, basta con sancionar al titular",
      "Sí, por carecer de autorización"
    ],
    "optionsRu": [
      "Да, но только если также отсутствует страховка",
      "Нет, достаточно оштрафовать владельца",
      "Да, из-за отсутствия разрешения"
    ],
    "explanation": "Основание для запрета движения здесь — отсутствие самого разрешения у автомобиля. Забытый дома документ был бы другой ситуацией.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a104",
    "article": "LSV, art. 104.1.a",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Основание и вид меры определяются по описанным обстоятельствам. Распознавание внешних признаков не требуется."
    }
  },
  {
    "id": "legal016-grave-defect",
    "chapter": 2,
    "subtopic": "Иммобилизация",
    "es": "Un agente detecta un fallo de los frenos de un coche particular que supone un riesgo especialmente grave para la seguridad vial. ¿Puede inmovilizarlo?",
    "ru": "Инспектор обнаружил у личного автомобиля неисправность тормозов, создающую особо серьёзную опасность. Вправе ли он запретить дальнейшее движение?",
    "options": [
      "Solo si ya ha ocurrido un accidente",
      "Sí, aunque la ITV siga en vigor",
      "Sí, pero solo si además ha caducado la ITV"
    ],
    "optionsRu": [
      "Только если уже произошло ДТП",
      "Да, даже при действующем техосмотре",
      "Да, но только если к тому же просрочен техосмотр"
    ],
    "explanation": "При особо серьёзной угрозе безопасности из-за неисправности инспектор вправе запретить дальнейшее движение, даже если ДТП не произошло.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a104",
    "article": "LSV, art. 104.1.b",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Основание и вид меры определяются по описанным обстоятельствам. Распознавание внешних признаков не требуется."
    }
  },
  {
    "id": "legal016-child-immobilise",
    "chapter": 2,
    "subtopic": "Иммобилизация",
    "es": "Una familia viaja en su propio turismo con un niño sin el sistema de retención infantil obligatorio. ¿Pueden los agentes inmovilizar el coche?",
    "ru": "Семья едет на своей машине с ребёнком без обязательного детского удерживающего устройства. Могут ли инспекторы запретить дальнейшее движение автомобиля?",
    "options": [
      "No, en ese caso solo cabe una multa",
      "Sí, aunque el niño vaya detrás",
      "Sí, pero solo si circulan por una vía interurbana"
    ],
    "optionsRu": [
      "Нет, возможен только штраф",
      "Да, даже если ребёнок едет сзади",
      "Да, но только если они едут по загородной дороге"
    ],
    "explanation": "Если обязательное детское удерживающее устройство не используется, инспекторы вправе запретить дальнейшее движение.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a104",
    "article": "LSV, art. 104.1.c",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Основание и вид меры определяются по описанным обстоятельствам. Распознавание внешних признаков не требуется."
    }
  },
  {
    "id": "legal016-cycle-helmet-exception",
    "chapter": 2,
    "subtopic": "Иммобилизация",
    "es": "Un ciclista circula sin casco en un tramo donde está obligado a usarlo. ¿Pueden los agentes inmovilizar la bicicleta por ese único motivo según la Ley de Tráfico?",
    "ru": "Велосипедист едет без шлема на участке, где он обязателен. Могут ли инспекторы запретить движение велосипеда исключительно на этом основании по закону о дорожном движении?",
    "options": [
      "No, pero solo si es mayor de edad",
      "Sí, siempre que sea obligatorio el casco",
      "No, los ciclistas están excluidos de esa medida"
    ],
    "optionsRu": [
      "Нет, но только если он совершеннолетний",
      "Да, везде, где шлем обязателен",
      "Нет, для велосипедистов предусмотрено исключение"
    ],
    "explanation": "Для велосипедистов предусмотрено исключение из этой меры. Обязанность носить шлем там, где он требуется, сохраняется.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a104",
    "article": "LSV, art. 104.1.c, última frase",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Основание и вид меры определяются по описанным обстоятельствам. Распознавание внешних признаков не требуется."
    }
  },
  {
    "id": "legal016-insurance-immobilise",
    "chapter": 2,
    "subtopic": "Иммобилизация",
    "es": "Un agente comprueba que un particular circula en su propio turismo sin seguro obligatorio. ¿Puede inmovilizar el coche?",
    "ru": "Инспектор установил, что водитель едет на собственной машине без обязательной страховки. Вправе ли он запретить дальнейшее движение?",
    "options": [
      "Sí, aunque no haya ocurrido un accidente",
      "No, si la ITV está en vigor",
      "Solo si el titular ya ha sido sancionado por ello"
    ],
    "optionsRu": [
      "Да, даже если ДТП не было",
      "Нет, если техосмотр действует",
      "Только если владельца уже штрафовали за это"
    ],
    "explanation": "Отсутствие обязательного страхования позволяет запретить движение машины. Дополнительно применяются специальные правила закона об автостраховании.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a104",
    "article": "LSV, art. 104.1.e y 104.4",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Основание и вид меры определяются по описанным обстоятельствам. Распознавание внешних признаков не требуется."
    }
  },
  {
    "id": "legal016-overcrowding",
    "chapter": 2,
    "subtopic": "Иммобилизация",
    "es": "En su coche de cinco plazas, incluida la del conductor, viaja con seis pasajeros. ¿Se alcanza el umbral de ocupación excesiva que permite inmovilizarlo?",
    "ru": "Вы везёте шесть пассажиров в своей машине на пять мест, включая водительское. Достигнут ли порог превышения числа мест, при котором инспектор вправе запретить дальнейшее движение?",
    "options": [
      "No, el exceso debe ser superior al 50 %",
      "No, el exceso se calcula sobre las cinco plazas",
      "Sí, se alcanza el 50 % sobre las plazas de pasajeros"
    ],
    "optionsRu": [
      "Нет, превышение должно быть больше 50 %",
      "Нет, превышение считают от всех пяти мест",
      "Да, превышение составляет 50 % от числа пассажирских мест"
    ],
    "explanation": "Разрешены четыре пассажирских места. Шесть пассажиров означают превышение на 50 %, без учёта места водителя.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a104",
    "article": "LSV, art. 104.1.g",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Число разрешённых мест и фактическое число пассажиров даны в условии. Схема расчёта подсказала бы ответ."
    }
  },
  {
    "id": "legal016-noise-immobilise",
    "chapter": 2,
    "subtopic": "Иммобилизация",
    "es": "Se comprueba que un turismo particular supera el nivel de ruido permitido para ese tipo de vehículo. ¿Pueden los agentes inmovilizarlo por este motivo?",
    "ru": "Установлено, что уровень шума личного автомобиля выше предела для этого типа машин. Вправе ли инспекторы запретить дальнейшее движение по этой причине?",
    "options": [
      "Sí, pero solo si también supera el límite de emisiones",
      "No, si el vehículo tiene la ITV en vigor",
      "Sí, por superar el límite de ruido aplicable"
    ],
    "optionsRu": [
      "Да, но только если превышена и норма выбросов",
      "Нет, если техосмотр действует",
      "Да, из-за превышения допустимого уровня шума"
    ],
    "explanation": "Превышения допустимого уровня шума достаточно. Для снятия этой меры назначенная инспектором мастерская должна подтвердить, что превышение устранено.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a104",
    "article": "LSV, art. 104.1.h y 104.3",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Основание и вид меры определяются по описанным обстоятельствам. Распознавание внешних признаков не требуется."
    }
  },
  {
    "id": "legal016-end-cause",
    "chapter": 2,
    "subtopic": "Иммобилизация",
    "es": "Como regla general, ¿cuándo debe levantarse la inmovilización de un vehículo?",
    "ru": "Когда по общему правилу следует снять введённый инспектором запрет на дальнейшее движение автомобиля?",
    "options": [
      "Cuando cese la causa que la motivó, cumplidos los requisitos aplicables",
      "Al pagar la multa, aunque la causa persista",
      "Cuando se cumplan 24 horas desde la intervención"
    ],
    "optionsRu": [
      "Когда устранена причина и выполнены применимые требования",
      "После оплаты штрафа, даже если причина осталась",
      "Через 24 часа после вмешательства инспектора"
    ],
    "explanation": "Причину запрета нужно устранить. Если возникли подлежащие оплате расходы, их оплачивают до снятия меры. В отдельных случаях требуется подтверждение мастерской.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a104",
    "article": "LSV, art. 104.2, 3 y 6",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Основание и вид меры определяются по описанным обстоятельствам. Распознавание внешних признаков не требуется."
    }
  },
  {
    "id": "legal016-place-agent",
    "chapter": 2,
    "subtopic": "Иммобилизация",
    "es": "Si procede inmovilizar un turismo, ¿quién determina el lugar donde quedará detenido?",
    "ru": "Кто определяет, где должна остаться машина, если её дальнейшее движение запрещено?",
    "options": [
      "El conductor del turismo",
      "Los agentes de la autoridad",
      "El titular del vehículo"
    ],
    "optionsRu": [
      "Водитель автомобиля",
      "Инспекторы",
      "Владелец автомобиля"
    ],
    "explanation": "Место указывают инспекторы. Они могут разрешить водителю продолжить движение до указанного места.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a104",
    "article": "LSV, art. 104.5",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Основание и вид меры определяются по описанным обстоятельствам. Распознавание внешних признаков не требуется."
    }
  },
  {
    "id": "legal016-rental-use",
    "chapter": 2,
    "subtopic": "Иммобилизация",
    "es": "Un conductor comete una infracción que da lugar a la inmovilización de su coche de alquiler. ¿Qué medida la sustituye por tratarse de un vehículo alquilado?",
    "ru": "Водитель арендованной машины совершил нарушение, за которое предусмотрен запрет дальнейшего движения автомобиля. Какая мера заменяет этот запрет при аренде?",
    "options": [
      "La retirada del permiso de conducir del infractor",
      "La suspensión de la autorización de circulación del coche",
      "La prohibición de utilizarlo por el infractor"
    ],
    "optionsRu": [
      "Изъятие водительского удостоверения нарушителя",
      "Приостановление разрешения машины на участие в движении",
      "Запрет нарушителю пользоваться автомобилем"
    ],
    "explanation": "При аренде запрет пользоваться автомобилем адресован самому нарушителю.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a104",
    "article": "LSV, art. 104.7",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Основание и вид меры определяются по описанным обстоятельствам. Распознавание внешних признаков не требуется."
    }
  },
  {
    "id": "legal016-tow-accident",
    "chapter": 2,
    "subtopic": "Эвакуация",
    "es": "Un coche accidentado no puede continuar la marcha y su responsable no lo retira de la vía. ¿Puede la autoridad ordenar su retirada y depósito?",
    "ru": "После ДТП машина не может двигаться дальше. Тот, кто обязан убрать её с дороги, этого не сделал. Вправе ли дорожные власти распорядиться об эвакуации машины на спецстоянку?",
    "options": [
      "Sí, si el accidente impide continuar la marcha",
      "No, antes debe concluir el atestado",
      "Sí, pero solo a petición del conductor"
    ],
    "optionsRu": [
      "Да, если из-за ДТП машина не может ехать дальше",
      "Нет, сначала нужно закончить оформление ДТП",
      "Да, но только по просьбе водителя"
    ],
    "explanation": "Невозможность продолжить движение после ДТП является основанием для эвакуации при бездействии обязанного лица.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a105",
    "article": "LSV, art. 105.1.b",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Описаны условия эвакуации. Место автомобиля и траектории не влияют на применимое правило."
    }
  },
  {
    "id": "legal016-tow-disabled",
    "chapter": 2,
    "subtopic": "Эвакуация",
    "es": "Un turismo ocupa una plaza municipal reservada a personas con discapacidad sin colocar el distintivo que lo autoriza. El obligado no retira el coche. ¿Puede retirarlo la autoridad?",
    "ru": "Машина стоит на месте, которое муниципалитет выделил для людей с инвалидностью. Разрешительная карточка не выставлена. Тот, кто обязан убрать машину, этого не сделал. Могут ли власти её эвакуировать?",
    "options": [
      "Sí, pero solo si impide la salida de otro vehículo",
      "Sí, aunque no bloquee la circulación",
      "Solo si otra persona reclama la plaza"
    ],
    "optionsRu": [
      "Да, но только если машина мешает выезду другой",
      "Да, даже если машина не мешает проезду",
      "Только если кто-то ещё претендует на это место"
    ],
    "explanation": "Если на таком месте стоит машина без выставленного разрешительного знака и её не убирают, власти вправе её эвакуировать.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a105",
    "article": "LSV, art. 105.1.e",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Назначение места и нарушение уже установлены. Проверяется право эвакуации, распознавать знак не нужно."
    }
  },
  {
    "id": "legal016-tow-loading",
    "chapter": 2,
    "subtopic": "Эвакуация",
    "es": "Durante el horario reservado a carga y descarga, un turismo sin autorización está estacionado allí sin realizar esas operaciones. El responsable no lo retira. ¿Puede la autoridad ordenar su retirada?",
    "ru": "Легковую машину без разрешения оставили в зоне погрузки в часы действия ограничения. Грузовых операций нет, ответственный за машину её не убирает. Вправе ли власти её эвакуировать?",
    "options": [
      "Sí, aunque se pueda circular por el carril contiguo",
      "No, si tiene encendidas las luces de emergencia",
      "Sí, pero solo si hay vehículos esperando para descargar"
    ],
    "optionsRu": [
      "Да, даже если по соседней полосе можно проехать",
      "Нет, если включена аварийная сигнализация",
      "Да, но только если есть машины, ожидающие разгрузки"
    ],
    "explanation": "Если машину не убрали из действующей зоны погрузки и разгрузки, власти могут распорядиться об эвакуации. Ждать появления грузовика не требуется.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a105",
    "article": "LSV, art. 105.1.f",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Назначение места и нарушение уже установлены. Проверяется право эвакуации, распознавать знак не нужно."
    }
  },
  {
    "id": "legal016-tow-notice",
    "chapter": 2,
    "subtopic": "Эвакуация",
    "es": "¿En qué plazo debe comunicar la Administración al titular la retirada y depósito de su vehículo?",
    "ru": "В какой срок администрация должна сообщить владельцу об эвакуации и помещении автомобиля на спецстоянку?",
    "options": [
      "Veinticuatro horas",
      "Siete días",
      "Un mes"
    ],
    "optionsRu": [
      "Двадцать четыре часа",
      "Семь дней",
      "Один месяц"
    ],
    "explanation": "Статья 105.3 устанавливает срок уведомления в 24 часа.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a105",
    "article": "LSV, art. 105.3",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Описаны условия эвакуации. Место автомобиля и траектории не влияют на применимое правило."
    }
  },
  {
    "id": "legal016-tow-cost",
    "chapter": 2,
    "subtopic": "Эвакуация",
    "es": "El titular paga los gastos de retirada para recuperar su vehículo. ¿Conserva el derecho a recurrir la medida?",
    "ru": "Чтобы забрать машину, владелец оплачивает расходы на эвакуацию. Сохраняет ли он право обжаловать эту меру?",
    "options": [
      "Sí, puede recurrir después de pagar",
      "No, pagar equivale a renunciar al recurso",
      "Solo si pagó sin retirar el coche del depósito"
    ],
    "optionsRu": [
      "Да, он вправе обжаловать её после оплаты",
      "Нет, оплата означает отказ от обжалования",
      "Право сохраняется, только если он оплатил расходы, но не забрал машину"
    ],
    "explanation": "Обязанность оплатить расходы до возврата машины не лишает права обжаловать меру.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722#a105",
    "article": "LSV, art. 105.2",
    "effective": "2016-01-31",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Описаны условия эвакуации. Место автомобиля и траектории не влияют на применимое правило."
    }
  },
  {
    "id": "legal016-uninsured-drive",
    "chapter": 2,
    "subtopic": "Обязательное страхование",
    "es": "Un turismo particular matriculado en España carece del seguro obligatorio. ¿Puede circular en España si el conductor se compromete a pagar personalmente los daños que cause?",
    "ru": "У зарегистрированной в Испании личной машины нет обязательной страховки. Можно ли ездить на ней в Испании, если водитель обязуется сам возместить возможный ущерб?",
    "options": [
      "Sí, si firma una declaración",
      "No, aunque disponga de dinero para responder",
      "Sí, si no lleva pasajeros"
    ],
    "optionsRu": [
      "Да, если подпишет заявление",
      "Нет, даже если у водителя достаточно средств",
      "Да, если нет пассажиров"
    ],
    "explanation": "Незастрахованному автомобилю запрещено участвовать в движении. Личное обязательство возместить ущерб не заменяет страховку.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2004-18911#a3",
    "article": "RDL 8/2004, art. 3.1.a",
    "effective": "2007-08-11",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Важны условия страхования и права сторон. Схема ДТП не нужна, виновность устанавливать не требуется."
    }
  },
  {
    "id": "legal016-uninsured-fine-range",
    "chapter": 2,
    "subtopic": "Обязательное страхование",
    "es": "¿Entre qué cuantías puede situarse la multa legal por incumplir la obligación de asegurar un vehículo a motor?",
    "ru": "В каких пределах установлен штраф за невыполнение обязанности застраховать автомобиль?",
    "options": [
      "De 200 a 500 euros",
      "De 601 a 3.005 euros",
      "De 1.000 a 6.000 euros"
    ],
    "optionsRu": [
      "От 200 до 500 евро",
      "От 601 до 3 005 евро",
      "От 1 000 до 6 000 евро"
    ],
    "explanation": "Штраф составляет от 601 до 3 005 евро. Учитываются, в частности, использование машины, продолжительность отсутствия страховки и повторность нарушения.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2004-18911#a3",
    "article": "RDL 8/2004, art. 3.1.c",
    "effective": "2007-08-11",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Важны условия страхования и права сторон. Схема ДТП не нужна, виновность устанавливать не требуется."
    }
  },
  {
    "id": "legal016-uninsured-deposit",
    "chapter": 2,
    "subtopic": "Обязательное страхование",
    "es": "Un coche está en depósito por falta de seguro obligatorio. Además de pagar o garantizar los gastos, ¿qué debe acreditar el propietario para que se levante la medida?",
    "ru": "Машину поместили на спецстоянку из-за отсутствия обязательной страховки. Что должен подтвердить собственник помимо оплаты расходов или предоставления гарантии их оплаты?",
    "options": [
      "Que ha solicitado un presupuesto de seguro",
      "Que ha pagado la multa por circular sin seguro",
      "Que dispone del seguro correspondiente"
    ],
    "optionsRu": [
      "Что запросил расчёт стоимости страховки",
      "Что оплатил штраф за езду без страховки",
      "Наличие соответствующей страховки"
    ],
    "explanation": "Для снятия меры нужно подтвердить наличие обязательной страховки. До возврата машины собственник должен оплатить расходы на помещение на стоянку или гарантировать их оплату.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2004-18911#a3",
    "article": "RDL 8/2004, art. 3.1.b",
    "effective": "2007-08-11",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Важны условия страхования и права сторон. Схема ДТП не нужна, виновность устанавливать не требуется."
    }
  },
  {
    "id": "legal016-own-car-damage",
    "chapter": 2,
    "subtopic": "Обязательное страхование",
    "es": "El conductor causa una colisión y su propio turismo resulta dañado. ¿Cubre el seguro obligatorio de responsabilidad civil de ese coche la reparación del propio vehículo?",
    "ru": "Водитель стал виновником столкновения. Покрывает ли обязательная страховка гражданской ответственности его автомобиля ремонт самой машины?",
    "options": [
      "No, salvo si el coche está al corriente de la ITV",
      "Sí, hasta el límite de daños materiales a terceros",
      "No, los daños al propio turismo quedan excluidos"
    ],
    "optionsRu": [
      "Нет, кроме случая, когда у машины действует техосмотр",
      "Да, в пределах лимита ущерба имуществу третьих лиц",
      "Нет, повреждения самой машины исключены"
    ],
    "explanation": "Повреждение самого застрахованного автомобиля исключено из обязательного покрытия. Для такого случая может быть предусмотрена дополнительная страховка.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2004-18911#a5",
    "article": "RDL 8/2004, art. 5.2, vehículo asegurado",
    "effective": "2004-11-06",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Важны условия страхования и права сторон. Схема ДТП не нужна, виновность устанавливать не требуется."
    }
  },
  {
    "id": "legal016-carried-goods",
    "chapter": 2,
    "subtopic": "Обязательное страхование",
    "es": "En el turismo que causa un accidente se daña la maleta de un pasajero. ¿Qué ocurre con la maleta en el seguro obligatorio de ese turismo?",
    "ru": "При ДТП повреждён чемодан пассажира в машине виновника. Как обязательная страховка этой машины распространяется на багаж?",
    "options": [
      "Queda cubierta si iba en el maletero",
      "Queda cubierta por pertenecer a un pasajero",
      "Queda excluida por ser un objeto transportado en ese coche"
    ],
    "optionsRu": [
      "Страховка покрывает ущерб, если чемодан лежал в багажнике",
      "Страховка покрывает ущерб, так как чемодан принадлежит пассажиру",
      "Страховка не покрывает ущерб, так как чемодан перевозили в этой машине"
    ],
    "explanation": "Вещи, которые перевозят в машине виновника, исключены из обязательного покрытия. Это относится и к чемодану пассажира.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2004-18911#a5",
    "article": "RDL 8/2004, art. 5.2, cosas transportadas",
    "effective": "2004-11-06",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Важны условия страхования и права сторон. Схема ДТП не нужна, виновность устанавливать не требуется."
    }
  },
  {
    "id": "legal016-deductible-victim",
    "chapter": 2,
    "subtopic": "Обязательное страхование",
    "es": "La póliza del coche causante incluye una franquicia. ¿Puede el asegurador descontarla de la indemnización que corresponde a un tercero perjudicado por el seguro obligatorio?",
    "ru": "В полисе машины виновника указана франшиза. Может ли страховщик вычесть её из выплаты, положенной пострадавшему третьему лицу по обязательному страхованию?",
    "options": [
      "No, la franquicia no se aplica al perjudicado",
      "Sí, si el tomador aceptó la franquicia por escrito",
      "No, salvo si se trata de daños materiales"
    ],
    "optionsRu": [
      "Нет, франшиза не применяется к потерпевшему",
      "Да, если страхователь письменно согласился на франшизу",
      "Нет, кроме случаев имущественного ущерба"
    ],
    "explanation": "Условие о франшизе в договоре не позволяет уменьшить положенную потерпевшему выплату по обязательному страхованию.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2004-18911#a6",
    "article": "RDL 8/2004, art. 6, párr. 4",
    "effective": "2007-08-11",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Важны условия страхования и права сторон. Схема ДТП не нужна, виновность устанавливать не требуется."
    }
  },
  {
    "id": "legal016-no-friendly-report",
    "chapter": 2,
    "subtopic": "Обязательное страхование",
    "es": "Tras un accidente, los dos conductores no rellenan la declaración amistosa. ¿Puede el asegurador denegar al perjudicado la indemnización del seguro obligatorio solo por ese motivo?",
    "ru": "После ДТП два водителя не заполнили совместное извещение о происшествии. Вправе ли страховщик отказать потерпевшему в выплате по обязательной страховке только по этой причине?",
    "options": [
      "Sí, si los dos conductores pudieron firmarla",
      "No, la falta del parte amistoso no basta",
      "No, salvo si solo hay daños materiales"
    ],
    "optionsRu": [
      "Да, если оба водителя могли подписать извещение",
      "Нет, одного отсутствия извещения недостаточно",
      "Нет, кроме случаев, когда причинён только имущественный ущерб"
    ],
    "explanation": "Отсутствие согласованного извещения о ДТП само по себе не является допустимым основанием для такого отказа.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2004-18911#a6",
    "article": "RDL 8/2004, art. 6, párr. 5",
    "effective": "2007-08-11",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Важны условия страхования и права сторон. Схема ДТП не нужна, виновность устанавливать не требуется."
    }
  },
  {
    "id": "legal016-unlicensed-victim",
    "chapter": 2,
    "subtopic": "Обязательное страхование",
    "es": "El propietario de un turismo asegurado causa un accidente al conducir sin permiso. ¿Puede su aseguradora rechazar la indemnización obligatoria a un tercero perjudicado solo porque la póliza excluye la conducción sin permiso?",
    "ru": "Владелец застрахованной машины стал виновником ДТП, управляя без прав. Может ли страховщик отказать пострадавшему третьему лицу в обязательной выплате лишь потому, что полис исключает вождение без прав?",
    "options": [
      "No, esa cláusula no se puede aplicar al perjudicado",
      "Sí, si el propietario firmó la cláusula",
      "No, salvo si el conductor nunca obtuvo el permiso"
    ],
    "optionsRu": [
      "Нет, это условие нельзя применить к потерпевшему",
      "Да, если владелец подписал это условие",
      "Нет, кроме случая, когда водитель никогда не получал права"
    ],
    "explanation": "Страховщик не может применить к потерпевшему договорное исключение о вождении без прав. Ответственность самого водителя рассматривают отдельно.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2004-18911#a6",
    "article": "RDL 8/2004, art. 6, párr. 2",
    "effective": "2004-11-06",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Важны условия страхования и права сторон. Схема ДТП не нужна, виновность устанавливать не требуется."
    }
  },
  {
    "id": "legal016-passenger-knowledge",
    "chapter": 2,
    "subtopic": "Обязательное страхование",
    "es": "Un pasajero lesionado sabía que el conductor causante del accidente estaba bajo los efectos del alcohol. ¿Puede la aseguradora excluir al pasajero de la cobertura obligatoria solo por una cláusula basada en ese conocimiento?",
    "ru": "Пострадавший пассажир знал, что водитель, ставший виновником ДТП, находится под действием алкоголя. Вправе ли страховщик отказать пассажиру в обязательной выплате лишь на основании условия полиса о такой осведомлённости?",
    "options": [
      "Sí, si el pasajero subió por voluntad propia",
      "No, ese conocimiento no basta para excluirlo",
      "No, salvo si lo sabía antes de subir al coche"
    ],
    "optionsRu": [
      "Да, если пассажир добровольно сел в машину",
      "Нет, такой осведомлённости недостаточно для отказа",
      "Нет, кроме случая, когда пассажир знал об этом до посадки"
    ],
    "explanation": "Страховщик не может отказать пассажиру в обязательном покрытии только потому, что тот знал или должен был знать о состоянии водителя.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2004-18911#a6",
    "article": "RDL 8/2004, art. 6, párr. 3",
    "effective": "2007-08-11",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Важны условия страхования и права сторон. Схема ДТП не нужна, виновность устанавливать не требуется."
    }
  },
  {
    "id": "legal016-direct-claim",
    "chapter": 2,
    "subtopic": "Обязательное страхование",
    "es": "Una conductora sufre daños cubiertos por el seguro obligatorio del otro vehículo. ¿Puede reclamar directamente a la aseguradora del responsable?",
    "ru": "Водительнице причинён ущерб, покрываемый обязательной страховкой другого автомобиля. Может ли она обратиться за возмещением напрямую к страховщику виновника?",
    "options": [
      "No, debe reclamar primero al conductor responsable",
      "Solo si lo autoriza el tomador del seguro",
      "Sí, sin autorización del tomador del seguro"
    ],
    "optionsRu": [
      "Нет, сначала нужно обратиться к водителю, причинившему ущерб",
      "Только с согласия страхователя",
      "Да, без согласия страхователя"
    ],
    "explanation": "Потерпевший вправе потребовать возмещение напрямую у страховщика виновника в пределах обязательного покрытия.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2004-18911#a7",
    "article": "RDL 8/2004, art. 7.1, párr. 2",
    "effective": "2025-07-26",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Важны условия страхования и права сторон. Схема ДТП не нужна, виновность устанавливать не требуется."
    }
  },
  {
    "id": "legal016-claim-before-lawsuit",
    "chapter": 2,
    "subtopic": "Обязательное страхование",
    "es": "Tras un accidente, sin actuaciones judiciales iniciadas de oficio, el perjudicado quiere demandar al asegurador del responsable. ¿Qué debe hacer antes de presentar la demanda?",
    "ru": "После ДТП потерпевший хочет подать иск к страховщику виновника. Производство по инициативе властей не возбуждалось. Что нужно сделать до подачи иска?",
    "options": [
      "Comunicar el siniestro al asegurador y pedir la indemnización",
      "Esperar a conocer el importe exacto antes de presentar la reclamación",
      "Reclamar únicamente al conductor que causó el accidente"
    ],
    "optionsRu": [
      "Сообщить страховщику о ДТП и потребовать возмещение",
      "Дождаться точной суммы ущерба до обращения к страховщику",
      "Направить требование только водителю, причинившему ущерб"
    ],
    "explanation": "До подачи иска нужно сообщить страховщику о ДТП и потребовать возмещение. Точную сумму указывать необязательно. Если дело начато по инициативе властей, уведомление направляет суд.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2004-18911#a7",
    "article": "RDL 8/2004, art. 7.1, párrs. 3–7",
    "effective": "2025-07-26",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.37.0",
    "status": "published",
    "visualReview": {
      "reason": "Важны условия страхования и права сторон. Схема ДТП не нужна, виновность устанавливать не требуется."
    }
  },
  {
    "id": "practice017-additional-lane-lights",
    "chapter": 1,
    "subtopic": "Дополнительная полоса",
    "es": "De día y con buena visibilidad, el turismo amarillo circula por el carril adicional circunstancial. ¿Qué luces debe llevar encendidas como mínimo?",
    "ru": "Днём при хорошей видимости жёлтая машина едет по временной дополнительной полосе. Какой свет она обязана использовать как минимум?",
    "options": [
      "Solo las de posición",
      "Las de posición y las de cruce",
      "Solo las de circulación diurna"
    ],
    "optionsRu": [
      "Только габаритные огни",
      "Габаритные огни и ближний свет",
      "Только дневные ходовые огни"
    ],
    "explanation": "На временной дополнительной полосе и на используемых для движения обочинах обязателен как минимум ближний свет, в том числе днём.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a42",
    "article": "RGC, art. 42.1 y 104.b",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.38.0",
    "status": "published",
    "illustration": {
      "src": "figures/layout-temporary-width.svg",
      "alt": "Временная дополнительная полоса на двусторонней дороге с использованием обеих обочин.",
      "solution": false
    },
    "artworkRevision": "0.38.0",
    "visualReview": {
      "src": "figures/layout-temporary-width.svg",
      "alt": "Временная дополнительная полоса на двусторонней дороге с использованием обеих обочин."
    }
  },
  {
    "id": "practice017-square-centre",
    "chapter": 1,
    "subtopic": "Объезд центра площади",
    "es": "Al rodear el centro de esta plaza sin señales que indiquen otra cosa, ¿a qué lado del turismo debe quedar el centro?",
    "ru": "С какой стороны от машины должен оставаться центр этой площади при его объезде, если нет иных указаний?",
    "options": [
      "A la derecha",
      "A cualquiera de los dos lados si no hay tráfico",
      "A la izquierda"
    ],
    "optionsRu": [
      "Справа",
      "С любой стороны, если других машин нет",
      "Слева"
    ],
    "explanation": "Общее правило движения вокруг центра площади — оставлять его слева.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a43",
    "article": "RGC, art. 43.2",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.38.0",
    "status": "published",
    "illustration": {
      "src": "figures/plaza-entry-view.svg",
      "alt": "Машина подъезжает к площади с круглой клумбой в центре. Других машин на площади нет.",
      "solution": false
    },
    "artworkRevision": "0.38.0",
    "visualReview": {
      "src": "figures/plaza-entry-view.svg",
      "alt": "Машина подъезжает к площади с круглой клумбой в центре. Других машин на площади нет."
    }
  },
  {
    "id": "practice017-market-speed",
    "chapter": 3,
    "subtopic": "Скорость у рынка",
    "es": "Se acerca a un mercado junto a la calzada. Los clientes aún están en la acera. ¿Cómo debe circular?",
    "ru": "Вы приближаетесь к рынку у дороги. Покупатели пока на тротуаре. Как следует ехать?",
    "options": [
      "Al límite permitido hasta que alguien empiece a cruzar",
      "A velocidad moderada solo si hay un paso de peatones",
      "A velocidad moderada, deteniéndose si es preciso"
    ],
    "optionsRu": [
      "С разрешённой максимальной скоростью, пока кто-нибудь не начнёт переходить",
      "С умеренной скоростью только при наличии перехода",
      "С умеренной скоростью, при необходимости остановиться"
    ],
    "explanation": "При приближении к рынку нужно ехать с умеренной скоростью и при необходимости остановиться, даже если на проезжей части пока никого нет.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a46",
    "article": "RGC, art. 46.1.b",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.38.0",
    "status": "published",
    "visualReview": {
      "reason": "Условия заданы словами. Ответ не зависит от распознавания сигналов, расположения участников или траекторий."
    }
  },
  {
    "id": "practice017-blind-person",
    "chapter": 3,
    "subtopic": "Пешеход с белой тростью",
    "es": "Una persona con bastón blanco se acerca al bordillo y es previsible que entre en la calzada. ¿Qué debe hacer el conductor?",
    "ru": "Человек с белой тростью подходит к краю тротуара и, судя по его движению, может выйти на дорогу. Что обязан сделать водитель?",
    "options": [
      "Mantener la velocidad hasta que entre en la calzada",
      "Avisar con el claxon en vez de moderar la velocidad",
      "Circular a velocidad moderada y detenerse si es preciso"
    ],
    "optionsRu": [
      "Сохранять скорость до выхода человека на дорогу",
      "Посигналить вместо того, чтобы умерить скорость",
      "Ехать с умеренной скоростью и при необходимости остановиться"
    ],
    "explanation": "Когда можно предвидеть выход пешехода на проезжую часть, водитель обязан ехать с умеренной скоростью и при необходимости остановиться. Особой осторожности требуют незрячие пешеходы.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a46",
    "article": "RGC, art. 46.1.a y 17.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.38.0",
    "status": "published",
    "illustration": {
      "src": "figures/white-cane-kerb.svg",
      "alt": "У края тротуара справа от дороги стоит человек с белой тростью. Приближается жёлтая машина.",
      "solution": false
    },
    "artworkRevision": "0.38.0",
    "visualReview": {
      "src": "figures/white-cane-kerb.svg",
      "alt": "У края тротуара справа от дороги стоит человек с белой тростью. Приближается жёлтая машина."
    }
  },
  {
    "id": "practice017-tunnel-engine-position",
    "chapter": 12,
    "subtopic": "Затор в тоннеле",
    "es": "Una retención le mantiene detenido en un túnel desde hace tres minutos. ¿Cómo deben estar el motor y las luces de posición?",
    "ru": "Из-за затора вы уже три минуты стоите в тоннеле. В каком состоянии должны быть двигатель и габаритные огни?",
    "options": [
      "Ambos apagados",
      "Ambos encendidos",
      "Motor apagado y luces de posición encendidas"
    ],
    "optionsRu": [
      "И двигатель, и габариты выключены",
      "И двигатель, и габариты включены",
      "Двигатель выключен, габариты включены"
    ],
    "explanation": "При остановке в тоннеле из-за затора двигатель выключают, габариты оставляют включёнными и временно включают аварийную сигнализацию. Ждать две минуты перед выключением двигателя не нужно.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a115",
    "article": "RGC, art. 115.2 y 97.3",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.38.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется действие с оборудованием при заданных условиях. Изображение включённого прибора могло бы подсказать ответ."
    }
  },
  {
    "id": "practice017-refuelling-radio",
    "chapter": 14,
    "subtopic": "Радио при заправке",
    "es": "Va a repostar gasolina en un surtidor sin personal. ¿Qué debe hacer con la radio del coche?",
    "ru": "Вы собираетесь заправить машину бензином на колонке самообслуживания без персонала. Что сделать с радиоприёмником автомобиля?",
    "options": [
      "Bajar el volumen únicamente",
      "Apagarla",
      "Dejarla encendida si el motor está parado"
    ],
    "optionsRu": [
      "Только уменьшить громкость",
      "Выключить",
      "Оставить включённым, если двигатель заглушён"
    ],
    "explanation": "При заправке радиоприёмник должен быть выключен. На заправке без персонала за соблюдение этого требования отвечает тот, кто заправляет машину.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a115",
    "article": "RGC, art. 115.3–4",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.38.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется действие с оборудованием при заданных условиях. Изображение включённого прибора могло бы подсказать ответ."
    }
  },
  {
    "id": "practice017-load-fall",
    "chapter": 13,
    "subtopic": "Предотвращение падения груза",
    "es": "Una caja puede caer de un remolque ligero al pasar por un bache. ¿Basta con circular despacio?",
    "ru": "При проезде неровности ящик может выпасть из лёгкого прицепа. Достаточно ли ехать медленно?",
    "options": [
      "Sí, en vías urbanas",
      "No, hay que asegurar la carga",
      "Sí, si nadie circula detrás"
    ],
    "optionsRu": [
      "Да, на городских улицах",
      "Нет, необходимо закрепить груз",
      "Да, если сзади никто не едет"
    ],
    "explanation": "Нужно разместить и при необходимости закрепить груз так, чтобы исключить его падение. Малой скорости для этого недостаточно.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a14",
    "article": "RGC, art. 14.1.a",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.38.0",
    "status": "published",
    "visualReview": {
      "reason": "Условия заданы словами. Ответ не зависит от распознавания сигналов, расположения участников или траекторий."
    }
  },
  {
    "id": "practice017-load-lateral-car",
    "chapter": 13,
    "subtopic": "Боковой выступ груза",
    "es": "En un turismo de 1,80 m de ancho, ¿puede una tabla sujeta a la baca sobresalir por el lateral como en la imagen?",
    "ru": "Легковая машина имеет ширину 1,80 м. Может ли закреплённая на верхнем багажнике доска выступать сбоку, как на рисунке?",
    "options": [
      "No",
      "Sí, hasta 40 cm por cada lado",
      "Sí, si lleva un panel V-20"
    ],
    "optionsRu": [
      "Нет",
      "Да, до 40 см с каждой стороны",
      "Да, с табличкой V-20"
    ],
    "explanation": "Для такой легковой машины допускается выступ груза только сзади в установленных пределах. Щит V-20 не разрешает боковой выступ.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a15",
    "article": "RGC, art. 15.1–4",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.38.0",
    "status": "published",
    "illustration": {
      "src": "figures/roof-board-side.svg",
      "alt": "Легковая машина сверху. Край доски выступает за боковой габарит справа.",
      "solution": false
    },
    "artworkRevision": "0.38.0",
    "visualReview": {
      "src": "figures/roof-board-side.svg",
      "alt": "Легковая машина сверху. Край доски выступает за боковой габарит справа."
    }
  },
  {
    "id": "practice017-load-width-front-night",
    "chapter": 13,
    "subtopic": "Свет при переднем выступе груза",
    "es": "Una furgoneta de mercancías lleva una viga indivisible que sobresale legalmente por delante. De noche, ¿de qué color debe ser la luz que marca el extremo delantero?",
    "ru": "На грузовом фургоне везут неделимую балку с разрешённым выступом вперёд. Каким цветом должен светить огонь, обозначающий её передний конец ночью?",
    "options": [
      "Blanca",
      "Roja",
      "Amarilla"
    ],
    "optionsRu": [
      "Белого",
      "Красного",
      "Жёлтого"
    ],
    "explanation": "Передний выступ ночью обозначают белым огнём. Это правило маркировки само по себе не разрешает выступ груза вперёд у обычной легковой машины.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a15",
    "article": "RGC, art. 15.6 y 15.2.a",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.38.0",
    "status": "published",
    "visualReview": {
      "reason": "Передний конец груза задан в условии. Цвет фонаря — предмет вопроса."
    }
  },
  {
    "id": "practice017-unload-noise",
    "chapter": 13,
    "subtopic": "Шум при разгрузке",
    "es": "Es imprescindible descargar en la vía y está permitido hacerlo allí. ¿Qué precaución exige el reglamento respecto al ruido?",
    "ru": "Разгрузка на дороге неизбежна и в этом месте разрешена. Какое требование к шуму нужно соблюдать?",
    "options": [
      "Evitar el ruido solo en horario nocturno",
      "Limitarlo solo si hay viviendas junto a la vía",
      "Procurar evitar ruidos y molestias innecesarias"
    ],
    "optionsRu": [
      "Избегать шума только в ночное время",
      "Ограничивать шум только рядом с жилыми домами",
      "Стараться избегать лишнего шума и неудобств"
    ],
    "explanation": "Даже при разрешённой разгрузке нужно стараться избегать лишнего шума и неудобств для окружающих.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a16",
    "article": "RGC, art. 16.c",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.38.0",
    "status": "published",
    "visualReview": {
      "reason": "Условия заданы словами. Ответ не зависит от распознавания сигналов, расположения участников или траекторий."
    }
  },
  {
    "id": "practice017-control-animals",
    "chapter": 9,
    "subtopic": "Проезд рядом со всадником",
    "es": "Al acercarse a un jinete, el caballo se inquieta. Sin peligro inmediato que justifique un aviso acústico, ¿cómo debe actuar el conductor?",
    "ru": "Вы приближаетесь к всаднику. Лошадь беспокоится, но непосредственной угрозы, требующей звукового сигнала, нет. Как действовать?",
    "options": [
      "Mantener el control del coche y extremar la precaución",
      "Dar varios toques de claxon para que el jinete se aparte",
      "Acelerar para pasar antes"
    ],
    "optionsRu": [
      "Сохранять контроль над машиной и проявить особую осторожность",
      "Несколько раз посигналить, чтобы всадник уступил дорогу",
      "Ускориться, чтобы быстрее проехать"
    ],
    "explanation": "Водитель обязан сохранять контроль над машиной и принимать меры для безопасности других участников. Не стоит пугать лошадь необоснованными звуковыми сигналами.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a17",
    "article": "RGC, art. 17.1 y 110.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.38.0",
    "status": "published",
    "visualReview": {
      "reason": "Условия заданы словами. Ответ не зависит от распознавания сигналов, расположения участников или траекторий."
    }
  },
  {
    "id": "practice017-driver-shoes",
    "chapter": 9,
    "subtopic": "Обувь и управление педалями",
    "es": "Al elegir calzado para conducir un turismo, ¿qué importa para cumplir la obligación de conservar la libertad de movimientos?",
    "ru": "Что важно при выборе обуви для вождения легкового автомобиля с учётом требования о свободе движений?",
    "options": [
      "Que sea de un material homologado para conducir turismos",
      "Que permita accionar los pedales con seguridad",
      "Que la suela tenga el grosor fijado por el reglamento"
    ],
    "optionsRu": [
      "Чтобы материал был одобрен специально для вождения легкового автомобиля",
      "Чтобы обувь позволяла безопасно пользоваться педалями",
      "Чтобы толщина подошвы соответствовала величине, установленной регламентом"
    ],
    "explanation": "Водителю нужна свобода движений, чтобы безопасно работать педалями. Для легкового автомобиля этот пункт не задаёт материал обуви или толщину подошвы.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a18",
    "article": "RGC, art. 18.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.38.0",
    "status": "published",
    "visualReview": {
      "reason": "Условия заданы словами. Ответ не зависит от распознавания сигналов, расположения участников или траекторий."
    }
  },
  {
    "id": "practice017-windscreen-damage",
    "chapter": 11,
    "subtopic": "Обзор через лобовое стекло",
    "es": "Una grieta en el parabrisas dificulta ver parte de la vía. ¿Qué exige el reglamento sobre la visibilidad?",
    "ru": "Трещина на лобовом стекле мешает видеть часть дороги. Какое требование к обзору устанавливают правила?",
    "options": [
      "Basta con ver el centro del carril",
      "Basta con ver el tramo que queda justo delante del coche",
      "Hay que ver con claridad toda la vía"
    ],
    "optionsRu": [
      "Достаточно видеть середину своей полосы",
      "Достаточно видеть участок непосредственно перед машиной",
      "Необходимо чётко видеть всю дорогу"
    ],
    "explanation": "Остекление должно обеспечивать водителю чёткий обзор всей дороги. Здесь трещина этому мешает.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a19",
    "article": "RGC, art. 19.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.38.0",
    "status": "published",
    "visualReview": {
      "reason": "Условия заданы словами. Ответ не зависит от распознавания сигналов, расположения участников или траекторий."
    }
  },
  {
    "id": "practice017-gap-braking-capability",
    "chapter": 14,
    "subtopic": "Тормозные возможности и дистанция",
    "es": "Dos turismos circulan a la misma velocidad. El suyo necesita más distancia para frenar. ¿Cómo influye esto en la separación que debe dejar con el de delante?",
    "ru": "Две легковые машины едут с одинаковой скоростью. У вашей тормозной путь длиннее. Как это влияет на выбор дистанции до машины впереди?",
    "options": [
      "La separación depende solo de la velocidad",
      "Puede reducirla si el otro coche frena mejor",
      "Debe prever un margen mayor para frenar"
    ],
    "optionsRu": [
      "Дистанция зависит только от скорости",
      "Её можно сократить, если машина впереди тормозит лучше",
      "Нужно предусмотреть больший запас для торможения"
    ],
    "explanation": "При выборе дистанции учитывайте тормозные возможности своей машины, скорость и сцепление. Места должно хватить даже при резком торможении впереди.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a54",
    "article": "RGC, art. 54.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.38.0",
    "status": "published",
    "visualReview": {
      "reason": "Условия заданы словами. Ответ не зависит от распознавания сигналов, расположения участников или траекторий."
    }
  },
  {
    "id": "practice017-event-road",
    "chapter": 1,
    "subtopic": "Организованный велопробег",
    "es": "En una marcha ciclista organizada y autorizada, sin instrucciones especiales de seguridad, ¿pueden los participantes ocupar cualquier carril por estar inscritos?",
    "ru": "Велопробег организован и разрешён. Особых указаний по безопасности нет. Даёт ли регистрация участникам право занимать любую полосу?",
    "options": [
      "Sí, si el grupo permanece unido",
      "No, deben mantenerse en su carril",
      "Sí, si no se acerca nadie de frente"
    ],
    "optionsRu": [
      "Да, если группа движется вместе",
      "Нет, они должны оставаться в своей полосе",
      "Да, если нет встречных машин"
    ],
    "explanation": "Участники могут группироваться в пределах своей полосы. В целях безопасности руководитель мероприятия или компетентный орган может дать иное указание.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a20-2",
    "article": "RGC, art. 20 del anexo II, sección 2.ª y 55.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.38.0",
    "status": "published",
    "visualReview": {
      "reason": "Условия заданы словами. Ответ не зависит от распознавания сигналов, расположения участников или траекторий."
    }
  },
  {
    "id": "practice017-yield-visible",
    "chapter": 7,
    "subtopic": "Намерение уступить дорогу",
    "es": "Al aproximarse a un cruce en el que debe ceder el paso, ¿cómo debe mostrar su intención al conductor que tiene prioridad?",
    "ru": "Приближаясь к перекрёстку, как показать водителю с преимуществом, что вы уступите дорогу?",
    "options": [
      "Reduciendo la velocidad poco a poco y con antelación",
      "Manteniendo la velocidad hasta el último momento",
      "Haciendo una señal con la mano sin reducir la velocidad"
    ],
    "optionsRu": [
      "Плавно и заблаговременно снижая скорость",
      "Сохраняя скорость до последнего момента",
      "Подав знак рукой без снижения скорости"
    ],
    "explanation": "Покажите намерение уступить заблаговременно, прежде всего плавным снижением скорости. Водитель с преимуществом не должен резко менять скорость или траекторию.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a58",
    "article": "RGC, art. 58.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.38.0",
    "status": "published",
    "visualReview": {
      "reason": "Условия заданы словами. Ответ не зависит от распознавания сигналов, расположения участников или траекторий."
    }
  },
  {
    "id": "practice017-narrow-unknown-first",
    "chapter": 7,
    "subtopic": "Неизвестная очерёдность въезда",
    "es": "En un estrechamiento llano, sin señales ni agentes, dos vehículos no pueden cruzarse. Se duda de cuál entró primero. ¿Qué criterio se aplica en primer lugar?",
    "ru": "На ровном сужении без знаков и регулировщиков две машины не могут разъехаться. Кто въехал первым, неизвестно. Какой критерий применяют в первую очередь?",
    "options": [
      "La velocidad de entrada",
      "La mayor dificultad de maniobra, según el orden reglamentario",
      "La distancia recorrida desde el inicio del viaje"
    ],
    "optionsRu": [
      "Скорость при въезде",
      "Большая сложность маневрирования по установленному порядку",
      "Расстояние, пройденное с начала поездки"
    ],
    "explanation": "Если очерёдность въезда установить нельзя, преимущество определяют по сложности маневрирования в порядке статьи 62. Для машин одного типа предусмотрены дополнительные критерии.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a60",
    "article": "RGC, art. 60.1 y 62.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.38.0",
    "status": "published",
    "illustration": {
      "src": "figures/narrow-mutual-entry.svg",
      "alt": "Две встречные машины в узком месте. Знаков приоритета нет. Порядок въезда на схеме не показан.",
      "solution": false
    },
    "artworkRevision": "0.38.0",
    "visualReview": {
      "src": "figures/narrow-mutual-entry.svg",
      "alt": "Две встречные машины в узком месте. Знаков приоритета нет. Порядок въезда на схеме не показан."
    }
  },
  {
    "id": "practice017-bridge-width",
    "chapter": 7,
    "subtopic": "Приоритет на узком мосту",
    "es": "Los dos turismos llegan a la vez a un puente donde no caben juntos. ¿Debe respetarse la señal de la entrada del turismo amarillo aunque el azul sea más pequeño?",
    "ru": "Две машины одновременно подъехали к мосту, где невозможно разъехаться. Нужно ли соблюдать знак со стороны жёлтой машины, если синяя меньше?",
    "options": [
      "No, pasa primero el vehículo más pequeño",
      "Sí, el tamaño no cambia la prioridad señalizada",
      "No, tiene preferencia el vehículo que pueda retroceder menos metros"
    ],
    "optionsRu": [
      "Нет, первой едет меньшая машина",
      "Да, размер не меняет установленный знаком приоритет",
      "Нет, преимущество у того, кому сдавать назад ближе"
    ],
    "explanation": "Очерёдность проезда по узкому мосту определяют знаки. В этой ситуации преимущество у жёлтой машины. Размер встречной машины не отменяет действие знака.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a61",
    "article": "RGC, art. 61.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.38.0",
    "status": "published",
    "illustration": {
      "src": "figures/bridge-single-r6.svg",
      "alt": "Жёлтая машина перед узким мостом. Справа от неё показан знак с двумя стрелками. С другой стороны подъезжает синяя машина.",
      "solution": false
    },
    "artworkRevision": "0.38.0",
    "visualReview": {
      "src": "figures/bridge-single-r6.svg",
      "alt": "Жёлтая машина перед узким мостом. Справа от неё показан знак с двумя стрелками. С другой стороны подъезжает синяя машина."
    }
  },
  {
    "id": "practice017-emerge-garage",
    "chapter": 4,
    "subtopic": "Выезд из гаража",
    "es": "El coche amarillo sale de un garaje para incorporarse a la calle. ¿Quién debe comprobar antes de iniciar la salida que puede hacerlo sin peligro?",
    "ru": "Жёлтая машина выезжает из гаража на улицу. Кто до начала выезда обязан убедиться, что он безопасен?",
    "options": [
      "El conductor del turismo amarillo",
      "El conductor del turismo azul",
      "El propietario del garaje"
    ],
    "optionsRu": [
      "Водитель жёлтой машины",
      "Водитель синей машины",
      "Владелец гаража"
    ],
    "explanation": "Водитель, выезжающий из гаража, проверяет безопасность для всех участников и уступает транспорту на улице. Он учитывает положение, траекторию и скорость машин.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a72",
    "article": "RGC, art. 72.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.38.0",
    "status": "published",
    "illustration": {
      "src": "figures/garage-street-entry.svg",
      "alt": "Жёлтая машина у выезда из гаража. Снизу по улице приближается синий автомобиль.",
      "solution": false
    },
    "artworkRevision": "0.38.0",
    "visualReview": {
      "src": "figures/garage-street-entry.svg",
      "alt": "Жёлтая машина у выезда из гаража. Снизу по улице приближается синий автомобиль."
    }
  },
  {
    "id": "practice017-turn-adjust-speed",
    "chapter": 4,
    "subtopic": "Скорость на повороте",
    "es": "Se acerca a un giro cerrado por una calzada mojada. ¿Cómo debe elegir la velocidad para realizarlo?",
    "ru": "Вы приближаетесь к крутому повороту на мокрой дороге. Как выбрать скорость для поворота?",
    "options": [
      "Mantener la máxima señalizada si no hay tráfico",
      "Adaptarla al firme y al tramo de vía que se ve",
      "Mantener la velocidad de entrada hasta terminar el giro"
    ],
    "optionsRu": [
      "Ехать с разрешённым максимумом, если других машин нет",
      "Учитывать состояние покрытия и видимый участок дороги",
      "Сохранять скорость въезда до конца поворота"
    ],
    "explanation": "Скорость выбирают с учётом состояния дороги и обзора. Нужно суметь остановиться в пределах видимого участка перед возможным препятствием.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a45",
    "article": "RGC, art. 45",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.38.0",
    "status": "published",
    "visualReview": {
      "reason": "Условия заданы словами. Ответ не зависит от распознавания сигналов, расположения участников или траекторий."
    }
  },
  {
    "id": "practice017-passing-right-space",
    "chapter": 5,
    "subtopic": "Обгон справа у тротуара",
    "es": "En una calle de doble sentido, el turismo azul indica que va a girar a la izquierda. A su derecha solo cabe otro coche si sube a la acera. ¿Puede adelantarlo así?",
    "ru": "На двусторонней улице синяя машина обозначила поворот налево. Обогнать её справа можно только с заездом на тротуар. Разрешён ли такой обгон?",
    "options": [
      "Sí, si no hay peatones",
      "Sí, si se circula despacio",
      "No, el turismo no puede circular por la acera"
    ],
    "optionsRu": [
      "Да, если нет пешеходов",
      "Да, при медленном движении",
      "Нет, легковой машине нельзя ехать по тротуару"
    ],
    "explanation": "Для обгона справа должно хватать места на проезжей части. Легковой машине нельзя ехать по тротуару, даже если на нём нет пешеходов.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a1-5",
    "article": "RGC, art. 152.1 y 82.2",
    "effective": "2026-10-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.38.0",
    "status": "published",
    "illustration": {
      "src": "figures/turn-left-sidewalk.svg",
      "alt": "У синей машины включён левый указатель. Между ней и бордюром нет места для второй машины. Справа тротуар.",
      "solution": false
    },
    "artworkRevision": "0.38.0",
    "visualReview": {
      "src": "figures/turn-left-sidewalk.svg",
      "alt": "У синей машины включён левый указатель. Между ней и бордюром нет места для второй машины. Справа тротуар."
    }
  },
  {
    "id": "practice017-passing-oncoming-distance",
    "chapter": 5,
    "subtopic": "Встречное движение при обгоне",
    "es": "Para adelantar al turismo azul tendría que usar el carril contrario. El coche blanco se acerca de frente. ¿Qué debe comprobar antes de salir de su carril?",
    "ru": "Чтобы обогнать синюю машину, придётся выехать на встречную полосу. Навстречу едет белая машина. Что нужно проверить до выезда?",
    "options": [
      "Solo que la línea que separa los sentidos sea discontinua",
      "Que haya espacio para adelantar sin entorpecer al coche blanco",
      "Solo que el coche blanco no esté a la altura del azul"
    ],
    "optionsRu": [
      "Только то, что осевая линия прерывистая",
      "Хватит ли места для обгона без помех белой машине",
      "Только то, что белая машина ещё не поравнялась с синей"
    ],
    "explanation": "Оцените свободное пространство с учётом своей скорости и скорости встречного транспорта. Если придётся вынудить встречного водителя тормозить или уклоняться, обгон начинать нельзя.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a84",
    "article": "RGC, art. 84.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.38.0",
    "status": "published",
    "illustration": {
      "src": "figures/passing-opposing-approach.svg",
      "alt": "За синим автомобилем следует жёлтый. Навстречу по левой полосе приближается белый автомобиль.",
      "solution": false
    },
    "artworkRevision": "0.38.0",
    "visualReview": {
      "src": "figures/passing-opposing-approach.svg",
      "alt": "За синим автомобилем следует жёлтый. Навстречу по левой полосе приближается белый автомобиль."
    }
  },
  {
    "id": "practice017-passing-lateral-wind",
    "chapter": 5,
    "subtopic": "Боковой ветер при обгоне",
    "es": "Fuera de poblado, un turismo adelanta a otro turismo con viento lateral fuerte. ¿Qué separación lateral debe mantener?",
    "ru": "За городом одна легковая машина обгоняет другую при сильном боковом ветре. Какой боковой интервал нужно выдержать?",
    "options": [
      "Una separación suficiente para adelantar con seguridad pese al viento",
      "Exactamente 1,5 m, aunque el viento exija más margen",
      "La separación mínima que permita no tocar el otro coche"
    ],
    "optionsRu": [
      "Достаточный для безопасного обгона с учётом ветра",
      "Ровно 1,5 м, даже если ветер требует большего запаса",
      "Минимальный, лишь бы не задеть другую машину"
    ],
    "explanation": "При обгоне одной легковой машины другой интервал должен обеспечивать безопасность с учётом ветра. Специальный минимум для обгона велосипедиста к этой паре не применяется.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a85",
    "article": "RGC, art. 85.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.38.0",
    "status": "published",
    "visualReview": {
      "reason": "Условия заданы словами. Ответ не зависит от распознавания сигналов, расположения участников или траекторий."
    }
  },
  {
    "id": "practice017-passed-narrow-bend",
    "chapter": 5,
    "subtopic": "Обочина при обгоне",
    "es": "En esta carretera de doble sentido, el coche de detrás quiere adelantarle antes de una curva a la derecha. Si no hay emergencia, ¿debe circular por el arcén para facilitarle el paso?",
    "ru": "На двусторонней дороге перед правым изгибом вас хотят обогнать. Экстренной ситуации нет. Должны ли вы на легковой машине ехать по обочине, чтобы облегчить обгон?",
    "options": [
      "Sí, si el arcén está asfaltado",
      "Sí, si el coche de detrás ha señalizado el adelantamiento",
      "No, debe mantenerse en la calzada"
    ],
    "optionsRu": [
      "Да, если обочина асфальтирована",
      "Да, если водитель сзади обозначил обгон",
      "Нет, нужно оставаться на проезжей части"
    ],
    "explanation": "При обычном обгоне слева держитесь у правого края проезжей части. Само намерение другого водителя обогнать не разрешает легковой машине ехать по обочине.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a30",
    "article": "RGC, art. 30.1 y 86.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.38.0",
    "status": "published",
    "illustration": {
      "src": "figures/bend-shoulder-overtaken.svg",
      "alt": "Две попутные машины перед плавным изгибом дороги вправо. За краевой линией справа проходит обочина.",
      "solution": false
    },
    "artworkRevision": "0.38.0",
    "visualReview": {
      "src": "figures/bend-shoulder-overtaken.svg",
      "alt": "Две попутные машины перед плавным изгибом дороги вправо. За краевой линией справа проходит обочина."
    }
  },
  {
    "id": "practice017-rail-crossing-motorcycle",
    "chapter": 5,
    "subtopic": "Обгон на переезде",
    "es": "En este paso a nivel la barrera está levantada y hay buena visibilidad. ¿Puede adelantar a la motocicleta en el propio paso?",
    "ru": "Шлагбаум поднят, обзор хороший. Можно ли обогнать мотоцикл непосредственно на железнодорожном переезде?",
    "options": [
      "Sí, si la moto no impide ver la vía férrea",
      "No, el adelantamiento está prohibido en el paso",
      "Sí, si no se invade el sentido contrario"
    ],
    "optionsRu": [
      "Да, если мотоцикл не закрывает обзор путей",
      "Нет, на переезде обгон запрещён",
      "Да, если не выезжать на встречную полосу"
    ],
    "explanation": "На переездах и вблизи них обгон запрещён. В действующей редакции исключения для обгона двухколёсного транспорта здесь нет.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a87",
    "article": "RGC, art. 87.1.b",
    "effective": "2026-10-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.38.0",
    "status": "published",
    "illustration": {
      "src": "figures/rail-motorcycle-car.svg",
      "alt": "На открытом переезде впереди жёлтой машины движется двухколёсный мотоцикл.",
      "solution": false
    },
    "artworkRevision": "0.38.0",
    "visualReview": {
      "src": "figures/rail-motorcycle-car.svg",
      "alt": "На открытом переезде впереди жёлтой машины движется двухколёсный мотоцикл."
    }
  },
  {
    "id": "practice017-parking-safe",
    "chapter": 6,
    "subtopic": "Самопроизвольное движение",
    "es": "En una calle con ligera pendiente va a estacionar y alejarse del turismo. ¿Qué debe garantizar antes de irse?",
    "ru": "Вы паркуетесь на улице с небольшим уклоном и собираетесь уйти. В чём нужно убедиться перед уходом?",
    "options": [
      "Que el turismo no pueda ponerse en movimiento por sí solo",
      "Solo que haya espacio libre delante del turismo",
      "Que las luces de emergencia queden encendidas hasta su regreso"
    ],
    "optionsRu": [
      "Что машина не сможет самопроизвольно покатиться",
      "Только в том, что перед машиной есть свободное место",
      "Что аварийная сигнализация будет работать до вашего возвращения"
    ],
    "explanation": "При стоянке нужно принять меры, чтобы машина не покатилась в отсутствие водителя. Это требование действует и на небольшом уклоне.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a91",
    "article": "RGC, art. 91.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.38.0",
    "status": "published",
    "visualReview": {
      "reason": "Условия заданы словами. Ответ не зависит от распознавания сигналов, расположения участников или траекторий."
    }
  },
  {
    "id": "practice017-tunnel-reverse",
    "chapter": 15,
    "subtopic": "Задний ход в тоннеле",
    "es": "Dentro de un túnel se ha pasado unos metros de una salida de emergencia. Sin orden de un agente, ¿puede retroceder con su turismo para volver a su altura?",
    "ru": "В тоннеле вы на несколько метров проехали аварийный выход. Можно ли без указания регулировщика подать машину назад, чтобы остановиться напротив выхода?",
    "options": [
      "Sí, con las luces de emergencia",
      "No, está prohibido dar marcha atrás en el túnel",
      "Sí, si la distancia es menor de 15 metros"
    ],
    "optionsRu": [
      "Да, с аварийной сигнализацией",
      "Нет, в тоннеле задний ход запрещён",
      "Да, если расстояние меньше 15 метров"
    ],
    "explanation": "В тоннеле движение задним ходом запрещено. Небольшое расстояние не даёт разрешения на такой манёвр.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a95",
    "article": "RGC, art. 95.6",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.38.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется запрет манёвра в тоннеле независимо от расстояния до выхода."
    }
  },
  {
    "id": "practice017-rail-no-exit",
    "chapter": 15,
    "subtopic": "Затор за переездом",
    "es": "La barrera está completamente levantada y ningún semáforo prohíbe pasar. La cola de vehículos no deja espacio al otro lado. ¿Puede entrar en el paso a nivel?",
    "ru": "Шлагбаум полностью поднят, запрещающего сигнала нет. За переездом из-за затора нет места для вашей машины. Можно ли въехать на переезд?",
    "options": [
      "Sí, mientras la barrera esté levantada",
      "Sí, si el tren no es visible",
      "No, debe esperar antes del paso"
    ],
    "optionsRu": [
      "Да, пока шлагбаум поднят",
      "Да, если поезд не виден",
      "Нет, нужно подождать перед переездом"
    ],
    "explanation": "До въезда нужно убедиться, что удастся без задержки освободить переезд. Если есть риск застрять на путях, подождите перед ними.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a95",
    "article": "RGC, art. 95.3",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.38.0",
    "status": "published",
    "illustration": {
      "src": "figures/rail-exit-queue.svg",
      "alt": "За открытым переездом стоит очередь машин. Последняя остановилась сразу за рельсами.",
      "solution": false
    },
    "artworkRevision": "0.38.0",
    "visualReview": {
      "src": "figures/rail-exit-queue.svg",
      "alt": "За открытым переездом стоит очередь машин. Последняя остановилась сразу за рельсами."
    }
  },
  {
    "id": "practice017-tunnel-breakdown-phone",
    "chapter": 15,
    "subtopic": "Связь SOS в тоннеле",
    "es": "Una avería le obliga a detenerse en un túnel. Hay postes SOS accesibles. ¿Cómo debe solicitar auxilio?",
    "ru": "Из-за поломки вы вынуждены остановиться в тоннеле. Есть доступные пункты связи SOS. Как вызвать помощь?",
    "options": [
      "Usar sin demora el poste SOS más cercano",
      "Esperar a que llegue una patrulla al lugar",
      "Avisar únicamente con ráfagas de luz"
    ],
    "optionsRu": [
      "Сразу воспользоваться ближайшим пунктом SOS",
      "Дождаться прибытия патруля",
      "Ограничиться миганием фарами"
    ],
    "explanation": "Без промедления свяжитесь с оператором через ближайший пункт SOS, если он имеется, и следуйте полученным указаниям.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a97",
    "article": "RGC, art. 97.3.d",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.38.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется действие с оборудованием при заданных условиях. Изображение включённого прибора могло бы подсказать ответ."
    }
  },
  {
    "id": "practice017-night-position-only",
    "chapter": 12,
    "subtopic": "Ближний свет при малой скорости",
    "es": "De noche, en una carretera interurbana insuficientemente iluminada, circula a 35 km/h sin usar la luz de carretera. ¿Bastan las luces de posición?",
    "ru": "Ночью на плохо освещённой загородной дороге вы едете со скоростью 35 км/ч без дальнего света. Достаточно ли одних габаритов?",
    "options": [
      "No, debe llevar también la luz de cruce",
      "Sí, si no se cruza con otros vehículos",
      "Sí, a menos de 40 km/h"
    ],
    "optionsRu": [
      "Нет, нужно включить и ближний свет",
      "Да, если нет встречных машин",
      "Да, на скорости менее 40 км/ч"
    ],
    "explanation": "На такой дороге при скорости не выше 40 км/ч, если дальний свет не используется, вместе с габаритными огнями обязателен ближний свет.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a101",
    "article": "RGC, art. 101.2.b y 99.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.38.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется действие с оборудованием при заданных условиях. Изображение включённого прибора могло бы подсказать ответ."
    }
  },
  {
    "id": "practice017-glare-pedestrians",
    "chapter": 12,
    "subtopic": "Ослепление пешехода",
    "es": "Conduce con luz de carretera y puede deslumbrar a un peatón que camina por el borde de la vía. ¿Debe cambiar a la luz de cruce?",
    "ru": "Вы едете с дальним светом и можете ослепить пешехода, идущего по краю дороги. Нужно ли переключиться на ближний?",
    "options": [
      "No, solo si se acerca otro vehículo",
      "Solo si el peatón entra en el carril",
      "Sí, en cuanto exista riesgo de deslumbrarlo"
    ],
    "optionsRu": [
      "Нет, только при приближении другой машины",
      "Только если пешеход выйдет на полосу",
      "Да, как только возникнет риск ослепления"
    ],
    "explanation": "Переключайтесь на ближний свет, как только возникает риск ослепить другого участника движения. Это относится и к пешеходам.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a102",
    "article": "RGC, art. 102.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.38.0",
    "status": "published",
    "illustration": {
      "src": "figures/distant-pedestrian-night.svg",
      "alt": "Ночью навстречу автомобилю по краю дороги идёт пешеход.",
      "solution": false
    },
    "artworkRevision": "0.38.0",
    "visualReview": {
      "src": "figures/distant-pedestrian-night.svg",
      "alt": "Ночью навстречу автомобилю по краю дороги идёт пешеход."
    }
  },
  {
    "id": "practice017-fog-position",
    "chapter": 12,
    "subtopic": "Габаритные огни в тумане",
    "es": "De día, la niebla reduce sensiblemente la visibilidad y lleva encendidas las luces antiniebla delanteras. ¿Deben estar encendidas también las de posición?",
    "ru": "Днём туман заметно ухудшает видимость. Передние противотуманные фары уже включены. Нужны ли также габаритные огни?",
    "options": [
      "Sí, aunque sea de día",
      "No, las antiniebla sustituyen a las de posición",
      "Solo si la anchura del coche supera los 2,10 m"
    ],
    "optionsRu": [
      "Да, даже днём",
      "Нет, противотуманные фары заменяют габариты",
      "Только если машина шире 2,10 м"
    ],
    "explanation": "При существенном ухудшении видимости габаритные огни обязательны и днём. Передние противотуманные фары их не заменяют.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a99",
    "article": "RGC, art. 99.1 y 106.1–2",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.38.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется действие с оборудованием при заданных условиях. Изображение включённого прибора могло бы подсказать ответ."
    }
  },
  {
    "id": "practice017-door-unattended",
    "chapter": 13,
    "subtopic": "Открытая дверь при разгрузке",
    "es": "Tras estacionar, el conductor quiere dejar abierta la puerta del lado de la circulación mientras descarga. Si invade la trayectoria de otros vehículos, ¿puede dejarla así?",
    "ru": "После парковки водитель хочет оставить дверь со стороны проезжей части открытой на время разгрузки. Можно ли так поступить, если дверь мешает проезду других машин?",
    "options": [
      "No, debe evitar el peligro y el entorpecimiento",
      "Sí, si se han encendido los intermitentes",
      "Sí, durante menos de dos minutos"
    ],
    "optionsRu": [
      "Нет, нельзя создавать опасность или помехи",
      "Да, если включены поворотники",
      "Да, менее двух минут"
    ],
    "explanation": "Водитель не должен создавать опасность или помеху открытой дверью. Предупреждающие сигналы не устраняют препятствие.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a114",
    "article": "RGC, art. 114.1 y 91.1",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.38.0",
    "status": "published",
    "illustration": {
      "src": "figures/parked-open-door.svg",
      "alt": "Левая дверь припаркованной машины открыта в сторону проезжей части. Сзади приближается другой автомобиль.",
      "solution": false
    },
    "artworkRevision": "0.38.0",
    "visualReview": {
      "src": "figures/parked-open-door.svg",
      "alt": "Левая дверь припаркованной машины открыта в сторону проезжей части. Сзади приближается другой автомобиль."
    }
  },
  {
    "id": "practice017-helmet-passenger-moto",
    "chapter": 10,
    "subtopic": "Шлем пассажира мотоцикла",
    "es": "Un adulto viaja de pasajero en una motocicleta convencional sin estructura de autoprotección. Sin exención aplicable, ¿qué se exige respecto al casco en un trayecto urbano?",
    "ru": "Взрослый пассажир едет по городу на обычном мотоцикле без защитной конструкции. Исключения не применяются. Какое требование действует в отношении шлема?",
    "options": [
      "Es obligatorio solo para el conductor",
      "Debe llevar un casco homologado y bien abrochado",
      "Para el pasajero es obligatorio solo fuera de poblado"
    ],
    "optionsRu": [
      "Шлем обязателен только для водителя",
      "Нужно надеть и правильно застегнуть одобренный шлем",
      "Для пассажира он обязателен только за городом"
    ],
    "explanation": "На любых дорогах пассажиру такого мотоцикла нужен правильно застёгнутый шлем, одобренный по Правилам ООН № 22.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a118",
    "article": "RGC, art. 118.1.a",
    "effective": "2026-10-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.38.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется требование к ношению шлема, без распознавания экипировки."
    }
  },
  {
    "id": "practice017-pedestrian-no-crosswalk",
    "chapter": 10,
    "subtopic": "Вне пешеходного перехода",
    "es": "En un tramo recto sin pasos de peatones en la zona, ¿qué debe comprobar un peatón antes de cruzar la calzada?",
    "ru": "На прямом участке поблизости нет пешеходных переходов. В чём должен убедиться пешеход перед выходом на проезжую часть?",
    "options": [
      "Solo que los conductores puedan verlo",
      "Que los vehículos tengan espacio para frenar bruscamente",
      "Que pueda cruzar sin riesgo ni entorpecimiento indebido"
    ],
    "optionsRu": [
      "Только в том, что водители могут его видеть",
      "Что машинам хватит места для резкого торможения",
      "Что можно перейти без риска и неоправданных помех"
    ],
    "explanation": "Перед переходом вне пешеходного перехода нужно убедиться, что это безопасно и не создаст неоправданных помех движению.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a124",
    "article": "RGC, art. 124.2",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.38.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется общая обязанность до выхода на дорогу, без расчёта дистанции."
    }
  },
  {
    "id": "practice017-crash-help-request",
    "chapter": 15,
    "subtopic": "Обязанности свидетеля ДТП",
    "es": "Presencia un accidente con heridos sin estar implicado. Otros transeúntes intentan ayudar y aún no han llegado los agentes. ¿Qué debe valorar antes de seguir su camino?",
    "ru": "Вы стали свидетелем ДТП с пострадавшими, но сами в нём не участвовали. Прохожие пытаются помочь, полиции ещё нет. Что нужно оценить, прежде чем ехать дальше?",
    "options": [
      "Si resulta evidente que su colaboración ya no es necesaria",
      "Solo si hay más testigos que personas heridas",
      "Solo si algún herido le ha pedido ayuda expresamente"
    ],
    "optionsRu": [
      "Очевидно ли, что ваша помощь больше не нужна",
      "Только то, больше ли свидетелей, чем пострадавших",
      "Только то, попросил ли вас кто-то из пострадавших о помощи"
    ],
    "explanation": "До прибытия властей свидетель обязан по возможности содействовать, кроме случаев, когда его помощь явно не нужна. Одного присутствия других людей для такого вывода недостаточно.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a129",
    "article": "RGC, art. 129.1 y 3",
    "effective": "2004-01-23",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.38.0",
    "status": "published",
    "visualReview": {
      "reason": "Условия заданы словами. Ответ не зависит от распознавания сигналов, расположения участников или траекторий."
    }
  },
  {
    "id": "vertical-018-p-20b",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Qué peligro advierte esta señal en el tramo que se aproxima?",
    "ru": "О какой опасности на следующем участке предупреждает этот знак?",
    "options": [
      "Un paso exclusivo para bicicletas.",
      "Un paso para peatones señalizado.",
      "Tránsito intenso de peatones."
    ],
    "optionsRu": [
      "Переезд только для велосипедистов.",
      "Обозначенный пешеходный переход.",
      "Интенсивное движение пешеходов."
    ],
    "explanation": "Предупреждение относится к участку с большим количеством пешеходов, а не только к конкретному переходу.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-20b",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-20b.svg",
      "alt": "Треугольный знак с красной каймой. Силуэт идущего человека.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-p-20b.svg",
      "alt": "Треугольный знак с красной каймой. Силуэт идущего человека."
    }
  },
  {
    "id": "vertical-018-p-20c",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Qué tipo de paso anuncia la señal de la figura?",
    "ru": "Какой переход обозначен этим предупреждающим знаком?",
    "options": [
      "Un paso para peatones junto a otro para ciclistas o compartido con ellos.",
      "Un paso exclusivo para peatones.",
      "Un paso exclusivo para ciclistas."
    ],
    "optionsRu": [
      "Пешеходный переход рядом с велосипедным переездом либо общий переход.",
      "Только пешеходный переход.",
      "Только велосипедный переезд."
    ],
    "explanation": "Знак предупреждает о совмещённом или смежном пешеходном и велосипедном переходе.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-20c",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-20c.svg",
      "alt": "Треугольный знак с красной каймой. Две фигуры над полосами.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-p-20c.svg",
      "alt": "Треугольный знак с красной каймой. Две фигуры над полосами."
    }
  },
  {
    "id": "vertical-018-p-21b",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿A quién debe prestar especial atención al ver esta señal?",
    "ru": "На кого следует обратить особое внимание при виде этого знака?",
    "options": [
      "A conductores de maquinaria agrícola.",
      "A grupos de escolares exclusivamente.",
      "A personas con dificultades motrices o sensoriales."
    ],
    "optionsRu": [
      "Водителям сельхозтехники.",
      "Исключительно группам школьников.",
      "Людям с двигательными или сенсорными нарушениями."
    ],
    "explanation": "Знак предупреждает о месте, часто посещаемом людьми с двигательными или сенсорными ограничениями.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-21b",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-21b.svg",
      "alt": "Треугольный знак с красной каймой. Два пешехода с опорами.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-p-21b.svg",
      "alt": "Треугольный знак с красной каймой. Два пешехода с опорами."
    }
  },
  {
    "id": "vertical-018-p-24a",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Qué precisa esta señal sobre los animales que pueden cruzar la vía?",
    "ru": "Что знак уточняет о животных, которые могут пересекать дорогу?",
    "options": [
      "Que se trata de ganado acompañado.",
      "Que solo pueden cruzar jabalíes.",
      "Que entre los animales salvajes que cruzan con frecuencia hay muchos jabalíes."
    ],
    "optionsRu": [
      "Это скот в сопровождении погонщика.",
      "На дорогу могут выйти только кабаны.",
      "Среди часто выходящих на дорогу диких животных много кабанов."
    ],
    "explanation": "Силуэт кабана обозначает риск появления диких животных, среди которых значительную долю составляют кабаны.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-24a",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-24a.svg",
      "alt": "Треугольный знак с красной каймой. Силуэт животного в профиль.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-p-24a.svg",
      "alt": "Треугольный знак с красной каймой. Силуэт животного в профиль."
    }
  },
  {
    "id": "vertical-018-p-26",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Qué peligro señala este triángulo?",
    "ru": "О какой опасности предупреждает этот треугольный знак?",
    "options": [
      "Proyección de gravilla al paso de los vehículos.",
      "Posibles obstáculos por desprendimientos.",
      "Un desnivel lateral permanente."
    ],
    "optionsRu": [
      "Выброс гравия из-под шин.",
      "Возможные препятствия из-за обвалов.",
      "Постоянный боковой перепад высоты."
    ],
    "explanation": "Камни могут падать со склона и оставаться на проезжей части.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-26",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-26.svg",
      "alt": "Треугольный знак с красной каймой. Тёмный склон справа и отдельные камни.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-p-26.svg",
      "alt": "Треугольный знак с красной каймой. Тёмный склон справа и отдельные камни."
    }
  },
  {
    "id": "vertical-018-p-27",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Qué peligro hay al final del tramo señalizado?",
    "ru": "О какой опасности впереди предупреждает знак?",
    "options": [
      "La vía desemboca en un muelle o en el agua.",
      "La vía atraviesa un puente móvil.",
      "La proximidad de un túnel inundable."
    ],
    "optionsRu": [
      "Дорога выходит к причалу или воде.",
      "Дорога проходит по разводному мосту.",
      "Приближение к затапливаемому тоннелю."
    ],
    "explanation": "Знак предупреждает о выходе дороги непосредственно к причалу или водоёму.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-27",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-27.svg",
      "alt": "Треугольный знак с красной каймой. Автомобиль, край площадки и волны.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-p-27.svg",
      "alt": "Треугольный знак с красной каймой. Автомобиль, край площадки и волны."
    }
  },
  {
    "id": "vertical-018-p-29",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "Antes de un viaducto expuesto aparece la señal ilustrada. ¿Qué circunstancia debe anticipar?",
    "ru": "Что следует учитывать, увидев этот знак перед открытым виадуком?",
    "options": [
      "Una pendiente longitudinal pronunciada.",
      "Viento fuerte transversal frecuente.",
      "Una reducción de la anchura del carril."
    ],
    "optionsRu": [
      "Крутой продольный уклон.",
      "Частый сильный боковой ветер.",
      "Уменьшение ширины полосы."
    ],
    "explanation": "Боковой ветер способен отклонить автомобиль от траектории, особенно на открытых участках.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-29",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-29.svg",
      "alt": "Треугольный знак с красной каймой. Полосатый конус на стойке.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-p-29.svg",
      "alt": "Треугольный знак с красной каймой. Полосатый конус на стойке."
    }
  },
  {
    "id": "vertical-018-p-30",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Qué peligro indica el símbolo de este triángulo?",
    "ru": "На какую опасность указывает символ на этом треугольном знаке?",
    "options": [
      "Un escalón o desnivel lateral.",
      "Un resalto transversal.",
      "Una sucesión de curvas."
    ],
    "optionsRu": [
      "Боковой уступ или перепад высоты.",
      "Поперечную искусственную неровность.",
      "Череду поворотов."
    ],
    "explanation": "Справа по ходу движения вдоль дороги есть перепад высоты. Сторону указывает наклон машины на знаке.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-30",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-30.svg",
      "alt": "Треугольный знак с красной каймой. Наклонённая машина и ступенька справа.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-p-30.svg",
      "alt": "Треугольный знак с красной каймой. Наклонённая машина и ступенька справа."
    }
  },
  {
    "id": "vertical-018-p-31",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Qué situación se produce con frecuencia en el tramo anunciado?",
    "ru": "Какая ситуация часто возникает на участке, о котором предупреждает знак?",
    "options": [
      "Una obligación de detenerse ante un control.",
      "Retenciones por congestión del tráfico.",
      "Un estacionamiento reservado."
    ],
    "optionsRu": [
      "Обязательную остановку на контрольном пункте.",
      "Заторы из-за интенсивного движения.",
      "Зарезервированную стоянку."
    ],
    "explanation": "Знак предупреждает о частых заторах, при которых поток замедляется или останавливается.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-31",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-31.svg",
      "alt": "Треугольный знак с красной каймой. Несколько машин одна за другой.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-p-31.svg",
      "alt": "Треугольный знак с красной каймой. Несколько машин одна за другой."
    }
  },
  {
    "id": "vertical-018-p-32",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Qué obstáculo puede encontrar tras esta señal?",
    "ru": "Какое препятствие возможно на проезжей части за этим знаком?",
    "options": [
      "Vehículos que obstruyen la calzada.",
      "Un desprendimiento de rocas.",
      "Una barrera de paso a nivel."
    ],
    "optionsRu": [
      "Транспортные средства, перекрывающие проезжую часть.",
      "Обвал камней.",
      "Шлагбаум железнодорожного переезда."
    ],
    "explanation": "Препятствием могут стать автомобили после поломки, аварии или по другой причине.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-32",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-32.svg",
      "alt": "Треугольный знак с красной каймой. Машина под углом, вид сверху.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-p-32.svg",
      "alt": "Треугольный знак с красной каймой. Машина под углом, вид сверху."
    }
  },
  {
    "id": "vertical-018-p-33",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Qué dificultad debe prever al encontrar la señal de peligro ilustrada?",
    "ru": "Какую трудность следует предвидеть при встрече с изображённым предупреждающим знаком?",
    "options": [
      "Una restricción ambiental de acceso.",
      "Una reducción considerable de la visibilidad.",
      "Rachas de viento lateral."
    ],
    "optionsRu": [
      "Экологическое ограничение въезда.",
      "Значительное ухудшение видимости.",
      "Порывы бокового ветра."
    ],
    "explanation": "Причиной ухудшения видимости могут быть туман, дым, дождь или снег.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-33",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-33.svg",
      "alt": "Треугольный знак с красной каймой. Часть машины закрыта горизонтальными штрихами.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-p-33.svg",
      "alt": "Треугольный знак с красной каймой. Часть машины закрыта горизонтальными штрихами."
    }
  },
  {
    "id": "vertical-018-p-34",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Qué indica este triángulo en una carretera de montaña?",
    "ru": "О чём предупреждает этот треугольный знак на горной дороге?",
    "options": [
      "Obligación inmediata de instalar cadenas.",
      "Cierre permanente de la carretera.",
      "Presencia frecuente de hielo o nieve en invierno."
    ],
    "optionsRu": [
      "Обязанность немедленно установить цепи.",
      "Постоянное закрытие дороги.",
      "Зимой на дороге часто бывает лёд или снег."
    ],
    "explanation": "Зимой здесь часто бывают снег или лёд. Сам по себе предупреждающий знак не требует установки цепей.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-34",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-34.svg",
      "alt": "Треугольный знак с красной каймой. Шестилучевой символ.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-p-34.svg",
      "alt": "Треугольный знак с красной каймой. Шестилучевой символ."
    }
  },
  {
    "id": "vertical-018-p-35",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Qué peligro anuncia esta señal antes de un tramo con varios carriles?",
    "ru": "О какой опасности предупреждает этот знак перед многополосным участком?",
    "options": [
      "Circulación alterna regulada por semáforos.",
      "Un paso a nivel ferroviario.",
      "Cruce de trayectorias por cambios de carril."
    ],
    "optionsRu": [
      "Попеременное движение по светофору.",
      "Железнодорожный переезд.",
      "Пересечение траекторий при перестроениях."
    ],
    "explanation": "Между слиянием и разветвлением дорог водители перестраиваются. Пересечение их траекторий повышает риск столкновения.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-35",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-35.svg",
      "alt": "Треугольный знак с красной каймой. Два автомобиля и пересекающиеся стрелки.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-p-35.svg",
      "alt": "Треугольный знак с красной каймой. Два автомобиля и пересекающиеся стрелки."
    }
  },
  {
    "id": "vertical-018-p-50",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "Si aparece el triángulo de la figura sin información adicional, ¿qué indica?",
    "ru": "Что означает изображённый треугольник без дополнительной информации?",
    "options": [
      "La proximidad de un peligro no identificado por las otras señales específicas.",
      "La prohibición de entrar en la vía.",
      "La obligación de circular a 30 km/h."
    ],
    "optionsRu": [
      "Приближение к опасности, не обозначаемой другими специальными знаками.",
      "Запрет въезда на дорогу.",
      "Обязанность ехать со скоростью 30 км/ч."
    ],
    "explanation": "Знак предупреждает об иной опасности и сам не устанавливает конкретный числовой предел скорости.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-50",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-50.svg",
      "alt": "Треугольный знак с красной каймой. Восклицательный знак.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-p-50.svg",
      "alt": "Треугольный знак с красной каймой. Восклицательный знак."
    }
  },
  {
    "id": "vertical-018-r-4",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Qué indica este rombo al conductor que se aproxima a otra calzada?",
    "ru": "Что означает этот ромб при приближении к другой проезжей части?",
    "options": [
      "Comienza una vía reservada a automóviles.",
      "Se aproxima el lugar donde termina la prioridad de esa calzada.",
      "Terminan todas las limitaciones de velocidad."
    ],
    "optionsRu": [
      "Начинается дорога только для автомобилей.",
      "Приближается место окончания приоритета этой дороги.",
      "Прекращаются все ограничения скорости."
    ],
    "explanation": "Впереди место, где заканчивается преимущество этой дороги по отношению к другой. Остальные ограничения сохраняются.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.2, R-4",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-4.svg",
      "alt": "Жёлтый ромб с чёрной диагональной полосой.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-r-4.svg",
      "alt": "Жёлтый ромб с чёрной диагональной полосой."
    }
  },
  {
    "id": "vertical-018-r-5",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿En qué condiciones permite esta señal entrar en el paso estrecho?",
    "ru": "При каком условии этот знак разрешает въезд на узкий участок?",
    "options": [
      "Cuando pueda atravesarlo sin obligar a detenerse al tráfico contrario.",
      "Cuando su vehículo sea más ancho que el que viene de frente.",
      "Siempre que llegue primero."
    ],
    "optionsRu": [
      "Когда можно проехать, не вынуждая встречный транспорт остановиться.",
      "Если ваш автомобиль шире встречного.",
      "Достаточно подъехать первым."
    ],
    "explanation": "Этот знак даёт преимущество встречному направлению при проезде узкого участка.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.2, R-5",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-5.svg",
      "alt": "Круглый знак с красной каймой. Слева чёрная стрелка вниз, справа красная вверх.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-r-5.svg",
      "alt": "Круглый знак с красной каймой. Слева чёрная стрелка вниз, справа красная вверх."
    }
  },
  {
    "id": "vertical-018-r-6",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Qué indica el color de las flechas de este panel al aproximarse a un paso estrecho?",
    "ru": "Что означает сочетание стрелок этого знака перед узким участком?",
    "options": [
      "Debe ceder el paso al sentido contrario.",
      "La circulación queda prohibida en ambos sentidos.",
      "Tiene prioridad respecto al tráfico de sentido contrario."
    ],
    "optionsRu": [
      "Он должен уступить встречному транспорту.",
      "Движение запрещено в обоих направлениях.",
      "Он имеет преимущество перед встречным транспортом."
    ],
    "explanation": "Белая стрелка направлена по ходу движения. У вас преимущество перед встречным транспортом на ближайшем узком участке.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.2, R-6",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-6.svg",
      "alt": "Синий щит. Слева красная стрелка вниз, справа белая вверх.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-r-6.svg",
      "alt": "Синий щит. Слева красная стрелка вниз, справа белая вверх."
    }
  },
  {
    "id": "vertical-018-r-112",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "Un turismo arrastra un remolque de un solo eje. ¿Le prohíbe la entrada esta señal sin indicación de masa?",
    "ru": "У легкового автомобиля одноосный прицеп. Запрещает ли ему въезд этот знак без указания массы?",
    "options": [
      "Sí, por llevar remolque.",
      "No, por la excepción de los remolques de un solo eje.",
      "Sí, salvo que el remolque esté vacío."
    ],
    "optionsRu": [
      "Да, из-за наличия прицепа.",
      "Нет, действует исключение для одноосных прицепов.",
      "Да, если прицеп не пуст."
    ],
    "explanation": "Исключение для одноосных прицепов действует и без указания массы. Если указана масса, запрет для остальных прицепов действует при превышении этой величины их разрешённой максимальной массой.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.3, R-112",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-112.svg",
      "alt": "Круглый знак с красной каймой. Сцепленные транспортные средства без обозначения массы.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-r-112.svg",
      "alt": "Круглый знак с красной каймой. Сцепленные транспортные средства без обозначения массы."
    }
  },
  {
    "id": "vertical-018-r-118",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Qué categoría tiene prohibido el acceso por la señal ilustrada?",
    "ru": "Какой категории запрещён въезд изображённым знаком?",
    "options": [
      "Todos los ciclos.",
      "Vehículos de movilidad personal.",
      "Todos los vehículos de motor."
    ],
    "optionsRu": [
      "Всем видам велотранспорта.",
      "Средствам индивидуальной мобильности.",
      "Всем механическим транспортным средствам."
    ],
    "explanation": "Знак адресован VMP, например электросамокатам соответствующей категории.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.3, R-118",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-118.svg",
      "alt": "Круглый знак с красной каймой. Контур самоката с электрической вилкой.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-r-118.svg",
      "alt": "Круглый знак с красной каймой. Контур самоката с электрической вилкой."
    }
  },
  {
    "id": "vertical-018-r-119",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿A qué dos grupos afecta la prohibición de acceso de la figura?",
    "ru": "Каким двум группам запрещает въезд знак на рисунке?",
    "options": [
      "Ciclos y vehículos de movilidad personal.",
      "Motocicletas y turismos.",
      "Peatones y animales de montura."
    ],
    "optionsRu": [
      "Велотранспорту и средствам индивидуальной мобильности.",
      "Мотоциклам и легковым автомобилям.",
      "Пешеходам и верховым животным."
    ],
    "explanation": "R-119 объединяет запрет для двух категорий, в отличие от отдельного знака для VMP.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.3, R-119",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-119.svg",
      "alt": "Круглый знак с красной каймой. Два символа по обе стороны красной горизонтальной полосы.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-r-119.svg",
      "alt": "Круглый знак с красной каймой. Два символа по обе стороны красной горизонтальной полосы."
    }
  },
  {
    "id": "vertical-018-r-120",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Cómo se determina a qué vehículos se prohíbe la entrada en este caso?",
    "ru": "Как определить, каким транспортным средствам здесь запрещён въезд?",
    "options": [
      "Por el número de plazas.",
      "Por la antigüedad del permiso de conducir.",
      "Por las condiciones ambientales del panel que acompaña a la señal."
    ],
    "optionsRu": [
      "По числу мест.",
      "По водительскому стажу.",
      "По экологическим условиям на табличке под знаком."
    ],
    "explanation": "Для въезда учитывают экологическую категорию или другие условия, указанные на табличке либо щите. Здесь из запрета исключены категории ECO и 0. В другом месте условия могут отличаться.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.3, R-120",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-120.svg",
      "alt": "Автомобиль и точки справа. Внизу надпись Excepto ECO y 0.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-r-120.svg",
      "alt": "Автомобиль и точки справа. Внизу надпись Excepto ECO y 0."
    }
  },
  {
    "id": "vertical-018-r-202",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "Antes de cruzar un puente, ¿qué magnitud debe comparar con las 2,4 t de la señal?",
    "ru": "Какую величину перед въездом на мост нужно сравнить с указанными на знаке 2,4 т?",
    "options": [
      "La masa transmitida por las ruedas de un eje.",
      "La masa total del vehículo en carga.",
      "La masa máxima autorizada del conjunto."
    ],
    "optionsRu": [
      "Массу, передаваемую колёсами одной оси.",
      "Фактическую массу всего автомобиля с грузом.",
      "Разрешённую максимальную массу состава."
    ],
    "explanation": "Если хотя бы одна ось через все её колёса передаёт на дорогу более 2,4 т, проезд запрещён. Ровно 2,4 т не превышают предел.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.4, R-202",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-202.svg",
      "alt": "Круглый знак с красной каймой. Надпись 2,4 t над стрелкой и парой колёс.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-r-202.svg",
      "alt": "Круглый знак с красной каймой. Надпись 2,4 t над стрелкой и парой колёс."
    }
  },
  {
    "id": "vertical-018-r-300",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "Circula detrás de otro turismo sin intención de adelantar. ¿Qué exige la señal con la cifra 70?",
    "ru": "Вы едете за другим легковым автомобилем и не собираетесь его обгонять. Чего требует этот знак?",
    "options": [
      "Mantener al menos 70 metros de separación.",
      "Dejar exactamente 70 metros de separación.",
      "Mantener una separación máxima de 70 metros."
    ],
    "optionsRu": [
      "Сохранять дистанцию не менее 70 метров.",
      "Держать дистанцию ровно 70 метров.",
      "Сохранять дистанцию не более 70 метров."
    ],
    "explanation": "R-300 с числом устанавливает минимальную дистанцию до впереди идущего транспорта, за исключением выполнения обгона.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.5, R-300",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-300.svg",
      "alt": "Круглый знак с красной каймой. Надпись 70 m над двумя фрагментами силуэтов машин.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-r-300.svg",
      "alt": "Круглый знак с красной каймой. Надпись 70 m над двумя фрагментами силуэтов машин."
    }
  },
  {
    "id": "vertical-018-r-305",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Qué maniobra prohíbe específicamente la señal de la figura, además de las reglas generales?",
    "ru": "Какой манёвр запрещает изображённый знак в дополнение к общим правилам?",
    "options": [
      "Adelantar cualquier vehículo por cualquier carril del mismo sentido.",
      "Adelantar a vehículos de motor invadiendo el sentido contrario.",
      "Cambiar de sentido en cualquier intersección."
    ],
    "optionsRu": [
      "Обгонять любой транспорт по любой попутной полосе.",
      "Обгонять механические транспортные средства с выездом на встречную сторону.",
      "Разворачиваться на любом перекрёстке."
    ],
    "explanation": "R-305 запрещает обгон механических транспортных средств с выездом на часть дороги для встречного движения. Остальные правила обгона продолжают действовать.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.5, R-305",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-305.svg",
      "alt": "Круглый знак с красной каймой. Рядом два легковых автомобиля, красный слева и чёрный справа.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-r-305.svg",
      "alt": "Круглый знак с красной каймой. Рядом два легковых автомобиля, красный слева и чёрный справа."
    }
  },
  {
    "id": "vertical-018-r-306",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "Un camión de MMA superior a 3500 kg encuentra esta señal en una calzada con dos carriles de su sentido. ¿Puede adelantar a otro vehículo de motor sin invadir el sentido contrario?",
    "ru": "Грузовик с разрешённой максимальной массой более 3500 кг видит этот знак на дороге с двумя попутными полосами. Может ли он обогнать другой механический транспорт без выезда на встречную сторону?",
    "options": [
      "Sí, porque no invade el sentido contrario.",
      "Sí, si el vehículo adelantado es un turismo.",
      "No, la prohibición también afecta a ese adelantamiento."
    ],
    "optionsRu": [
      "Да, поскольку не выезжает на встречную сторону.",
      "Да, если обгоняемый транспорт — легковой автомобиль.",
      "Нет, запрет распространяется и на такой обгон."
    ],
    "explanation": "R-306 запрещает грузовикам с разрешённой максимальной массой более 3500 кг обгонять механические транспортные средства даже без выезда на встречную сторону.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.5, R-306",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-306.svg",
      "alt": "Круглый знак с красной каймой. Красный грузовик слева и чёрный автомобиль справа.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-r-306.svg",
      "alt": "Круглый знак с красной каймой. Красный грузовик слева и чёрный автомобиль справа."
    }
  },
  {
    "id": "vertical-018-r-307",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "Justo después de esta señal y en el mismo lado de la vía, ¿puede parar para recoger a un pasajero?",
    "ru": "Можно ли сразу за этим знаком на той же стороне дороги остановиться для посадки пассажира?",
    "options": [
      "Sí, si dura menos de dos minutos.",
      "No, también prohíbe la parada.",
      "Sí, si el conductor permanece dentro."
    ],
    "optionsRu": [
      "Да, если она длится менее двух минут.",
      "Нет, остановка также запрещена.",
      "Да, если водитель остаётся внутри."
    ],
    "explanation": "R-307 запрещает как остановку, так и стоянку на соответствующей стороне дороги.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.5, R-307",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-307.svg",
      "alt": "Круглый знак с красной каймой. Синее поле с красным крестом.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-r-307.svg",
      "alt": "Круглый знак с красной каймой. Синее поле с красным крестом."
    }
  },
  {
    "id": "vertical-018-r-308",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Qué maniobra permite esta señal si se cumplen las demás normas?",
    "ru": "Какое действие этот знак допускает при соблюдении остальных правил?",
    "options": [
      "Parar un minuto sin abandonar el vehículo.",
      "Estacionar durante diez minutos.",
      "Dejar el vehículo para hacer compras."
    ],
    "optionsRu": [
      "Остановиться на минуту, не выходя из машины.",
      "Поставить машину на стоянку на десять минут.",
      "Оставить машину и уйти за покупками."
    ],
    "explanation": "R-308 запрещает стоянку, но не остановку; иные запреты необходимо соблюдать.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.5, R-308",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-308.svg",
      "alt": "Круглый знак с красной каймой. На синем поле одна красная диагональ.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-r-308.svg",
      "alt": "Круглый знак с красной каймой. На синем поле одна красная диагональ."
    }
  },
  {
    "id": "vertical-018-r-308c",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "Son las 10:00 del día 1. ¿Prohíbe ya esta señal estacionar en el lado donde está situada?",
    "ru": "Сейчас 10:00 первого числа. Действует ли уже запрет стоянки на стороне дороги, где установлен знак?",
    "options": [
      "No, empieza a medianoche.",
      "Sí, desde las 9:00 de hoy.",
      "No, empieza el día 16 a las 9:00."
    ],
    "optionsRu": [
      "Нет, запрет начнётся в полночь.",
      "Да, с 9:00 сегодняшнего дня.",
      "Нет, запрет начнётся 16-го в 9:00."
    ],
    "explanation": "Запрет первой половины месяца действует с 9 часов первого числа до 9 часов шестнадцатого числа.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.5, R-308c",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-308c.svg",
      "alt": "Круглый знак с красной каймой. Диагональная полоса и белые цифры 1–15 сверху.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-r-308c.svg",
      "alt": "Круглый знак с красной каймой. Диагональная полоса и белые цифры 1–15 сверху."
    }
  },
  {
    "id": "vertical-018-r-308d",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "Son las 8:30 del día 16. Si no hay otras restricciones, ¿hasta cuándo puede dejar el coche estacionado en este lado?",
    "ru": "Сейчас 8:30 шестнадцатого числа. До какого времени можно оставить машину на этой стороне дороги, если других ограничений нет?",
    "options": [
      "Hasta las 24:00 de hoy.",
      "Hasta las 9:00 de hoy.",
      "Hasta las 9:00 del día 1 del mes siguiente."
    ],
    "optionsRu": [
      "До полуночи.",
      "До 9:00 сегодня.",
      "До 9:00 первого числа следующего месяца."
    ],
    "explanation": "Запрет второй половины месяца действует с 9 часов шестнадцатого числа до 9 часов первого числа следующего месяца.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.5, R-308d",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-308d.svg",
      "alt": "Круглый знак с красной каймой. Диагональная полоса и белые цифры 16–31 снизу.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-r-308d.svg",
      "alt": "Круглый знак с красной каймой. Диагональная полоса и белые цифры 16–31 снизу."
    }
  },
  {
    "id": "vertical-018-r-412b",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "Con neumáticos normales y cadenas en el maletero, ¿puede continuar después de esta señal?",
    "ru": "Можно ли продолжить движение за этим знаком на обычных шинах, если цепи лежат в багажнике?",
    "options": [
      "No, exige neumáticos especiales de invierno.",
      "Sí, si las cadenas son nuevas.",
      "Sí, si no hay hielo visible."
    ],
    "optionsRu": [
      "Нет, требуются специальные зимние шины.",
      "Да, если цепи новые.",
      "Да, если лёд не виден."
    ],
    "explanation": "R-412b требует зимних шин; это не просто предупреждение о погоде.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.6, R-412b",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-412b.svg",
      "alt": "Синий круг. Слева шина с протектором, справа горные вершины со снежинкой.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-r-412b.svg",
      "alt": "Синий круг. Слева шина с протектором, справа горные вершины со снежинкой."
    }
  },
  {
    "id": "vertical-018-r-420",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "Una vía comienza con la señal azul de la figura. ¿Qué usuarios están obligados a utilizarla?",
    "ru": "Дорога начинается с изображённого синего знака. Кто обязан ею пользоваться?",
    "options": [
      "Conductores de motocicletas.",
      "Peatones exclusivamente.",
      "Conductores de vehículos de movilidad personal."
    ],
    "optionsRu": [
      "Водители мотоциклов.",
      "Исключительно пешеходы.",
      "Водители средств индивидуальной мобильности."
    ],
    "explanation": "R-420 обязывает водителей средств индивидуальной мобильности пользоваться этой дорогой и запрещает движение по ней другим участникам.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.6, R-420",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-420.svg",
      "alt": "Синий круг. Белый контур самоката и электрической вилки.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-r-420.svg",
      "alt": "Синий круг. Белый контур самоката и электрической вилки."
    }
  },
  {
    "id": "vertical-018-r-500",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Qué efecto tiene este disco tras varias restricciones señalizadas?",
    "ru": "Что означает этот круглый знак после нескольких знаков ограничения?",
    "options": [
      "Quedan anuladas las normas generales de circulación.",
      "Comienza una zona sin límite de velocidad.",
      "Terminan las prohibiciones específicas señalizadas antes para vehículos en movimiento."
    ],
    "optionsRu": [
      "Отменяются общие правила движения.",
      "Начинается зона без ограничения скорости.",
      "Перестают действовать ранее обозначенные специальные запреты для движущегося транспорта."
    ],
    "explanation": "Конец специальных запретов не отменяет общие требования и общие скоростные лимиты.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.7, R-500",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-500.svg",
      "alt": "Белый круг с тонкими чёрными диагоналями. Поле без цифр и машин.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-r-500.svg",
      "alt": "Белый круг с тонкими чёрными диагоналями. Поле без цифр и машин."
    }
  },
  {
    "id": "vertical-018-r-501",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Qué significa esta señal con el número 70?",
    "ru": "Что означает этот знак с числом 70?",
    "options": [
      "Fin de la limitación específica de velocidad anterior.",
      "Fin de la distancia mínima de 70 m.",
      "Inicio de una velocidad mínima de 70 km/h."
    ],
    "optionsRu": [
      "Конец предыдущего специального ограничения скорости.",
      "Конец требования держать дистанцию 70 м.",
      "Начало действия минимальной скорости 70 км/ч."
    ],
    "explanation": "Здесь заканчивается обозначенное ранее ограничение 70 км/ч. Скорость по-прежнему ограничена остальными применимыми правилами.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.7, R-501",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-501.svg",
      "alt": "Белый круг с тонкими чёрными диагоналями. Под полосами число 70.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-r-501.svg",
      "alt": "Белый круг с тонкими чёрными диагоналями. Под полосами число 70."
    }
  },
  {
    "id": "vertical-018-r-502",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "En una carretera convencional, ¿qué termina al pasar esta señal?",
    "ru": "Что заканчивается после проезда этого знака на обычной загородной дороге?",
    "options": [
      "La prohibición de adelantar establecida por una señal anterior.",
      "La obligación de respetar la distancia de seguridad.",
      "La prohibición general de adelantar sin visibilidad."
    ],
    "optionsRu": [
      "Запрет обгона, установленный ранее соответствующим знаком.",
      "Обязанность соблюдать безопасную дистанцию.",
      "Общий запрет обгона при недостаточной видимости."
    ],
    "explanation": "Знак прекращает специальный запрет, но обгон по-прежнему должен соответствовать общим правилам.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.7, R-502",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-502.svg",
      "alt": "Белый круг с тонкими чёрными диагоналями. Два легковых автомобиля.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-r-502.svg",
      "alt": "Белый круг с тонкими чёрными диагоналями. Два легковых автомобиля."
    }
  },
  {
    "id": "vertical-018-r-503",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Qué restricción específica termina al pasar este disco?",
    "ru": "Какое специальное ограничение заканчивается у этого знака?",
    "options": [
      "La prohibición de entrada a todos los camiones.",
      "La prohibición de adelantamiento para camiones.",
      "La limitación de masa por eje."
    ],
    "optionsRu": [
      "Запрет въезда всех грузовиков.",
      "Запрет обгона для грузовиков.",
      "Ограничение нагрузки на ось."
    ],
    "explanation": "R-503 отменяет именно специальный запрет обгона для грузовых автомобилей.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.7, R-503",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-503.svg",
      "alt": "Белый круг с тонкими чёрными диагоналями. Грузовой и легковой автомобили.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-r-503.svg",
      "alt": "Белый круг с тонкими чёрными диагоналями. Грузовой и легковой автомобили."
    }
  },
  {
    "id": "vertical-018-s-1c",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "Al entrar en una carretera señalizada como en la figura, ¿cómo se utiliza normalmente su carril central?",
    "ru": "Как обычно используется средняя полоса дороги, обозначенной знаком на рисунке?",
    "options": [
      "Se usa simultáneamente por ambos sentidos.",
      "Se reserva por tramos a uno u otro sentido para facilitar el adelantamiento.",
      "Se reserva siempre al estacionamiento de emergencia."
    ],
    "optionsRu": [
      "Одновременно используется обоими направлениями.",
      "На разных участках её выделяют то одному, то другому направлению для обгона.",
      "Всегда отводится для аварийной стоянки."
    ],
    "explanation": "У дороги 2+1 три полосы. На одних участках среднюю полосу для обгона выделяют одному направлению, на других — встречному.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.8, S-1c",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-1c.svg",
      "alt": "Белый щит с надписью CARRETERA 2+1 и тремя полосами.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-s-1c.svg",
      "alt": "Белый щит с надписью CARRETERA 2+1 и тремя полосами."
    }
  },
  {
    "id": "vertical-018-s-19",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Para qué se reserva el espacio indicado por esta señal?",
    "ru": "Для чего отведено место, обозначенное этим знаком?",
    "options": [
      "Para el estacionamiento de taxis libres.",
      "Para la carga y descarga de mercancías.",
      "Para la parada de autobuses."
    ],
    "optionsRu": [
      "Для стоянки свободных такси.",
      "Для погрузки и разгрузки товаров.",
      "Для остановки автобусов."
    ],
    "explanation": "S-19 обозначает место, отведённое для остановки автобусов.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.8, S-19",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-19.svg",
      "alt": "Синий щит. В белом поле транспорт с колёсами, вид сбоку.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-s-19.svg",
      "alt": "Синий щит. В белом поле транспорт с колёсами, вид сбоку."
    }
  },
  {
    "id": "vertical-018-s-20",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Para qué servicio de transporte se reserva esta parada?",
    "ru": "Для какого транспорта предназначена эта остановка?",
    "options": [
      "Autobuses interurbanos.",
      "Tranvías.",
      "Taxis en servicio."
    ],
    "optionsRu": [
      "Междугородних автобусов.",
      "Трамваев.",
      "Работающих такси."
    ],
    "explanation": "S-20 обозначает остановку трамвая.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.8, S-20",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-20.svg",
      "alt": "Синий щит. В белом поле вагон с токоприёмником.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-s-20.svg",
      "alt": "Синий щит. В белом поле вагон с токоприёмником."
    }
  },
  {
    "id": "vertical-018-s-22",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Qué maniobra podrá realizar en el lugar anunciado a 150 m?",
    "ru": "Какой манёвр можно выполнить в указанном месте через 150 м?",
    "options": [
      "Un cambio de sentido al mismo nivel.",
      "Un giro obligatorio a la izquierda.",
      "Un cambio de sentido a distinto nivel."
    ],
    "optionsRu": [
      "Разворот на одном уровне.",
      "Обязательный поворот налево.",
      "Разворот через разноуровневую развязку."
    ],
    "explanation": "S-22 указывает на близость места для разворота на том же уровне. В этом примере до него 150 м.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.8, S-22",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-22.svg",
      "alt": "Синий щит. Изогнутая белая стрелка и надпись 150 m.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-s-22.svg",
      "alt": "Синий щит. Изогнутая белая стрелка и надпись 150 m."
    }
  },
  {
    "id": "vertical-018-s-25",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Qué anuncia este itinerario señalado en azul?",
    "ru": "О чём предупреждает схема на синем фоне?",
    "options": [
      "Un cambio de sentido al mismo nivel.",
      "Una salida que permite cambiar de sentido a distinto nivel.",
      "Un cambio obligatorio al carril izquierdo."
    ],
    "optionsRu": [
      "Разворот на одном уровне.",
      "Съезд, позволяющий развернуться через разноуровневую развязку.",
      "Обязательное перестроение в левую полосу."
    ],
    "explanation": "S-25 сообщает о ближайшем съезде для разворота без пересечения потоков на одном уровне.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.8, S-25",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-25.svg",
      "alt": "Синий щит. Белая стрелка вверх и боковая петля со стрелкой вниз.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-s-25.svg",
      "alt": "Синий щит. Белая стрелка вверх и боковая петля со стрелкой вниз."
    }
  },
  {
    "id": "vertical-018-s-26b",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "Ve este panel a la derecha de una autovía. ¿Qué encontrará aproximadamente a 200 m?",
    "ru": "Справа на дороге autovía установлен этот указатель. Что находится примерно в 200 м впереди?",
    "options": [
      "El final de la autovía.",
      "La próxima salida por la derecha.",
      "El comienzo de un carril adicional."
    ],
    "optionsRu": [
      "Конец дороги autovía.",
      "Ближайший съезд направо.",
      "Начало дополнительной полосы."
    ],
    "explanation": "На дороге autovía или autopista две полосы на такой панели обозначают около 200 м до ближайшего съезда. При съезде налево панель стояла бы слева с обратным наклоном полос.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.8, S-26b",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-26b.svg",
      "alt": "Синий щит. Надпись 200 m над двумя наклонными полосами.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-s-26b.svg",
      "alt": "Синий щит. Надпись 200 m над двумя наклонными полосами."
    }
  },
  {
    "id": "vertical-018-s-27",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "En caso de avería, ¿qué indica la flecha bajo las letras SOS?",
    "ru": "На что при поломке указывает стрелка под надписью SOS?",
    "options": [
      "La dirección del taller más cercano.",
      "El lado reservado para estacionar vehículos averiados.",
      "La dirección del poste o puesto de socorro más próximo."
    ],
    "optionsRu": [
      "Направление к ближайшей мастерской.",
      "Сторону, отведённую для стоянки неисправных машин.",
      "Направление к ближайшей колонке или пункту вызова помощи."
    ],
    "explanation": "S-27 указывает, где находится ближайший пост, с которого можно вызвать помощь при аварии или поломке. Стрелка показывает направление к нему.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.8, S-27",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-27.svg",
      "alt": "Синий щит. Надпись SOS и стрелка влево.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-s-27.svg",
      "alt": "Синий щит. Надпись SOS и стрелка влево."
    }
  },
  {
    "id": "vertical-018-s-28",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Quién tiene prioridad en la zona señalizada de esta forma?",
    "ru": "Кто имеет преимущество в зоне, обозначенной такими знаками?",
    "options": [
      "Los vehículos que circulan recto.",
      "Los vehículos de mayor tamaño.",
      "Los peatones."
    ],
    "optionsRu": [
      "Транспорт, движущийся прямо.",
      "Транспорт большего размера.",
      "Пешеходы."
    ],
    "explanation": "В зоне отдыха и игр водители обязаны уступать пешеходам. Знак S-28 всегда сопровождается ограничением скорости до 10 км/ч.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.8, S-28",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-28.svg",
      "alt": "Синий знак с домом, людьми, мячом и автомобилем. Выше круглый знак 10.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-s-28.svg",
      "alt": "Синий знак с домом, людьми, мячом и автомобилем. Выше круглый знак 10."
    }
  },
  {
    "id": "vertical-018-s-840",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Qué indica esta combinación antes de la próxima intersección?",
    "ru": "Что означает такое сочетание знака и таблички перед ближайшим перекрёстком?",
    "options": [
      "Que debe detenerse aquí y de nuevo dentro de 150 m.",
      "Que la señal de STOP de la próxima intersección está a 150 m.",
      "Que durante 150 m debe detenerse ante cada acceso."
    ],
    "optionsRu": [
      "Нужно остановиться здесь и ещё раз через 150 м.",
      "До знака STOP на ближайшем перекрёстке 150 м.",
      "На протяжении 150 м нужно останавливаться перед каждым выездом."
    ],
    "explanation": "Табличка S-840 под знаком «Уступите дорогу» показывает расстояние до знака STOP на ближайшем перекрёстке. Место обязательной остановки находится впереди.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.17, S-840",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-840.svg",
      "alt": "Перевёрнутый треугольник, ниже табличка STOP 150 m.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-s-840.svg",
      "alt": "Перевёрнутый треугольник, ниже табличка STOP 150 m."
    }
  },
  {
    "id": "vertical-018-s-870a",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿A qué parte de la vía se aplica el límite de 70 km/h con esta flecha?",
    "ru": "К какой части дороги относится ограничение 70 км/ч с такой стрелкой?",
    "options": [
      "A todas las calzadas del enlace.",
      "Solo al carril derecho de la calzada principal.",
      "Solo al ramal de salida que corresponde a la flecha."
    ],
    "optionsRu": [
      "Ко всем проезжим частям развязки.",
      "Только к правой полосе основной проезжей части.",
      "Только к съезду, соответствующему направлению стрелки."
    ],
    "explanation": "Табличка ограничивает действие знака указанным съездом.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.17, S-870a",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-870a.svg",
      "alt": "Под числом 70 стрелка вправо вверх.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-s-870a.svg",
      "alt": "Под числом 70 стрелка вправо вверх."
    }
  },
  {
    "id": "vertical-018-s-880b",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿A cuál de estos vehículos se aplica el límite de 70 km/h por esta combinación de señal y panel?",
    "ru": "На какой из этих автомобилей распространяется ограничение 70 км/ч при таком сочетании знака и таблички?",
    "options": [
      "A un turismo con remolque de dos ejes.",
      "A un turismo con remolque de un solo eje.",
      "A un camión sin remolque."
    ],
    "optionsRu": [
      "На легковой автомобиль с двухосным прицепом.",
      "На легковой автомобиль с одноосным прицепом.",
      "На грузовик без прицепа."
    ],
    "explanation": "S-880b ограничивает действие основного знака транспортом с прицепом, исключая одноосные прицепы.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.17, S-880b",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-880b.svg",
      "alt": "Число 70 и табличка с силуэтом сцепленных транспортных средств.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-s-880b.svg",
      "alt": "Число 70 и табличка с силуэтом сцепленных транспортных средств."
    }
  },
  {
    "id": "vertical-018-s-890b",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "Ha dejado de llover, pero la calzada sigue mojada. ¿Obliga esta combinación por sí sola a respetar los 70 km/h?",
    "ru": "Дождь прекратился, но дорога ещё мокрая. Требует ли именно это сочетание знаков соблюдать предел 70 км/ч?",
    "options": [
      "No, la condición indicada es que llueva.",
      "Sí, hasta que se seque la calzada.",
      "Sí, hasta la próxima salida."
    ],
    "optionsRu": [
      "Нет, указанное условие — наличие дождя.",
      "Да, до высыхания дороги.",
      "Да, до ближайшего съезда."
    ],
    "explanation": "Табличка S-890b ограничивает действие знака временем дождя. На мокрой дороге всё равно нужно выбирать безопасную скорость и соблюдать другие ограничения.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.17, S-890b",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-890b.svg",
      "alt": "Число 70 и табличка с облаком и косыми штрихами.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-s-890b.svg",
      "alt": "Число 70 и табличка с облаком и косыми штрихами."
    }
  },
  {
    "id": "vertical-018-s-890c",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Cuándo se aplica el límite de velocidad de la figura?",
    "ru": "При каком условии действует изображённое ограничение скорости?",
    "options": [
      "Cuando hay nieve exclusivamente.",
      "Cuando hay viento transversal.",
      "Cuando hay niebla."
    ],
    "optionsRu": [
      "Исключительно при снеге.",
      "При боковом ветре.",
      "При наличии тумана."
    ],
    "explanation": "S-890c ограничивает действие соответствующего знака условиями тумана.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.17, S-890c",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-890c.svg",
      "alt": "Число 70, ниже силуэт автомобиля и горизонтальные штрихи.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-s-890c.svg",
      "alt": "Число 70, ниже силуэт автомобиля и горизонтальные штрихи."
    }
  },
  {
    "id": "vertical-018-s-892",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Qué información añade el panel de la figura a una señal de reglamentación?",
    "ru": "Какую информацию добавляет изображённая табличка к предписанию или запрету?",
    "options": [
      "Que la señal solo es una recomendación.",
      "Que la prohibición solo rige con agentes presentes.",
      "Que se controla su cumplimiento mediante sistemas automáticos de captación y denuncia."
    ],
    "optionsRu": [
      "Что основной знак является лишь рекомендацией.",
      "Что запрет действует только при наличии сотрудников полиции.",
      "Что соблюдение требования контролируют системы автоматической фиксации нарушений."
    ],
    "explanation": "S-892 сообщает об автоматическом контроле соблюдения основного знака.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.17, S-892",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-892.svg",
      "alt": "Число 70, ниже наклонённый прибор на креплении.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-s-892.svg",
      "alt": "Число 70, ниже наклонённый прибор на креплении."
    }
  },
  {
    "id": "vertical-018-s-960",
    "chapter": 8,
    "subtopic": "Вертикальные знаки и дополнительные таблички",
    "es": "¿Qué servicio identifica esta señal de carretera?",
    "ru": "Какой объект обозначен этим дорожным знаком?",
    "options": [
      "Un teléfono de emergencia, sin indicación de extintor.",
      "Un puesto de primeros auxilios.",
      "Un teléfono de emergencia y un extintor."
    ],
    "optionsRu": [
      "Телефон экстренной связи без указания на огнетушитель.",
      "Пункт первой помощи.",
      "Телефон экстренной связи и огнетушитель."
    ],
    "explanation": "S-960 обозначает место установки телефона экстренной связи. На знаке, обозначающем также огнетушитель, был бы второй символ.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.18, S-960",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.39.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-960.svg",
      "alt": "Синий квадрат с белым полем, чёрной трубкой и буквами S.O.S.",
      "solution": false
    },
    "artworkRevision": "0.39.0",
    "visualReview": {
      "src": "figures/catalog-s-960.svg",
      "alt": "Синий квадрат с белым полем, чёрной трубкой и буквами S.O.S."
    }
  },
  {
    "id": "vertical-019-p-1e",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿Quién debe ceder el paso en los accesos del tramo anunciado por la señal?",
    "ru": "Кто должен уступать дорогу на выездах, о которых предупреждает этот знак?",
    "options": [
      "Quienes se incorporan desde esos accesos.",
      "Quienes ya circulan por la carretera.",
      "Siempre el que tenga al otro a su derecha."
    ],
    "optionsRu": [
      "Те, кто выезжает с прилегающих участков.",
      "Те, кто уже едет по дороге.",
      "Всегда тот, у кого другой участник находится справа."
    ],
    "explanation": "На участке впереди несколько выездов непосредственно на дорогу. Выезжающие обязаны уступить тем, кто уже по ней движется.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-1e",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-1e.svg",
      "alt": "Треугольный знак с красной каймой. Толстая вертикальная линия с двумя смещёнными боковыми ответвлениями.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-p-1e.svg",
      "alt": "Треугольный знак с красной каймой. Толстая вертикальная линия с двумя смещёнными боковыми ответвлениями."
    }
  },
  {
    "id": "vertical-019-p-3",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "En una carretera interurbana aparece este triángulo. ¿Qué debe prever?",
    "ru": "Чего следует ожидать, увидев этот знак на загородной дороге?",
    "options": [
      "Un control aduanero próximo.",
      "Una intersección o un tramo regulado por semáforos.",
      "Un paso ferroviario sin barreras."
    ],
    "optionsRu": [
      "Ближайший таможенный контроль.",
      "Перекрёсток или участок со светофорным регулированием.",
      "Железнодорожный переезд без шлагбаумов."
    ],
    "explanation": "Знак предупреждает об отдельном перекрёстке или участке со светофорным регулированием. Сам знак остановки не требует.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-3",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-3.svg",
      "alt": "Треугольный знак с красной каймой. Три круга по вертикали. Красный сверху, зелёный снизу.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-p-3.svg",
      "alt": "Треугольный знак с красной каймой. Три круга по вертикали. Красный сверху, зелёный снизу."
    }
  },
  {
    "id": "vertical-019-p-5",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "Según esta señal, ¿por qué puede interrumpirse temporalmente la circulación?",
    "ru": "По какой причине, судя по этому знаку, движение могут временно перекрыть?",
    "options": [
      "Por el paso de un tren.",
      "Por la caída de rocas.",
      "Por la apertura de un puente móvil."
    ],
    "optionsRu": [
      "Из-за прохода поезда.",
      "Из-за камнепада.",
      "Из-за разведения моста."
    ],
    "explanation": "Мост может подниматься или поворачиваться, временно перекрывая проезд.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-5",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-5.svg",
      "alt": "Треугольный знак с красной каймой. Наклонный пролёт над волнами.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-p-5.svg",
      "alt": "Треугольный знак с красной каймой. Наклонный пролёт над волнами."
    }
  },
  {
    "id": "vertical-019-p-6",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿Qué medio de transporte puede cruzar la calzada en el punto anunciado por esta señal?",
    "ru": "Какой транспорт может пересечь проезжую часть в месте, о котором предупреждает этот знак?",
    "options": [
      "Un tranvía.",
      "Un tren en un paso sin barreras.",
      "Un trolebús en un carril reservado."
    ],
    "optionsRu": [
      "Трамвай.",
      "Поезд на переезде без шлагбаумов.",
      "Троллейбус на выделенной полосе."
    ],
    "explanation": "Впереди пересечение с трамвайной линией. Знак предупреждает о преимуществе трамвая.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-6",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-6.svg",
      "alt": "Треугольный знак с красной каймой. Вагон в профиль с токоприёмником над крышей.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-p-6.svg",
      "alt": "Треугольный знак с красной каймой. Вагон в профиль с токоприёмником над крышей."
    }
  },
  {
    "id": "vertical-019-p-7",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿Qué protección anuncia esta señal en el próximo paso a nivel?",
    "ru": "О каком оборудовании на ближайшем переезде предупреждает этот знак?",
    "options": [
      "Barreras o semibarreras.",
      "Solo señales luminosas, sin barreras.",
      "Únicamente una cruz de San Andrés."
    ],
    "optionsRu": [
      "Шлагбаумы или полушлагбаумы.",
      "Только световая сигнализация без шлагбаумов.",
      "Только Андреевский крест."
    ],
    "explanation": "Символ ограждения предупреждает о переезде со шлагбаумами либо полушлагбаумами.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-7",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-7.svg",
      "alt": "Треугольный знак с красной каймой. Три вертикальные стойки с поперечинами.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-p-7.svg",
      "alt": "Треугольный знак с красной каймой. Три вертикальные стойки с поперечинами."
    }
  },
  {
    "id": "vertical-019-p-8",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿Qué indica esta señal sobre el próximo paso a nivel?",
    "ru": "Что этот знак сообщает о ближайшем железнодорожном переезде?",
    "options": [
      "Está protegido mediante barreras completas.",
      "Tiene semibarreras.",
      "No dispone de barreras ni semibarreras."
    ],
    "optionsRu": [
      "Имеются полные шлагбаумы.",
      "Установлены полушлагбаумы.",
      "Нет шлагбаумов и полушлагбаумов."
    ],
    "explanation": "Изображение поезда предупреждает о приближении к переезду без шлагбаумов и полушлагбаумов.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-8",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-8.svg",
      "alt": "Треугольный знак с красной каймой. Рельсовый транспорт, вид спереди.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-p-8.svg",
      "alt": "Треугольный знак с красной каймой. Рельсовый транспорт, вид спереди."
    }
  },
  {
    "id": "vertical-019-p-9a",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "Ve estas señales a la derecha de la calzada. ¿Qué distancia indica la baliza hasta el paso a nivel?",
    "ru": "Справа от проезжей части установлены эти знаки. Какое расстояние до переезда обозначает щит с полосами?",
    "options": [
      "A 300 metros.",
      "A 200 metros.",
      "A 150 metros."
    ],
    "optionsRu": [
      "В 300 метрах.",
      "В 200 метрах.",
      "В 150 метрах."
    ],
    "explanation": "Три красные полосы на правом щите P-9a обозначают 200 м. Верхний знак в этом примере предупреждает о переезде со шлагбаумами или полушлагбаумами.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-9a",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-9a.svg",
      "alt": "Треугольник с ограждением. Под ним три красные полосы, восходящие слева направо.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-p-9a.svg",
      "alt": "Треугольник с ограждением. Под ним три красные полосы, восходящие слева направо."
    }
  },
  {
    "id": "vertical-019-p-9b",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "Se aproxima a un puente móvil. ¿Qué distancia falta hasta el puente al pasar junto a esta baliza?",
    "ru": "Вы приближаетесь к разводному мосту. Сколько метров остаётся до моста от этого щита?",
    "options": [
      "150 metros.",
      "200 metros.",
      "100 metros."
    ],
    "optionsRu": [
      "150 метров.",
      "200 метров.",
      "100 метров."
    ],
    "explanation": "Две красные полосы на правом щите P-9b обозначают 150 м до моста, переезда или причала.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-9b",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-9b.svg",
      "alt": "Белый щит с двумя красными полосами, восходящими слева направо.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-p-9b.svg",
      "alt": "Белый щит с двумя красными полосами, восходящими слева направо."
    }
  },
  {
    "id": "vertical-019-p-9c",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿A qué distancia del muelle se encuentra esta baliza del lado derecho?",
    "ru": "На каком расстоянии от причала установлен этот щит с правой стороны дороги?",
    "options": [
      "50 metros.",
      "100 metros.",
      "150 metros."
    ],
    "optionsRu": [
      "50 метров.",
      "100 метров.",
      "150 метров."
    ],
    "explanation": "Одна красная полоса на правом щите P-9c обозначает 100 м до причала, переезда или разводного моста.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-9c",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-9c.svg",
      "alt": "Белый щит с одной красной полосой, восходящей слева направо.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-p-9c.svg",
      "alt": "Белый щит с одной красной полосой, восходящей слева направо."
    }
  },
  {
    "id": "vertical-019-p-10a",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿A qué lado de la calzada corresponde la baliza situada bajo el triángulo?",
    "ru": "На какой стороне проезжей части устанавливают показанный под треугольником щит?",
    "options": [
      "En el derecho.",
      "En el centro de la calzada.",
      "En el izquierdo."
    ],
    "optionsRu": [
      "Справа.",
      "По центру проезжей части.",
      "Слева."
    ],
    "explanation": "У P-10a полосы идут вниз слева направо. Этот щит устанавливают слева за 200 м до опасности. Здесь верхний знак предупреждает о переезде без шлагбаумов.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-10a",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-10a.svg",
      "alt": "Треугольник с поездом. Под ним три красные полосы, нисходящие слева направо.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-p-10a.svg",
      "alt": "Треугольник с поездом. Под ним три красные полосы, нисходящие слева направо."
    }
  },
  {
    "id": "vertical-019-p-11",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿Qué indica esta cruz en la carretera?",
    "ru": "Что означает такой крест на дороге?",
    "options": [
      "Que está justo ante un paso a nivel sin barreras.",
      "Que hay un paso a nivel sin barreras a 200 m.",
      "Que está justo ante un paso a nivel con barreras."
    ],
    "optionsRu": [
      "Непосредственно впереди переезд без шлагбаумов.",
      "Через 200 м переезд без шлагбаумов.",
      "Непосредственно впереди переезд со шлагбаумами."
    ],
    "explanation": "Андреевский крест P-11 стоит непосредственно у железнодорожного переезда без шлагбаумов. Щиты с красными полосами предупреждают о расстоянии до переезда.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.1, P-11",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-p-11.svg",
      "alt": "Один белый косой крест с красной окантовкой.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-p-11.svg",
      "alt": "Один белый косой крест с красной окантовкой."
    }
  },
  {
    "id": "vertical-019-s-107",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿Qué actividad está permitida en el lugar indicado por este cartel?",
    "ru": "Какое занятие разрешено в месте, обозначенном этим знаком?",
    "options": [
      "Estacionar solo caravanas.",
      "Acampar.",
      "Realizar una inspección técnica."
    ],
    "optionsRu": [
      "Ставить на стоянку только жилые прицепы.",
      "Разбивать лагерь.",
      "Проходить технический осмотр."
    ],
    "explanation": "S-107 обозначает место, где разрешено размещать палаточный лагерь.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.10, S-107",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-107.svg",
      "alt": "Синий щит. Белое поле с чёрной палаткой.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-s-107.svg",
      "alt": "Синий щит. Белое поле с чёрной палаткой."
    }
  },
  {
    "id": "vertical-019-r-106",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "Una furgoneta destinada al transporte de mercancías tiene una MMA de 2.800 kg. ¿Le afecta esta prohibición?",
    "ru": "Грузовой фургон имеет разрешённую максимальную массу 2800 кг. Распространяется ли на него данный запрет?",
    "options": [
      "Sí, aunque su MMA sea inferior a 3.500 kg.",
      "No, porque solo afecta a camiones pesados.",
      "No, si transporta mercancías propias."
    ],
    "optionsRu": [
      "Да, даже если его разрешённая максимальная масса меньше 3500 кг.",
      "Нет, запрет касается только тяжёлых грузовиков.",
      "Нет, если он перевозит собственный груз."
    ],
    "explanation": "Знак запрещает въезд грузовикам, седельным тягачам и грузовым фургонам независимо от массы.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.3, R-106",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-106.svg",
      "alt": "Круглый знак с красной каймой. Силуэт грузовой машины без числа.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-r-106.svg",
      "alt": "Круглый знак с красной каймой. Силуэт грузовой машины без числа."
    }
  },
  {
    "id": "vertical-019-r-107",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "Un camión de mercancías circula vacío. Su MMA es de 6 t. ¿Puede entrar por el acceso de la figura?",
    "ru": "Грузовик с разрешённой максимальной массой 6 т едет порожним. Можно ли ему въехать под этот знак?",
    "options": [
      "Sí, si su masa real es menor de 5,5 t.",
      "No, se tiene en cuenta la MMA.",
      "Sí, por no transportar mercancías en ese momento."
    ],
    "optionsRu": [
      "Да, если фактическая масса меньше 5,5 т.",
      "Нет, учитывается разрешённая максимальная масса.",
      "Да, поскольку сейчас он не перевозит груз."
    ],
    "explanation": "Здесь разрешённая максимальная масса грузовика превышает указанные на знаке 5,5 т. Даже порожнему грузовику въезд запрещён.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.3, R-107",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-107.svg",
      "alt": "Круглый знак с красной каймой. Силуэт грузовой машины с надписью 5,5 t.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-r-107.svg",
      "alt": "Круглый знак с красной каймой. Силуэт грузовой машины с надписью 5,5 t."
    }
  },
  {
    "id": "vertical-019-r-108",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿A qué vehículos prohíbe la entrada esta señal?",
    "ru": "Каким транспортным средствам этот знак запрещает въезд?",
    "options": [
      "A todos los que transportan mercancías.",
      "A los que transportan mercancías peligrosas y deben señalizarse como tales.",
      "A todos los que circulan con remolque."
    ],
    "optionsRu": [
      "Всем, кто перевозит грузы.",
      "Тем, которые перевозят опасные грузы и должны иметь соответствующие обозначения.",
      "Всем, кто едет с прицепом."
    ],
    "explanation": "Запрет действует при перевозке опасных грузов, если по специальным правилам само транспортное средство должно иметь соответствующие обозначения.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.3, R-108",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-108.svg",
      "alt": "Круглый знак с красной каймой. Вид сзади, оранжевый прямоугольник в чёрной рамке.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-r-108.svg",
      "alt": "Круглый знак с красной каймой. Вид сзади, оранжевый прямоугольник в чёрной рамке."
    }
  },
  {
    "id": "vertical-019-r-109",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿Qué tipo de carga motiva esta prohibición si el vehículo debe llevar la señalización específica correspondiente?",
    "ru": "Из-за какого груза запрещён въезд, если для его перевозки на автомобиле обязательны специальные обозначения?",
    "options": [
      "Mercancías explosivas o fácilmente inflamables.",
      "Productos perecederos refrigerados.",
      "Cargas de gran longitud."
    ],
    "optionsRu": [
      "Из-за взрывчатых или легковоспламеняющихся грузов.",
      "Из-за скоропортящихся охлаждённых продуктов.",
      "Из-за длинномерных грузов."
    ],
    "explanation": "Запрет касается перевозки взрывчатых или легковоспламеняющихся грузов, когда на транспортном средстве обязательны специальные обозначения.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.3, R-109",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-109.svg",
      "alt": "Круглый знак с красной каймой. Вид сзади, чёрные языки пламени на оранжевом фоне.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-r-109.svg",
      "alt": "Круглый знак с красной каймой. Вид сзади, чёрные языки пламени на оранжевом фоне."
    }
  },
  {
    "id": "vertical-019-r-110",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "Un vehículo lleva 1.200 litros de un producto capaz de contaminar el agua. ¿Le afecta esta señal?",
    "ru": "Автомобиль перевозит 1200 литров вещества, способного загрязнить воду. Распространяется ли на него знак?",
    "options": [
      "No, porque el límite es de 2.000 litros.",
      "No, si circula fuera de poblado.",
      "Sí, porque supera los 1.000 litros."
    ],
    "optionsRu": [
      "Нет, поскольку предел составляет 2000 литров.",
      "Нет, если он движется вне населённого пункта.",
      "Да, поскольку объём превышает 1000 литров."
    ],
    "explanation": "R-110 запрещает въезд при перевозке более 1000 литров веществ, способных загрязнять воду.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.3, R-110",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-110.svg",
      "alt": "Круглый знак с красной каймой. Оранжевая цистерна над волнистыми линиями.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-r-110.svg",
      "alt": "Круглый знак с красной каймой. Оранжевая цистерна над волнистыми линиями."
    }
  },
  {
    "id": "vertical-019-r-111",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿Afecta esta prohibición a una cosechadora autopropulsada?",
    "ru": "Распространяется ли этот запрет на самоходный комбайн?",
    "options": [
      "Sí, es una máquina agrícola autopropulsada.",
      "No, solo se prohíbe la entrada a tractores con remolque.",
      "No, si no transporta mercancías."
    ],
    "optionsRu": [
      "Да, это самоходная сельскохозяйственная машина.",
      "Нет, въезд запрещён только тракторам с прицепом.",
      "Нет, если он не перевозит груз."
    ],
    "explanation": "Запрет касается тракторов и других самоходных сельскохозяйственных машин.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.3, R-111",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-111.svg",
      "alt": "Круглый знак с красной каймой. Сельскохозяйственная машина с большим задним колесом.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-r-111.svg",
      "alt": "Круглый знак с красной каймой. Сельскохозяйственная машина с большим задним колесом."
    }
  },
  {
    "id": "vertical-019-r-113",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿Qué tipo de vehículo no puede acceder a la vía señalizada de este modo?",
    "ru": "Какому виду транспортных средств запрещён въезд на дорогу с этим знаком?",
    "options": [
      "Un turismo eléctrico.",
      "Una bicicleta con remolque.",
      "Un carro tirado por animales."
    ],
    "optionsRu": [
      "Электрическому легковому автомобилю.",
      "Велосипеду с прицепом.",
      "Гужевой повозке."
    ],
    "explanation": "Знак запрещает въезд гужевым транспортным средствам.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.3, R-113",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-113.svg",
      "alt": "Круглый знак с красной каймой. Силуэт лошади с повозкой.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-r-113.svg",
      "alt": "Круглый знак с красной каймой. Силуэт лошади с повозкой."
    }
  },
  {
    "id": "vertical-019-r-115",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿A qué vehículo prohíbe la entrada esta señal?",
    "ru": "Какому транспортному средству этот знак запрещает въезд?",
    "options": [
      "A un carro de mano.",
      "A una furgoneta.",
      "A un remolque agrícola."
    ],
    "optionsRu": [
      "Ручной тележке.",
      "Грузовому фургону.",
      "Сельскохозяйственному прицепу."
    ],
    "explanation": "Знак запрещает въезд ручным тележкам.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.3, R-115",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-115.svg",
      "alt": "Круглый знак с красной каймой. Человек рядом с наклонённой тележкой.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-r-115.svg",
      "alt": "Круглый знак с красной каймой. Человек рядом с наклонённой тележкой."
    }
  },
  {
    "id": "vertical-019-r-400c",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿Qué dirección debe seguir al llegar a la intersección con esta señal?",
    "ru": "Как нужно ехать на перекрёстке с таким знаком?",
    "options": [
      "Solo de frente.",
      "Solo a la izquierda.",
      "Solo a la derecha."
    ],
    "optionsRu": [
      "Только прямо.",
      "Только налево.",
      "Только направо."
    ],
    "explanation": "Круглый синий знак с прямой стрелкой предписывает движение в указанном направлении.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.6, R-400c",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-400c.svg",
      "alt": "Синий круг. Одна белая стрелка вверх.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-r-400c.svg",
      "alt": "Синий круг. Одна белая стрелка вверх."
    }
  },
  {
    "id": "vertical-019-r-401c",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "Ante una isleta con esta señal, ¿por qué lado debe pasar?",
    "ru": "С какой стороны нужно объехать островок с таким знаком?",
    "options": [
      "Exclusivamente por la derecha.",
      "Por uno de los dos lados indicados por las flechas.",
      "Exclusivamente por la izquierda."
    ],
    "optionsRu": [
      "Только справа.",
      "С одной из двух сторон, указанных стрелками.",
      "Только слева."
    ],
    "explanation": "Две расходящиеся стрелки допускают выбор одного из обозначенных объездов островка.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.6, R-401c",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-401c.svg",
      "alt": "Синий круг. Белые стрелки расходятся вниз влево и вниз вправо.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-r-401c.svg",
      "alt": "Синий круг. Белые стрелки расходятся вниз влево и вниз вправо."
    }
  },
  {
    "id": "vertical-019-r-403a",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿A qué vehículos impide girar a la izquierda esta combinación de señal y panel en la intersección?",
    "ru": "Каким транспортным средствам это сочетание знака и таблички запрещает повернуть налево на перекрёстке?",
    "options": [
      "A todos los vehículos de motor.",
      "Solo a los camiones de más de 3.500 kg de MMA.",
      "A todos los camiones, independientemente de su MMA."
    ],
    "optionsRu": [
      "Всем механическим транспортным средствам.",
      "Только грузовикам с разрешённой максимальной массой более 3500 кг.",
      "Всем грузовикам независимо от разрешённой максимальной массы."
    ],
    "explanation": "Табличка S-880a ограничивает действие знака R-403a грузовиками. Именно им здесь предписано ехать прямо или направо.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.6, R-403a + § 3.17, S-880a",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-403a-s-880a.svg",
      "alt": "Синий круг со стрелками прямо и вправо. Под ним табличка с грузовиком.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-r-403a-s-880a.svg",
      "alt": "Синий круг со стрелками прямо и вправо. Под ним табличка с грузовиком."
    }
  },
  {
    "id": "vertical-019-r-403c",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "Ante esta señal, ¿puede seguir de frente en la intersección?",
    "ru": "Можно ли при таком знаке проехать перекрёсток прямо?",
    "options": [
      "Sí, si no hay tráfico transversal.",
      "Sí, porque las flechas son recomendaciones.",
      "No, solo se permite girar a derecha o izquierda."
    ],
    "optionsRu": [
      "Да, если нет поперечного движения.",
      "Да, поскольку стрелки имеют рекомендательный характер.",
      "Нет, разрешены только повороты направо или налево."
    ],
    "explanation": "Знак предписывает выбрать одно из двух указанных направлений, исключая движение прямо.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.6, R-403c",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-403c.svg",
      "alt": "Синий круг. Разветвлённая стрелка с концами влево и вправо.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-r-403c.svg",
      "alt": "Синий круг. Разветвлённая стрелка с концами влево и вправо."
    }
  },
  {
    "id": "vertical-019-r-406",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿Obliga esta señal sin indicación de masa al conductor de una furgoneta de mercancías de 2.500 kg de MMA a utilizar esa calzada?",
    "ru": "Обязан ли водитель грузового фургона с разрешённой максимальной массой 2500 кг ехать по этой проезжей части, если на знаке нет указания массы?",
    "options": [
      "Sí, la obligación incluye las furgonetas con independencia de su masa.",
      "No, solo es obligatorio para vehículos de más de 3.500 kg.",
      "No, si la furgoneta está vacía."
    ],
    "optionsRu": [
      "Да, требование касается фургонов независимо от массы.",
      "Нет, обязательно только для машин тяжелее 3500 кг.",
      "Нет, если фургон пустой."
    ],
    "explanation": "Без указания массы знак обязывает водителей грузовиков, седельных тягачей и фургонов ехать по этой проезжей части. Если масса указана, требование действует только при превышении этой величины разрешённой максимальной массой машины или состава.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.6, R-406",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-406.svg",
      "alt": "Синий круг. Белый силуэт грузовой машины без цифр.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-r-406.svg",
      "alt": "Синий круг. Белый силуэт грузовой машины без цифр."
    }
  },
  {
    "id": "vertical-019-r-407a",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "Conduce un turismo y no tiene autorización especial. ¿Puede tomar como atajo la vía señalizada así?",
    "ru": "Вы за рулём легкового автомобиля, специального разрешения у вас нет. Можно ли сократить путь по дороге с таким знаком?",
    "options": [
      "Sí, si mantiene una velocidad baja.",
      "Sí, cuando no circulen ciclistas.",
      "No, la vía está reservada a los ciclos."
    ],
    "optionsRu": [
      "Да, если движется медленно.",
      "Да, если велосипедистов нет.",
      "Нет, дорога предназначена для велотранспорта."
    ],
    "explanation": "Дорога со знаком R-407a предназначена для велотранспорта, а обычному легковому автомобилю пользоваться ею запрещено.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.6, R-407a",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-407a.svg",
      "alt": "Синий круг. Велосипед с педалями.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-r-407a.svg",
      "alt": "Синий круг. Велосипед с педалями."
    }
  },
  {
    "id": "vertical-019-r-407b",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿Qué conductores deben utilizar la vía señalizada de esta forma?",
    "ru": "Кто из водителей обязан пользоваться дорогой с таким знаком?",
    "options": [
      "Los de turismos.",
      "Los de motocicletas.",
      "Los de ciclomotores."
    ],
    "optionsRu": [
      "Водители легковых автомобилей.",
      "Водители мотоциклов.",
      "Водители мопедов."
    ],
    "explanation": "Дорога со знаком R-407b предназначена для мопедов. Водители мопедов обязаны ей пользоваться, другим участникам движение по ней запрещено.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.6, R-407b",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-407b.svg",
      "alt": "Синий круг. Двухколёсное транспортное средство с сиденьем и двигателем.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-r-407b.svg",
      "alt": "Синий круг. Двухколёсное транспортное средство с сиденьем и двигателем."
    }
  },
  {
    "id": "vertical-019-r-408",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿Qué debe hacer el conductor de un carro tirado por un caballo ante esta señal?",
    "ru": "Как должен поступить возница конной повозки при виде этого знака?",
    "options": [
      "Utilizar el camino señalado.",
      "Evitar el camino señalado.",
      "Utilizarlo solo si transporta mercancías."
    ],
    "optionsRu": [
      "Ехать по обозначенной дороге.",
      "Не пользоваться обозначенной дорогой.",
      "Использовать её только при перевозке груза."
    ],
    "explanation": "Знак R-408 предписывает использовать указанную дорогу транспортным средствам с животной тягой.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.6, R-408",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-408.svg",
      "alt": "Синий круг. Белая лошадь с повозкой.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-r-408.svg",
      "alt": "Синий круг. Белая лошадь с повозкой."
    }
  },
  {
    "id": "vertical-019-r-409",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿Qué indica esta señal a quien va a caballo?",
    "ru": "Что этот знак предписывает всаднику?",
    "options": [
      "Que se le recomienda utilizar el camino.",
      "Que tiene prohibido utilizar el camino.",
      "Que debe utilizar el camino reservado a las monturas."
    ],
    "optionsRu": [
      "Ему рекомендуют воспользоваться этой дорогой.",
      "Ему запрещено пользоваться этой дорогой.",
      "Он обязан ехать по дороге, отведённой для верховых животных."
    ],
    "explanation": "Всадники обязаны пользоваться этой дорогой. Остальным участникам движение по ней запрещено.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.6, R-409",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-409.svg",
      "alt": "Синий круг. Лошадь с всадником.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-r-409.svg",
      "alt": "Синий круг. Лошадь с всадником."
    }
  },
  {
    "id": "vertical-019-r-412",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "Su turismo ya lleva neumáticos especiales de nieve adecuados. ¿Exige esta señal que monte además cadenas?",
    "ru": "На автомобиле уже установлены подходящие специальные шины для снега. Требует ли этот знак дополнительно установить цепи?",
    "options": [
      "Sí, siempre se exigen ambas cosas.",
      "No, esos neumáticos son una alternativa admitida.",
      "Sí, salvo que el vehículo sea de tracción trasera."
    ],
    "optionsRu": [
      "Да, всегда нужны и шины, и цепи.",
      "Нет, такие шины являются допустимой альтернативой.",
      "Да, кроме заднеприводных автомобилей."
    ],
    "explanation": "R-412 допускает специальные шины для снега как альтернативу цепям или другим разрешённым противоскользящим устройствам. Если выбраны цепи или устройства, они должны действовать хотя бы на одно колесо с каждой стороны одной ведущей оси.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.6, R-412",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-412.svg",
      "alt": "Синий круг. Белая шина с чёрными перекрёстными звеньями.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-r-412.svg",
      "alt": "Синий круг. Белая шина с чёрными перекрёстными звеньями."
    }
  },
  {
    "id": "vertical-019-r-414",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "Un vehículo transporta mercancías peligrosas y debe ir señalizado como tal. ¿Qué indica este disco a su conductor?",
    "ru": "Автомобиль перевозит опасные грузы и должен иметь соответствующие обозначения. Что предписывает водителю этот знак?",
    "options": [
      "Debe utilizar la calzada indicada.",
      "Tiene prohibido acceder a esa calzada.",
      "Puede elegir cualquier itinerario sin atender a la señal."
    ],
    "optionsRu": [
      "Ехать по обозначенной проезжей части.",
      "Не въезжать на эту проезжую часть.",
      "Выбрать любой маршрут по своему усмотрению."
    ],
    "explanation": "Синий круг R-414 обязывает водителей таких машин ехать по указанной проезжей части. Запрет въезда обозначается знаком R-108 с красной каймой.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.6, R-414",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-414.svg",
      "alt": "Синий круг. Белый силуэт с оранжевым прямоугольником.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-r-414.svg",
      "alt": "Синий круг. Белый силуэт с оранжевым прямоугольником."
    }
  },
  {
    "id": "vertical-019-r-415",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "Un vehículo transporta 1.100 litros de un producto que puede contaminar el agua. ¿Qué exige la señal a su conductor?",
    "ru": "Водитель перевозит 1100 л вещества, способного загрязнить воду. Чего требует от него этот знак?",
    "options": [
      "Evitar la calzada señalizada.",
      "Circular por la calzada señalizada.",
      "Elegir la calzada según la masa del vehículo exclusivamente."
    ],
    "optionsRu": [
      "Не въезжать на обозначенную проезжую часть.",
      "Двигаться по обозначенной проезжей части.",
      "Выбирать проезжую часть только по массе автомобиля."
    ],
    "explanation": "R-415 требует использовать обозначенную дорогу при перевозке более 1000 литров веществ, способных загрязнять воду.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.6, R-415",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-415.svg",
      "alt": "Синий круг. Оранжевая цистерна над белыми волнами.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-r-415.svg",
      "alt": "Синий круг. Оранжевая цистерна над белыми волнами."
    }
  },
  {
    "id": "vertical-019-r-416",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿Qué vehículos deben utilizar esta calzada por la clase de mercancía que transportan?",
    "ru": "Какие транспортные средства обязаны ехать по этой проезжей части из-за вида перевозимого груза?",
    "options": [
      "Los que transportan productos refrigerados en vehículos frigoríficos.",
      "Los que llevan mercancías explosivas o fácilmente inflamables y deben ir señalizados como tales.",
      "Los que transportan mercancías de cualquier clase en un remolque."
    ],
    "optionsRu": [
      "Машины, перевозящие охлаждённые продукты в рефрижераторах.",
      "Машины, которые перевозят взрывчатые или легковоспламеняющиеся грузы и должны иметь соответствующие обозначения.",
      "Машины, перевозящие в прицепе любые грузы."
    ],
    "explanation": "R-416 обязывает ехать по указанной проезжей части при перевозке взрывчатых или легковоспламеняющихся грузов, если транспортное средство должно иметь специальные обозначения.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.6, R-416",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-r-416.svg",
      "alt": "Синий круг. Белый силуэт с чёрным пламенем на оранжевом фоне.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-r-416.svg",
      "alt": "Синий круг. Белый силуэт с чёрным пламенем на оранжевом фоне."
    }
  },
  {
    "id": "vertical-019-s-108",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿Qué encontrará en el lugar indicado por esta señal de servicio?",
    "ru": "Что находится в месте, обозначенном этим знаком сервиса?",
    "options": [
      "Una fuente de agua.",
      "Una estación de lavado de vehículos.",
      "Un surtidor de carburante."
    ],
    "optionsRu": [
      "Источник воды.",
      "Автомойку.",
      "Топливную колонку."
    ],
    "explanation": "S-108 обозначает источник воды. Сам знак не сообщает, пригодна ли вода для питья.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.10, S-108",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-108.svg",
      "alt": "Синий щит. Чёрная колонка с краном и чашей.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-s-108.svg",
      "alt": "Синий щит. Чёрная колонка с краном и чашей."
    }
  },
  {
    "id": "vertical-019-s-9",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "Si las condiciones de la vía, del tráfico y del tiempo son favorables, ¿cómo debe interpretar esta señal?",
    "ru": "Как понимать этот знак при хорошей погоде, благоприятных дорожных условиях и свободном движении?",
    "options": [
      "Es obligatorio circular entre 70 y 90 km/h.",
      "Se aconseja circular entre 70 y 90 km/h.",
      "El mínimo obligatorio es 70 km/h y el máximo aconsejado es 90 km/h."
    ],
    "optionsRu": [
      "Ехать со скоростью от 70 до 90 км/ч обязательно.",
      "Рекомендуется ехать со скоростью от 70 до 90 км/ч.",
      "Обязательный минимум составляет 70 км/ч, рекомендованный максимум — 90 км/ч."
    ],
    "explanation": "Диапазон от 70 до 90 км/ч рекомендован при благоприятных условиях. Обязательные ограничения скорости сохраняются.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.8, S-9",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-9.svg",
      "alt": "Синий щит. Белые числа 70 и 90 через дефис.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-s-9.svg",
      "alt": "Синий щит. Белые числа 70 и 90 через дефис."
    }
  },
  {
    "id": "vertical-019-s-10",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿Qué efecto tiene este cartel sobre un intervalo de velocidad aconsejado anteriormente?",
    "ru": "Как этот знак влияет на ранее рекомендованный диапазон скоростей?",
    "options": [
      "El intervalo pasa a ser obligatorio.",
      "El intervalo deja de aplicarse.",
      "El valor superior pasa a ser la velocidad mínima."
    ],
    "optionsRu": [
      "Диапазон становится обязательным.",
      "Диапазон перестаёт действовать.",
      "Верхнее значение становится минимальной скоростью."
    ],
    "explanation": "С этого места ранее обозначенный рекомендуемый диапазон скоростей больше не действует.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.8, S-10",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-10.svg",
      "alt": "Синий щит. Числа 70 и 90 перечёркнуты красной полосой.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-s-10.svg",
      "alt": "Синий щит. Числа 70 и 90 перечёркнуты красной полосой."
    }
  },
  {
    "id": "vertical-019-s-11a",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿Cómo se organiza la circulación en la calzada que indica este cartel?",
    "ru": "Как организовано движение на проезжей части, обозначенной этим знаком?",
    "options": [
      "Dos carriles en sentidos opuestos.",
      "Dos carriles reversibles.",
      "Dos carriles en el mismo sentido."
    ],
    "optionsRu": [
      "Две полосы во встречных направлениях.",
      "Две реверсивные полосы.",
      "Две полосы в одном направлении."
    ],
    "explanation": "Обе полосы предназначены для движения в одном направлении. Движение навстречу стрелкам запрещено.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.8, S-11a",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-11a.svg",
      "alt": "Синий щит. Две параллельные стрелки вверх.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-s-11a.svg",
      "alt": "Синий щит. Две параллельные стрелки вверх."
    }
  },
  {
    "id": "vertical-019-s-12a",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "Desde su posición, ¿en qué sentido prohíbe esta señal circular por la calle transversal?",
    "ru": "В каком направлении, если смотреть с вашей позиции, этот знак запрещает ехать по пересекающей улице?",
    "options": [
      "Hacia la derecha.",
      "En ambos sentidos.",
      "Hacia la izquierda."
    ],
    "optionsRu": [
      "Направо.",
      "В обоих направлениях.",
      "Налево."
    ],
    "explanation": "Стрелка S-12a показывает направление движения по одностороннему участку вправо. Ехать по нему влево запрещено.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.8, S-12a",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-12a.svg",
      "alt": "Синий щит. Белая стрелка вправо на прямоугольном поле.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-s-12a.svg",
      "alt": "Синий щит. Белая стрелка вправо на прямоугольном поле."
    }
  },
  {
    "id": "vertical-019-s-13",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿Qué indica este cartel azul con una figura sobre franjas?",
    "ru": "Что обозначает синий знак с фигурой человека на полосах?",
    "options": [
      "La situación de un paso para peatones.",
      "La proximidad de un paso a 200 m.",
      "El inicio de una zona peatonal."
    ],
    "optionsRu": [
      "Расположение пешеходного перехода.",
      "Приближение к переходу через 200 м.",
      "Начало пешеходной зоны."
    ],
    "explanation": "S-13 служит указателем расположения перехода, в отличие от треугольного предупреждающего знака.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.8, S-13",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-13.svg",
      "alt": "Синий щит. На белом треугольнике человек и полосы.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-s-13.svg",
      "alt": "Синий щит. На белом треугольнике человек и полосы."
    }
  },
  {
    "id": "vertical-019-s-14a",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿Qué tipo de paso señala este cartel?",
    "ru": "Какой переход обозначен этим знаком?",
    "options": [
      "Un paso inferior para peatones.",
      "Un paso para peatones a la altura de la calzada.",
      "Un paso superior para peatones."
    ],
    "optionsRu": [
      "Подземный пешеходный переход.",
      "Наземный пешеходный переход.",
      "Надземный пешеходный переход."
    ],
    "explanation": "S-14a указывает расположение надземного пешеходного перехода.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.8, S-14a",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-14a.svg",
      "alt": "Синий щит. Идущий человек и лестница с высокой ступенью слева.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-s-14a.svg",
      "alt": "Синий щит. Идущий человек и лестница с высокой ступенью слева."
    }
  },
  {
    "id": "vertical-019-s-14b",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿Dónde cruzarán la carretera los peatones que utilicen la instalación indicada?",
    "ru": "Где пройдут пешеходы, если воспользуются обозначенным переходом?",
    "options": [
      "Por encima de la calzada.",
      "Por debajo de la calzada.",
      "Por un paso de peatones al mismo nivel."
    ],
    "optionsRu": [
      "Над проезжей частью.",
      "Под проезжей частью.",
      "По наземному переходу."
    ],
    "explanation": "S-14b обозначает подземный пешеходный переход.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.8, S-14b",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-14b.svg",
      "alt": "Синий щит. Идущий человек и лестница с высокой ступенью справа.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-s-14b.svg",
      "alt": "Синий щит. Идущий человек и лестница с высокой ступенью справа."
    }
  },
  {
    "id": "vertical-019-s-14c",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿Qué tipo de paso peatonal identifica esta señal?",
    "ru": "Какой пешеходный переход обозначает этот знак?",
    "options": [
      "Un paso inferior con rampa.",
      "Un paso superior con rampa.",
      "Un paso superior solo con escaleras."
    ],
    "optionsRu": [
      "Подземный переход с пандусом.",
      "Надземный переход с пандусом.",
      "Надземный переход только с лестницей."
    ],
    "explanation": "S-14c показывает надземный пешеходный переход с пандусом.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.8, S-14c",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-14c.svg",
      "alt": "Синий щит. Человек над наклонной плоскостью с высокой стороной слева.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-s-14c.svg",
      "alt": "Синий щит. Человек над наклонной плоскостью с высокой стороной слева."
    }
  },
  {
    "id": "vertical-019-s-14f",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿Qué instalación adicional para los ciclos ofrece el paso inferior indicado?",
    "ru": "Чем оборудован этот подземный переход для перемещения велосипедов?",
    "options": [
      "Un raíl o una rampa para ciclos.",
      "Un carril reservado para circular en bicicleta.",
      "Un punto de reparación de bicicletas."
    ],
    "optionsRu": [
      "Направляющей или пандусом для велосипедов.",
      "Выделенной полосой для езды на велосипеде.",
      "Пунктом ремонта велосипедов."
    ],
    "explanation": "S-14f указывает подземный пешеходный переход с направляющей или пандусом для велосипедов.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.8, S-14f",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-14f.svg",
      "alt": "Синий щит. Человек с велосипедом и ступени, поднимающиеся вправо.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-s-14f.svg",
      "alt": "Синий щит. Человек с велосипедом и ступени, поднимающиеся вправо."
    }
  },
  {
    "id": "vertical-019-s-50a",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "En esta calzada de doble sentido, ¿dónde se añade el carril con la velocidad mínima señalizada?",
    "ru": "Где на этой дороге с двусторонним движением появляется дополнительная полоса с обозначенной минимальной скоростью?",
    "options": [
      "A la derecha, en su sentido.",
      "A la izquierda, en su sentido.",
      "En el sentido contrario."
    ],
    "optionsRu": [
      "Справа в вашем направлении.",
      "Слева в вашем направлении.",
      "Во встречном направлении."
    ],
    "explanation": "Слева по ходу движения появляется полоса, которой можно пользоваться при скорости не ниже 70 км/ч. Когда обстановка позволяет, нужно ехать по правой полосе.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.9, S-50a",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-50a.svg",
      "alt": "Синий щит. Встречная стрелка слева, справа две стрелки вверх и число 70 в синем круге.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-s-50a.svg",
      "alt": "Синий щит. Встречная стрелка слева, справа две стрелки вверх и число 70 в синем круге."
    }
  },
  {
    "id": "vertical-019-s-52b",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿Qué cambio de carriles anuncia esta señal en una calzada de doble sentido?",
    "ru": "Как изменяется число полос на этой дороге с двусторонним движением?",
    "options": [
      "Termina el carril derecho de su sentido.",
      "Termina el carril del sentido contrario.",
      "Termina el carril izquierdo de su sentido."
    ],
    "optionsRu": [
      "Заканчивается правая попутная полоса.",
      "Заканчивается встречная полоса.",
      "Заканчивается левая попутная полоса."
    ],
    "explanation": "В вашем направлении заканчивается левая полоса. Тем, кто по ней едет, нужно перестроиться вправо.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.9, S-52b",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-52b.svg",
      "alt": "Синий щит. Слева стрелка вниз, посередине линия соединяется с правой стрелкой вверх.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-s-52b.svg",
      "alt": "Синий щит. Слева стрелка вниз, посередине линия соединяется с правой стрелкой вверх."
    }
  },
  {
    "id": "vertical-019-s-105c",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿Qué combustible suministra el surtidor indicado?",
    "ru": "Каким топливом можно заправиться на обозначенной колонке?",
    "options": [
      "Gas natural comprimido.",
      "Gas licuado de petróleo.",
      "Hidrógeno."
    ],
    "optionsRu": [
      "Сжатым природным газом.",
      "Сжиженным нефтяным газом.",
      "Водородом."
    ],
    "explanation": "S-105c обозначает наличие заправки сжиженным нефтяным газом, который отличается от природного газа.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.10, S-105c",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-105c.svg",
      "alt": "Синий щит. Синяя колонка с буквами GLP.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-s-105c.svg",
      "alt": "Синий щит. Синяя колонка с буквами GLP."
    }
  },
  {
    "id": "vertical-019-s-105d",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿Qué dos servicios anuncia la señal de la figura?",
    "ru": "Какие две услуги обозначает этот знак?",
    "options": [
      "Repostaje de carburante y lavado.",
      "Recarga eléctrica y reparación de vehículos.",
      "Repostaje de carburante y recarga eléctrica."
    ],
    "optionsRu": [
      "Заправку топливом и мойку.",
      "Электрозарядку и ремонт автомобилей.",
      "Заправку топливом и электрическую зарядку."
    ],
    "explanation": "Комбинированный щит S-105d сообщает о заправочной станции с электрической зарядкой.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.10, S-105d",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-105d.svg",
      "alt": "Синий щит. Чёрная колонка и зелёная стойка EV.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-s-105d.svg",
      "alt": "Синий щит. Чёрная колонка и зелёная стойка EV."
    }
  },
  {
    "id": "vertical-019-s-105e",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿Qué instalación anuncia este cartel de servicio?",
    "ru": "Какой объект обозначен этим знаком сервиса?",
    "options": [
      "Una estación de suministro de GLP.",
      "Un taller de reparación de baterías.",
      "Una estación de recarga eléctrica."
    ],
    "optionsRu": [
      "Станцию заправки сжиженным газом.",
      "Мастерскую ремонта аккумуляторов.",
      "Зарядную станцию для электромобилей."
    ],
    "explanation": "Знак S-105e обозначает место электрической зарядки транспортных средств.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.10, S-105e",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-105e.svg",
      "alt": "Синий щит. Зелёная стойка с буквами EV и вилкой.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-s-105e.svg",
      "alt": "Синий щит. Зелёная стойка с буквами EV и вилкой."
    }
  },
  {
    "id": "vertical-019-s-105f",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "Además de carburante convencional y recarga eléctrica, ¿qué otro suministro anuncia este cartel?",
    "ru": "Какой дополнительный вид заправки, помимо обычного топлива и электрозарядки, обозначен этим щитом?",
    "options": [
      "GLP o autogás.",
      "Hidrógeno.",
      "Gas natural comprimido."
    ],
    "optionsRu": [
      "Сжиженный нефтяной газ или автогаз.",
      "Водород.",
      "Сжатый природный газ."
    ],
    "explanation": "S-105f указывает на возможность заправиться обычным топливом и сжиженным нефтяным газом, а также зарядить электромобиль.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.10, S-105f",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-105f.svg",
      "alt": "Синий щит. Три символа, буквы GLP и EV.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-s-105f.svg",
      "alt": "Синий щит. Три символа, буквы GLP и EV."
    }
  },
  {
    "id": "vertical-019-s-106",
    "chapter": 8,
    "subtopic": "Дорожные знаки: предупреждения, ограничения, направления и сервис",
    "es": "¿Qué servicios encontrará en el lugar indicado por este cartel?",
    "ru": "Какие услуги доступны в месте, обозначенном этим знаком?",
    "options": [
      "Inspección técnica y aparcamiento.",
      "Taller de reparación y surtidor de carburante.",
      "Reparación de vehículos y recarga eléctrica."
    ],
    "optionsRu": [
      "Технический осмотр и стоянку.",
      "Ремонтную мастерскую и заправку топливом.",
      "Ремонт автомобилей и электрозарядку."
    ],
    "explanation": "S-106 указывает объект, где имеются и ремонтная мастерская, и топливная заправка.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "article": "RGC, anexo I, 5.1, tomo I, § 3.10, S-106",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.40.0",
    "status": "published",
    "illustration": {
      "src": "figures/catalog-s-106.svg",
      "alt": "Синий щит. Два белых поля с инструментом и колонкой.",
      "solution": false
    },
    "artworkRevision": "0.40.0",
    "visualReview": {
      "src": "figures/catalog-s-106.svg",
      "alt": "Синий щит. Два белых поля с инструментом и колонкой."
    }
  },
  {
    "id": "signal020-fixed",
    "chapter": 8,
    "subtopic": "Ограждающие устройства",
    "es": "¿Puede cruzar la delimitación fija de la figura para acortar un giro?",
    "ru": "Можно ли пересечь обозначенную на рисунке границу, чтобы сократить путь при повороте?",
    "options": [
      "Sí, si no hay tráfico.",
      "No, el paso está prohibido.",
      "Sí, si se circula despacio."
    ],
    "optionsRu": [
      "Да, если нет движения.",
      "Нет, проезд запрещён.",
      "Да, на малой скорости."
    ],
    "explanation": "Стационарное ограждение запрещает проезд на отделённую им дорогу или её часть.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A3",
    "article": "RGC, anexo I, 3.1.1, 1.º",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.41.0",
    "status": "published",
    "illustration": {
      "src": "figures/signal020-fixed.svg",
      "alt": "Секция из чередующихся красных и белых блоков.",
      "solution": false
    },
    "artworkRevision": "0.41.0",
    "visualReview": {
      "src": "figures/signal020-fixed.svg",
      "alt": "Секция из чередующихся красных и белых блоков."
    }
  },
  {
    "id": "signal020-mobile",
    "chapter": 8,
    "subtopic": "Ограждающие устройства",
    "es": "La barrera móvil de acceso a un recinto está bajada. ¿Cómo debe actuar?",
    "ru": "Шлагбаум на въезде на территорию опущен. Как поступить?",
    "options": [
      "Esperar a que permita el paso.",
      "Pasar por el hueco lateral.",
      "Avanzar si no se ve ningún empleado."
    ],
    "optionsRu": [
      "Дождаться открытия проезда.",
      "Проехать через боковой просвет.",
      "Проехать, если не видно сотрудника."
    ],
    "explanation": "Опущенный поперёк проезжей части шлагбаум временно запрещает проезд.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A3",
    "article": "RGC, anexo I, 3.1.1, 2.º",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.41.0",
    "status": "published",
    "illustration": {
      "src": "figures/signal020-mobile.svg",
      "alt": "Поперечная красно-белая планка на въезде.",
      "solution": false
    },
    "artworkRevision": "0.41.0",
    "visualReview": {
      "src": "figures/signal020-mobile.svg",
      "alt": "Поперечная красно-белая планка на въезде."
    }
  },
  {
    "id": "signal020-temporary-panel",
    "chapter": 8,
    "subtopic": "Ограждающие устройства",
    "es": "¿Qué indica el panel provisional de la imagen?",
    "ru": "Что означает временный щит на рисунке?",
    "options": [
      "Recomienda un itinerario alternativo.",
      "Permite pasar por cualquiera de los dos lados.",
      "Prohíbe pasar de frente e indica por dónde continuar."
    ],
    "optionsRu": [
      "Рекомендует альтернативный маршрут.",
      "Разрешает объезд с любой стороны.",
      "Запрещает проезд прямо и указывает, куда ехать."
    ],
    "explanation": "Временный направляющий щит запрещает проезд через перекрытый участок и показывает направление движения. Здесь нужно объехать его слева.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A3",
    "article": "RGC, anexo I, 3.1.1, 3.º",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.41.0",
    "status": "published",
    "illustration": {
      "src": "figures/signal020-temporary-panel.svg",
      "alt": "На белом щите четыре красных угла вершинами влево.",
      "solution": false
    },
    "artworkRevision": "0.41.0",
    "visualReview": {
      "src": "figures/signal020-temporary-panel.svg",
      "alt": "На белом щите четыре красных угла вершинами влево."
    }
  },
  {
    "id": "signal020-yellow-lights",
    "chapter": 8,
    "subtopic": "Ограждающие устройства",
    "es": "En una obra, varias luces amarillas delimitan una zona. ¿Puede cruzar la línea imaginaria que las une?",
    "ru": "На ремонтируемом участке ряд жёлтых огней ограничивает зону. Можно ли пересечь воображаемую линию между ними?",
    "options": [
      "Sí, cuando sean fijas.",
      "Sí, cuando sean intermitentes.",
      "No, tanto si son fijas como si parpadean."
    ],
    "optionsRu": [
      "Да, если огни горят постоянно.",
      "Да, если огни мигают.",
      "Нет, ни при постоянном свете, ни при мигании."
    ],
    "explanation": "И постоянные, и мигающие жёлтые огни такого ограждения запрещают пересечение линии между ними.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A3",
    "article": "RGC, anexo I, 3.1.1, 6.º",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.41.0",
    "status": "published",
    "illustration": {
      "src": "figures/signal020-yellow-lights.svg",
      "alt": "Ряд оградительных стоек с жёлтыми огнями.",
      "solution": false
    },
    "artworkRevision": "0.41.0",
    "visualReview": {
      "src": "figures/signal020-yellow-lights.svg",
      "alt": "Ряд оградительных стоек с жёлтыми огнями."
    }
  },
  {
    "id": "signal020-vertex",
    "chapter": 8,
    "subtopic": "Направляющие устройства",
    "es": "¿Qué punto de la vía identifica el dispositivo de la imagen?",
    "ru": "Какое место обозначает устройство на рисунке?",
    "options": [
      "La separación de dos corrientes de circulación.",
      "El comienzo de una zona de estacionamiento.",
      "El punto de control de velocidad."
    ],
    "optionsRu": [
      "Разделение двух транспортных потоков.",
      "Начало зоны стоянки.",
      "Место контроля скорости."
    ],
    "explanation": "Полукруглый указатель с двумя симметричными световозвращающими треугольниками обозначает точку разделения двух транспортных потоков.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A3",
    "article": "RGC, anexo I, 3.1.2, 1.º",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.41.0",
    "status": "published",
    "illustration": {
      "src": "figures/signal020-vertex.svg",
      "alt": "Зелёный полукруглый указатель с белыми треугольниками.",
      "solution": false
    },
    "artworkRevision": "0.41.0",
    "visualReview": {
      "src": "figures/signal020-vertex.svg",
      "alt": "Зелёный полукруглый указатель с белыми треугольниками."
    }
  },
  {
    "id": "signal020-edge",
    "chapter": 8,
    "subtopic": "Направляющие устройства",
    "es": "¿Para qué sirven principalmente estos postes reflectantes en una carretera de noche?",
    "ru": "Для чего ночью служат изображённые на рисунке световозвращающие столбики?",
    "options": [
      "Para señalar el límite de velocidad.",
      "Para reconocer los bordes de la carretera.",
      "Para identificar las salidas de emergencia."
    ],
    "optionsRu": [
      "Для обозначения ограничения скорости.",
      "Для обозначения краёв дороги.",
      "Для обозначения аварийных выходов."
    ],
    "explanation": "Краевые столбики улучшают восприятие границ дороги при плохой видимости.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A3",
    "article": "RGC, anexo I, 3.1.2, 2.º",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.41.0",
    "status": "published",
    "illustration": {
      "src": "figures/signal020-edge.svg",
      "alt": "Белые столбики с чёрными вставками по обе стороны дороги.",
      "solution": false
    },
    "artworkRevision": "0.41.0",
    "visualReview": {
      "src": "figures/signal020-edge.svg",
      "alt": "Белые столбики с чёрными вставками по обе стороны дороги."
    }
  },
  {
    "id": "signal020-curve-panels",
    "chapter": 8,
    "subtopic": "Направляющие устройства",
    "es": "¿Qué indican los paneles permanentes de la imagen?",
    "ru": "На что указывают постоянные направляющие щиты на рисунке?",
    "options": [
      "La distancia hasta el final de las obras.",
      "El trazado de la curva y la reducción de velocidad necesaria.",
      "El límite obligatorio de velocidad en la curva."
    ],
    "optionsRu": [
      "Расстояние до конца дорожных работ.",
      "Направление поворота и необходимое снижение скорости.",
      "Обязательное ограничение скорости на повороте."
    ],
    "explanation": "Щиты показывают направление и очертания поворота, помогая оценить необходимое снижение скорости.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A3",
    "article": "RGC, anexo I, 3.1.2, 3.º",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.41.0",
    "status": "published",
    "illustration": {
      "src": "figures/signal020-curve-panels.svg",
      "alt": "Белые углы на синих щитах у изгиба дороги.",
      "solution": false
    },
    "artworkRevision": "0.41.0",
    "visualReview": {
      "src": "figures/signal020-curve-panels.svg",
      "alt": "Белые углы на синих щитах у изгиба дороги."
    }
  },
  {
    "id": "signal020-road-studs",
    "chapter": 8,
    "subtopic": "Направляющие устройства",
    "es": "¿Para qué sirven principalmente los captafaros retrorreflectantes del pavimento?",
    "ru": "Для чего прежде всего нужны световозвращатели на дорожном покрытии?",
    "options": [
      "Para distinguir el trazado cuando hay poca luz.",
      "Para prohibir cualquier cambio de carril.",
      "Para indicar la distancia hasta una salida."
    ],
    "optionsRu": [
      "Чтобы различать очертания дороги при слабом освещении.",
      "Чтобы запретить любые перестроения.",
      "Чтобы показать расстояние до съезда."
    ],
    "explanation": "Отражённый свет улучшает зрительное ориентирование по дороге.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A3",
    "article": "RGC, anexo I, 3.1.2, 4.º",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.41.0",
    "status": "published",
    "illustration": {
      "src": "figures/signal020-road-studs.svg",
      "alt": "Небольшие световозвращатели на покрытии ночью.",
      "solution": false
    },
    "artworkRevision": "0.41.0",
    "visualReview": {
      "src": "figures/signal020-road-studs.svg",
      "alt": "Небольшие световозвращатели на покрытии ночью."
    }
  },
  {
    "id": "signal020-vertical-panels",
    "chapter": 8,
    "subtopic": "Направляющие устройства",
    "es": "¿Qué puede indicar el panel de franjas diagonales junto a la entrada de un túnel?",
    "ru": "Что может обозначать щит с наклонными полосами у въезда в тоннель?",
    "options": [
      "Un obstáculo próximo o un estrechamiento.",
      "Una obligación de detener el motor.",
      "Una zona de descanso."
    ],
    "optionsRu": [
      "Близкое препятствие или сужение.",
      "Обязанность заглушить двигатель.",
      "Зону отдыха."
    ],
    "explanation": "Вертикальные щиты помогают заметить препятствия около дорожного полотна и сужения.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A3",
    "article": "RGC, anexo I, 3.1.2, 6.º",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.41.0",
    "status": "published",
    "illustration": {
      "src": "figures/signal020-vertical-panels.svg",
      "alt": "Щиты с белыми и синими полосами у портала тоннеля.",
      "solution": false
    },
    "artworkRevision": "0.41.0",
    "visualReview": {
      "src": "figures/signal020-vertical-panels.svg",
      "alt": "Щиты с белыми и синими полосами у портала тоннеля."
    }
  },
  {
    "id": "signal020-cylinders",
    "chapter": 8,
    "subtopic": "Направляющие устройства",
    "es": "¿Para qué sirven las balizas cilíndricas de la imagen?",
    "ru": "Для чего служат цилиндрические столбики на рисунке?",
    "options": [
      "Indicar una velocidad máxima concreta.",
      "Conceder prioridad a quien sale.",
      "Orientar y servir de referencia a los conductores."
    ],
    "optionsRu": [
      "Указывать конкретную максимальную скорость.",
      "Предоставлять приоритет выезжающим.",
      "Направлять водителей и служить ориентиром."
    ],
    "explanation": "Цилиндрические элементы помогают ориентироваться в местах разделения и слияния потоков.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A3",
    "article": "RGC, anexo I, 3.1.2, 7.º",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.41.0",
    "status": "published",
    "illustration": {
      "src": "figures/signal020-cylinders.svg",
      "alt": "Зелёные цилиндры с белыми полосами у развилки.",
      "solution": false
    },
    "artworkRevision": "0.41.0",
    "visualReview": {
      "src": "figures/signal020-cylinders.svg",
      "alt": "Зелёные цилиндры с белыми полосами у развилки."
    }
  },
  {
    "id": "signal020-fog-amber",
    "chapter": 8,
    "subtopic": "Направляющие устройства",
    "es": "¿Qué indica la luz ámbar fija de este sistema de balizamiento para niebla intensa?",
    "ru": "Что означает постоянный янтарный огонь специальной системы ориентирования в густом тумане?",
    "options": [
      "El paso de un vehículo por el detector.",
      "El sentido y la delimitación de la vía.",
      "Una orden general de detenerse."
    ],
    "optionsRu": [
      "Проезд автомобиля через датчик.",
      "Направление движения и границы дороги.",
      "Общую команду остановиться."
    ],
    "explanation": "В густом тумане янтарный огонь обозначает направление и границы дороги. Такая система помогает водителю выбирать безопасную дистанцию.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A3",
    "article": "RGC, anexo I, 3.1.2, 8.º",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.41.0",
    "status": "published",
    "illustration": {
      "src": "figures/signal020-fog-amber.svg",
      "alt": "У дороги в тумане устройство с янтарным световым полем.",
      "solution": false
    },
    "artworkRevision": "0.41.0",
    "visualReview": {
      "src": "figures/signal020-fog-amber.svg",
      "alt": "У дороги в тумане устройство с янтарным световым полем."
    }
  },
  {
    "id": "signal020-fog-red",
    "chapter": 8,
    "subtopic": "Направляющие устройства",
    "es": "En el balizamiento especial para niebla intensa, ¿qué indica la luz roja fija del dispositivo de la figura?",
    "ru": "Что означает постоянный красный огонь показанного устройства специальной системы ориентирования в густом тумане?",
    "options": [
      "El cierre total de la calzada.",
      "La delimitación de la vía.",
      "El paso de un vehículo."
    ],
    "optionsRu": [
      "Полное закрытие проезжей части.",
      "Границы дороги.",
      "Проезд автомобиля."
    ],
    "explanation": "В этой системе красный огонь отмечает проезд автомобиля и помогает оценить дистанцию до него.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A3",
    "article": "RGC, anexo I, 3.1.2, 8.º",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.41.0",
    "status": "published",
    "illustration": {
      "src": "figures/signal020-fog-red.svg",
      "alt": "У дороги в тумане устройство с красным световым полем.",
      "solution": false
    },
    "artworkRevision": "0.41.0",
    "visualReview": {
      "src": "figures/signal020-fog-red.svg",
      "alt": "У дороги в тумане устройство с красным световым полем."
    }
  },
  {
    "id": "signal020-snow-poles",
    "chapter": 8,
    "subtopic": "Направляющие устройства",
    "es": "Tras una nevada, ¿para qué sirven los jalones altos de la imagen?",
    "ru": "Для чего после снегопада нужны высокие вехи на рисунке?",
    "options": [
      "Para delimitar la plataforma cubierta de nieve.",
      "Para señalar la altura máxima de los vehículos.",
      "Para marcar la distancia a la siguiente curva."
    ],
    "optionsRu": [
      "Для обозначения границ заснеженного полотна.",
      "Для обозначения предельной высоты транспорта.",
      "Для обозначения расстояния до поворота."
    ],
    "explanation": "Вехи позволяют ориентироваться, когда снег скрывает границы дороги.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A3",
    "article": "RGC, anexo I, 3.1.2, 9.º",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.41.0",
    "status": "published",
    "illustration": {
      "src": "figures/signal020-snow-poles.svg",
      "alt": "Красно-белые вехи над слоем снега.",
      "solution": false
    },
    "artworkRevision": "0.41.0",
    "visualReview": {
      "src": "figures/signal020-snow-poles.svg",
      "alt": "Красно-белые вехи над слоем снега."
    }
  },
  {
    "id": "signal020-rumble",
    "chapter": 8,
    "subtopic": "Направляющие устройства",
    "es": "Al pisar una guía sonora longitudinal nota vibraciones. ¿Cuál es su finalidad?",
    "ru": "При наезде на продольную шумовую полосу чувствуется вибрация. Для чего нужна такая полоса?",
    "options": [
      "Marcar un punto de frenado obligatorio.",
      "Advertir de una desviación involuntaria de la trayectoria.",
      "Señalar el comienzo de un carril reservado."
    ],
    "optionsRu": [
      "Обозначить место обязательного торможения.",
      "Предупредить о непреднамеренном отклонении от траектории.",
      "Указать начало выделенной полосы."
    ],
    "explanation": "Шум или вибрация привлекают внимание при непреднамеренном смещении автомобиля.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A3",
    "article": "RGC, anexo I, 3.1.2, 10.º",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.41.0",
    "status": "published",
    "illustration": {
      "src": "figures/signal020-rumble.svg",
      "alt": "У кромки покрытия виден ряд коротких углублений.",
      "solution": false
    },
    "artworkRevision": "0.41.0",
    "visualReview": {
      "src": "figures/signal020-rumble.svg",
      "alt": "У кромки покрытия виден ряд коротких углублений."
    }
  },
  {
    "id": "signal020-windsock",
    "chapter": 8,
    "subtopic": "Средства ориентирования на дороге",
    "es": "¿Qué información añade la manga de viento a la señal de peligro por viento transversal?",
    "ru": "Что показывает ветроуказатель, дополняющий знак опасного бокового ветра?",
    "options": [
      "La presencia, dirección e intensidad del viento.",
      "La distancia hasta el final del tramo expuesto.",
      "La velocidad máxima legal."
    ],
    "optionsRu": [
      "Наличие, направление и силу ветра.",
      "Расстояние до конца открытого участка.",
      "Разрешённую максимальную скорость."
    ],
    "explanation": "Ветроуказатель позволяет оценить ветер, в том числе порывистый.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A3",
    "article": "RGC, anexo I, 3.1.3, 1.º",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.41.0",
    "status": "published",
    "illustration": {
      "src": "figures/signal020-windsock.svg",
      "alt": "Полосатый тканевый конус на мачте у дороги.",
      "solution": false
    },
    "artworkRevision": "0.41.0",
    "visualReview": {
      "src": "figures/signal020-windsock.svg",
      "alt": "Полосатый тканевый конус на мачте у дороги."
    }
  },
  {
    "id": "signal020-clearance",
    "chapter": 8,
    "subtopic": "Средства ориентирования на дороге",
    "es": "¿Para qué sirve el pórtico de la imagen antes de pasar bajo un puente?",
    "ru": "Для чего перед проездом под мостом установлена такая рама?",
    "options": [
      "Para comprobar la masa por eje.",
      "Para limitar la anchura de los vehículos.",
      "Para advertir o impedir el paso a vehículos demasiado altos."
    ],
    "optionsRu": [
      "Чтобы проверить нагрузку на ось.",
      "Чтобы ограничить ширину машин.",
      "Чтобы предупредить водителей слишком высоких машин или преградить им путь."
    ],
    "explanation": "Рама предупреждает о недостаточном запасе высоты или не даёт слишком высокому транспортному средству проехать под сооружением.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A3",
    "article": "RGC, anexo I, 3.1.3, 2.º",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.41.0",
    "status": "published",
    "illustration": {
      "src": "figures/signal020-clearance.svg",
      "alt": "Красно-белая рама перед проездом под мостом.",
      "solution": false
    },
    "artworkRevision": "0.41.0",
    "visualReview": {
      "src": "figures/signal020-clearance.svg",
      "alt": "Красно-белая рама перед проездом под мостом."
    }
  },
  {
    "id": "signal020-green-studs",
    "chapter": 8,
    "subtopic": "Средства ориентирования на дороге",
    "es": "En una línea de balizas luminosas del pavimento que restringe los cambios de carril, ¿qué color permite cruzarla si se cumplen las demás normas?",
    "ru": "Световые элементы в покрытии ограничивают перестроения. При каком цвете можно пересекать их линию, если остальные правила соблюдены?",
    "options": [
      "Naranja.",
      "Verde.",
      "Rojo."
    ],
    "optionsRu": [
      "Оранжевый.",
      "Зелёный.",
      "Красный."
    ],
    "explanation": "Пересекать линию таких световых элементов можно только при зелёном свете. Оранжевый и красный этого не разрешают.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A3",
    "article": "RGC, anexo I, 3.1.4, 1.º",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.41.0",
    "status": "published",
    "illustration": {
      "src": "figures/signal020-green-studs.svg",
      "alt": "Три примера цвета огней в покрытии крупным планом.",
      "solution": false
    },
    "artworkRevision": "0.41.0",
    "visualReview": {
      "src": "figures/signal020-green-studs.svg",
      "alt": "Три примера цвета огней в покрытии крупным планом."
    }
  },
  {
    "id": "signal020-bridge-parapet",
    "chapter": 8,
    "subtopic": "Удерживающие устройства",
    "es": "¿Cómo se llama el sistema de contención que protege el borde del tablero de un puente?",
    "ru": "Как называется удерживающее ограждение на краю мостового полотна?",
    "options": [
      "Un pretil.",
      "Un hito de vértice.",
      "Un jalón de nieve."
    ],
    "optionsRu": [
      "Парапет.",
      "Указатель разделения потоков.",
      "Снеговая веха."
    ],
    "explanation": "Мостовое ограждение защищает от съезда за край моста. Такие ограждения также применяют на других подобных сооружениях.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A3",
    "article": "RGC, anexo I, 3.2, 2.º",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.41.0",
    "status": "published",
    "illustration": {
      "src": "figures/signal020-bridge-parapet.svg",
      "alt": "Ограждение вдоль края моста над водой.",
      "solution": false
    },
    "artworkRevision": "0.41.0",
    "visualReview": {
      "src": "figures/signal020-bridge-parapet.svg",
      "alt": "Ограждение вдоль края моста над водой."
    }
  },
  {
    "id": "signal020-motorcyclist-barrier",
    "chapter": 8,
    "subtopic": "Удерживающие устройства",
    "es": "¿A quién protege específicamente la pantalla inferior añadida a la barrera de la imagen?",
    "ru": "Кого специально защищает нижний экран, установленный под дорожным ограждением на рисунке?",
    "options": [
      "A los usuarios de vehículos de dos ruedas.",
      "A los conductores de autobuses.",
      "A los conductores de maquinaria agrícola."
    ],
    "optionsRu": [
      "Пользователей двухколёсного транспорта.",
      "Водителей автобусов.",
      "Водителей сельскохозяйственной техники."
    ],
    "explanation": "Нижний экран ограждения защищает людей на двухколёсных транспортных средствах, в частности мотоциклистов.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A3",
    "article": "RGC, anexo I, 3.2, 3.º",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.41.0",
    "status": "published",
    "illustration": {
      "src": "figures/signal020-motorcyclist-barrier.svg",
      "alt": "Под металлическим барьером закреплён сплошной нижний экран.",
      "solution": false
    },
    "artworkRevision": "0.41.0",
    "visualReview": {
      "src": "figures/signal020-motorcyclist-barrier.svg",
      "alt": "Под металлическим барьером закреплён сплошной нижний экран."
    }
  },
  {
    "id": "signal020-impact-cushion",
    "chapter": 8,
    "subtopic": "Удерживающие устройства",
    "es": "¿Qué función tiene el dispositivo situado al inicio de esta bifurcación?",
    "ru": "Для чего служит чёрно-жёлтое устройство в начале развилки на рисунке?",
    "options": [
      "Separar los sentidos en un carril reversible.",
      "Indicar qué ramal tiene prioridad.",
      "Contener el vehículo que impacte contra el dispositivo."
    ],
    "optionsRu": [
      "Разделять направления движения на реверсивной полосе.",
      "Указывать, у какой ветви дороги преимущество.",
      "Удержать машину при столкновении с устройством."
    ],
    "explanation": "В начале развилки установлен гаситель удара. Он рассчитан на удержание транспортного средства при столкновении с ним.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A3",
    "article": "RGC, anexo I, 3.2, 4.º",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.41.0",
    "status": "published",
    "illustration": {
      "src": "figures/signal020-impact-cushion.svg",
      "alt": "Многосекционное устройство с чёрно-жёлтым торцом на развилке.",
      "solution": false
    },
    "artworkRevision": "0.41.0",
    "visualReview": {
      "src": "figures/signal020-impact-cushion.svg",
      "alt": "Многосекционное устройство с чёрно-жёлтым торцом на развилке."
    }
  },
  {
    "id": "signal020-agent-other",
    "chapter": 8,
    "subtopic": "Сигналы регулировщиков",
    "es": "Ante un derrumbe, un agente le da una indicación clara con un gesto distinto de los habituales. ¿Puede emplearlo si la situación lo exige?",
    "ru": "Из-за обвала регулировщик даёт вам понятное указание нестандартным жестом. Вправе ли он так поступить, если обстановка этого требует?",
    "options": [
      "Solo si lo acompaña de un silbido.",
      "Sí, si la indicación es clara.",
      "No, solo puede utilizar las señales habituales."
    ],
    "optionsRu": [
      "Только одновременно со свистком.",
      "Да, если указание однозначно.",
      "Нет, он обязан ограничиться стандартными сигналами."
    ],
    "explanation": "Если этого требуют обстоятельства, регулировщик может дать другое ясно выраженное указание.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A1",
    "article": "RGC, anexo I, 1.1.f",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.41.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяются условия применения нестандартного жеста. Конкретное движение руки не задано."
    }
  },
  {
    "id": "signal020-agent-line",
    "chapter": 8,
    "subtopic": "Сигналы регулировщиков",
    "es": "Fuera de una intersección, un agente levanta el brazo verticalmente. Puede parar con seguridad y hay una línea de detención antes del agente. Si no le indica otro lugar, ¿dónde debe detenerse?",
    "ru": "Вне перекрёстка регулировщик поднял руку вертикально. Перед ним есть стоп-линия, остановиться безопасно. Где нужно остановиться, если он не указал другое место?",
    "options": [
      "Después de la línea, a mitad de camino entre esta y el agente.",
      "Junto al agente, rebasando la línea.",
      "Antes de la línea de detención."
    ],
    "optionsRu": [
      "За стоп-линией, посередине между ней и регулировщиком.",
      "У регулировщика, проехав за линию.",
      "Перед стоп-линией."
    ],
    "explanation": "При таком жесте остановитесь перед ближайшей стоп-линией. Если её нет, вне перекрёстка останавливаются непосредственно перед регулировщиком. Затем он может указать другое место.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A1",
    "article": "RGC, anexo I, 1.1.a",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.41.0",
    "status": "published",
    "illustration": {
      "src": "figures/signal020-agent-line.svg",
      "alt": "Сотрудник с поднятой рукой, перед ним поперечная белая линия.",
      "solution": false
    },
    "artworkRevision": "0.41.0",
    "visualReview": {
      "src": "figures/signal020-agent-line.svg",
      "alt": "Сотрудник с поднятой рукой, перед ним поперечная белая линия."
    }
  },
  {
    "id": "signal020-patrol-flash",
    "chapter": 8,
    "subtopic": "Сигналы регулировщиков",
    "es": "Desde el vehículo policial que le sigue, un agente le dirige una luz roja intermitente hacia delante. Hay espacio seguro a la derecha. ¿Dónde debe detener su turismo?",
    "ru": "Из следующей за вами полицейской машины сотрудник направляет вперёд мигающий красный свет. Справа есть безопасное место. Где остановить автомобиль?",
    "options": [
      "A la izquierda, delante del vehículo policial.",
      "A la derecha, después de dejar que le adelante.",
      "A la derecha, delante del vehículo policial."
    ],
    "optionsRu": [
      "Слева перед полицейской машиной.",
      "Справа, пропустив полицейскую машину вперёд.",
      "Справа перед полицейской машиной."
    ],
    "explanation": "Остановитесь справа впереди полицейской машины там, где это не создаст дополнительных помех или опасности. Следуйте указаниям сотрудника по громкоговорителю.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A1",
    "article": "RGC, anexo I, 1.2.e",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.41.0",
    "status": "published",
    "illustration": {
      "src": "figures/signal020-patrol-flash.svg",
      "alt": "Вид сверху. За легковым автомобилем едет полицейская машина с мигающим красным огнём впереди.",
      "solution": false
    },
    "artworkRevision": "0.41.0",
    "visualReview": {
      "src": "figures/signal020-patrol-flash.svg",
      "alt": "Вид сверху. За легковым автомобилем едет полицейская машина с мигающим красным огнём впереди."
    }
  },
  {
    "id": "signal020-auxiliary-event",
    "chapter": 8,
    "subtopic": "Сигналы регулировщиков",
    "es": "En una actividad no deportiva en la vía pública, ¿puede un auxiliar habilitado encargado de la seguridad usar una bandera amarilla para advertir de un peligro?",
    "ru": "Вправе ли уполномоченный помощник, отвечающий за безопасность на неспортивном мероприятии на дороге, предупредить об опасности жёлтым флагом?",
    "options": [
      "Sí, también en actividades no deportivas.",
      "No, solo en competiciones deportivas.",
      "No, solo en marchas ciclistas."
    ],
    "optionsRu": [
      "Да, в том числе на неспортивных мероприятиях.",
      "Нет, только на спортивных соревнованиях.",
      "Нет, только на велопробегах."
    ],
    "explanation": "Использовать жёлтый флаг могут и уполномоченные помощники, обеспечивающие порядок, контроль или безопасность. Это допускается и на неспортивных мероприятиях.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A1",
    "article": "RGC, anexo I, 1.2.c",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.41.0",
    "status": "published",
    "visualReview": {
      "reason": "Важны полномочия помощника и вид мероприятия. Цвет флага задан."
    }
  },
  {
    "id": "signal020-pedestrian-phase",
    "chapter": 8,
    "subtopic": "Светофоры",
    "es": "En un paso con semáforo para peatones, ¿qué luz debe preceder, como norma general, al amarillo intermitente para vehículos?",
    "ru": "На переходе с отдельным пешеходным светофором какой сигнал по общему правилу должен предшествовать мигающему жёлтому на светофоре для водителей?",
    "options": [
      "La verde fija.",
      "La roja fija.",
      "La amarilla fija."
    ],
    "optionsRu": [
      "Постоянный зелёный.",
      "Постоянный красный.",
      "Постоянный жёлтый."
    ],
    "explanation": "По общему правилу перед мигающим жёлтым для машин должен гореть постоянный красный. Мигающий жёлтый для машин не должен совпадать с постоянным зелёным для пешеходов.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A4",
    "article": "RGC, anexo I, 4.2.d",
    "effective": "2026-10-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.41.0",
    "status": "published",
    "visualReview": {
      "reason": "Проверяется последовательность фаз. Один кадр не передаёт смену сигналов."
    }
  },
  {
    "id": "signal020-closure-red",
    "chapter": 8,
    "subtopic": "Ограждающие устройства",
    "es": "De noche ve luces rojas fijas en un dispositivo delimitador de obras. ¿Qué indican respecto a esa calzada?",
    "ru": "Ночью вы видите постоянные красные огни на ограждении места дорожных работ. Что они означают для этой проезжей части?",
    "options": [
      "La calzada está totalmente cerrada al tráfico.",
      "Solo está cerrado el arcén.",
      "Se permite el paso por turnos."
    ],
    "optionsRu": [
      "Проезжая часть полностью закрыта для движения.",
      "Закрыта только обочина.",
      "Разрешён поочерёдный проезд."
    ],
    "explanation": "Постоянный красный огонь именно в составе такого ограждения означает полное закрытие проезжей части. У красного индикатора специальной системы для тумана другое назначение.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A3",
    "article": "RGC, anexo I, 3.1.1, 5.º",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 0,
    "revision": "0.41.0",
    "status": "published",
    "illustration": {
      "src": "figures/signal020-closure-red.svg",
      "alt": "У дорожного ограждения в темноте видны постоянные красные огни.",
      "solution": false
    },
    "artworkRevision": "0.41.0",
    "visualReview": {
      "src": "figures/signal020-closure-red.svg",
      "alt": "У дорожного ограждения в темноте видны постоянные красные огни."
    }
  },
  {
    "id": "signal020-lane-normal-priority",
    "chapter": 8,
    "subtopic": "Светофоры",
    "es": "Una flecha verde hacia abajo permite usar su carril. En el cruce no hay agente ni señal o marca que regule la prioridad. ¿Qué regla se aplica?",
    "ru": "Зелёная стрелка вниз разрешает ехать по вашей полосе. На перекрёстке нет регулировщика, знаков, сигналов или разметки, определяющих очерёдность проезда. Как поступить?",
    "options": [
      "Pasar primero por tener la flecha verde.",
      "Aplicar las normas generales de prioridad.",
      "Ceder siempre a todos los vehículos de la otra vía."
    ],
    "optionsRu": [
      "Проехать первым благодаря зелёной стрелке.",
      "Применить общие правила приоритета.",
      "Всегда уступать всем на пересекаемой дороге."
    ],
    "explanation": "Стрелка разрешает пользоваться полосой и сама по себе не даёт преимущества. Если очерёдность не регулируется отдельно, действуют общие правила приоритета.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A4",
    "article": "RGC, anexo I, 4.3.b",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 1,
    "revision": "0.41.0",
    "status": "published",
    "illustration": {
      "src": "figures/signal020-lane-normal-priority.svg",
      "alt": "Над полосой видна направленная вниз зелёная стрелка.",
      "solution": false
    },
    "artworkRevision": "0.41.0",
    "visualReview": {
      "src": "figures/signal020-lane-normal-priority.svg",
      "alt": "Над полосой видна направленная вниз зелёная стрелка."
    }
  },
  {
    "id": "signal020-taxi-white",
    "chapter": 8,
    "subtopic": "Светофоры",
    "es": "Un taxi circula legalmente por un carril reservado a autobuses y taxis. El semáforo de ese carril muestra una franja blanca vertical fija sobre fondo circular negro. ¿Qué permite al taxista?",
    "ru": "Такси законно движется по полосе для автобусов и такси. На светофоре этой полосы горит постоянная вертикальная белая полоса на круглом чёрном фоне. Что разрешено таксисту?",
    "options": [
      "Nada, la indicación solo sirve para autobuses.",
      "Girar solo a la izquierda.",
      "Seguir de frente."
    ],
    "optionsRu": [
      "Ничего, сигнал действует только на автобусы.",
      "Повернуть только налево.",
      "Продолжить движение прямо."
    ],
    "explanation": "На выделенной полосе этот светофор относится к движущимся по ней транспортным средствам, включая допущенное сюда такси. Постоянная вертикальная белая полоса разрешает ехать прямо.",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A4",
    "article": "RGC, anexo I, 4.4.2.b",
    "effective": "2025-07-01",
    "reviewed": "2026-12-13",
    "answer": 2,
    "revision": "0.41.0",
    "status": "published",
    "illustration": {
      "src": "figures/signal020-taxi-white.svg",
      "alt": "Круглый чёрный сигнал с вертикальной белой полосой над полосой BUS TAXI.",
      "solution": false
    },
    "artworkRevision": "0.41.0",
    "visualReview": {
      "src": "figures/signal020-taxi-white.svg",
      "alt": "Круглый чёрный сигнал с вертикальной белой полосой над полосой BUS TAXI."
    }
  }
];
