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
  }
];
