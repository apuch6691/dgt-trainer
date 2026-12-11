const manoeuvreQuestions = [
  {
    "id": "man-park-moving-cycle",
    "subtopic": "Выезд от бордюра",
    "es": "Desde el estacionamiento junto al bordillo quiere entrar en el carril. Se acerca una bicicleta por ese carril. ¿Qué debe valorar antes de salir?",
    "ru": "Вы собираетесь отъехать от бордюра и выехать на полосу. По ней приближается велосипедист. Что следует оценить до начала движения?",
    "options": [
      "Solo si ha encendido ya el intermitente",
      "La posición, trayectoria y velocidad de la bicicleta para poder cederle el paso",
      "Únicamente la distancia entre su coche y el bordillo"
    ],
    "optionsRu": [
      "Только включён ли указатель поворота",
      "Положение, траекторию и скорость велосипеда, чтобы уступить ему дорогу",
      "Только расстояние между машиной и бордюром"
    ],
    "answer": 1,
    "explanation": "Выезжая со стоянки, нужно убедиться в безопасности и уступить транспорту, который уже движется по дороге, в том числе велосипедам.",
    "explanationEs": "Al salir de una plaza hay que comprobar que la incorporación sea segura y ceder a los vehículos que ya circulan, incluidas las bicicletas.",
    "article": "RGC, ст. 72.1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a72",
    "effective": "2004-01-23"
  },
  {
    "id": "man-exit-helper",
    "subtopic": "Помощь при ограниченном обзоре",
    "es": "Sale hacia delante de un garaje con muy poca visibilidad lateral. Una persona puede guiarle desde un lugar seguro. ¿Cómo puede utilizar esa ayuda?",
    "ru": "Вы выезжаете передним ходом из гаража, откуда почти не видно дорогу по сторонам. Помощник может наблюдать из безопасного места. Как воспользоваться его помощью?",
    "options": [
      "Puede seguir sus indicaciones para comprobar que la salida es segura",
      "Puede salir sin ceder si el ayudante levanta una mano",
      "Debe salir sin ayuda porque solo cuentan los retrovisores"
    ],
    "optionsRu": [
      "Можно использовать подсказки помощника, чтобы убедиться в безопасности выезда",
      "Можно выезжать без уступки, если помощник поднимет руку",
      "Нужно выезжать без помощи, поскольку учитываются только зеркала"
    ],
    "answer": 0,
    "explanation": "При необходимости водитель может воспользоваться помощью другого человека для наблюдения. Ответственность за безопасный выезд сохраняется за водителем.",
    "explanationEs": "Si hace falta, el conductor puede servirse de otra persona para comprobar el tráfico. Sigue siendo responsable de incorporarse sin peligro.",
    "article": "RGC, ст. 72.1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a72",
    "effective": "2004-01-23"
  },
  {
    "id": "man-service-signal",
    "subtopic": "Обозначение въезда в поток",
    "es": "Al salir de una zona de servicio ha encontrado un hueco seguro. Va a desplazarse a la izquierda para entrar en la calzada. ¿Qué aviso debe dar con los indicadores en buen estado?",
    "ru": "При выезде с площадки обслуживания вы нашли безопасный промежуток. Чтобы влиться в поток, надо сместиться влево. Как предупредить об этом при исправных указателях?",
    "options": [
      "Dos destellos de luz de carretera",
      "La luz de emergencia durante la incorporación",
      "El intermitente izquierdo con antelación suficiente"
    ],
    "optionsRu": [
      "Дважды мигнуть дальним светом",
      "Включить аварийную сигнализацию на время выезда",
      "Заблаговременно включить левый указатель"
    ],
    "answer": 2,
    "explanation": "Въезд в поток обозначают световым сигналом. Указатель выбирают по стороне смещения и включают до начала манёвра.",
    "explanationEs": "La incorporación debe anunciarse ópticamente. El indicador se elige por el lado del desplazamiento y se activa antes de iniciarlo.",
    "article": "RGC, ст. 72.3; 109.1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a72",
    "effective": "2004-01-23"
  },
  {
    "id": "man-accel-end-speed",
    "subtopic": "Скорость в конце полосы разгона",
    "es": "Al comienzo del carril de aceleración ya ha comprobado que hay un hueco suficiente. ¿Qué objetivo tiene al ganar velocidad antes de llegar al final?",
    "ru": "В начале полосы разгона вы уже убедились, что в потоке достаточно места. Какую цель нужно преследовать, набирая скорость к концу полосы?",
    "options": [
      "Alcanzar siempre el máximo indicado, aunque la fila vaya despacio",
      "Llegar con una velocidad adecuada para incorporarse al flujo",
      "Llegar a la mitad exacta del límite de la vía"
    ],
    "optionsRu": [
      "Обязательно достичь обозначенного максимума, даже если поток медленный",
      "Достичь скорости, подходящей для безопасного включения в поток",
      "Достичь ровно половины установленного предела"
    ],
    "answer": 1,
    "explanation": "После начальной проверки скорость набирают так, чтобы к концу полосы она позволяла безопасно влиться в существующий поток.",
    "explanationEs": "Tras la comprobación inicial, se acelera para llegar al final a una velocidad adecuada al tráfico de la calzada.",
    "article": "RGC, ст. 72.4",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a72",
    "effective": "2004-01-23"
  },
  {
    "id": "man-facilitate-entry",
    "subtopic": "Содействие въезжающему",
    "es": "Un turismo intenta incorporarse desde un acceso. Usted circula por la vía y puede dejarle un hueco con un pequeño ajuste de velocidad, sin crear peligro. ¿Qué le corresponde hacer?",
    "ru": "Автомобиль хочет выехать с примыкания. Вы движетесь по основной дороге и можете безопасно оставить ему место, слегка изменив скорость. Как следует поступить?",
    "options": [
      "Facilitar la incorporación en la medida de lo posible",
      "Cerrar el hueco porque tiene prioridad",
      "Detenerse siempre, aunque ya haya espacio suficiente"
    ],
    "optionsRu": [
      "По возможности облегчить его выезд",
      "Закрыть промежуток, поскольку у вас преимущество",
      "Обязательно остановиться, даже если места уже достаточно"
    ],
    "answer": 0,
    "explanation": "Уже движущиеся водители по возможности облегчают въезд. Обязанность уступить остаётся у въезжающего.",
    "explanationEs": "Quien ya circula debe facilitar la incorporación cuando sea posible. El conductor que entra sigue obligado a ceder.",
    "article": "RGC, ст. 73.1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a73",
    "effective": "2004-01-23"
  },
  {
    "id": "man-bus-check",
    "subtopic": "Обязанность водителя автобуса",
    "es": "En poblado un autobús de línea pone el intermitente para salir de su parada. El coche que viene detrás ya frena para facilitarle la salida. ¿Qué obligación conserva el conductor del autobús?",
    "ru": "В городе рейсовый автобус включил указатель для отъезда от остановки. Водитель сзади уже замедляется, чтобы его выпустить. Какая обязанность остаётся у водителя автобуса?",
    "options": [
      "Esperar siempre a que el otro coche se detenga por completo",
      "Salir sin más comprobaciones por ser transporte público",
      "Tomar las precauciones necesarias para evitar un accidente al arrancar"
    ],
    "optionsRu": [
      "Всегда ждать полной остановки автомобиля сзади",
      "Выезжать без дополнительных проверок как общественному транспорту",
      "Принять необходимые меры для предотвращения ДТП при начале движения"
    ],
    "answer": 2,
    "explanation": "Содействие других водителей не освобождает водителя автобуса от проверки безопасности перед возвращением в поток.",
    "explanationEs": "La colaboración del tráfico no sustituye la comprobación de seguridad que corresponde al conductor del autobús antes de volver a la circulación.",
    "article": "RGC, ст. 73.3",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a73",
    "effective": "2004-01-23"
  },
  {
    "id": "man-left-oncoming-speed",
    "subtopic": "Оценка встречной машины перед поворотом",
    "es": "Va a girar a la izquierda y ve bien un turismo que se aproxima de frente. Por su distancia y velocidad, el giro lo pondría en peligro. ¿Puede iniciar la maniobra si ya la ha señalizado?",
    "ru": "Перед поворотом налево встречная машина хорошо видна. С учётом её скорости и расстояния ваш поворот создаст опасность. Можно ли начинать, если указатель уже включён?",
    "options": [
      "Sí, si inicia el giro antes de que el turismo llegue al cruce",
      "No, debe esperar a poder girar sin peligro",
      "Sí, si el otro conductor puede ver el intermitente"
    ],
    "optionsRu": [
      "Да, если начать до въезда встречной машины на перекрёсток",
      "Нет, нужно дождаться возможности безопасно повернуть",
      "Да, если встречный водитель видит указатель"
    ],
    "answer": 1,
    "explanation": "Даже при хорошем обзоре поворачивать можно лишь тогда, когда расстояние и скорость встречного транспорта позволяют сделать это безопасно.",
    "explanationEs": "Aunque haya visibilidad, el giro solo se puede iniciar si la velocidad y la distancia del tráfico contrario permiten completarlo con seguridad.",
    "article": "RGC, ст. 74.1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a74",
    "effective": "2004-01-23"
  },
  {
    "id": "man-right-edge",
    "subtopic": "Положение перед правым поворотом",
    "es": "El turismo de la imagen va a girar a la derecha. Hay espacio suficiente y no existe una ordenación especial para el giro. ¿A qué parte de la calzada debe acercarse antes de girar?",
    "ru": "Машина на схеме собирается повернуть направо. Места достаточно, особого порядка поворота нет. К какой части проезжей части нужно приблизиться перед поворотом?",
    "options": [
      "Al eje para abrir el giro",
      "Al borde izquierdo de su carril",
      "Al borde derecho de la calzada tanto como sea posible"
    ],
    "optionsRu": [
      "К оси дороги, чтобы взять пошире",
      "К левому краю своей полосы",
      "Как можно ближе к правому краю проезжей части"
    ],
    "answer": 2,
    "explanation": "Для обычного поворота направо заблаговременно занимают положение как можно ближе к правому краю проезжей части.",
    "explanationEs": "Para un giro ordinario a la derecha se adopta con antelación una posición próxima al borde derecho.",
    "article": "RGC, ст. 75.1.b",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a75",
    "effective": "2004-01-23"
  },
  {
    "id": "man-left-no-line",
    "subtopic": "Левый поворот на дороге без осевой разметки",
    "es": "En la calle de doble sentido de la imagen no hay línea central. Quiere girar a la izquierda en su turismo; no hay una ordenación especial. ¿Dónde prepara el giro?",
    "ru": "На изображённой двусторонней улице нет осевой разметки. Вы собираетесь повернуть налево на легковом автомобиле. Особого порядка нет. Где занять положение перед поворотом?",
    "options": [
      "Junto al eje de la calzada, sin entrar en la mitad contraria",
      "Dentro de la mitad contraria para acortar el giro",
      "Pegado al bordillo derecho en todos los casos"
    ],
    "optionsRu": [
      "У оси проезжей части без выезда на встречную половину",
      "На встречной половине, чтобы сократить поворот",
      "Во всех случаях вплотную к правому бордюру"
    ],
    "answer": 0,
    "explanation": "Когда встречные направления не разделены разметкой, ориентир для подготовки левого поворота — ось дороги. Машина остаётся на своей половине.",
    "explanationEs": "Si faltan marcas que separen los sentidos, la referencia para preparar el giro izquierdo es el eje. El vehículo debe mantenerse de su lado.",
    "article": "RGC, ст. 75.1.b",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a75",
    "effective": "2004-01-23"
  },
  {
    "id": "man-left-cross-centre",
    "subtopic": "Траектория через перекрёсток",
    "es": "Va a girar a la izquierda en el cruce de la imagen. Ninguna marca ni acondicionamiento modifica el giro normal. Al describirlo, ¿a qué lado de su vehículo debe quedar el centro del cruce?",
    "ru": "Вы поворачиваете налево на изображённом перекрёстке. Ни разметка, ни устройство перекрёстка не меняют обычного порядка. С какой стороны от вашей машины должен остаться центр перекрёстка?",
    "options": [
      "A su derecha",
      "A su izquierda",
      "Necesariamente debajo del vehículo"
    ],
    "optionsRu": [
      "Справа от неё",
      "Слева от неё",
      "Обязательно под машиной"
    ],
    "answer": 1,
    "explanation": "При обычном левом повороте центр перекрёстка оставляют слева от автомобиля, если иной порядок не предусмотрен.",
    "explanationEs": "En un giro ordinario a la izquierda se deja el centro de la intersección a la izquierda del vehículo, salvo ordenación distinta.",
    "article": "RGC, ст. 75.1.c",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a75",
    "effective": "2004-01-23"
  },
  {
    "id": "man-wide-turn",
    "subtopic": "Поворот длинного состава",
    "es": "Al girar en una calle estrecha, por las dimensiones de su conjunto con caravana no puede ejecutar el giro siguiendo exactamente la posición ordinaria. ¿Qué exige la norma para realizarlo en ese caso?",
    "ru": "При повороте на узкой улице из-за габаритов состава с прицепом-дачей вы не можете повернуть точно из обычного положения. Что требуют правила при выполнении такого поворота?",
    "options": [
      "Adoptar las precauciones necesarias para no crear peligro",
      "Tocar el claxon para adquirir preferencia",
      "Confiar en que los vehículos contiguos se aparten"
    ],
    "optionsRu": [
      "Принять необходимые меры, чтобы не создать опасности",
      "Получить преимущество, подав звуковой сигнал",
      "Рассчитывать, что соседние машины отъедут"
    ],
    "answer": 0,
    "explanation": "Исключение из-за габаритов требует обеспечить безопасность остальных на протяжении всего манёвра. Преимущества составу оно не даёт.",
    "explanationEs": "La excepción por dimensiones exige proteger a los demás usuarios durante toda la maniobra; no concede prioridad al conjunto.",
    "article": "RGC, ст. 76.1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a76",
    "effective": "2004-01-23"
  },
  {
    "id": "man-cycle-country-left",
    "subtopic": "Начало левого поворота велосипеда",
    "es": "En la carretera interurbana de la imagen una ciclista quiere girar a la izquierda. No hay carril especial de giro y puede situarse fuera de la calzada a la derecha. ¿Desde dónde debe iniciar el giro?",
    "ru": "На загородной дороге на схеме велосипедистка хочет повернуть налево. Специальной полосы поворота нет, справа можно расположиться вне проезжей части. Откуда ей следует начинать поворот?",
    "options": [
      "Desde el eje como un turismo",
      "Desde el carril contrario",
      "Desde la derecha, fuera de la calzada"
    ],
    "optionsRu": [
      "От оси дороги, как легковому автомобилю",
      "Со встречной полосы",
      "Справа, за пределами проезжей части"
    ],
    "answer": 2,
    "explanation": "Вне населённого пункта при отсутствии специальной полосы велосипеды и двухколёсные мопеды готовят такой поворот справа, по возможности вне проезжей части.",
    "explanationEs": "En estas vías, sin carril especial, los ciclos y ciclomotores de dos ruedas preparan el giro desde la derecha, fuera de la calzada si es posible.",
    "article": "RGC, ст. 76.2",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a76",
    "effective": "2004-01-23"
  },
  {
    "id": "man-turn-position-early",
    "subtopic": "Заблаговременный выбор положения",
    "es": "Para girar en un cruce debe ocupar una posición distinta de la que lleva. Puede colocarse con seguridad antes de llegar. ¿Cuándo debe hacerlo?",
    "ru": "Для поворота на перекрёстке вам нужно изменить положение на дороге. Это можно безопасно сделать ещё до перекрёстка. Когда следует занять нужное положение?",
    "options": [
      "Justo al comenzar el giro, aunque tenga que cortar otra trayectoria",
      "Con la antelación necesaria para ejecutar el giro ordenadamente",
      "Solo después de entrar en la intersección"
    ],
    "optionsRu": [
      "В момент поворота, даже если придётся пересечь чужую траекторию",
      "Заблаговременно, чтобы выполнить поворот из нужного положения",
      "Только после въезда на перекрёсток"
    ],
    "answer": 1,
    "explanation": "Водитель должен заблаговременно занять надлежащее положение. Заранее включённый указатель сам по себе этого не заменяет.",
    "explanationEs": "El conductor debe situar el vehículo a tiempo en el lugar adecuado. Un intermitente anticipado no sustituye esa preparación.",
    "article": "RGC, ст. 75.1.b, последнее предложение",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a75",
    "effective": "2004-01-23"
  },
  {
    "id": "man-uturn-duration",
    "subtopic": "Выбор места для разворота",
    "es": "En dos lugares puede invertir el sentido legalmente y sin peligro. En el primero necesitaría ocupar la vía mucho más tiempo. ¿Qué criterio debe aplicar al elegir?",
    "ru": "В двух местах можно законно и безопасно развернуться. В первом вы займёте дорогу намного дольше. Чем следует руководствоваться при выборе?",
    "options": [
      "Elegir el lugar que intercepte la vía el menor tiempo posible",
      "Elegir siempre el más cercano aunque bloquee la vía más tiempo",
      "Elegir el que permita acelerar más al terminar"
    ],
    "optionsRu": [
      "Выбрать место, где дорога будет занята наименьшее время",
      "Всегда выбирать ближайшее, даже если дорога будет занята дольше",
      "Выбрать место, где можно сильнее разогнаться после манёвра"
    ],
    "answer": 0,
    "explanation": "Для разворота выбирают подходящее место, позволяющее занять дорогу на минимально необходимое время.",
    "explanationEs": "Para invertir el sentido se elige un lugar adecuado donde la interrupción de la circulación sea lo más breve posible.",
    "article": "RGC, ст. 78.1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a78",
    "effective": "2004-01-23"
  },
  {
    "id": "man-uturn-no-passing",
    "subtopic": "Разворот при запрете обгона",
    "es": "En un tramo recto está prohibido adelantar. No hay autorización expresa para cambiar de sentido. ¿Bastan la buena visibilidad y la ausencia de tráfico para poder dar la vuelta?",
    "ru": "На прямом участке запрещён обгон. Явного разрешения на разворот нет. Достаточно ли хорошей видимости и отсутствия машин, чтобы развернуться?",
    "options": [
      "Sí, siempre que no retroceda",
      "Sí, si no hay una señal separada de cambio de sentido prohibido",
      "No, la prohibición de adelantar también impide aquí el cambio de sentido"
    ],
    "optionsRu": [
      "Да, если не сдавать назад",
      "Да, если нет отдельного знака запрета разворота",
      "Нет, в этих условиях запрет обгона исключает и разворот"
    ],
    "answer": 2,
    "explanation": "По общему правилу на участках с запретом обгона нельзя и разворачиваться, если разворот прямо не разрешён.",
    "explanationEs": "En general, en los tramos con adelantamiento prohibido tampoco cabe invertir el sentido, salvo autorización expresa para hacerlo.",
    "article": "RGC, ст. 79.1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a79",
    "effective": "2004-01-23"
  },
  {
    "id": "man-uturn-median-gap",
    "subtopic": "Разрыв разделительной полосы",
    "es": "En una autovía ve una abertura de servicio en la mediana. Está reservada al mantenimiento y no está habilitada para el cambio de sentido de los turismos. ¿Puede usarla para volver?",
    "ru": "На autovía вы заметили служебный разрыв разделительной полосы. Он предназначен для обслуживания и не оборудован для разворота легковых автомобилей. Можно ли использовать его для возвращения?",
    "options": [
      "Sí, si no ve vehículos en el otro sentido",
      "No, debe continuar hasta un lugar habilitado",
      "Sí, siempre que no haga marcha atrás"
    ],
    "optionsRu": [
      "Да, если встречных машин не видно",
      "Нет, нужно продолжить до места, предназначенного для такого манёвра",
      "Да, если не потребуется задний ход"
    ],
    "answer": 1,
    "explanation": "На autopista и autovía разворот допускается лишь в специально предназначенных местах. Служебный проём таким местом для обычного водителя не является.",
    "explanationEs": "En autopistas y autovías el cambio de sentido solo se admite en los lugares habilitados para ello. Una abertura de mantenimiento no lo es para el usuario ordinario.",
    "article": "RGC, ст. 79.1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a79",
    "effective": "2004-01-23"
  },
  {
    "id": "man-uturn-check-rear",
    "subtopic": "Безопасность для едущих сзади",
    "es": "Antes de invertir el sentido comprueba que no viene nadie de frente. Una moto que se acerca por detrás tendría que esquivarle si empieza ahora. ¿Puede comenzar?",
    "ru": "Перед разворотом вы убедились, что встречных нет. Однако мотоциклисту, приближающемуся сзади, пришлось бы вас объезжать, если начать сейчас. Можно ли приступать?",
    "options": [
      "No, debe esperar a poder hacerlo sin poner en peligro ni obstaculizar a otros",
      "Sí, solo importa el sentido contrario",
      "Sí, si hace el giro sin detenerse"
    ],
    "optionsRu": [
      "Нет, нужно подождать, пока можно будет развернуться без опасности и помех другим",
      "Да, значение имеет только встречное направление",
      "Да, если развернуться без остановки"
    ],
    "answer": 0,
    "explanation": "Нужно учитывать и тех, кто приближается сзади. Если манёвр создаёт опасность или помеху, его откладывают.",
    "explanationEs": "También cuentan los usuarios que llegan por detrás. El conductor debe aplazar la maniobra cuando no pueda realizarla sin peligro ni obstáculo.",
    "article": "RGC, ст. 78.1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a78",
    "effective": "2004-01-23"
  },
  {
    "id": "man-reverse-pace",
    "subtopic": "Скорость заднего хода",
    "es": "Ya ha comprobado el espacio y ha señalizado una marcha atrás permitida para estacionar. El tramo está despejado. ¿Cómo debe mover el turismo?",
    "ru": "Вы проверили свободное место и обозначили разрешённый задний ход при парковке. Путь свободен. Как следует двигаться?",
    "options": [
      "Con rapidez para liberar antes el carril",
      "A cualquier velocidad inferior al límite urbano",
      "Lentamente durante la maniobra"
    ],
    "optionsRu": [
      "Быстро, чтобы раньше освободить полосу",
      "С любой скоростью ниже городского предела",
      "Медленно на протяжении манёвра"
    ],
    "answer": 2,
    "explanation": "Задним ходом движутся медленно даже после проверки видимости и свободного места.",
    "explanationEs": "La marcha atrás debe hacerse despacio incluso cuando el conductor ha comprobado la visibilidad y el espacio disponible.",
    "article": "RGC, ст. 81.1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a81",
    "effective": "2004-01-23"
  },
  {
    "id": "man-reverse-white-light",
    "subtopic": "Обозначение заднего хода",
    "es": "Su vehículo dispone de una luz de marcha atrás en buen estado. Al iniciar una maniobra permitida hacia atrás, ¿qué luz comunica ese movimiento?",
    "ru": "На автомобиле исправен фонарь заднего хода. Какой световой сигнал показывает начало разрешённого движения назад?",
    "options": [
      "Las luces de emergencia por sí solas",
      "La luz de marcha atrás",
      "El intermitente izquierdo por sí solo"
    ],
    "optionsRu": [
      "Только аварийная сигнализация",
      "Фонарь заднего хода",
      "Только левый указатель"
    ],
    "answer": 1,
    "explanation": "Если на машине есть фонарь заднего хода, именно он обозначает движение назад.",
    "explanationEs": "El aviso específico del desplazamiento hacia atrás es la luz de marcha atrás cuando el vehículo dispone de ella.",
    "article": "RGC, ст. 109.2.b; 81.2",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a109",
    "effective": "2004-01-23"
  },
  {
    "id": "man-lane-signal-end",
    "subtopic": "Отмена сигнала перестроения",
    "es": "Ha terminado de desplazarse al carril contiguo y ya sigue su nueva trayectoria recta. No va a efectuar otra maniobra. ¿Cuándo debe apagar el intermitente?",
    "ru": "Вы закончили перестроение и уже едете прямо по новой полосе. Других манёвров не планируется. Когда выключить указатель?",
    "options": [
      "En cuanto haya adoptado la nueva trayectoria",
      "Solo cuando le adelante otro vehículo",
      "Al cabo de un mínimo de diez segundos"
    ],
    "optionsRu": [
      "Как только машина заняла новую траекторию",
      "Только после того, как вас кто-нибудь обгонит",
      "Не раньше чем через десять секунд"
    ],
    "answer": 0,
    "explanation": "Сигнал относится к боковому смещению. Его прекращают, как только автомобиль перешёл на новую траекторию.",
    "explanationEs": "El aviso corresponde al desplazamiento lateral y termina cuando el vehículo ya sigue su nueva trayectoria.",
    "article": "RGC, ст. 109.2.a, абз. 2",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a109",
    "effective": "2004-01-23"
  },
  {
    "id": "man-arm-bent",
    "subtopic": "Сигнал согнутой рукой",
    "es": "Desde el asiento delantero izquierdo, el conductor saca el brazo izquierdo y lo dobla hacia arriba con la mano abierta, como en la imagen. Si anuncia un desplazamiento lateral, ¿hacia qué lado será?",
    "ru": "С переднего левого сиденья водитель выставил левую руку и согнул её вверх с раскрытой ладонью, как на рисунке. Если это сигнал бокового смещения, в какую сторону он намерен сместиться?",
    "options": [
      "Hacia la izquierda",
      "Indistintamente hacia cualquier lado",
      "Hacia la derecha"
    ],
    "optionsRu": [
      "Влево",
      "В любую из сторон",
      "Вправо"
    ],
    "answer": 2,
    "explanation": "Согнутая вверх рука с раскрытой ладонью обозначает смещение в противоположную ей сторону. При сигнале левой рукой это вправо.",
    "explanationEs": "El brazo doblado hacia arriba con la mano abierta anuncia el desplazamiento al lado contrario al del brazo utilizado. Con el izquierdo se indica la derecha.",
    "article": "RGC, ст. 109.2.a, абз. 1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a109",
    "effective": "2004-01-23"
  },
  {
    "id": "man-brake-lights-repeat",
    "subtopic": "Предупреждение о значительном замедлении",
    "es": "Ve con tiempo que la circulación le obligará a reducir mucho la velocidad. Si es posible advertirlo sin comprometer el control del coche, ¿cómo puede hacerlo con las luces de frenado?",
    "ru": "Вы заранее видите, что из-за обстановки придётся значительно замедлиться. Как при возможности безопасно предупредить об этом именно стоп-сигналами?",
    "options": [
      "Dejándolas apagadas hasta quedar inmóvil",
      "Haciéndolas lucir repetidamente",
      "Alternándolas con la luz de marcha atrás"
    ],
    "optionsRu": [
      "Не включая их до полной остановки",
      "Несколько раз подав сигнал стоп-сигналами",
      "Чередуя их с фонарём заднего хода"
    ],
    "answer": 1,
    "explanation": "Когда это возможно, о значительном снижении скорости предупреждают повторным включением стоп-сигналов, в том числе при вынужденном замедлении.",
    "explanationEs": "Siempre que sea posible, el uso reiterado de las luces de frenado sirve para avisar de una reducción importante, también cuando la impone el tráfico.",
    "article": "RGC, ст. 109.2.c, абз. 1",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a109",
    "effective": "2004-01-23"
  },
  {
    "id": "man-stop-indicator-side",
    "subtopic": "Сигнал остановки у края",
    "es": "En una calle de sentido único va a parar legalmente junto al bordillo izquierdo para dejar a una pasajera. ¿Qué indicador de dirección debe usar para anunciar hacia qué lado va a parar?",
    "ru": "На односторонней улице вы собираетесь в разрешённом месте остановиться у левого бордюра для высадки пассажирки. Какой указатель обозначает сторону остановки?",
    "options": [
      "El izquierdo",
      "El derecho, porque todas las paradas se anuncian así",
      "Ninguno si la parada dura menos de dos minutos"
    ],
    "optionsRu": [
      "Левый",
      "Правый, поскольку так обозначают любую остановку",
      "Никакой, если остановка короче двух минут"
    ],
    "answer": 0,
    "explanation": "При остановке или постановке на стоянку включают указатель той стороны, к которой смещается машина, если он предусмотрен.",
    "explanationEs": "Para parar o estacionar se utiliza el indicador del lado hacia el que se va a efectuar la maniobra si el vehículo dispone de él.",
    "article": "RGC, ст. 109.2.c, абз. 3",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a109",
    "effective": "2004-01-23"
  },
  {
    "id": "man-stop-low-visibility",
    "subtopic": "Обозначение неподвижной машины",
    "es": "Una retención le obliga a quedar inmóvil en la calzada con niebla densa. Su turismo dispone de luces de emergencia. Además del alumbrado que corresponda, ¿cómo señaliza la presencia del vehículo?",
    "ru": "Из-за затора вы вынуждены остановиться на проезжей части в густом тумане. У машины есть аварийная сигнализация. Как обозначить её присутствие помимо положенного освещения?",
    "options": [
      "Solo con el intermitente derecho",
      "Solo con la luz de marcha atrás",
      "Con las luces de emergencia"
    ],
    "optionsRu": [
      "Только правым указателем",
      "Только фонарём заднего хода",
      "Аварийной сигнализацией"
    ],
    "answer": 2,
    "explanation": "Если машина вынужденно остановилась в условиях существенно сниженной видимости, включают аварийную сигнализацию при её наличии.",
    "explanationEs": "Si la inmovilización se produce en condiciones que reducen sensiblemente la visibilidad, se utiliza la luz de emergencia si se dispone de ella.",
    "article": "RGC, ст. 109.2.c, абз. 2",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#a109",
    "effective": "2004-01-23"
  },
  {
    "id": "man-lane-paired-lines",
    "subtopic": "Перестроение при сочетании двух линий",
    "es": "En esta calzada de sentido único el turismo amarillo quiere pasar al carril izquierdo. A su lado de la marca doble está la línea discontinua. Otro turismo se aproxima por ese carril. ¿Qué permite la marca?",
    "ru": "На этой односторонней дороге жёлтый автомобиль хочет перестроиться в левую полосу. С его стороны двойной разметки проходит прерывистая линия. По левой полосе приближается машина. Что допускает разметка?",
    "options": [
      "Cruzar solo después de que termine también la línea continua del otro lado",
      "Cambiar de carril si es seguro, respetando la prioridad de quien ya circula por él",
      "Entrar inmediatamente porque la línea discontinua da prioridad"
    ],
    "optionsRu": [
      "Пересечь разметку лишь после окончания сплошной линии с другой стороны",
      "Перестроиться, если это безопасно, уступив уже движущемуся по той полосе автомобилю",
      "Немедленно въехать, поскольку прерывистая линия даёт преимущество"
    ],
    "answer": 1,
    "explanation": "При сочетании сплошной и прерывистой учитывают линию со своей стороны. Прерывистая допускает разрешённое перестроение, но не даёт преимущества перед автомобилем в целевой полосе.",
    "explanationEs": "En una marca mixta cuenta la línea del lado del conductor. La discontinua permite un cambio reglamentario, pero se mantiene la prioridad del vehículo que ya circula por el carril de destino.",
    "article": "RGC, приложение I.5, каталог разметки, 4.1 (M-3.1–M-3.3); ст. 74.2",
    "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514#A5",
    "effective": "2025-07-01"
  }
].map(question => ({
  ...question, chapter:4, level:'базовая', reviewed:'2026-12-11', revision:'0.20.0',
  artworkRevision:'0.20.0', status:'published', reference:'https://www.todotest.com/tests/temesdin.asp'
}));
