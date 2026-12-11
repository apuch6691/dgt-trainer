const legacyIds = ["concept-herd","concept-stroller","concept-moped-rider","concept-wheelchair","concept-instructor","concept-walking-bike","speed-urban-single","sign-stop","signal-red","safety-belt","driver-phone","priority-emergency"];
const curriculum = {...coreLessons, ...intensiveLessons};
for (const q of importedQuestions) {
  if (q.illustration) registerVisual(q.illustration.src, q.illustration.alt, [q.id]);
}
const questionBank = [
  ...coreQuestions,
  ...trafficControlQuestions,
  ...Object.entries(intensiveQuestions).flatMap(([chapter, questions]) =>
    questions.map(question => ({
      reviewed:'2026-12-09', ...question, chapter:Number(chapter),
      reference:'https://www.todotest.com/tests/carnet-conducir'
    }))),
  ...roadSafetyQuestions,
  ...incidentVisibilityQuestions,
  ...fundamentalsQuestions,
  ...mobilityQuestions,
  ...documentQuestions,
  ...speedQuestions,
  ...manoeuvreQuestions,
  ...importedQuestions
].map(question => ({
  category:'B', origin:'Авторская тренировка проекта', rights:'Собственный текст проекта',
  reviewed:'2026-12-08', revision:'0.11.0', status:'published', artwork:null,
  ...question,
  ...(questionVisuals[question.id] ? {illustration:questionVisuals[question.id], artwork:"SVG original - DGT Trainer " + (question.artworkRevision || "0.13.0")} : {})
}));

// The UI still consumes its original tuple shape; storage and exam snapshots use IDs.
const Q = questionBank.map(q => Object.assign([q.es,q.ru,...q.options,q.answer,
  q.explanationEs ? q.explanationEs + " — " + q.explanation : q.explanation], {
  id:q.id, illustration:q.illustration
}));
const editorialRecords = Object.fromEntries(questionBank.map(q=>[q.id,q]));
const optionsRu = Object.fromEntries(questionBank.map(q=>[q.id,q.optionsRu]));
const lessonQuestions = {};
for (const question of Q) {
  const chapter = editorialRecords[question.id].chapter;
  (lessonQuestions[chapter] ??= []).push(question);
}
