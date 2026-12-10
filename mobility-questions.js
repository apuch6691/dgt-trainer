const mobilityQuestions = [
  {
    "id": "pass-urban-right",
    "chapter": 5,
    "subtopic": "Рядность в городе",
    "es": "En poblado hay dos carriles ordinarios para su sentido separados por marcas longitudinales. El de la izquierda lleva un turismo lento. Si no hay otra prohibición, ¿puede adelantarlo por la derecha?",
    "ru": "В населённом пункте две обычные попутные полосы разделены продольной разметкой. По левой медленно едет машина. Других запретов нет. Можно ли обогнать её справа?",
    "options": [
      "Solo si el otro turismo se detiene",
      "Sí, tras comprobar que no crea peligro",
      "Solo si el otro conductor se lo indica"
    ],
    "optionsRu": [
      "Только если та машина остановится",
      "Да, если убедиться в безопасности",
      "Только по сигналу другого водителя"
    ],
    "answer": 1,
    "explanation": "В населённом пункте на двух размеченных попутных полосах разрешён безопасный обгон справа.",
    "article": "RGC, ст. 82.3",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a82",
    "level": "базовая"
  },
  {
    "id": "pass-next-vehicle",
    "chapter": 5,
    "subtopic": "Последовательный обгон",
    "es": "En una autovía acaba de adelantar y va a adelantar de inmediato a otro camión. ¿En qué condición puede permanecer en el carril utilizado?",
    "ru": "На autovía вы завершили обгон и собираетесь сразу обогнать следующий грузовик. При каком условии можно остаться на занятой полосе?",
    "options": [
      "Si no causa molestias indebidas a quienes llegan más deprisa por detrás",
      "Solo si circula al límite máximo",
      "Solo si no hay ningún vehículo en el carril derecho"
    ],
    "optionsRu": [
      "Если это не создаст неоправданных помех тем, кто быстрее приближается сзади",
      "Только если ехать с предельно разрешённой скоростью",
      "Только если правая полоса полностью пуста"
    ],
    "answer": 0,
    "explanation": "Для следующего обгона можно остаться в занятой полосе, если это не создаёт неоправданных помех более быстрому потоку сзади.",
    "article": "RGC, ст. 83.1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a83",
    "level": "базовая"
  },
  {
    "id": "pass-queue-switch",
    "chapter": 5,
    "subtopic": "Перестроение в плотном потоке",
    "es": "Todas las filas avanzan al ritmo del vehículo precedente. Sigue recto y no busca ninguna salida. ¿Puede ir cambiando de carril solo para ganar puestos?",
    "ru": "Все ряды едут со скоростью машин перед ними. Вам прямо, съезд не нужен. Можно ли менять полосы исключительно для продвижения вперёд в очереди?",
    "options": [
      "Sí, siempre que señalice cada cambio",
      "Sí, si las líneas son discontinuas",
      "No, en esa situación no puede cambiar de carril para adelantar"
    ],
    "optionsRu": [
      "Да, если обозначать каждое перестроение",
      "Да, если разметка прерывистая",
      "Нет, в этих условиях нельзя перестраиваться ради обгона"
    ],
    "answer": 2,
    "explanation": "Когда все полосы заняты и скорость каждого ряда задаёт машина впереди, перестраиваться ради обгона нельзя. Подготовка к съезду — другая ситуация.",
    "article": "RGC, ст. 83.2, абз. 2",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a83",
    "level": "базовая"
  },
  {
    "id": "pass-accel-flow",
    "chapter": 5,
    "subtopic": "Скорость на полосе разгона",
    "es": "Para incorporarse por un carril de aceleración gana velocidad y avanza más deprisa que un coche del carril normal. Antes de incorporarse, ¿se considera adelantamiento esa diferencia de avance?",
    "ru": "Вы по полосе разгона набираете скорость для выезда и опережаете машину на обычной полосе. Считается ли само такое опережение обгоном до перестроения?",
    "options": [
      "No, es el avance por el carril de aceleración",
      "Sí, porque cambia la posición relativa de los dos coches",
      "Solo si el coche de la vía principal va por debajo de su límite"
    ],
    "optionsRu": [
      "Нет, это движение по полосе разгона",
      "Да, поскольку взаимное положение машин изменилось",
      "Только если машина основного потока едет медленнее своего предела"
    ],
    "answer": 0,
    "explanation": "Более быстрое движение по полосе разгона само по себе не считается обгоном. При последующем въезде в поток нужно уступить.",
    "article": "RGC, ст. 83.3",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a83",
    "level": "базовая"
  },
  {
    "id": "pass-lead-indicates",
    "chapter": 5,
    "subtopic": "Намерение водителя впереди",
    "es": "El turismo que le precede en su mismo carril indica que va a salir a la izquierda para adelantar y empieza a hacerlo. Usted también quería adelantar. ¿A quién corresponde efectuar primero el desplazamiento?",
    "ru": "Машина впереди в вашей полосе включает левый указатель и начинает смещаться для обгона. Вы тоже хотели обогнать. Кто первым выполняет смещение?",
    "options": [
      "A usted si su turismo acelera más",
      "Al conductor de delante que ya ha indicado esa maniobra",
      "A quien haga primero una señal acústica"
    ],
    "optionsRu": [
      "Вы, если ваша машина быстрее разгоняется",
      "Водитель впереди, который уже обозначил манёвр",
      "Тот, кто первым подаст звуковой сигнал"
    ],
    "answer": 1,
    "explanation": "При подготовке обгона учитывают, что водитель впереди уже обозначил смещение в ту же сторону. В вопросе он сразу приступает к манёвру.",
    "article": "RGC, ст. 84.2, абз. 1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a84",
    "level": "базовая"
  },
  {
    "id": "pass-rear-started",
    "chapter": 5,
    "subtopic": "Проверка сзади до обгона",
    "es": "Quiere adelantar a una furgoneta. En el retrovisor ve que el conductor que le seguía ya ha empezado a adelantarle a usted. ¿Puede desplazarse ahora a la izquierda?",
    "ru": "Вы хотите обогнать фургон. В зеркале видно, что ехавший за вами водитель уже начал обгон вашей машины. Можно ли сейчас смещаться влево?",
    "options": [
      "Sí, porque usted está más cerca de la furgoneta",
      "Sí, si avisa con el intermitente",
      "No, debe esperar para iniciar su propio adelantamiento"
    ],
    "optionsRu": [
      "Да, поскольку вы ближе к фургону",
      "Да, если включить указатель",
      "Нет, с началом своего обгона нужно подождать"
    ],
    "answer": 2,
    "explanation": "До начала обгона проверяют, не начал ли водитель сзади по той же полосе обгонять вашу машину.",
    "article": "RGC, ст. 84.3",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a84",
    "level": "базовая"
  },
  {
    "id": "pass-cycle-speed-margin",
    "chapter": 5,
    "subtopic": "Снижение скорости при обгоне",
    "es": "Fuera de poblado, el límite del tramo es de 70 km/h. Va a adelantar a un ciclista y puede respetar la separación exigida. ¿Qué velocidad máxima resulta de la reducción específica para esta maniobra?",
    "ru": "За городом на участке действует предел 70 км/ч. Вы хотите обогнать велосипедиста и можете выдержать боковой интервал. Каков максимум с учётом обязательного снижения скорости для этого манёвра?",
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
    "answer": 1,
    "explanation": "Вне населённого пункта при обгоне велосипедиста скорость снижают минимум на 20 км/ч относительно действующего на участке предела ещё до начала и на всё время обгона. Безопасность может потребовать меньшей скорости.",
    "article": "RGC, ст. 85.4, абз. 3",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a85",
    "level": "базовая"
  },
  {
    "id": "pass-zebra-empty",
    "chapter": 5,
    "subtopic": "Запрет на пешеходном переходе",
    "es": "En un paso para peatones señalizado quiere adelantar a un turismo en marcha. Ve todo el paso y está vacío. ¿Puede adelantar allí a velocidad muy reducida?",
    "ru": "На обозначенном пешеходном переходе вы хотите обогнать движущийся автомобиль. Переход пуст и полностью просматривается. Можно ли обгонять на нём на очень малой скорости?",
    "options": [
      "No, la prohibición se aplica también con el paso vacío",
      "Sí, si puede detenerse de inmediato",
      "Sí, si el otro turismo tampoco oculta la acera"
    ],
    "optionsRu": [
      "Нет, запрет действует и на пустом переходе",
      "Да, если можно мгновенно остановиться",
      "Да, если другая машина не заслоняет и тротуар"
    ],
    "answer": 0,
    "explanation": "Действующая редакция запрещает обгон на обозначенном пешеходном переходе и вблизи него. Пустой переход и малая скорость не дают исключения.",
    "article": "RGC, ст. 87.1.b",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a87",
    "level": "базовая"
  },
  {
    "id": "pass-breakdown-gap",
    "chapter": 5,
    "subtopic": "Объезд неисправного автомобиля",
    "es": "Un coche averiado ocupa parte de su carril. Ya ha reducido la velocidad conforme a la norma y hay espacio para rebasarlo sin peligro. ¿Qué separación lateral mínima debe mantener?",
    "ru": "Неисправная машина занимает часть вашей полосы. Вы уже снизили скорость по правилам, места для безопасного объезда достаточно. Какой минимальный боковой интервал нужен?",
    "options": [
      "0,5 m",
      "1 m",
      "1,5 m"
    ],
    "optionsRu": [
      "0,5 м",
      "1 м",
      "1,5 м"
    ],
    "answer": 2,
    "explanation": "Если остановившаяся из-за поломки машина занимает часть вашей полосы, при объезде нужен боковой интервал не менее 1,5 м. Также снижают скорость минимум на 20 км/ч относительно предела участка.",
    "article": "RGC, ст. 88.1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a88",
    "level": "базовая"
  },
  {
    "id": "priority-retreat-distance",
    "chapter": 7,
    "subtopic": "Одинаковые машины в узком месте",
    "es": "Dos turismos iguales llegan a la vez a un estrechamiento llano sin señales ni agente. Para resolver el encuentro, uno tendría que retroceder 15 m y el otro 60 m. ¿Quién tiene preferencia?",
    "ru": "Две одинаковые машины одновременно подъехали к ровному сужению без знаков и регулировщика. Для разъезда одной пришлось бы сдать назад на 15 м, другой — на 60 м. У кого преимущество?",
    "options": [
      "El que tendría que retroceder 15 m",
      "El que tendría que retroceder 60 m",
      "El que lleve más ocupantes"
    ],
    "optionsRu": [
      "У той, которой пришлось бы отъехать на 15 м",
      "У той, которой пришлось бы отъехать на 60 м",
      "У той, в которой больше людей"
    ],
    "answer": 1,
    "explanation": "При встрече машин одного типа в ровном узком месте в этих условиях первым проезжает тот, кому для разъезда пришлось бы проехать задним ходом дальше.",
    "article": "RGC, ст. 62.1, последний абзац",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a62",
    "level": "базовая"
  },
  {
    "id": "priority-motorhome",
    "chapter": 7,
    "subtopic": "Порядок разъезда по типу ТС",
    "es": "Un autobús y una autocaravana llegan a la vez a un paso estrecho y llano sin señalización. No hay agente ni personal de obras. Si uno debe retroceder, ¿qué vehículo tiene preferencia por su clase?",
    "ru": "Автобус и автодом одновременно подъехали к ровному узкому проезду без знаков. Регулировщика и дорожных рабочих нет. Одному придётся сдать назад. У кого преимущество по категории машины?",
    "options": [
      "El autobús aunque esté vacío",
      "El que llegue a tocar primero el claxon",
      "La autocaravana"
    ],
    "optionsRu": [
      "У автобуса, даже если он пуст",
      "У того, кто первым посигналит",
      "У автодома"
    ],
    "answer": 2,
    "explanation": "В установленной очередности автодом стоит выше пассажирского автобуса. Вопрос исключает уклон, указания и более ранний въезд.",
    "article": "RGC, ст. 62.1.d–e",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a62",
    "level": "базовая"
  },
  {
    "id": "priority-uphill-bay",
    "chapter": 7,
    "subtopic": "Карман для разъезда на подъёме",
    "es": "En un estrechamiento con pendiente del 9 %, el turismo que sube puede llegar antes que el que baja a un apartadero habilitado. ¿Quién debe utilizar el apartadero para facilitar el cruce?",
    "ru": "На узком участке с уклоном 9 % легковая машина на подъёме может первой добраться до специального кармана для разъезда. Кто должен воспользоваться карманом?",
    "options": [
      "El que sube, al poder alcanzarlo antes",
      "El que baja, aunque el otro ya esté junto al apartadero",
      "El que lleve menos tiempo circulando"
    ],
    "optionsRu": [
      "Едущий вверх, поскольку он может добраться до кармана первым",
      "Едущий вниз, даже если другой уже у кармана",
      "Тот, кто меньше времени находится в пути"
    ],
    "answer": 0,
    "explanation": "На крутом узком участке обычное преимущество едущего вверх имеет исключение: если он может первым добраться до предусмотренного кармана, он уступает.",
    "article": "RGC, ст. 63.1, абз. 1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a63",
    "level": "базовая"
  },
  {
    "id": "load-seat-count",
    "chapter": 13,
    "subtopic": "Число разрешённых мест",
    "es": "Su turismo está autorizado para cinco plazas en total. Viajan usted y cuatro adultos. ¿Puede llevar además a otro adulto durante un trayecto corto?",
    "ru": "Ваша машина рассчитана всего на пять мест. В ней вы и четверо взрослых. Можно ли взять ещё одного взрослого на короткую поездку?",
    "options": [
      "Sí, si todos pueden sentarse sin ocupar el pasillo",
      "No, ya están ocupadas las cinco plazas autorizadas",
      "Sí, si no sale del poblado"
    ],
    "optionsRu": [
      "Да, если все могут сесть, не занимая проход",
      "Нет, все пять разрешённых мест уже заняты",
      "Да, если не выезжать из населённого пункта"
    ],
    "answer": 1,
    "explanation": "Разрешённое число мест включает водителя. То, что пассажиры помещаются физически, не увеличивает число мест в документах.",
    "article": "RGC, ст. 9.1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a9",
    "level": "базовая"
  },
  {
    "id": "load-mma-luggage",
    "chapter": 13,
    "subtopic": "Масса пассажиров и багажа",
    "es": "Todas las personas tienen plaza en un turismo. Una báscula indica que con ellas y el equipaje supera su MMA en 30 kg. ¿Puede iniciar el viaje así?",
    "ru": "У каждого пассажира есть место. Весы показывают, что с людьми и багажом машина превышает разрешённую максимальную массу на 30 кг. Можно ли так начать поездку?",
    "options": [
      "Sí, porque ninguna persona va de pie",
      "Sí, si los 30 kg son de equipaje",
      "No, debe ajustar la carga antes de circular"
    ],
    "optionsRu": [
      "Да, поскольку никто не стоит",
      "Да, если лишние 30 кг приходятся на багаж",
      "Нет, перед поездкой массу нужно привести в норму"
    ],
    "answer": 2,
    "explanation": "Даже при соблюдении числа мест общая масса загруженной машины с людьми не должна превышать её разрешённую максимальную массу.",
    "article": "RGC, ст. 9.1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a9",
    "level": "базовая"
  },
  {
    "id": "load-boot-passenger",
    "chapter": 13,
    "subtopic": "Место для пассажира",
    "es": "Un amigo propone viajar tumbado en el maletero de un turismo particular sin plaza habilitada allí. ¿Puede hacerlo si se coloca una colchoneta?",
    "ru": "Друг предлагает ехать лёжа в багажнике обычной легковой машины, где нет оборудованного пассажирского места. Можно ли это сделать, постелив матрас?",
    "options": [
      "No, ese espacio no está destinado y acondicionado para pasajeros",
      "Sí, si no supera la MMA",
      "Sí, si el maletero comunica con el habitáculo"
    ],
    "optionsRu": [
      "Нет, это пространство не предназначено и не оборудовано для пассажиров",
      "Да, если не превышена разрешённая максимальная масса",
      "Да, если багажник соединён с салоном"
    ],
    "answer": 0,
    "explanation": "В обычном легковом автомобиле пассажир может находиться только на предназначенном и оборудованном для людей месте. Подстилка в багажнике такого места не создаёт.",
    "article": "RGC, ст. 10.1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a10",
    "level": "базовая"
  },
  {
    "id": "load-divider",
    "chapter": 13,
    "subtopic": "Защита при совместной перевозке",
    "es": "Un vehículo está autorizado para transportar personas y mercancías a la vez. Lleva material detrás de los pasajeros. ¿A qué debe adecuarse la protección de los ocupantes?",
    "ru": "Машина допущена к одновременной перевозке людей и товаров. За пассажирами находится груз. Чему должна соответствовать защита пассажиров?",
    "options": [
      "Únicamente al número de pasajeros",
      "A la carga que efectivamente se transporta",
      "Solo a la longitud exterior del vehículo"
    ],
    "optionsRu": [
      "Только числу пассажиров",
      "Фактически перевозимому грузу",
      "Только наружной длине машины"
    ],
    "answer": 1,
    "explanation": "У машины, допущенной к совместной перевозке людей и груза, защита должна соответствовать конкретному грузу и предохранять людей от его перемещения или удара.",
    "article": "RGC, ст. 10.3",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a10",
    "level": "базовая"
  },
  {
    "id": "load-roof-balance",
    "chapter": 13,
    "subtopic": "Устойчивость загруженной машины",
    "es": "Una carga está bien amarrada al portaequipajes y no sobresale, pero su distribución compromete la estabilidad del turismo. ¿Es suficiente con que esté bien sujeta?",
    "ru": "Груз надёжно закреплён на верхнем багажнике и не выступает, но его размещение нарушает устойчивость машины. Достаточно ли надёжного крепления?",
    "options": [
      "Sí, mientras no se suelte nada",
      "Sí, si se conduce solo de día",
      "No, también hay que distribuirlo de forma que el vehículo sea estable"
    ],
    "optionsRu": [
      "Да, пока ничего не отрывается",
      "Да, если ездить только днём",
      "Нет, груз также нужно разместить так, чтобы машина сохраняла устойчивость"
    ],
    "answer": 2,
    "explanation": "Крепление предотвращает падение груза, но его размещение также должно сохранять устойчивость автомобиля.",
    "article": "RGC, ст. 14.1.b",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a14",
    "level": "базовая"
  },
  {
    "id": "load-avoidable-noise",
    "chapter": 13,
    "subtopic": "Устранимый шум от груза",
    "es": "Unas bandejas metálicas bien sujetas golpean entre sí. Un separador evitaría el ruido. ¿Debe evitarse ese ruido aunque las bandejas no puedan caer?",
    "ru": "Закреплённые металлические подносы ударяются друг о друга. Прокладка устранила бы шум. Нужно ли устранить его, даже если подносы не могут упасть?",
    "options": [
      "Sí, debe evitarse el ruido evitable de la carga",
      "Solo si la mercancía se transporta de noche",
      "No, basta con impedir la caída"
    ],
    "optionsRu": [
      "Да, устранимого шума от груза следует избегать",
      "Только при перевозке ночью",
      "Нет, достаточно предотвратить падение"
    ],
    "answer": 0,
    "explanation": "Требование к размещению груза охватывает и шум, которого можно избежать. Возможность устранить его прокладками прямо указана в условии.",
    "article": "RGC, ст. 14.1.c",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a14",
    "level": "базовая"
  },
  {
    "id": "load-total-height",
    "chapter": 13,
    "subtopic": "Габарит по высоте",
    "es": "Antes de entrar en una vía con altura limitada, mide el turismo con un bulto en el techo. ¿Qué altura debe comparar con el límite de esa vía?",
    "ru": "Перед въездом на дорогу с ограничением высоты вы измеряете легковую машину с грузом на крыше. Какую высоту сопоставить с ограничением?",
    "options": [
      "La que consta para el turismo sin carga",
      "La altura total hasta el punto más alto del conjunto cargado",
      "Solo la del bulto y el portaequipajes"
    ],
    "optionsRu": [
      "Высоту машины без груза по документам",
      "Полную высоту до самой высокой точки загруженной машины",
      "Только высоту груза и верхнего багажника"
    ],
    "answer": 1,
    "explanation": "При сравнении с ограничением дороги учитывают полную высоту автомобиля вместе с грузом. Высота пустой машины здесь недостаточна.",
    "article": "RGC, ст. 13.1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a13",
    "level": "базовая"
  },
  {
    "id": "load-indivisible-permit",
    "chapter": 13,
    "subtopic": "Разрешение на превышение габаритов",
    "es": "Una pieza indivisible rebasa inevitablemente las dimensiones máximas admisibles del conjunto, incluso contando los salientes permitidos. ¿Qué requiere su transporte?",
    "ru": "Неделимая деталь неизбежно превышает максимально допустимые габариты загруженной машины даже с учётом разрешённых выступов. Что требуется для перевозки?",
    "options": [
      "Solo un panel en el extremo",
      "El consentimiento del destinatario",
      "Una autorización complementaria de circulación"
    ],
    "optionsRu": [
      "Только панель на выступающем конце",
      "Согласие получателя",
      "Дополнительное разрешение на движение"
    ],
    "answer": 2,
    "explanation": "Если неделимый груз неизбежно превышает применимые предельные габариты, перевозка требует дополнительного разрешения на движение.",
    "article": "RGC, ст. 13.2",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a13",
    "level": "базовая"
  },
  {
    "id": "unload-private-yard",
    "chapter": 13,
    "subtopic": "Выбор места разгрузки",
    "es": "Va a descargar en un taller. Hay un patio accesible fuera de la vía donde puede hacerlo sin dificultad. Según la regla general, ¿dónde debe descargar?",
    "ru": "Вы привезли груз в мастерскую. Вне дороги есть доступный двор, где его легко разгрузить. Где следует разгружать по общему правилу?",
    "options": [
      "En el patio, fuera de la vía",
      "En la calzada si ahorra unos minutos",
      "En el arcén siempre que encienda los cuatro intermitentes"
    ],
    "optionsRu": [
      "Во дворе, вне дороги",
      "На проезжей части, если это сэкономит несколько минут",
      "На обочине, если включить аварийную сигнализацию"
    ],
    "answer": 0,
    "explanation": "Основное правило — разгружать вне дороги. Исключение действует, когда разгрузка на самой дороге неизбежна.",
    "article": "RGC, ст. 16, абз. 1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a16",
    "level": "базовая"
  },
  {
    "id": "unload-local-hours",
    "chapter": 13,
    "subtopic": "Муниципальные часы разгрузки",
    "es": "Es imprescindible descargar en una vía urbana. El municipio fija un horario para hacerlo allí y todavía no ha empezado. ¿Basta con que el cliente esté esperando para descargar ahora?",
    "ru": "Разгрузка на городской дороге неизбежна. Муниципалитет установил для этого места часы разгрузки, которые ещё не начались. Достаточно ли того, что клиент уже ждёт?",
    "options": [
      "Sí, si se termina antes de cinco minutos",
      "No, también debe respetarse el horario municipal",
      "Sí, si el cliente vigila el vehículo"
    ],
    "optionsRu": [
      "Да, если закончить за пять минут",
      "Нет, необходимо соблюдать и муниципальные часы",
      "Да, если клиент присмотрит за машиной"
    ],
    "answer": 1,
    "explanation": "В населённом пункте обязательны местные ограничения времени и места разгрузки наряду с правилами остановки и стоянки.",
    "article": "RGC, ст. 16.a",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a16",
    "level": "базовая"
  },
  {
    "id": "unload-edge-side",
    "chapter": 13,
    "subtopic": "Сторона разгрузки",
    "es": "Es imprescindible descargar en la vía. El vehículo de la imagen está bien estacionado junto al bordillo y ambas puertas laterales son utilizables. ¿Por qué lado conviene hacer la operación según el reglamento?",
    "ru": "Разгрузка на дороге неизбежна. Показанная машина правильно припаркована у бордюра, обе боковые двери доступны. С какой стороны по правилам следует разгружать при такой возможности?",
    "options": [
      "Por el lado del centro de la calzada",
      "Por cualquiera, sin preferencia reglamentaria",
      "Por el lado más próximo al borde de la calzada"
    ],
    "optionsRu": [
      "Со стороны середины проезжей части",
      "С любой стороны, правила не устанавливают предпочтения",
      "Со стороны ближайшего края проезжей части"
    ],
    "answer": 2,
    "explanation": "Если разгрузка на дороге неизбежна, по возможности её ведут с той стороны автомобиля, которая ближе к краю проезжей части.",
    "article": "RGC, ст. 16.b",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a16",
    "level": "базовая"
  },
  {
    "id": "unload-footway",
    "chapter": 13,
    "subtopic": "Размещение товара при разгрузке",
    "es": "Durante una descarga autorizada en la vía quiere apilar cajas en la acera durante dos minutos antes de llevarlas al local. ¿Se permite depositarlas allí?",
    "ru": "При разрешённой разгрузке на дороге вы хотите на две минуты сложить коробки на тротуаре, а затем занести их в помещение. Разрешено ли складывать их там?",
    "options": [
      "No, la acera es una zona peatonal",
      "Sí, si deja un pasillo estrecho",
      "Sí, si el vehículo permanece abierto"
    ],
    "optionsRu": [
      "Нет, тротуар относится к пешеходной зоне",
      "Да, если оставить узкий проход",
      "Да, если машина останется открытой"
    ],
    "answer": 0,
    "explanation": "При разгрузке запрещено складывать товар на проезжей части, обочине и в пешеходных зонах. Краткость хранения на тротуаре не создаёт исключения.",
    "article": "RGC, ст. 16.c",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a16",
    "level": "базовая"
  },
  {
    "id": "unload-specific-rules",
    "chapter": 13,
    "subtopic": "Специальные правила разгрузки",
    "es": "Una mercancía exige condiciones especiales de manipulación. La descarga en la vía es inexcusable y se respeta el horario. ¿Qué otras reglas deben tenerse en cuenta?",
    "ru": "Груз требует особых условий обращения. Разгрузка на дороге неизбежна, установленное время соблюдено. Какие ещё правила следует учесть?",
    "options": [
      "Solo las instrucciones verbales del destinatario",
      "Las disposiciones específicas que regulan esa operación",
      "Únicamente las normas sobre velocidad del tramo"
    ],
    "optionsRu": [
      "Только устные указания получателя",
      "Специальные положения, регулирующие такую операцию",
      "Только нормы скорости на этом участке"
    ],
    "answer": 1,
    "explanation": "Для товаров с особыми требованиями к обращению или укладке действуют и специальные положения, регулирующие такие операции.",
    "article": "RGC, ст. 16.d",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a16",
    "level": "базовая"
  }
].map(question => ({
  ...question, reviewed:'2026-12-10', revision:'0.17.0', artworkRevision:'0.17.0',
  status:'published', reference:'https://www.todotest.com/tests/temesdin.asp'
}));
