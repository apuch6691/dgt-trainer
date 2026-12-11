// Original artwork. Stable question IDs keep visual revisions independent of progress.
const questionVisuals = {};
function registerVisual(src, alt, ids, solution = false) {
  for (const id of ids) questionVisuals[id] = {src, alt, solution};
}
registerVisual("figures/ped-red.svg", "Красный стоящий силуэт", ["control-ped-red"]);
registerVisual("figures/ped-green.svg", "Зелёный шагающий силуэт", ["control-ped-green"]);
registerVisual("figures/ped-flash.svg", "Зелёный шагающий силуэт, показано мигание", ["control-ped-flash"]);
registerVisual("figures/filter.svg", "Основная красная секция и боковая зелёная стрелка вправо", ["control-green-filter"]);
registerVisual("figures/black-red-arrow.svg", "Чёрная стрелка в горящей секции светофора", ["control-black-red-arrow"]);
registerVisual("figures/black-amber-arrow.svg", "Чёрная стрелка в горящей секции светофора", ["control-black-amber-arrow"]);
registerVisual("figures/fire-lights.svg", "Два попеременно мигающих огня, показана одна фаза", ["control-fire-exit"]);
registerVisual("figures/amber-pair.svg", "Два попеременно мигающих огня, показана одна фаза", ["control-amber-yield"]);
registerVisual("figures/amber-stop-sign.svg", "Мигающая жёлтая секция рядом со знаком STOP", ["control-amber-stop-sign"]);
registerVisual("figures/amber-distant.svg", "Автомобиль приближается к линии, горит жёлтая секция", ["control-amber-stop"]);
registerVisual("figures/amber-near.svg", "Автомобиль непосредственно у линии, горит жёлтая секция", ["control-amber-too-close"]);
registerVisual("figures/red-line.svg", "Красный сигнал и поперечная линия перед перекрёстком", ["signal-red"]);
registerVisual("figures/red-far.svg", "Автомобиль перед перекрёстком, красный сигнал за ним", ["control-red-far-side"]);
registerVisual("figures/lane-pair.svg", "Над двумя полосами установлены разные сигналы", ["control-lane-signal-scope"]);
registerVisual("figures/lane-x.svg", "Красный крест над полосой автомобиля", ["control-lane-red-cross"]);
registerVisual("figures/lane-light.svg", "Зелёная стрелка над полосой и красный круглый сигнал", ["control-lane-green-main-red"]);
registerVisual("figures/lane-yield.svg", "Зелёная стрелка над полосой и треугольная разметка", ["control-lane-green-yield"]);
registerVisual("figures/lane-oblique.svg", "Мигающая жёлтая стрелка направлена вниз и влево", ["control-lane-diagonal"]);
registerVisual("figures/cycle-lamp.svg", "Дополнительный светофор с силуэтом велосипеда", ["control-cycle-lamp"]);
registerVisual("figures/bus-white-scope.svg", "Специальный светофор с белой полосой", ["control-bus-white-scope"]);
registerVisual("figures/bus-horizontal.svg", "Специальный светофор с белой полосой", ["control-bus-horizontal"]);
registerVisual("figures/tram-oblique.svg", "Специальный светофор с белой полосой", ["control-tram-oblique"]);
registerVisual("figures/tram-flash.svg", "Специальный светофор с белой полосой в мигающем режиме", ["control-tram-flash"]);
registerVisual("figures/officer-vertical.svg", "Рука регулировщика поднята вверх", ["agent-vertical-inside","agent-vertical-safety"]);
registerVisual("figures/officer-horizontal.svg", "Регулировщик вытянул руку горизонтально", ["agent-horizontal-crossing"]);
registerVisual("figures/officer-lowered.svg", "Рука опущена, пунктиром показано прежнее положение", ["agent-horizontal-lowered"]);
registerVisual("figures/officer-swing.svg", "Регулировщик раскачивает жёлтый фонарь", ["agent-swinging-light"]);
registerVisual("figures/officer-slow.svg", "Регулировщик перемещает вытянутую руку вверх и вниз", ["agent-arm-slow"]);
registerVisual("figures/officer-light.svg", "Регулировщик перед зелёным светофором", ["agent-over-green"]);
registerVisual("figures/patrol-red.svg", "Автомобиль сопровождения, красный флаг", ["agent-flag-red"]);
registerVisual("figures/patrol-green.svg", "Автомобиль сопровождения, зелёный флаг", ["agent-flag-green"]);
registerVisual("figures/patrol-yellow.svg", "Автомобиль сопровождения, жёлтый флаг", ["agent-flag-yellow"]);
registerVisual("figures/patrol-arm.svg", "Рука сотрудника вытянута из окна наклонно вниз", ["agent-vehicle-arm-stop"]);
registerVisual("figures/tram-cross.svg", "Трамвай приближается слева к нерегулируемому перекрёстку", ["priority-tram"]);
registerVisual("figures/dirt-cross.svg", "Автомобиль на грунтовой дороге, слева машина на асфальте", ["priority-paved"]);
registerVisual("figures/roundabout.svg", "Машины на кольце и у въезда", ["priority-roundabout"]);
registerVisual("figures/cycle-group.svg", "Группа велосипедистов въезжает на кольцо, автомобиль у соседнего въезда", ["vulnerable-cycle-group"]);
registerVisual("figures/merge.svg", "Два автомобиля у места слияния полос", ["priority-motorway-entry","priority-yield-braking"]);
registerVisual("figures/blocked.svg", "За перекрёстком очередь машин, у въезда горит зелёный", ["priority-blocked-exit"]);
registerVisual("figures/yield.svg", "У въезда треугольный знак, поперечная улица свободна", ["priority-yield-empty"]);
registerVisual("figures/turn-ped.svg", "Человек пересекает боковую улицу справа от автомобиля", ["vulnerable-pedestrian-turn"]);
registerVisual("figures/zebra.svg", "Пустой пешеходный переход перед автомобилем", ["stop-crosswalk"]);
registerVisual("figures/zebra-person.svg", "Человек на обозначенном пешеходном переходе", ["vulnerable-zebra"]);
registerVisual("figures/cycle-cross.svg", "Велосипедист на переходе между двумя рядами квадратов", ["vulnerable-cycle-crossing"]);
registerVisual("figures/bus-island.svg", "Пассажир между автобусом и приподнятым островком", ["vulnerable-bus-refuge"]);
registerVisual("figures/tram-clearance.svg", "Вагон и автомобиль рядом с рельсами, вид сверху", ["stop-tram"]);
registerVisual("figures/hidden-sign.svg", "Автомобиль перед знаком у края дороги", ["stop-hidden-sign"]);
registerVisual("figures/turn-space.svg", "Автобус приближается к углу, у которого стоит автомобиль", ["stop-turn-space"]);
registerVisual("figures/bike-lane.svg", "Вдоль правого края проходит велосипедная полоса", ["stop-bicycle-lane"]);
registerVisual("figures/curb.svg", "Автомобиль на улице с бордюром без парковочной разметки", ["park-alignment"]);
registerVisual("figures/reverse-cross.svg", "Автомобиль в размеченном месте, задней частью к перекрёстку", ["reverse-junction"]);
registerVisual("figures/dead-end.svg", "Узкая улица заканчивается стеной", ["reverse-dead-end"]);
registerVisual("figures/rail-approach.svg", "Открытый железнодорожный переезд", ["control-rail-approach","move-uturn-rail"]);
registerVisual("figures/rail-unguarded.svg", "Пересечение дороги и железнодорожного пути без шлагбаума", ["control-rail-unguarded"]);
registerVisual("figures/rail-lifting.svg", "Полушлагбаум в промежуточном положении", ["control-rail-lifting"]);
registerVisual("figures/rail-stalled.svg", "Автомобиль остановился поперёк железнодорожного пути", ["control-rail-stalled"]);
registerVisual("figures/rail-cargo-warning.svg", "Груз на железнодорожном пути", ["control-rail-cargo-warning"]);
registerVisual("figures/bridge.svg", "Очередь у закрытого шлагбаума перед мостом", ["control-bridge-queue"]);
registerVisual("figures/tunnel.svg", "Въезд в дорожный тоннель", ["stop-tunnel"]);
registerVisual("figures/tunnel-lit.svg", "Дневной въезд в освещённый тоннель", ["light-day-tunnel"]);
registerVisual("figures/tunnel-red.svg", "Красный сигнал у портала тоннеля", ["control-tunnel-entry-red"]);
registerVisual("figures/two-way.svg", "Стрелка слева направлена вниз, стрелка справа — вверх; между ними осевая линия", ["speed-count-direction","speed-urban-single"]);
registerVisual("figures/avenue.svg", "Четыре обычные полосы, по две в каждом направлении", ["speed-two-each"]);
registerVisual("figures/bus-lanes.svg", "Улица с выделенными полосами у обоих краёв", ["speed-bus-lane"]);
registerVisual("figures/shared-level.svg", "Поперечный профиль улицы с тротуаром и дорогой в одном уровне", ["speed-shared-surface"]);
registerVisual("figures/rural-lanes.svg", "Две свободные полосы одного направления", ["lane-rural-right"]);
registerVisual("figures/urban-three.svg", "Три полосы одного направления на городской дороге", ["lane-urban-destination"]);
registerVisual("figures/trailer-lanes.svg", "Автомобиль с прицепом на дороге с тремя попутными полосами", ["lane-long-trailer"]);
registerVisual("figures/shoulder.svg", "Четыре полосы, машины в очереди и свободная правая обочина", ["lane-shoulder"]);
registerVisual("figures/left-indicator.svg", "Левый указатель поворота у передней машины, справа свободно", ["pass-left-turn"]);
registerVisual("figures/queues.svg", "Две плотные попутные очереди автомобилей", ["pass-queues"]);
registerVisual("figures/return-space.svg", "Встречная полоса свободна, впереди плотная группа автомобилей", ["pass-return-space"]);
registerVisual("figures/overtake.svg", "Один автомобиль начал опережать другой на прямой дороге", ["pass-abort","pass-overtaken-speed"]);
registerVisual("figures/load-narrow.svg", "Вид сверху, узкий предмет выступает сзади автомобиля", ["cargo-panel"]);
registerVisual("figures/load-wide.svg", "Вид сверху, выступающий груз занимает всю ширину кузова", ["cargo-full-width"]);
registerVisual("figures/gap-truck.svg", "Грузовик и следующие за ним автомобили на двухполосной дороге", ["gap-overtaker","gap-heavy"]);
registerVisual("figures/reverse-ped.svg", "Человек рядом с задней частью машины", ["reverse-pedestrian"]);
registerVisual("figures/crest.svg", "Дорога без осевой разметки исчезает за вершиной подъёма", ["lane-blind-crest"]);
registerVisual("figures/filter-merge.svg", "По поперечной улице едет автомобиль, у перекрёстка включена зелёная стрелка вправо", ["control-green-filter-merge"]);
registerVisual("figures/filter-ped.svg", "На боковой улице пешеход, у перекрёстка включена зелёная стрелка вправо", ["control-green-filter-ped"]);
registerVisual("figures/filter-exclusive.svg", "На полосе нанесена стрелка поворота вправо, у перекрёстка включена зелёная стрелка вправо", ["control-green-filter-exclusive"]);
registerVisual("figures/tyre-cord.svg", "Крупный план повреждения боковины шины, видны нити корда", ["vehicle-tyre-cord"]);
registerVisual("figures/glare.svg", "Одна машина ночью приближается сзади к другой", ["light-overtaken-glare"]);
registerVisual("figures/rear-view.svg", "Из-за фургона часть пространства за машиной скрыта", ["reverse-obscured"]);
registerVisual("figures/emergency.svg", "Сзади приближается машина скорой помощи с синими маяками", ["priority-emergency"]);
registerVisual("priority-crossing.svg", "A движется снизу вверх, B справа налево.", ["priority-crossing"], true);
registerVisual("figures/priority-t.svg", "Машина A едет прямо, справа из примыкающей улицы подъезжает B.", ["priority-right"]);
registerVisual("stop-line.svg", "Стоп-линия и знак STOP у свободного перекрёстка.", ["sign-stop"], true);
registerVisual("figures/walking-cycle.svg", "Человек идёт пешком рядом с велосипедом", ["concept-walking-bike"]);
registerVisual("figures/night-load.svg", "Сумерки, вид сзади на груз и установленную панель V-20", ["cargo-night"]);
registerVisual("figures/sign-entry-face.svg", "Красный круг с белой горизонтальной полосой", ["sign-entry-face"]);
registerVisual("figures/sign-no-traffic.svg", "Белый круг с красной каймой", ["sign-no-traffic"]);
registerVisual("figures/speed-30.svg", "Белый круг с красной каймой и числом 30.", ["speed-posted-lower"]);
registerVisual("figures/sign-minimum-blue.svg", "Синий круг с белым числом 40", ["sign-minimum-blue"]);
registerVisual("figures/pass-cycle-lanes.svg", "Две попутные полосы, велосипедистка впереди автомобиля", ["pass-cycle-lanes"]);
registerVisual("figures/pass-opposing-cycle.svg", "Велосипедист на встречной обочине, грузовик впереди автомобиля", ["pass-opposing-cycle"]);
registerVisual("figures/pass-following-truck.svg", "Высокий грузовик выходит влево перед следующим автомобилем", ["pass-following-truck"]);
registerVisual("figures/door-cycle-check.svg", "Велосипед приближается со стороны левой двери припаркованной машины", ["door-cycle-check"]);
registerVisual("figures/pass-tunnel-one.svg", "Тоннель с одной полосой в каждом направлении, впереди автомобиль", ["pass-tunnel-one"]);
registerVisual("figures/layout-middle.svg", "Три полосы на двусторонней дороге, разделённые прерывистыми линиями", ["layout-middle"]);
registerVisual("figures/layout-refuge.svg", "Островок в центре двусторонней улицы", ["layout-refuge"]);
registerVisual("figures/layout-one-way-island.svg", "Односторонняя улица огибает островок с двух сторон", ["layout-one-way-island"]);
registerVisual("figures/layout-divided.svg", "Две проезжие части с разделительной полосой и боковым въездом", ["layout-divided"]);
registerVisual("figures/layout-triple.svg", "Три отдельные проезжие части, разделённые двумя зелёными полосами", ["layout-triple"]);
registerVisual("figures/layout-contraflow-cones.svg", "Ряд конусов отделяет попутные машины от обычного встречного потока", ["layout-contraflow-cones"]);
registerVisual("figures/layout-temporary-width.svg", "Конусы и крайние белые линии на дороге с временной организацией движения", ["layout-temporary-width"]);
registerVisual("figures/layout-left-oneway.svg", "Односторонняя улица перед пересечением, стрелки показывают направление потока", ["layout-left-oneway"]);
registerVisual("figures/layout-lane-change.svg", "Две машины рядом в соседних попутных полосах, у правой включён левый указатель", ["layout-lane-change"]);
registerVisual("figures/incident-safe-exit.svg", "Машина на правой обочине, слева движется транспорт, справа свободная площадка", ["incident-safe-exit"]);
registerVisual("figures/beam-travesia.svg", "Припаркованный на обочине автомобиль в темноте, слева проезжая часть", ["beam-travesia"]);
registerVisual("figures/beam-reversible.svg", "Средняя полоса с двойной прерывистой линией по обеим сторонам", ["beam-reversible"]);
registerVisual("figures/beam-front-fog-bends.svg", "Извилистая дорога шириной 6 м, знак последовательных поворотов", ["beam-front-fog-bends"]);
registerVisual("figures/term-platform.svg", "Поперечный профиль дороги с выделенной центральной поверхностью и двумя боковыми полосами", ["term-platform"]);
registerVisual("figures/term-unmarked-lane.svg", "Две машины встречных направлений на проезжей части без осевой линии", ["term-unmarked-lane"]);
registerVisual("figures/move-accel-check.svg", "Полоса разгона сужается впереди, по основной дороге идут автомобили", ["move-accel-check"]);
registerVisual("figures/move-decel-entry.svg", "От основной дороги справа отделяется полоса съезда", ["move-decel-entry"]);
registerVisual("figures/move-uturn-wait.svg", "Встречный транспорт и очередь за машиной, справа есть площадка", ["move-uturn-wait"]);
registerVisual("figures/move-left-blind.svg", "Боковой въезд слева перед закрытым деревьями изгибом дороги", ["move-left-blind"]);
registerVisual("figures/park-roadside.svg", "За правой обочиной — площадка с твёрдым покрытием", ["park-roadside"]);
registerVisual("figures/park-double-row.svg", "Один автомобиль рядом с рядом машин у бордюра", ["park-double-row"]);
registerVisual("figures/park-effective-space.svg", "Свободный участок у бордюра между двумя припаркованными автомобилями", ["park-effective-space"]);
registerVisual("figures/walk-cross-angle.svg", "Пешеход у прямого участка дороги, вид сверху", ["walk-cross-angle"]);
registerVisual("figures/walk-refuge-wait.svg", "Защищённая площадка и обочина рядом с дорогой", ["walk-refuge-wait"]);
registerVisual("figures/walk-green-traffic.svg", "Пешеходный переход без отдельной пешеходной секции, транспортный свет зелёный", ["walk-green-traffic"]);
registerVisual("figures/herd-turn.svg", "У боковой дороги справа стадо пересекает проезжую часть", ["herd-turn"]);
registerVisual("figures/safe-first-narrow.svg", "Синий автомобиль уже въехал в узкий участок, жёлтый только подъезжает", ["safe-first-narrow"]);
registerVisual("figures/safe-steep.svg", "Продольный профиль узкого участка: две машины едут навстречу, уклон 9 процентов", ["safe-steep"]);
registerVisual("figures/walk-left.svg", "Вид в направлении пути пешехода: обочины по обеим сторонам загородной дороги", ["walk-left","walk-push-side"]);
registerVisual("figures/move-bus-depart.svg", "Автобус на обозначенной остановке подал левый сигнал, автомобиль приближается сзади", ["move-bus-depart"]);
const lessonVisualIds = {
  "0": ["concept-walking-bike"],
  "1": [
    "lane-blind-crest",
    "lane-long-trailer"
  ],
  "3": [
    "speed-shared-surface",
    "speed-bus-lane"
  ],
  "4": [
    "reverse-junction",
    "reverse-obscured"
  ],
  "5": [
    "pass-left-turn",
    "pass-return-space"
  ],
  "6": [
    "stop-tram",
    "stop-turn-space"
  ],
  "7": [
    "priority-paved",
    "priority-roundabout"
  ],
  "8": [
    "agent-horizontal-crossing",
    "control-lane-green-main-red",
    "control-black-red-arrow"
  ],
  "10": [
    "vulnerable-cycle-crossing",
    "vulnerable-bus-refuge"
  ],
  "11": [
    "vehicle-tyre-cord"
  ],
  "12": [
    "light-overtaken-glare"
  ],
  "13": [
    "cargo-full-width",
    "cargo-night"
  ],
  "14": [
    "gap-overtaker"
  ]
};

registerVisual("figures/pass-urban-right.svg", "Две размеченные попутные полосы, автомобиль впереди слева", ["pass-urban-right"]);
registerVisual("figures/priority-uphill-bay.svg", "Узкая дорога с уклоном 9 %, две машины и карман ближе к поднимающейся машине", ["priority-uphill-bay"]);
registerVisual("figures/unload-edge-side.svg", "Автомобиль у бордюра, слева проезжая часть, справа тротуар", ["unload-edge-side"]);

registerVisual("figures/pace-adjacent-two.svg", "Жёлтый автомобиль у конусов, две полосы в обычном направлении и временный встречный поток слева", ["pace-adjacent-two"]);

registerVisual("figures/man-park-cycle.svg", "Припаркованный жёлтый автомобиль у правого края и приближающийся сзади велосипедист", ["man-park-moving-cycle"]);
registerVisual("figures/man-ordinary-cross.svg", "Вид сверху на перекрёсток двух двусторонних улиц, жёлтый автомобиль приближается снизу", ["man-right-edge","man-left-cross-centre"]);
registerVisual("figures/man-unmarked-left.svg", "Автомобиль на правой половине двусторонней улицы без продольной разметки перед примыканием слева", ["man-left-no-line"]);
registerVisual("figures/man-country-cycle.svg", "Загородная дорога с примыканием слева и свободным местом за правым краем проезжей части", ["man-cycle-country-left"]);
registerVisual("figures/man-left-arm-up.svg", "Вид сзади: из левого окна автомобиля выставлена левая рука, предплечье поднято, ладонь раскрыта", ["man-arm-bent"]);
registerVisual("figures/man-left-oncoming.svg", "Жёлтая машина приближается снизу к перекрёстку, синяя движется навстречу", ["man-left-oncoming-speed"]);
registerVisual("figures/man-lane-paired-lines.svg", "Две попутные полосы, сплошная слева от прерывистой, жёлтый автомобиль справа и синий сзади слева", ["man-lane-paired-lines"]);
