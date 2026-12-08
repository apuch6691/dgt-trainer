const trafficRules = 'https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514';

const optionsRu = {
  "concept-herd": ["Водитель","Пешеход","Пассажир"],
  "concept-stroller": ["Правила для велосипедистов","Правила для пешеходов","Правила для водителей мопедов"],
  "concept-moped-rider": ["Пешеход из-за низкой скорости","Пешеход, если мотор работает на холостом ходу","Водитель мопеда"],
  "concept-wheelchair": ["Да, в том числе с мотором","Только при выключенном моторе","Только если коляску толкает другой человек"],
  "concept-instructor": ["Ученик за рулём","Инструктор, отвечающий за дополнительные органы управления","Зарегистрированный владелец машины"],
  "concept-walking-bike": ["Пешеход","Велосипедистка","Пассажирка"],
  "speed-urban-single": ["20 км/ч","30 км/ч","50 км/ч"],
  "sign-stop": ["Снизить скорость и продолжить","Остановиться, прежде чем продолжить","Остановиться только при приближении другой машины"],
  "signal-red": ["Перед стоп-линией","За линией, у светофора","В центре перекрёстка"],
  "safety-belt": ["Только за городом","Только на переднем сиденье","Да, и в такой поездке"],
  "driver-phone": ["Да, если другой рукой держать руль","Нет, пока управляете машиной","Да, если всего на несколько секунд"],
  "priority-emergency": ["Освободить путь с учётом обстановки","Оставаться на её пути, чтобы она перестроилась","В любой ситуации резко затормозить"],
  "speed-shared-surface": ["30 км/ч","20 км/ч","50 км/ч"],
  "speed-bus-lane": ["50 км/ч","40 км/ч","30 км/ч"],
  "speed-two-each": ["50 км/ч","30 км/ч","20 км/ч"],
  "speed-count-direction": ["Как две полосы в каждом направлении","Как одну полосу в каждом направлении","При сплошной линии полосы не считают"],
  "speed-posted-lower": ["50 км/ч","40 км/ч","30 км/ч"],
  "speed-travesia": ["50 км/ч","30 км/ч","90 км/ч"],
  "reverse-missed-turn": ["Вернуться к повороту задним ходом","Продолжить и выбрать другой маршрут","Сдать назад, если до поворота не больше 15 метров"],
  "reverse-parking-limit": ["Да, если нет перекрёстка","Да, в светлое время суток","Нет, превышено допустимое расстояние"],
  "reverse-junction": ["Нет, машина заедет на перекрёсток","Да, расстояние меньше 15 метров","Да, если заранее подать сигнал"],
  "reverse-motorway": ["Да, до начала съезда","Нет, нужно ехать до другого съезда","Да, с аварийной сигнализацией"],
  "reverse-dead-end": ["Всегда не более 15 метров","До любого свободного места для парковки","Только на расстояние, необходимое для выезда"],
  "reverse-obscured": ["Проверить, при необходимости выйти или попросить помощи","Сдавать назад, пока участок не появится в зеркале","Посигналить и начать движение"],
  "reverse-pedestrian": ["Ускориться, чтобы быстрее закончить","Немедленно остановиться","Продолжить, если человек смотрит на вас"],
  "reverse-minimum": ["Все 15 метров","Половину длины улицы","Только необходимые три метра"],
  "priority-crossing": ["Автомобиль A","Автомобиль B","Тот, кто первым посигналит"],
  "priority-right": ["Подъезжающему справа","Подъезжающему слева","Тому, кто движется быстрее"],
  "priority-paved": ["У вас, поскольку вы справа от другого водителя","У автомобиля на дороге с покрытием","У того, кто первым подаст сигнал"],
  "priority-tram": ["У легкового автомобиля","У того, кто подъедет быстрее","У трамвая"],
  "priority-roundabout": ["Тем, кто уже едет по кругу","Только тем, кто въезжает за вами","Никому, если въезжаете справа"],
  "priority-motorway-entry": ["У тех, кто едет по въездной дороге","У тех, кто уже едет по autovía","У более тяжёлых машин"],
  "priority-blocked-exit": ["Въехать и приблизиться к машине впереди","Въехать и включить аварийную сигнализацию","Подождать перед въездом"],
  "priority-yield-braking": ["Нет","Да, если вы обозначили манёвр","Да, если вы закончили выезд"],
  "priority-yield-empty": ["Да, всегда","Нет, если можно уступить без остановки","Только в светлое время суток"],
  "agent-over-green": ["Осторожно продолжить","Остановиться","Следовать за машиной впереди"],
  "agent-vertical-inside": ["Да, немедленно","Да, до выезда с перекрёстка","Нет"],
  "agent-vertical-safety": ["Нет","Да, в любом случае","Да, если нет стоп-линии"],
  "agent-horizontal-crossing": ["Только снизить скорость","Остановиться","Продолжить, если нет пешеходов"],
  "agent-horizontal-lowered": ["Нет, действие сигнала прекращается при опускании руки","Только при красном свете светофора","Да"],
  "agent-swinging-light": ["Остановиться","Проехать первым","Только снизить скорость"],
  "agent-arm-slow": ["Всегда останавливать машину","Снизить скорость","Сохранить скорость"],
  "agent-whistle-short": ["Возобновить движение","Сменить полосу","Остановить транспорт"],
  "agent-whistle-long": ["Возобновить движение","Выключить двигатель","Сдать назад"],
  "agent-flag-red": ["Можно ехать дальше медленно","Проезжая часть временно закрыта","Проезжая часть снова открыта"],
  "agent-flag-green": ["Закрытие начинается сейчас","Проезд разрешён только с сопровождением","Проезжая часть снова открыта"],
  "agent-flag-yellow": ["Повысить внимание","Проезжая часть закрыта","Обогнать машину регулировщика"],
  "agent-vehicle-arm-stop": ["Посреди проезжей части","Справа","Слева"],
  "cargo-sliding": ["Разместить и закрепить ящик, исключив опасное смещение","Оставить багажник открытым","Ехать только по городским улицам"],
  "cargo-lights": ["Да, если другой указатель работает","Нет, световые сигналы должны быть видны","Да, в светлое время суток"],
  "cargo-dust": ["Смочить только верхний слой","Всё время ехать медленно","Полностью и надёжно укрыть груз"],
  "cargo-divisible": ["40 сантиметров","60 сантиметров","80 сантиметров"],
  "cargo-indivisible": ["40 сантиметров","60 сантиметров","Один метр"],
  "cargo-panel": ["Красным платком","Аварийной сигнализацией","Щитом V-20 на заднем конце груза"],
  "cargo-full-width": ["По щиту с каждого края в форме перевёрнутой V","Одним щитом посередине","Двумя щитами рядом слева"],
  "cargo-night": ["Белый огонь","Красный огонь","Второй щит вместо огня"],
};

// Each question has a permanent ID, Spanish prompt, Russian translation,
// three Spanish options, a zero-based answer, and a Russian explanation.
const curriculum = {
  4: {
    title: "Задний ход: когда и на какое расстояние",
    source: [trafficRules + '#a80', 'RGC, ст. 80–81'],
    paragraphs: [
      "Пропустил поворот? Если можно ехать вперёд, продолжай путь. Задний ход (marcha atrás) допускается, когда невозможно ни продолжить движение вперёд, ни повернуть или развернуться, а также как необходимая часть другого манёвра. Проезжай только минимально необходимое расстояние.",
      "При остановке, парковке или выезде в поток задним ходом можно проехать до 15 метров включительно. Заезжать на перекрёсток при этом запрещено даже на один метр. На autopista и autovía водитель обычной легковой машины не может сдавать назад даже по обочине.",
      "Перед манёвром подай сигнал и проверь пространство за машиной. Если обзор закрыт, при необходимости выйди и осмотрись или попроси кого-нибудь подсказать. Двигайся медленно. Заметив рядом пешехода, животное или другую машину либо услышав предупреждение, сразу остановись."
    ],
    questions: [
      ["reverse-missed-turn","Ha pasado la calle donde quería girar. Puede seguir de frente. ¿Qué debe hacer?","Вы пропустили поворот и можете ехать вперёд. Что делать?",["Retroceder hasta el giro","Continuar y buscar otro itinerario","Retroceder si no supera 15 metros"],1,"Пропущенный поворот сам по себе не даёт права двигаться задним ходом."],
      ["reverse-parking-limit","Para estacionar necesitaría retroceder 18 metros por una calle recta. ¿Está permitido?","Для парковки придётся сдать назад 18 метров по прямой улице. Можно ли так сделать?",["Sí, si no hay cruce","Sí, si es de día","No, supera el máximo permitido"],2,"При парковке предел составляет 15 метров, даже если на пути нет перекрёстка."],
      ["reverse-junction","Al salir de una plaza tendría que retroceder cuatro metros e invadir un cruce. ¿Puede hacerlo?","Чтобы выехать с парковки, нужно сдать назад четыре метра и заехать на перекрёсток. Можно ли?",["No, porque invadiría el cruce","Sí, porque son menos de 15 metros","Sí, si señaliza antes"],0,"При выезде в поток задним ходом запрещено заезжать на перекрёсток. Малое расстояние этого не меняет."],
      ["reverse-motorway","Se pasa de la salida de una autovía. El arcén está libre. ¿Puede retroceder por él?","Вы проехали свой съезд с autovía. Обочина свободна. Можно ли вернуться по ней задним ходом?",["Sí, hasta el inicio del ramal","No, debe continuar hasta otra salida","Sí, con los intermitentes de emergencia"],1,"На autovía запрет заднего хода распространяется и на обочину."],
      ["reverse-dead-end","Una calle termina en un muro. No puede avanzar, girar ni dar la vuelta. ¿Cuánto puede retroceder?","Улица упирается в стену. Нельзя ехать вперёд, повернуть или развернуться. Насколько можно сдать назад?",["Siempre hasta 15 metros y nada más","Hasta cualquier plaza libre","Solo la distancia imprescindible para salir"],2,"В тупике действует критерий необходимого расстояния. Предел 15 метров относится к остановке, парковке и выезду в поток."],
      ["reverse-obscured","Antes de retroceder, no ve un espacio detrás del coche. ¿Cómo debe proceder?","Перед задним ходом часть пространства за машиной не видна. Как поступить?",["Comprobarlo, bajando o pidiendo ayuda si hace falta","Retroceder hasta verlo por el espejo","Tocar el claxon y empezar"],0,"До начала манёвра водитель должен убедиться в безопасности всего пути."],
      ["reverse-pedestrian","Mientras retrocede aparece una persona junto al coche. ¿Qué debe hacer primero?","Вы сдаёте назад, и рядом с машиной появляется человек. Что сделать в первую очередь?",["Acelerar para terminar antes","Detener el vehículo de inmediato","Seguir si la persona le mira"],1,"Сразу остановись и оцени обстановку. При необходимости откажись от манёвра."],
      ["reverse-minimum","Para completar el estacionamiento basta retroceder tres metros. ¿Qué recorrido debe hacer?","Чтобы завершить парковку, достаточно сдать назад три метра. Какое расстояние следует проехать?",["Los 15 metros completos","La mitad de la longitud de la calle","Solo los tres metros necesarios"],2,"Даже в пределах 15 метров двигайся назад лишь настолько, насколько требует манёвр."]
    ]
  },
  13: {
    title: "Как закрепить и обозначить груз",
    source: [trafficRules + '#a14', 'RGC, ст. 14–15, 117'],
    paragraphs: [
      "В легковой машине с ремнями и водитель, и пассажиры по общему правилу пристёгиваются даже в короткой городской поездке (ст. 117). Перед поездкой проверь, что груз не сдвинется при торможении, не упадёт и не нарушит устойчивость машины. Осмотри автомобиль сзади: фонари и номер должны быть видны. Материал, который пылит или может рассыпаться, полностью укрой и закрепи покрытие.",
      "Для обычного легкового автомобиля допустимый задний выступ считают от длины самой машины: до 10% для делимого груза и до 15% для неделимого. Например, у машины длиной четыре метра это 40 и 60 сантиметров соответственно.",
      "Выступающий сзади груз обозначают щитом V-20 на его заднем конце. Если выступ занимает всю ширину задней части, нужны два щита по краям в форме перевёрнутой V. Ночью и при заметно ухудшенной видимости добавляют красный огонь."
    ],
    questions: [
      ["cargo-sliding","Una caja pesada se desliza por el maletero al frenar. ¿Qué debe hacer antes de continuar?","При торможении тяжёлый ящик скользит в багажнике. Что нужно сделать до продолжения поездки?",["Colocarlo y sujetarlo para impedir desplazamientos peligrosos","Dejar abierta la tapa del maletero","Circular solo por vías urbanas"],0,"Закрепи ящик так, чтобы торможение или поворот не вызвали опасного смещения."],
      ["cargo-lights","El equipaje trasero tapa un intermitente. ¿Puede iniciar la marcha así?","Багаж сзади закрывает указатель поворота. Можно ли так выезжать?",["Sí, si funciona el otro intermitente","No, debe dejar visible la señalización","Sí, mientras sea de día"],1,"Груз не должен скрывать световые сигналы автомобиля."],
      ["cargo-dust","Transporta arena en un remolque abierto. ¿Cómo evita que se disperse durante el viaje?","Вы везёте песок в открытом прицепе. Как предотвратить его рассыпание?",["Mojando solo la capa superior","Circulando siempre despacio","Cubriendo la carga por completo y de forma eficaz"],2,"Пылящий или сыпучий материал необходимо полностью и надёжно укрыть."],
      ["cargo-divisible","Un turismo mide cuatro metros. ¿Cuánto puede sobresalir por detrás una carga divisible?","Длина легкового автомобиля четыре метра. На сколько сзади может выступать делимый груз?",["40 centímetros","60 centímetros","80 centímetros"],0,"10% от четырёх метров — 40 сантиметров. Считают от длины автомобиля."],
      ["cargo-indivisible","Transporta una pieza indivisible en un turismo de cuatro metros. ¿Cuál es el máximo saliente trasero?","Вы везёте неделимую деталь на легковой машине длиной четыре метра. Каков максимальный задний выступ?",["40 centímetros","60 centímetros","Un metro"],1,"Для неделимого груза допускается 15% от длины машины: 4 × 0,15 = 0,60 м."],
      ["cargo-panel","De día, un objeto estrecho sobresale legalmente por detrás de su turismo. ¿Cómo lo señaliza?","Днём узкий предмет выступает сзади легковой машины в допустимых пределах. Как его обозначить?",["Con un pañuelo rojo","Con los intermitentes de emergencia","Con un panel V-20 en el extremo posterior"],2,"Даже небольшой допустимый выступ нужно обозначить щитом V-20 на конце груза."],
      ["cargo-full-width","La carga sobresale por detrás a todo lo ancho del turismo. ¿Cómo coloca los paneles V-20?","Груз выступает сзади по всей ширине легковой машины. Как установить щиты V-20?",["Uno en cada extremo formando una V invertida","Uno solo en el centro","Dos juntos en el lado izquierdo"],0,"Два щита обозначают оба края выступа. Их полосы образуют перевёрнутую V."],
      ["cargo-night","Al anochecer lleva una carga que sobresale por detrás, ya marcada con el panel V-20. ¿Qué debe añadir?","С наступлением ночи вы везёте выступающий сзади груз со щитом V-20. Что нужно добавить?",["Una luz blanca","Una luz roja","Un segundo panel en vez de luz"],1,"Ночью задний выступ дополнительно обозначают красным огнём. То же правило действует при существенно ограниченной видимости."]
    ]
  },
  3: {
    title: 'Как определить городской лимит',
    source: [trafficRules + '#a50', 'RGC, ст. 50'],
    paragraphs: [
      'Сначала посмотри на знаки. Если действует общий городской лимит, определи устройство улицы: 20 км/ч при единой платформе тротуара и проезжей части, 30 км/ч при одной полосе на направление, 50 км/ч при двух и более полосах на направление.',
      'Считай полосы по направлению движения. Полосы, выделенные для отдельных категорий участников или общественного транспорта, в этот подсчёт не входят.',
      'Travesía — участок дороги через населённый пункт. Для него предусмотрен отдельный общий лимит 50 км/ч. На экзамене сначала определи тип дороги и проверь, нет ли специального ограничения.'
    ],
    questions: [
      ['speed-shared-surface', '¿Qué límite genérico tiene una calle con acera y calzada en una plataforma única?', 'Какой общий лимит на улице с единой платформой тротуара и проезжей части?', ['30 km/h', '20 km/h', '50 km/h'], 1, 'При единой платформе действует общий лимит 20 км/ч.'],
      ['speed-bus-lane', 'En una calle urbana con aceras elevadas, un carril ordinario y un carril bus en cada sentido, ¿qué límite genérico se aplica?', 'На городской улице с приподнятыми тротуарами по одной обычной полосе и по одной автобусной полосе в каждом направлении. Какой общий лимит?', ['50 km/h', '40 km/h', '30 km/h'], 2, 'Выделенные автобусные полосы не учитываются.'],
      ['speed-two-each', 'Una avenida urbana tiene dos carriles ordinarios en cada sentido. ¿Cuál es su límite genérico?', 'На городском проспекте две обычные полосы в каждом направлении. Какой общий лимит?', ['50 km/h', '30 km/h', '20 km/h'], 0, 'При двух и более обычных полосах на направление общий лимит составляет 50 км/ч.'],
      ['speed-count-direction', 'En una calle de doble sentido hay dos carriles ordinarios en total, uno para cada sentido. ¿Cómo se cuentan?', 'На двусторонней улице две обычные полосы всего, по одной в каждом направлении. Как их считать?', ['Como dos carriles por sentido', 'Como un carril por sentido', 'No se cuentan si hay línea continua'], 1, 'Для городского лимита полосы считают отдельно по каждому направлению.'],
      ['speed-posted-lower', 'Si una avenida tiene un límite genérico de 50 km/h y una señal vigente de 30, ¿cuál es la velocidad máxima?', 'На проспекте общий лимит 50 км/ч и действует знак 30. Какова максимальная скорость?', ['50 km/h', '40 km/h', '30 km/h'], 2, 'На обозначенном участке действует ограничение, указанное на знаке.'],
      ['speed-travesia', '¿Cuál es el límite genérico en una travesía?', 'Какой общий лимит на участке дороги через населённый пункт, обозначаемом термином travesía?', ['50 km/h', '30 km/h', '90 km/h'], 0, 'Для travesías установлен отдельный общий лимит 50 км/ч.']
    ]
  },
  7: {
    title: 'Кто проезжает первым',
    source: [trafficRules + '#a56', 'RGC, ст. 56–59 и 67–69'],
    paragraphs: [
      'На перекрёстке сначала проверь, чем регулируется проезд. STOP требует полной остановки. При ceda el paso остановись, если иначе невозможно безопасно уступить.',
      'На нерегулируемом перекрёстке уступи тому, кто приближается справа. Исключения: транспорт на дороге с покрытием перед выезжающим с грунтовой дороги, рельсовый транспорт, участники внутри кругового перекрёстка и транспорт на автомагистрали или autovía перед въезжающим.',
      'Уступить — значит дождаться момента, когда твой манёвр не вынудит другого водителя резко менять скорость или траекторию. Даже при своём приоритете дождись свободного выезда с перекрёстка. При приближении спецтранспорта в срочном рейсе освободи ему путь с учётом обстановки.'
    ],
    questions: [
      ['priority-crossing', 'Los dos turismos llegan a la vez a este cruce sin señalizar entre vías pavimentadas. ¿Cuál pasa primero?', 'Оба автомобиля одновременно подъезжают к перекрёстку дорог с покрытием. Знаков и светофоров нет. Кто проедет первым?', ['El turismo A', 'El turismo B', 'El que toque el claxon primero'], 1, 'Посмотри на перекрёсток с места водителя A. Машина B приближается справа, поэтому A уступает ей дорогу. RGC, ст. 57.1.', {src: 'priority-crossing.svg', alt: 'A движется снизу вверх, B справа налево. Обе машины едут прямо.'}],
      ['priority-right', 'Dos turismos llegan a un cruce sin señales entre vías pavimentadas. ¿A cuál debe ceder el paso usted?', 'Две легковые машины подъезжают к перекрёстку дорог с покрытием без знаков. Кому вы уступаете?', ['Al que llega por la derecha', 'Al que llega por la izquierda', 'Al que lleva más velocidad'], 0, 'На равнозначном перекрёстке без сигналов уступают приближающемуся справа.'],
      ['priority-paved', 'Usted sale de un camino sin pavimentar y un coche llega por su izquierda por una vía pavimentada. No hay señales. ¿Quién tiene preferencia?', 'Вы выезжаете с грунтовой дороги. Слева приближается машина по дороге с покрытием. Знаков нет. У кого приоритет?', ['Usted, por estar a su derecha', 'El coche de la vía pavimentada', 'Quien señalice primero'], 1, 'Дорога с покрытием имеет преимущество перед грунтовой.'],
      ['priority-tram', 'En un cruce sin señalizar, un tranvía se acerca por la izquierda. ¿Quién tiene prioridad?', 'На перекрёстке без знаков слева приближается трамвай. У кого приоритет?', ['El turismo', 'Quien llegue a mayor velocidad', 'El tranvía'], 2, 'Рельсовый транспорт имеет приоритет на таком перекрёстке.'],
      ['priority-roundabout', 'Sin señales que indiquen otra cosa, ¿a quién cede al entrar en una glorieta?', 'Кому уступить при въезде на круговой перекрёсток, если знаки не устанавливают иной порядок?', ['A los vehículos que ya circulan por ella', 'Solo a los vehículos que entran detrás de usted', 'A nadie si entra desde la derecha'], 0, 'Приоритет у тех, кто уже движется внутри круга.'],
      ['priority-motorway-entry', 'Al incorporarse a una autovía, ¿qué vehículos tienen preferencia?', 'У кого приоритет при въезде на autovía?', ['Los que circulan por el ramal de entrada', 'Los que ya circulan por la autovía', 'Los vehículos más pesados'], 1, 'Въезжающий уступает движущимся по autovía.'],
      ['priority-blocked-exit', 'El semáforo está en verde, pero una retención le obligaría a quedarse en mitad del cruce. ¿Qué debe hacer?', 'Горит зелёный, но из-за затора вы остановитесь посреди перекрёстка. Как поступить?', ['Entrar hasta alcanzar al vehículo de delante', 'Entrar y encender las luces de emergencia', 'Esperar antes de entrar'], 2, 'Дождись свободного выезда, чтобы не перекрыть поперечное движение.'],
      ['priority-yield-braking', 'Si al incorporarse obliga al vehículo con prioridad a frenar bruscamente, ¿ha cedido el paso correctamente?', 'Вы выехали и вынудили машину с приоритетом резко затормозить. Вы правильно уступили дорогу?', ['No', 'Sí, si indicó la maniobra', 'Sí, si terminó de incorporarse'], 0, 'Нельзя начинать манёвр, если он вынудит водителя с приоритетом резко менять скорость или траекторию.'],
      ['priority-yield-empty', 'Ante un ceda el paso, con visibilidad suficiente y sin tráfico en la vía preferente, ¿es obligatoria la detención completa?', 'Перед знаком «Уступите дорогу» обзор достаточный, транспорта на главной нет. Обязательна ли полная остановка?', ['Sí, siempre', 'No, si puede ceder el paso sin detenerse', 'Solo de día'], 1, 'При ceda el paso остановка нужна, когда без неё нельзя безопасно уступить.']
    ]
  },
  8: {
    title: 'Сигналы регулировщика',
    source: [trafficRules + '#a133', 'RGC, ст. 133 и приложение I, п. 1.1–1.2'],
    paragraphs: [
      'Указание регулировщика важнее временных сигналов, светофора, вертикальных знаков и разметки. При противоречии между сигналами одного типа действует более строгий.',
      'Если регулировщик поднимает руку вертикально, приближающиеся должны остановиться. Водитель продолжает движение, если уже въехал на перекрёсток или остановиться достаточно безопасно невозможно. При горизонтально вытянутой руке остановка нужна тем, чьё направление пересекает направление руки. Если регулировщик опустил её, но не изменил позу и не подал другого сигнала, требование сохраняется.',
      'Покачивание красным или жёлтым фонарём требует остановки тех, кому адресован сигнал. Движение вытянутой рукой вверх-вниз требует снизить скорость у водителей, приближающихся со стороны этой руки перпендикулярно ей. Серия коротких свистков означает остановку, длинный свисток разрешает возобновить движение.',
      'Красный флаг на машине закрывает проезжую часть после её проезда, за исключением сопровождаемых участников. Зелёный открывает дорогу, жёлтый предупреждает об опасности или требует повышенного внимания. Постоянно опущенная под углом рука из служебной машины предписывает адресату остановиться справа.'
    ],
    questions: [
      ['agent-over-green', 'El semáforo está en verde, pero el agente le ordena detenerse. ¿Qué debe hacer?', 'Горит зелёный, но регулировщик требует остановиться. Что делать?', ['Continuar con precaución', 'Detenerse', 'Seguir al coche de delante'], 1, 'Указание регулировщика имеет приоритет над светофором.'],
      ['agent-vertical-inside', 'Ya circula dentro del cruce cuando el agente levanta verticalmente el brazo. ¿Le obliga ese gesto a detenerse allí?', 'Вы уже на перекрёстке, когда регулировщик поднимает руку вертикально. Обязаны ли вы остановиться там?', ['Sí, en el acto', 'Sí, antes de salir del cruce', 'No'], 2, 'Этот жест не обязывает останавливаться тех, кто уже въехал на перекрёсток.'],
      ['agent-vertical-safety', 'Si no puede detenerse con seguridad suficiente al ver el brazo levantado verticalmente, ¿le obliga ese gesto a detenerse en esas condiciones?', 'Регулировщик поднял руку вертикально, но безопасно остановиться невозможно. Обязывает ли этот жест остановиться в таких условиях?', ['No', 'Sí, en cualquier caso', 'Sí, si no hay línea de detención'], 0, 'Для водителей действует исключение, если достаточно безопасная остановка невозможна.'],
      ['agent-horizontal-crossing', 'Usted se acerca al agente desde una dirección que corta la de su brazo extendido horizontalmente. ¿Qué debe hacer?', 'Вы приближаетесь с направления, пересекающего направление горизонтально вытянутой руки регулировщика. Что делать?', ['Solo reducir la velocidad', 'Detenerse', 'Continuar si no hay peatones'], 1, 'Горизонтальный жест требует остановки участников с пересекающихся направлений.'],
      ['agent-horizontal-lowered', 'El agente baja el brazo que extendía horizontalmente, pero mantiene la posición y no da otra señal. ¿Sigue vigente la orden de detenerse?', 'Регулировщик опустил вытянутую горизонтально руку, остался в той же позе и не подал другого сигнала. Остановка всё ещё обязательна?', ['No, el gesto termina al bajar el brazo', 'Solo si hay un semáforo en rojo', 'Sí'], 2, 'Запрет сохраняется до смены положения регулировщика или нового сигнала.'],
      ['agent-swinging-light', 'Un agente balancea una luz amarilla dirigida hacia usted. ¿Qué le indica?', 'Регулировщик покачивает жёлтым фонарём в вашу сторону. Что это означает?', ['Que debe detenerse', 'Que puede pasar primero', 'Que solo debe bajar la velocidad'], 0, 'Покачивание жёлтым или красным фонарём требует остановки адресата.'],
      ['agent-arm-slow', 'Se aproxima por el lado del brazo del agente y perpendicularmente a él. El agente mueve ese brazo extendido de arriba abajo. ¿Qué debe hacer?', 'Вы приближаетесь со стороны вытянутой руки регулировщика перпендикулярно ей. Он двигает рукой вверх-вниз. Что делать?', ['Detener el vehículo siempre', 'Reducir la velocidad', 'Mantener la velocidad'], 1, 'Движение руки вверх-вниз предписывает снизить скорость.'],
      ['agent-whistle-short', '¿Qué ordena una serie de silbidos cortos y seguidos de un agente?', 'Что означает серия коротких частых свистков регулировщика?', ['Reanudar la marcha', 'Cambiar de carril', 'Detener los vehículos'], 2, 'Серия коротких свистков требует остановки.'],
      ['agent-whistle-long', 'Tras detenerse por indicación del agente, ¿qué indica un toque largo de silbato?', 'Вы остановились по команде регулировщика. Что означает длинный свисток?', ['Reanudar la marcha', 'Detener el motor', 'Dar marcha atrás'], 0, 'Длинный свисток означает возобновление движения.'],
      ['agent-flag-red', 'Pasa un vehículo que porta una bandera roja. Usted no forma parte de su escolta ni circula acompañado por los agentes. ¿Qué indica la bandera?', 'Проехала машина с красным флагом. Регулировщики вас не сопровождают. Что означает флаг?', ['Puede seguir si circula despacio', 'La calzada queda temporalmente cerrada', 'La calzada vuelve a estar abierta'], 1, 'Красный флаг временно закрывает проезжую часть с момента проезда этой машины.'],
      ['agent-flag-green', '¿Qué indica el paso de un vehículo con bandera verde tras un cierre temporal de la calzada?', 'Что означает проезд машины с зелёным флагом после временного закрытия проезжей части?', ['Que el cierre empieza ahora', 'Que solo pueden pasar vehículos escoltados', 'Que se reabre la calzada'], 2, 'После проезда машины с зелёным флагом движение вновь открыто.'],
      ['agent-flag-yellow', '¿Qué indica la bandera amarilla que muestra un agente desde un vehículo?', 'Что означает жёлтый флаг, который регулировщик показывает из машины?', ['Extreme la atención', 'La calzada está cerrada', 'Adelante al vehículo del agente'], 0, 'Жёлтый флаг предупреждает об опасности или требует повысить внимание.'],
      ['agent-vehicle-arm-stop', 'Desde un vehículo, un agente le señala con el brazo fijo e inclinado hacia abajo. ¿Dónde debe detenerse?', 'Из машины регулировщик подаёт вам сигнал неподвижной рукой, направленной вниз под углом. Где остановиться?', ['En el centro de la calzada', 'En el lado derecho', 'En el lado izquierdo'], 1, 'Адресат сигнала должен остановиться справа.']
    ]
  }
};
