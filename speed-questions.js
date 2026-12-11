const speedQuestions = [
  {
    "id": "pace-motorway-car",
    "subtopic": "Автомагистраль вне населённого пункта",
    "es": "Sale de un poblado y continúa por una autopista en un turismo sin remolque. Hace buen tiempo y no hay una limitación específica. ¿Qué máximo genérico rige en ese tramo?",
    "ru": "Вы выехали за границу населённого пункта и продолжаете движение по autopista на легковой машине без прицепа. Погода хорошая, специального ограничения нет. Каков общий максимум на этом участке?",
    "options": [
      "100 km/h",
      "120 km/h",
      "90 km/h"
    ],
    "optionsRu": [
      "100 км/ч",
      "120 км/ч",
      "90 км/ч"
    ],
    "answer": 1,
    "explanation": "Для легкового автомобиля без прицепа на загородной autopista или autovía общий предел составляет 120 км/ч. Скорость ниже этого предела выбирают по обстановке.",
    "article": "RGC, ст. 48.1.a",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a48",
    "effective": "2019-01-29"
  },
  {
    "id": "pace-camper-boundary",
    "subtopic": "Автодом с MMA 3500 кг",
    "es": "En la ficha figura «autocaravana» y una MMA de exactamente 3.500 kg. Circula sin remolque por una autovía fuera de poblado y sin límite específico. ¿Qué máximo genérico corresponde?",
    "ru": "В технической карте указан автодом (autocaravana) с разрешённой максимальной массой (MMA) ровно 3500 кг. Он едет без прицепа по загородной autovía без специального ограничения. Каков общий максимум?",
    "options": [
      "90 km/h",
      "100 km/h",
      "120 km/h"
    ],
    "optionsRu": [
      "90 км/ч",
      "100 км/ч",
      "120 км/ч"
    ],
    "answer": 2,
    "explanation": "Автодом с MMA до 3500 кг включительно входит в группу с пределом 120 км/ч на загородной autovía. Для автодома тяжелее этой границы общий предел там составляет 90 км/ч.",
    "article": "RGC, ст. 48.1.a",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a48",
    "effective": "2019-01-29"
  },
  {
    "id": "pace-mixed-motorway",
    "subtopic": "Категория в технической карте",
    "es": "Su vehículo de 2.700 kg de MMA está clasificado como «vehículo mixto adaptable». Hoy solo lleva pasajeros. En una autopista fuera de poblado, sin señal que limite más, ¿cuál es su máximo?",
    "ru": "Ваша машина с MMA 2700 кг зарегистрирована как vehículo mixto adaptable. Сегодня в ней только пассажиры. Каков её максимум на загородной autopista без более строгого ограничения?",
    "options": [
      "100 km/h",
      "120 km/h",
      "90 km/h"
    ],
    "optionsRu": [
      "100 км/ч",
      "120 км/ч",
      "90 км/ч"
    ],
    "answer": 0,
    "explanation": "Для vehículo mixto adaptable таблица устанавливает 100 км/ч. Отсутствие груза в конкретной поездке не меняет техническую категорию машины.",
    "article": "RGC, ст. 48.1.a",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a48",
    "effective": "2019-01-29"
  },
  {
    "id": "pace-caravan-country",
    "subtopic": "Прицеп на обычной дороге",
    "es": "Un turismo arrastra una caravana por una carretera convencional pavimentada fuera de poblado. No hay un límite específico. ¿Qué máximo genérico corresponde al conjunto?",
    "ru": "Легковой автомобиль буксирует прицеп-дачу по загородной обычной дороге с твёрдым покрытием. Специального ограничения нет. Какой общий предел действует для состава?",
    "options": [
      "90 km/h",
      "80 km/h",
      "100 km/h"
    ],
    "optionsRu": [
      "90 км/ч",
      "80 км/ч",
      "100 км/ч"
    ],
    "answer": 1,
    "explanation": "На обычной загородной дороге для автомобиля с прицепом действует предел 80 км/ч. Таблица разделяет типы дорог и относит состав к отдельной группе.",
    "article": "RGC, ст. 48.1.a",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a48",
    "effective": "2019-01-29"
  },
  {
    "id": "pace-median-authority",
    "subtopic": "Разделённая обычная дорога",
    "es": "En una carretera convencional con separación física entre sentidos, el titular ha fijado y señalizado 100 km/h para turismos. Va en un turismo sin remolque. ¿Qué máximo puede aplicar si las condiciones son buenas?",
    "ru": "На обычной дороге с физическим разделением встречных потоков владелец дороги установил и обозначил предел 100 км/ч для легковых автомобилей. Вы едете без прицепа. Какой максимум применим в хороших условиях?",
    "options": [
      "100 km/h según la regulación del tramo",
      "120 km/h por existir separación",
      "90 km/h aunque exista esa regulación"
    ],
    "optionsRu": [
      "100 км/ч согласно ограничению на участке",
      "120 км/ч из-за наличия разделителя",
      "90 км/ч даже при таком регулировании"
    ],
    "answer": 0,
    "explanation": "На такой обычной дороге владелец вправе установить для легковых автомобилей предел 100 км/ч. Одного физического разделения для повышения предела недостаточно.",
    "article": "RGC, ст. 48.1.a.1.º",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a48",
    "effective": "2019-01-29"
  },
  {
    "id": "pace-hazmat-van",
    "subtopic": "Опасный груз вне населённого пункта",
    "es": "Una furgoneta transporta mercancías peligrosas sujetas a la reducción reglamentaria. En una autovía interurbana su máximo genérico sin esa carga sería de 90 km/h. Sin otro límite inferior, ¿cuál es ahora su máximo?",
    "ru": "Фургон везёт опасный груз, для которого действует обязательное снижение скорости. На загородной autovía общий предел для этого фургона без такого груза составил бы 90 км/ч. Более низких ограничений нет. Каков его максимум сейчас?",
    "options": [
      "90 km/h",
      "70 km/h",
      "80 km/h"
    ],
    "optionsRu": [
      "90 км/ч",
      "70 км/ч",
      "80 км/ч"
    ],
    "answer": 2,
    "explanation": "Из табличного предела для данного типа машины на данной дороге вычитают 10 км/ч. Для этого фургона расчёт даёт 90 − 10 = 80 км/ч.",
    "article": "RGC, ст. 48.1.b, абз. 1; 48.1.a",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a48",
    "effective": "2026-10-01"
  },
  {
    "id": "pace-urban-motorway",
    "subtopic": "Autovía в населённом пункте",
    "es": "Una autovía atraviesa un poblado. No hay señal que establezca otro máximo. ¿Qué límite genérico tiene allí un turismo?",
    "ru": "Autovía проходит в пределах населённого пункта. Знака с другим максимумом нет. Каков там общий предел для легкового автомобиля?",
    "options": [
      "50 km/h",
      "80 km/h",
      "120 km/h"
    ],
    "optionsRu": [
      "50 км/ч",
      "80 км/ч",
      "120 км/ч"
    ],
    "answer": 1,
    "explanation": "Для autopista и autovía в пределах населённого пункта общий предел составляет 80 км/ч. Загородный предел для легкового автомобиля здесь автоматически не применяется.",
    "article": "RGC, ст. 50.6",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a50",
    "effective": "2021-05-11"
  },
  {
    "id": "pace-city-raised",
    "subtopic": "Повышение городского ограничения",
    "es": "Una calle urbana tiene aceras elevadas y un solo carril por sentido. El ayuntamiento quiere elevar excepcionalmente su límite mediante señalización específica. ¿Hasta qué valor permite hacerlo la norma?",
    "ru": "На городской улице приподнятые тротуары и по одной полосе в каждом направлении. Муниципалитет хочет в порядке исключения повысить предел, установив соответствующие знаки. До какого значения это допускается?",
    "options": [
      "50 km/h",
      "40 km/h",
      "60 km/h"
    ],
    "optionsRu": [
      "50 км/ч",
      "40 км/ч",
      "60 км/ч"
    ],
    "answer": 0,
    "explanation": "На городской дороге с одной полосой в каждом направлении муниципалитет может в порядке исключения повысить обозначенный предел максимум до 50 км/ч.",
    "article": "RGC, ст. 50.3",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a50",
    "effective": "2021-05-11"
  },
  {
    "id": "pace-city-dangerous",
    "subtopic": "Опасный груз в городе",
    "es": "Un vehículo transporta mercancías peligrosas por una avenida urbana con tres carriles ordinarios por sentido. No hay límite inferior señalizado. ¿Qué velocidad máxima específica debe respetar?",
    "ru": "Автомобиль с опасным грузом едет по городскому проспекту с тремя обычными полосами в каждом направлении. Более низкий предел не обозначен. Каков специальный максимум для этой перевозки?",
    "options": [
      "30 km/h",
      "50 km/h",
      "40 km/h"
    ],
    "optionsRu": [
      "30 км/ч",
      "50 км/ч",
      "40 км/ч"
    ],
    "answer": 2,
    "explanation": "На городских дорогах с двумя и более полосами в каждом направлении, а также на travesías, предел для перевозки опасных грузов составляет 40 км/ч, если ниже не установлено иное.",
    "article": "RGC, ст. 50.4",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a50",
    "effective": "2021-05-11"
  },
  {
    "id": "pace-travesia-agreement",
    "subtopic": "Снижение предела на travesía",
    "es": "Se quiere rebajar el límite genérico de una travesía de titularidad no municipal. Además de la señalización específica, ¿qué acuerdo prevé el reglamento?",
    "ru": "На проходящем через населённый пункт участке carretera (travesía), который не принадлежит муниципалитету, хотят снизить общий предел. Какое согласование, помимо установки знаков, предусматривают правила?",
    "options": [
      "Basta el acuerdo entre los vecinos",
      "Acuerdo entre la autoridad municipal y el titular de la vía",
      "Acuerdo entre los conductores profesionales que la utilizan"
    ],
    "optionsRu": [
      "Достаточно согласия жителей",
      "Соглашение муниципальных властей с владельцем дороги",
      "Соглашение профессиональных водителей, пользующихся дорогой"
    ],
    "answer": 1,
    "explanation": "Для снижения общего предела на travesía статья 50.5 предусматривает соглашение муниципальных властей с владельцем дороги и специальное обозначение нового предела.",
    "article": "RGC, ст. 50.5",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a50",
    "effective": "2021-05-11"
  },
  {
    "id": "pace-pass-no-bonus",
    "subtopic": "Скорость при обгоне",
    "es": "En una carretera convencional con límite de 90 km/h, un turismo va a adelantar a otro que circula a 75 km/h. ¿Puede llegar a 110 km/h solo para terminar antes la maniobra?",
    "ru": "На обычной дороге с пределом 90 км/ч легковой автомобиль собирается обогнать машину, идущую со скоростью 75 км/ч. Можно ли разогнаться до 110 км/ч только для более быстрого завершения обгона?",
    "options": [
      "Sí, mientras ocupe el carril contrario",
      "Sí, si vuelve a 90 km/h al reincorporarse",
      "No, el adelantamiento no permite superar los 90 km/h"
    ],
    "optionsRu": [
      "Да, пока машина на встречной полосе",
      "Да, если при возвращении снизить до 90 км/ч",
      "Нет, обгон не разрешает превысить 90 км/ч"
    ],
    "answer": 2,
    "explanation": "С 21 марта 2022 года прежняя прибавка 20 км/ч при обгоне отменена. Манёвр нужно планировать в пределах действующего ограничения.",
    "article": "RGC, ст. 51, отменена; 48.1.a",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a51",
    "effective": "2022-03-21"
  },
  {
    "id": "pace-min-country",
    "subtopic": "Минимум на обычной дороге",
    "es": "En una carretera convencional pavimentada y despejada, el máximo genérico del turismo es 90 km/h. No hay causa justificada para circular despacio ni señal específica. Aunque vaya solo, ¿por debajo de qué velocidad estaría incumpliendo el mínimo?",
    "ru": "На свободной обычной дороге с твёрдым покрытием общий максимум легкового автомобиля — 90 км/ч. Причин замедляться и специальных знаков нет. Ниже какой скорости водитель нарушил бы требование о минимуме, даже если едет один?",
    "options": [
      "45 km/h",
      "60 km/h",
      "30 km/h"
    ],
    "optionsRu": [
      "45 км/ч",
      "60 км/ч",
      "30 км/ч"
    ],
    "answer": 0,
    "explanation": "На такой дороге минимум равен половине общего предела для категории машины: 90 ÷ 2 = 45 км/ч. Отсутствие других машин само по себе исключения не создаёт.",
    "article": "RGC, ст. 49.1; 48.1.a",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a49",
    "effective": "2004-01-23"
  },
  {
    "id": "pace-min-queue",
    "subtopic": "Исключение при заторе",
    "es": "En una autovía la retención solo permite avanzar a 20 km/h. Circular más deprisa sería peligroso. ¿Puede seguir al ritmo de la fila aunque sea inferior al mínimo ordinario?",
    "ru": "На autovía из-за затора можно двигаться лишь со скоростью 20 км/ч. Ускоряться опасно. Можно ли следовать со скоростью ряда, если она ниже обычного минимума?",
    "options": [
      "Sí, las condiciones del tráfico justifican esa velocidad",
      "Solo si obtiene permiso de un agente",
      "No, debe usar el arcén para mantener 60 km/h"
    ],
    "optionsRu": [
      "Да, дорожная обстановка оправдывает такую скорость",
      "Только с разрешения регулировщика",
      "Нет, нужно выехать на обочину, чтобы поддерживать 60 км/ч"
    ],
    "answer": 0,
    "explanation": "Статья 49.2 допускает движение ниже минимума, когда состояние потока не позволяет безопасно поддерживать более высокую скорость.",
    "article": "RGC, ст. 49.2, абз. 1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a49",
    "effective": "2025-07-01"
  },
  {
    "id": "pace-min-rear-warning",
    "subtopic": "Опасность удара сзади",
    "es": "Una avería impide alcanzar la velocidad mínima y existe peligro de que otro vehículo le alcance por detrás. Mientras aún está circulando, ¿qué señal luminosa exige esta situación?",
    "ru": "Из-за неисправности невозможно поддерживать минимальную скорость, и есть опасность наезда сзади. Какой световой сигнал требуется, пока машина ещё движется?",
    "options": [
      "El intermitente izquierdo fijo durante todo el trayecto",
      "La señal de emergencia con los indicadores de dirección",
      "La luz antiniebla trasera en cualquier condición"
    ],
    "optionsRu": [
      "Постоянно включённый левый указатель на всём пути",
      "Аварийная сигнализация всеми указателями поворота",
      "Задняя противотуманная фара при любой видимости"
    ],
    "answer": 1,
    "explanation": "При невозможности достичь установленного минимума и опасности удара сзади во время движения включают аварийную сигнализацию.",
    "article": "RGC, ст. 49.3",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a49",
    "effective": "2004-01-23"
  },
  {
    "id": "pace-personal-cap",
    "subtopic": "Индивидуальный предел",
    "es": "Su permiso incluye una limitación personal vigente de 80 km/h. Conduce un turismo por un tramo de autopista que normalmente permite 120 km/h. Sin otro límite inferior, ¿cuál debe respetar?",
    "ru": "В ваших правах действует личное ограничение 80 км/ч. Вы едете на легковом автомобиле по участку autopista, где обычно разрешено 120 км/ч. Более низких ограничений нет. Каков ваш максимум?",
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
    "answer": 2,
    "explanation": "Ограничение, назначенное конкретному водителю по его личным обстоятельствам, имеет приоритет над более высоким общим пределом дороги.",
    "article": "RGC, ст. 52.1.b",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a52",
    "effective": "2004-01-23"
  },
  {
    "id": "pace-contraflow-lower",
    "subtopic": "Пониженный предел на временной полосе",
    "es": "Entra en un carril habilitado en sentido contrario al habitual para dar fluidez al tráfico. En él se señaliza específicamente un máximo de 50 km/h. ¿Cómo afecta esa señal al intervalo habitual de 60 a 80?",
    "ru": "Вы въезжаете на полосу, открытую в обратном направлении для разгрузки потока. Для неё специально обозначен максимум 50 км/ч. Как это влияет на обычный диапазон 60–80 км/ч?",
    "options": [
      "Debe respetar el máximo de 50 km/h",
      "Sigue siendo obligatorio alcanzar 60 km/h",
      "Puede llegar a 80 km/h si no adelanta"
    ],
    "optionsRu": [
      "Нужно соблюдать максимум 50 км/ч",
      "По-прежнему обязательно разогнаться до 60 км/ч",
      "Можно ехать до 80 км/ч, если не обгонять"
    ],
    "answer": 0,
    "explanation": "Для такой полосы правило 60–80 км/ч прямо допускает более низкие значения, если они установлены или специально обозначены.",
    "article": "RGC, ст. 41.1, абз. 2",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a41",
    "effective": "2004-01-23"
  },
  {
    "id": "pace-adjacent-two",
    "artworkRevision": "0.19.0",
    "subtopic": "Соседство с полосой встречного направления",
    "es": "En la autovía interurbana de la imagen, el turismo amarillo circula en sentido normal junto a los conos. Quedan dos carriles para ese sentido. Sin otra limitación, ¿qué máximo le corresponde?",
    "ru": "На изображённой загородной autovía жёлтый легковой автомобиль едет в обычном направлении вдоль конусов. Для этого направления остались две полосы. Других ограничений нет. Каков его максимум?",
    "options": [
      "80 km/h por estar junto a los conos",
      "120 km/h según el régimen ordinario de esa vía y vehículo",
      "90 km/h por ser un tramo provisional"
    ],
    "optionsRu": [
      "80 км/ч из-за близости конусов",
      "120 км/ч по обычному режиму для этой дороги и машины",
      "90 км/ч из-за временной организации потока"
    ],
    "answer": 1,
    "explanation": "Если в обычном направлении остаётся более одной полосы, для соседней с конусами полосы применяются обычные пределы дороги и категории машины. При единственной оставшейся полосе действует другой режим.",
    "article": "RGC, ст. 41.1, абз. 3; 48.1.a",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a41",
    "effective": "2004-01-23"
  },
  {
    "id": "pace-blind-junction-cap",
    "subtopic": "Перекрёсток с почти нулевой видимостью",
    "es": "Fuera de poblado se aproxima a una intersección debidamente señalizada con visibilidad prácticamente nula de la vía. El tramo tiene un máximo general de 90 km/h y no hay otro límite inferior. ¿Qué techo específico fija la norma en esta situación?",
    "ru": "За городом вы приближаетесь к надлежащим образом обозначенному перекрёстку, где видимость дороги практически нулевая. Общий предел участка — 90 км/ч, более низкого ограничения знаками нет. Какой специальный верхний предел установлен для этой ситуации?",
    "options": [
      "90 km/h, si no se ve ningún vehículo",
      "70 km/h, si se avisa con el claxon",
      "50 km/h, pudiendo ser necesario ir más despacio"
    ],
    "optionsRu": [
      "90 км/ч, если машин не видно",
      "70 км/ч, если посигналить",
      "50 км/ч, при необходимости ещё медленнее"
    ],
    "answer": 2,
    "explanation": "Для обозначенного перекрёстка при практически нулевой видимости дороги установлен потолок 50 км/ч. Фактически безопасная скорость может быть ниже, вплоть до остановки.",
    "article": "RGC, ст. 46.1.h, абз. 2",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a46",
    "effective": "2004-01-23"
  },
  {
    "id": "pace-fog-queue",
    "subtopic": "Густой туман",
    "es": "Entra en una zona de niebla densa y enciende el alumbrado adecuado. ¿Qué debe hacer además respecto a la velocidad?",
    "ru": "Вы въезжаете в густой туман и включаете положенный свет. Что ещё требуется в отношении скорости?",
    "options": [
      "Mantener la velocidad anterior mientras no alcance a otro vehículo",
      "Moderar la velocidad y detenerse si las circunstancias lo exigen",
      "Circular siempre a la mitad exacta del límite indicado"
    ],
    "optionsRu": [
      "Сохранять прежнюю скорость, пока не догоните машину",
      "Снизить скорость и при необходимости остановиться",
      "Всегда ехать ровно с половиной обозначенного предела"
    ],
    "answer": 1,
    "explanation": "Густой туман прямо назван среди условий для умеренной скорости и, если нужно, остановки. Универсального коэффициента снижения для тумана статья не устанавливает.",
    "article": "RGC, ст. 46.1.k",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a46",
    "effective": "2004-01-23"
  },
  {
    "id": "pace-loose-animals",
    "subtopic": "Вероятный выход животных",
    "es": "Varios animales sueltos se acercan corriendo al borde de la carretera. Aún no han entrado, pero es previsible que lo hagan. ¿Cuándo debe moderar la velocidad?",
    "ru": "Несколько животных без привязи бегут к краю дороги. Они ещё не на проезжей части, но вполне вероятно, что выбегут на неё. Когда нужно снизить скорость?",
    "options": [
      "Ya, al ser razonablemente previsible que entren",
      "Solo si hay una señal de peligro por animales",
      "Solo al pisar el primero la calzada"
    ],
    "optionsRu": [
      "Уже сейчас, поскольку их выход можно обоснованно предвидеть",
      "Только при наличии предупреждающего знака о животных",
      "Только когда первое животное ступит на проезжую часть"
    ],
    "answer": 0,
    "explanation": "Обязанность выбрать умеренную скорость возникает и при обоснованно предсказуемом выходе животных. Дожидаться их появления перед автомобилем опасно.",
    "article": "RGC, ст. 46.1.c",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a46",
    "effective": "2004-01-23"
  },
  {
    "id": "pace-direct-doors",
    "subtopic": "Здания с выходом прямо на дорогу",
    "es": "Circula por un tramo donde las puertas de varios edificios dan directamente a la parte de la vía que utiliza. No ve a nadie salir. ¿Qué conducción exige ese entorno?",
    "ru": "На этом участке двери нескольких зданий выходят непосредственно на используемую вами часть дороги. Пока никто не выходит. Какого режима требует такая обстановка?",
    "options": [
      "Acelerar para reducir el tiempo junto a las entradas",
      "Mantener el máximo hasta ver que se abre una puerta",
      "Velocidad moderada, con posibilidad de detenerse si hace falta"
    ],
    "optionsRu": [
      "Ускориться, чтобы быстрее миновать входы",
      "Держать максимальную скорость, пока не откроется дверь",
      "Ехать с умеренной скоростью, при необходимости остановиться"
    ],
    "answer": 2,
    "explanation": "Непосредственный выход из зданий на используемую часть дороги — самостоятельное основание для умеренной скорости.",
    "article": "RGC, ст. 46.1.d",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a46",
    "effective": "2004-01-23"
  },
  {
    "id": "pace-rescue-approach",
    "subtopic": "Помощь на загородной дороге",
    "es": "Fuera de poblado se aproxima a una grúa de auxilio que está trabajando junto a la calzada. Todavía no va a rebasarla. ¿Qué debe hacer ya durante la aproximación?",
    "ru": "За городом вы приближаетесь к эвакуатору, который оказывает помощь у проезжей части. Вы ещё не приступили к объезду. Что нужно делать уже при приближении?",
    "options": [
      "Moderar la velocidad y detenerse si es preciso",
      "Esperar a que el operario le haga una señal para reducir",
      "Mantener el máximo mientras la grúa no invada su carril"
    ],
    "optionsRu": [
      "Снизить скорость и при необходимости остановиться",
      "Ждать сигнала работника, чтобы замедлиться",
      "Держать максимум, пока эвакуатор не займёт вашу полосу"
    ],
    "answer": 0,
    "explanation": "Приближение за городом к машине дорожной помощи, выполняющей работу, требует умеренной скорости. Здесь проверяется подход к месту работ, ещё до манёвра объезда.",
    "article": "RGC, ст. 46.1.f",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a46",
    "effective": "2021-07-01"
  },
  {
    "id": "pace-gap-multilane",
    "subtopic": "Дистанция длинного состава",
    "es": "Un turismo con remolque mide en total 11 m. Fuera de poblado hay dos carriles para su sentido y el tráfico es fluido. A cielo abierto, ¿se le exige el mínimo de 50 m del artículo 54.2 solo por su longitud?",
    "ru": "Длина автомобиля с прицепом — 11 м. За городом две попутные полосы, поток свободный, участок вне тоннеля. Обязателен ли минимум 50 м по ст. 54.2 только из-за длины состава?",
    "options": [
      "Sí, siempre que supere 10 m",
      "Sí, salvo si el remolque va vacío",
      "No, aquí sigue teniendo que conservar la distancia necesaria para frenar"
    ],
    "optionsRu": [
      "Да, всегда при длине свыше 10 м",
      "Да, кроме поездки с пустым прицепом",
      "Нет, при этом всё равно нужна дистанция для безопасного торможения"
    ],
    "answer": 2,
    "explanation": "Когда попутных полос несколько, дополнительное требование ст. 54.2 о месте для обгона не применяется. Общая обязанность по ст. 54.1 избежать столкновения при торможении сохраняется.",
    "article": "RGC, ст. 54.2; 54.3.c",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a54",
    "effective": "2004-01-23"
  },
  {
    "id": "pace-heavy-tunnel-interval",
    "subtopic": "Дистанция тяжёлого автомобиля в тоннеле",
    "es": "En un túnel conduce legalmente un vehículo de mercancías de 4.100 kg de MMA. Sigue a otro sin intención de adelantar. Si expresa su separación en tiempo, ¿cuál es el intervalo mínimo?",
    "ru": "В тоннеле вы на законных основаниях управляете грузовым автомобилем с разрешённой максимальной массой 4100 кг. Вы следуете за другой машиной и обгонять не собираетесь. Каков минимальный интервал по времени?",
    "options": [
      "4 segundos",
      "6 segundos",
      "3 segundos"
    ],
    "optionsRu": [
      "4 секунды",
      "6 секунд",
      "3 секунды"
    ],
    "answer": 1,
    "explanation": "При MMA свыше 3500 кг в тоннеле или подземном проезде без намерения обгонять требуется не менее 150 м либо 6 секунд. Порог относится к массе вашего автомобиля.",
    "article": "RGC, ст. 95.6, абз. 2",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a95",
    "effective": "2004-01-23"
  },
  {
    "id": "pace-moto-authorised-shoulder",
    "subtopic": "Скорость на специально открытой обочине",
    "es": "Desde su turismo detenido por congestión ve una motocicleta en el arcén derecho. El tramo está expresamente habilitado y señalizado para ese uso extraordinario y el tráfico de los carriles está parado. ¿Qué máximo rige para la motocicleta en ese arcén?",
    "ru": "Вы стоите в автомобильном заторе и видите мотоцикл на правой обочине. Этот участок специально открыт и обозначен для такого использования мотоциклами, движение по полосам остановилось. Каков максимум для мотоцикла на этой обочине?",
    "options": [
      "30 km/h",
      "45 km/h",
      "60 km/h"
    ],
    "optionsRu": [
      "30 км/ч",
      "45 км/ч",
      "60 км/ч"
    ],
    "answer": 0,
    "explanation": "На специально оборудованном и обозначенном участке при стоящем потоке мотоциклам разрешено двигаться по правой обочине в один ряд до 30 км/ч. Они обязаны беречь тех, кто должен ехать по обочине, и при необходимости покинуть её.",
    "article": "RGC, ст. 36.3, абз. 1–5",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a36",
    "effective": "2026-10-01"
  }
].map(question => ({
  ...question, chapter:3, level:'базовая', reviewed:'2026-12-11', revision:'0.19.0',
  status:'published', reference:'https://www.todotest.com/tests/temesdin.asp'
}));
