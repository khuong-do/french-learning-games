'use strict';

const LANGUAGE_KEY = 'delfA2Language';
const GAME_ID = 'delf_a2_game_03_reading';
const WRITING_GAME_ID = 'delf_a2_game_03_writing';
const { episodes, review } = window.DELF_A2_GAME_03;
const readingQuestionCount = episodes.reduce((total, episode) => total + episode.questions.length, 0)
  + review.exercises.reduce((total, exercise) => total + exercise.questions.length, 0);
const MAX_SCORE = readingQuestionCount * 10;

const ui = {
  vi: {
    title: '🐾 Dấu vết của Moka',
    storyIllustrationAlt: 'Minh họa Moka, chú chó thất lạc, được đoàn tụ với gia đình bên ngoài mái ấm.',
    subtitle: 'DELF A2 · Thú cưng và mái ấm động vật',
    eyebrow: 'GAME 03 · REFUGE DES PETITES PATTES',
    back: '← DELF A2',
    languageButton: 'English',
    languageLabel: 'Chuyển ngôn ngữ sang tiếng Anh',
    analytics: 'Tùy chọn phân tích',
    statusLabel: 'Tiến độ trò chơi',
    score: '⭐ Điểm đọc: ',
    choose: 'Chọn kỹ năng luyện tập',
    chooseIntro: 'Giúp mái ấm Les Petites Pattes tìm lại chú chó Moka qua hai phần luyện tập độc lập. Đọc hiểu tối đa 200 điểm; phần viết có đề bài riêng và không tự động chấm.',
    readTitle: '📖 Đọc hiểu · tối đa 200 điểm',
    readDescription: 'Bốn chặng truyện và bốn bài đọc ngắn ôn từ vựng mới.',
    writeTitle: '✍️ Luyện viết · tự xem lại',
    writeDescription: 'Bốn nhiệm vụ giao tiếp và hai bài viết tổng ôn. Không cần chơi phần đọc trước.',
    startRead: 'Bắt đầu phần đọc →',
    startWrite: 'Bắt đầu phần viết →',
    stages: { modeSelect: 'Chọn kỹ năng', intro: 'Mở đầu', reading: 'Đọc hiểu', writing: 'Viết', episodeEnd: 'Hoàn thành chặng', reviewReading: 'Ôn đọc', reviewWriting: 'Ôn viết', final: 'Hoàn thành' },
    episode: 'Chặng',
    review: 'Bài đọc',
    writingTask: 'Bài viết',
    start: 'Bắt đầu chặng →',
    answer: 'Trả lời câu hỏi →',
    question: 'Câu',
    nextQuestion: 'Câu tiếp theo →',
    correct: 'Chính xác!',
    retry: 'Chưa đúng. Hãy xem lại chi tiết trong văn bản rồi thử lại.',
    hint: 'Gợi ý: ',
    evidence: 'Chi tiết trong bài: ',
    continue: 'Tiếp tục →',
    nextEpisode: 'Chặng tiếp theo →',
    startReview: 'Bắt đầu ôn đọc →',
    startWritingReview: 'Bắt đầu ôn viết →',
    finishReading: 'Hoàn thành phần đọc →',
    vocabulary: '💡 Từ vựng mới',
    hideVocabulary: 'Ẩn từ vựng',
    vocabularyTitle: 'Từ mới trong chặng này',
    readingComplete: 'Bạn đã hoàn thành bốn chặng và bài ôn đọc!',
    writingComplete: 'Bạn đã hoàn thành bốn nhiệm vụ viết và hai bài tổng ôn.',
    finalHeading: 'Hoàn thành phần đọc!',
    writingHeading: 'Hoàn thành phần viết!',
    finalSub: 'Điểm chỉ tính câu hỏi đọc hiểu có đáp án khách quan; không phải điểm DELF chính thức.',
    writingSub: 'Bài viết được tự xem lại. Trò chơi không tự chấm ngữ pháp hoặc chất lượng ngôn ngữ.',
    replay: '🔄 Chơi lại phần này',
    share: 'Chia sẻ điểm đọc',
    shareWriting: 'Chuyển sang luyện viết →',
    shareCopied: 'Đã sao chép điểm đọc để chia sẻ.',
    shareManual: 'Hãy sao chép kết quả bên dưới để chia sẻ.',
    shareDone: 'Đã chia sẻ kết quả!',
    return: 'Về danh mục DELF A2',
    writingIntro: 'Viết bằng tiếng Pháp. Hãy tự kiểm tra nội dung rồi xem bài mẫu; bài viết không được tự động chấm.',
    promptTitle: 'Nhiệm vụ viết',
    writeLabel: 'Bài viết tiếng Pháp của bạn',
    wordCount: 'Số từ',
    shortLength: 'Đoạn văn ngắn',
    minLength: 'Ít nhất 60 từ',
    wordRule: 'Đếm từ theo khoảng trắng. Hãy ưu tiên hoàn thành đúng nội dung đề bài.',
    phrases: 'Cụm từ gợi ý',
    sample: 'Xem bài mẫu sau khi viết',
    sampleTitle: 'Một bài mẫu tham khảo',
    sampleNote: 'Đây là một cách trả lời; bạn có thể viết cách khác.',
    checklist: 'Tự xem lại bài viết',
    finishWriting: 'Hoàn thành bài viết →',
    nextWriting: 'Sang bài viết tiếp theo →',
    finishReviewWriting: 'Hoàn thành phần viết →',
    emptyWriting: 'Hãy viết ít nhất một câu tiếng Pháp trước khi tiếp tục.',
    minWords: 'Bài này cần ít nhất 60 từ.',
    missionEnd: 'Bạn đã hoàn thành nhiệm vụ viết này.',
    languageChanged: 'Đã chuyển ngôn ngữ sang tiếng Việt.'
  },
  en: {
    title: '🐾 Moka’s Pawprint Mystery',
    storyIllustrationAlt: 'Illustration of Moka reuniting with his family outside the animal shelter.',
    subtitle: 'DELF A2 · Pets and animal shelters',
    eyebrow: 'GAME 03 · REFUGE DES PETITES PATTES',
    back: '← DELF A2',
    languageButton: 'Tiếng Việt',
    languageLabel: 'Switch language to Vietnamese',
    analytics: 'Analytics preferences',
    statusLabel: 'Game progress',
    score: '⭐ Reading points: ',
    choose: 'Choose a skill to practise',
    chooseIntro: 'Follow Moka’s story at the Les Petites Pattes animal shelter through two independent tracks. Reading is worth up to 200 points; Writing has separate prompts and is not automatically graded.',
    readTitle: '📖 Reading · up to 200 points',
    readDescription: 'Four story stages and four short review readings to practise new vocabulary.',
    writeTitle: '✍️ Writing · self-reviewed',
    writeDescription: 'Four communication tasks and two final writing tasks. Reading is not a prerequisite.',
    startRead: 'Start Reading →',
    startWrite: 'Start Writing →',
    stages: { modeSelect: 'Choose a skill', intro: 'Welcome', reading: 'Reading', writing: 'Writing', episodeEnd: 'Stage complete', reviewReading: 'Reading review', reviewWriting: 'Writing review', final: 'Complete' },
    episode: 'Stage',
    review: 'Reading',
    writingTask: 'Writing',
    start: 'Start this stage →',
    answer: 'Answer the questions →',
    question: 'Question',
    nextQuestion: 'Next question →',
    correct: 'That’s right!',
    retry: 'Not quite. Check the detail in the text and try again.',
    hint: 'Hint: ',
    evidence: 'Text clue: ',
    continue: 'Continue →',
    nextEpisode: 'Next stage →',
    startReview: 'Start the reading review →',
    startWritingReview: 'Start the writing review →',
    finishReading: 'Finish Reading →',
    vocabulary: '💡 New vocabulary',
    hideVocabulary: 'Hide vocabulary',
    vocabularyTitle: 'New words in this stage',
    readingComplete: 'You completed all four stages and the reading review!',
    writingComplete: 'You completed all four writing tasks and both final tasks.',
    finalHeading: 'Reading track complete!',
    writingHeading: 'Writing track complete!',
    finalSub: 'The score counts only objective reading questions; it is not an official DELF score.',
    writingSub: 'Writing is self-reviewed. The game does not automatically grade grammar or language quality.',
    replay: '🔄 Replay this track',
    share: 'Share reading score',
    shareWriting: 'Continue to Writing →',
    shareCopied: 'Reading score copied for sharing.',
    shareManual: 'Copy the result below to share it.',
    shareDone: 'Result shared!',
    return: 'Back to DELF A2 catalog',
    writingIntro: 'Write in French. Check your content, then view the sample; writing is not automatically graded.',
    promptTitle: 'Your writing task',
    writeLabel: 'Your French response',
    wordCount: 'Words',
    shortLength: 'Short text',
    minLength: 'At least 60 words',
    wordRule: 'Words are counted by spaces. Focus on completing the task requirements.',
    phrases: 'Useful phrases',
    sample: 'Show a sample after writing',
    sampleTitle: 'One sample response',
    sampleNote: 'This is one possible response; other answers are welcome.',
    checklist: 'Review your writing',
    finishWriting: 'Finish this writing task →',
    nextWriting: 'Continue to the next writing task →',
    finishReviewWriting: 'Finish Writing →',
    emptyWriting: 'Write at least one French sentence before continuing.',
    minWords: 'This task needs at least 60 words.',
    missionEnd: 'You completed this writing task.',
    languageChanged: 'Language changed to English.'
  }
};

function savedLanguage() {
  try {
    return localStorage.getItem(LANGUAGE_KEY) === 'en' ? 'en' : 'vi';
  } catch (error) {
    console.warn('Unable to read the saved DELF A2 language preference.', error);
    return 'vi';
  }
}

function newReadingState(questionCount) {
  return { started: false, index: 0, attempts: Array(questionCount).fill(0), feedback: null };
}

function newWritingState(checklistLength) {
  return { draft: '', checked: Array(checklistLength).fill(false), sampleShown: false, error: '' };
}

function createState() {
  return {
    mode: null,
    phase: 'modeSelect',
    episodeIndex: 0,
    reading: newReadingState(episodes[0].questions.length),
    reviewIndex: 0,
    reviewReading: newReadingState(review.exercises[0].questions.length),
    reviewTaskIndex: 0,
    writing: newWritingState(episodes[0].writing.checklist.length),
    reviewWriting: review.writingTasks.map((task) => newWritingState(task.checklist.length)),
    score: 0,
    firstCorrect: 0,
    vocabularyOpen: false,
    finished: false
  };
}

let language = savedLanguage();
let state = createState();

function track(eventName, details = {}) {
  const game = state.mode === 'writing' ? WRITING_GAME_ID : GAME_ID;
  window.llgTrack?.(eventName, { game_id: game, game_name: game, language, ...details });
}

function text(value) {
  return typeof value === 'string' ? value : value[language];
}

function make(tag, className = '', content = null, parent = null) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== null) node.textContent = content;
  if (parent) parent.append(node);
  return node;
}

function button(label, action, className = 'primary-button') {
  const node = make('button', className, label);
  node.type = 'button';
  node.addEventListener('click', action);
  return node;
}

function updateLanguage() {
  const copy = ui[language];
  document.documentElement.lang = language;
  document.title = `${copy.title.replace(/^🚲 /u, '')} · DELF A2`;
  document.querySelector('meta[name="description"]').content = copy.subtitle;
  document.getElementById('pageTitle').textContent = copy.title;
  document.getElementById('pageSubtitle').textContent = copy.subtitle;
  document.getElementById('eyebrow').textContent = copy.eyebrow;
  document.getElementById('backLink').textContent = copy.back;
  document.getElementById('analyticsSettings').textContent = copy.analytics;
  const toggle = document.getElementById('languageToggle');
  toggle.textContent = copy.languageButton;
  toggle.setAttribute('aria-label', copy.languageLabel);
  document.getElementById('gameStatus').setAttribute('aria-label', copy.statusLabel);
}

function saveLanguage(nextLanguage) {
  if (state.phase === 'writing') state.writing.draft = document.getElementById('writingDraft').value;
  if (state.phase === 'reviewWriting') {
    state.reviewWriting[state.reviewTaskIndex].draft = document.getElementById('reviewDraft').value;
  }
  language = nextLanguage;
  try {
    localStorage.setItem(LANGUAGE_KEY, language);
  } catch (error) {
    console.warn('Unable to save the DELF A2 language preference.', error);
  }
  updateLanguage();
  render();
  document.getElementById('languageAnnouncement').textContent = ui[language].languageChanged;
}

function updateStatus() {
  const copy = ui[language];
  const stage = state.phase === 'modeSelect'
    ? copy.stages.modeSelect
    : `${state.phase === 'reviewReading' ? `${copy.review} ${state.reviewIndex + 1}/4` : state.phase === 'reviewWriting' ? `${copy.writingTask} ${state.reviewTaskIndex + 1}/2` : `${copy.episode} ${state.episodeIndex + 1}/4`} · ${copy.stages[state.phase]}`;
  document.getElementById('stage').textContent = stage;
  const score = document.getElementById('score');
  score.hidden = state.mode !== 'reading';
  score.textContent = `${copy.score}${state.score} / ${MAX_SCORE}`;
  let progress = 0;
  if (state.mode === 'reading' && state.phase === 'reading') progress = (state.episodeIndex + state.reading.index / episodes[state.episodeIndex].questions.length) / 4 * 80;
  if (state.mode === 'reading' && state.phase === 'episodeEnd') progress = (state.episodeIndex + 1) / 4 * 80;
  if (state.mode === 'reading' && state.phase === 'reviewReading') progress = 80 + state.reviewIndex / 4 * 20;
  if (state.mode === 'writing' && (state.phase === 'writing' || state.phase === 'episodeEnd')) progress = (state.episodeIndex + (state.phase === 'episodeEnd' ? 1 : .6)) / 4 * 80;
  if (state.mode === 'writing' && state.phase === 'reviewWriting') progress = 80 + state.reviewTaskIndex / 2 * 20;
  if (state.phase === 'final') progress = 100;
  document.getElementById('progressBar').style.width = `${progress}%`;
  const track = document.getElementById('progressTrack');
  track.setAttribute('aria-valuenow', String(Math.round(progress)));
  track.setAttribute('aria-label', copy.statusLabel);
}

function render() {
  updateStatus();
  const panel = document.getElementById('game');
  panel.replaceChildren();
  if (state.phase === 'modeSelect') renderModeSelect(panel);
  else if (state.phase === 'intro') renderIntro(panel);
  else if (state.phase === 'reading') renderEpisodeReading(panel);
  else if (state.phase === 'writing') renderWriting(panel, episodes[state.episodeIndex].writing, state.writing, false);
  else if (state.phase === 'episodeEnd') renderEpisodeEnd(panel);
  else if (state.phase === 'reviewReading') renderReviewReading(panel);
  else if (state.phase === 'reviewWriting') renderReviewWriting(panel);
  else renderFinal(panel);
  if (state.phase === 'final' && state.mode === 'reading') finishRewards(false);
}

function renderModeSelect(panel) {
  const copy = ui[language];
  make('h2', '', copy.choose, panel);
  make('p', 'muted', copy.chooseIntro, panel);
  const cards = make('div', 'mode-options', null, panel);
  [
    { mode: 'reading', title: copy.readTitle, description: copy.readDescription, label: copy.startRead },
    { mode: 'writing', title: copy.writeTitle, description: copy.writeDescription, label: copy.startWrite }
  ].forEach((option) => {
    const card = make('section', 'task-card mode-card', null, cards);
    make('h3', '', option.title, card);
    make('p', 'muted', option.description, card);
    card.append(button(option.label, () => startTrack(option.mode)));
  });
}

function startTrack(mode) {
  state = createState();
  state.mode = mode;
  state.phase = 'intro';
  track('game_start', { mode, replay: false });
  render();
}

function renderIntro(panel) {
  const copy = ui[language];
  const episode = episodes[state.episodeIndex];
  make('p', 'episode-marker', `${copy.episode} ${state.episodeIndex + 1} / ${episodes.length}`, panel);
  make('h2', '', text(episode.title), panel);
  if (state.episodeIndex === 0) {
    renderStoryIllustration(panel, copy.storyIllustrationAlt);
  }
  const story = make('div', 'story-card', state.mode === 'reading' ? text(episode.story) : copy.writingIntro, panel);
  story.lang = language;
  const actions = make('div', 'actions', null, panel);
  actions.append(button(copy.start, () => {
    state.phase = state.mode === 'reading' ? 'reading' : 'writing';
    render();
  }));
}

function renderStoryIllustration(parent, alt, isReading = false) {
  const illustration = make('img', `story-illustration${isReading ? ' reading-illustration' : ''}`, null, parent);
  illustration.src = 'assets/moka-reunion.svg';
  illustration.alt = alt;
  illustration.decoding = 'async';
}

function renderSources(parent, sources) {
  sources.forEach((source) => {
    const card = make('article', 'source-card', null, parent);
    make('p', 'source-label', text(source.label), card);
    source.paragraphs.forEach((paragraph) => make('p', 'french-text', paragraph, card).setAttribute('lang', 'fr'));
  });
}

function renderVocabulary(parent, vocabulary) {
  const copy = ui[language];
  const toggle = button(state.vocabularyOpen ? copy.hideVocabulary : copy.vocabulary, () => {
    state.vocabularyOpen = !state.vocabularyOpen;
    render();
  }, 'hint-toggle');
  toggle.setAttribute('aria-expanded', String(state.vocabularyOpen));
  parent.append(toggle);
  if (!state.vocabularyOpen) return;
  const box = make('section', 'hint-card', null, parent);
  make('h3', '', copy.vocabularyTitle, box);
  const list = make('ul', '', null, box);
  vocabulary.forEach(([french, vi, en]) => {
    const item = make('li', '', null, list);
    make('span', '', french, item).setAttribute('lang', 'fr');
    item.append(document.createTextNode(` — ${language === 'vi' ? vi : en}`));
  });
}

function renderReading(panel, task, reading, isReview) {
  const copy = ui[language];
  make('h2', '', text(task.title), panel);
  renderStoryIllustration(panel, copy.storyIllustrationAlt, true);
  make('p', 'muted', text(task.intro), panel);
  if (isReview && state.reviewIndex === 0) make('p', 'exam-time', language === 'vi' ? 'Luyện tập gợi ý: khoảng 30 phút cho phần đọc.' : 'Practice suggestion: allow about 30 minutes for Reading.', panel);
  renderSources(panel, task.sources);
  renderVocabulary(panel, task.vocabulary || []);
  if (!reading.started) {
    make('div', 'actions', null, panel).append(button(copy.answer, () => {
      reading.started = true;
      render();
    }));
    return;
  }
  if (reading.index >= task.questions.length) {
    make('h3', '', copy.correct, panel);
    const next = isReview
      ? state.reviewIndex < review.exercises.length - 1 ? copy.continue : copy.finishReading
      : state.episodeIndex < episodes.length - 1 ? copy.nextEpisode : copy.startReview;
    make('div', 'actions', null, panel).append(button(next, completeReadingTask));
    return;
  }
  const q = task.questions[reading.index];
  make('p', 'question-count', `${isReview ? copy.review : copy.question} ${reading.index + 1} / ${task.questions.length}`, panel);
  make('p', 'question-text', text(q.prompt), panel);
  const choices = make('div', 'choices', null, panel);
  q.options[language].forEach((option, index) => {
    const choice = button(option, () => answerReading(q, reading, index), 'choice');
    if (reading.feedback && reading.feedback.correct) {
      choice.disabled = true;
      if (index === q.answer) choice.classList.add('correct');
    }
    choices.append(choice);
  });
  if (reading.feedback) {
    const correct = reading.feedback.correct;
    const feedback = make('div', `feedback ${correct ? 'good' : 'try'}`, null, panel);
    make('p', '', correct ? copy.correct : copy.retry, feedback);
    const detail = make('p', '', null, feedback);
    detail.append(document.createTextNode(correct ? copy.evidence : copy.hint));
    detail.append(document.createTextNode(text(correct ? q.explanation : q.hint)));
    if (correct) make('div', 'actions', null, panel).append(button(copy.nextQuestion, () => {
      reading.index += 1;
      reading.feedback = null;
      render();
    }));
  }
}

function renderEpisodeReading(panel) {
  const episode = episodes[state.episodeIndex];
  renderReading(panel, {
    title: episode.readingTitle,
    intro: episode.readingIntro,
    sources: episode.sources,
    vocabulary: episode.vocabulary,
    questions: episode.questions
  }, state.reading, false);
}

function answerReading(question, reading, selected) {
  const correct = selected === question.answer;
  const attempt = reading.attempts[reading.index] + 1;
  reading.attempts[reading.index] = attempt;
  track('answer', {
    question_number: reading.index + 1,
    correct: correct ? 1 : 0,
    attempt,
    track: 'reading'
  });
  if (correct) {
    state.score += 10;
    if (attempt === 1) state.firstCorrect += 1;
  }
  reading.feedback = { correct };
  render();
}

function completeReadingTask() {
  if (state.phase === 'reading') {
    track('mission_complete', { mission_number: state.episodeIndex + 1, score: state.score });
    if (state.episodeIndex < episodes.length - 1) {
      state.episodeIndex += 1;
      state.reading = newReadingState(episodes[state.episodeIndex].questions.length);
      state.phase = 'intro';
    } else {
      state.phase = 'reviewReading';
      state.reviewIndex = 0;
    }
  } else if (state.reviewIndex < review.exercises.length - 1) {
    state.reviewIndex += 1;
    state.reviewReading = newReadingState(review.exercises[state.reviewIndex].questions.length);
  } else {
    track('mission_complete', { mission_number: episodes.length + 1, score: state.score });
    state.phase = 'final';
    state.finished = true;
  }
  state.vocabularyOpen = false;
  render();
  if (state.phase === 'final') finishRewards(true);
}

function finishRewards(trackCompletion) {
  window.LLG?.finish({
    game: GAME_ID,
    score: state.score,
    max: MAX_SCORE,
    firstCorrect: state.firstCorrect,
    total: readingQuestionCount,
    missions: episodes.length + 1,
    trackCompletion
  });
}

function renderWriting(panel, task, writingState, isReview) {
  const copy = ui[language];
  make('h2', '', text(task.title), panel);
  make('p', 'muted', copy.writingIntro, panel);
  const taskCard = make('section', 'task-card', null, panel);
  make('h3', '', copy.promptTitle, taskCard);
  make('p', '', text(task.prompt), taskCard);
  const label = make('label', '', copy.writeLabel, panel);
  label.htmlFor = 'writingDraft';
  const textarea = make('textarea', 'writing-area', null, panel);
  textarea.id = 'writingDraft';
  textarea.lang = 'fr';
  textarea.value = writingState.draft;
  textarea.maxLength = 4000;
  textarea.setAttribute('aria-describedby', 'wordCount writingError');
  const meta = make('div', 'writing-meta', null, panel);
  const count = make('span', '', null, meta);
  count.id = 'wordCount';
  const isFinal = Boolean(isReview);
  make('span', '', isFinal ? copy.minLength : copy.shortLength, meta);
  make('p', 'word-count-note', copy.wordRule, panel);
  const updateCount = () => {
    writingState.draft = textarea.value;
    const words = countWords(textarea.value);
    count.textContent = `${copy.wordCount}: ${words}${isFinal ? ' / 60' : ''}`;
    submit.disabled = isFinal ? words < 60 : words === 0;
    sampleButton.disabled = words === 0;
  };
  textarea.addEventListener('input', updateCount);

  if (task.phrases?.length) {
    const details = make('details', '', null, panel);
    make('summary', '', copy.phrases, details);
    const phraseList = make('div', 'phrase-list', null, details);
    task.phrases.forEach(([french, vi, en]) => {
      const phrase = make('span', 'phrase', null, phraseList);
      make('strong', '', french, phrase).setAttribute('lang', 'fr');
      phrase.append(document.createTextNode(` — ${language === 'vi' ? vi : en}`));
    });
  }
  const error = make('p', 'feedback try', writingState.error, panel);
  error.id = 'writingError';
  error.hidden = !writingState.error;
  const actions = make('div', 'actions', null, panel);
  const sampleButton = button(copy.sample, () => {
    writingState.sampleShown = true;
    render();
  }, 'secondary-button');
  actions.append(sampleButton);
  const submitLabel = isReview
    ? state.reviewTaskIndex < review.writingTasks.length - 1 ? copy.nextWriting : copy.finishReviewWriting
    : copy.finishWriting;
  const submit = button(submitLabel, () => finishWriting(textarea.value, task, isReview), 'primary-button');
  actions.append(submit);
  updateCount();

  if (writingState.sampleShown) {
    const sampleBox = make('section', 'sample-card', null, panel);
    make('h3', '', copy.sampleTitle, sampleBox);
    make('p', '', task.sample, sampleBox).setAttribute('lang', 'fr');
    make('p', 'muted', copy.sampleNote, sampleBox);
  }
  make('h3', '', copy.checklist, panel);
  const checklist = make('div', 'checklist', null, panel);
  task.checklist.forEach((item, index) => {
    const row = make('label', '', null, checklist);
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = writingState.checked[index];
    checkbox.addEventListener('change', () => { writingState.checked[index] = checkbox.checked; });
    row.append(checkbox, document.createTextNode(text(item)));
  });
}

function countWords(value) {
  return value.trim() ? value.trim().split(/\s+/u).length : 0;
}

function finishWriting(value, task, isReview) {
  const writingState = isReview ? state.reviewWriting[state.reviewTaskIndex] : state.writing;
  writingState.draft = value.trim();
  const copy = ui[language];
  if (!writingState.draft) writingState.error = copy.emptyWriting;
  else if (isReview && countWords(writingState.draft) < 60) writingState.error = copy.minWords;
  else writingState.error = '';
  if (writingState.error) {
    render();
    return;
  }
  if (!isReview) {
    track('mission_complete', { mission_number: state.episodeIndex + 1, track: 'writing' });
    state.phase = 'episodeEnd';
  } else if (state.reviewTaskIndex < review.writingTasks.length - 1) {
    state.reviewTaskIndex += 1;
  } else {
    track('game_complete', { mode: 'writing', missions: episodes.length + review.writingTasks.length });
    state.phase = 'final';
    state.finished = true;
  }
  render();
}

function renderEpisodeEnd(panel) {
  const copy = ui[language];
  make('div', 'result-badge', '⭐', panel);
  make('h2', 'center', copy.missionEnd, panel);
  make('p', 'center muted', text(episodes[state.episodeIndex].writing.end), panel);
  const actions = make('div', 'actions', null, panel);
  if (state.episodeIndex < episodes.length - 1) {
    actions.append(button(copy.nextEpisode, () => {
      state.episodeIndex += 1;
      state.writing = newWritingState(episodes[state.episodeIndex].writing.checklist.length);
      state.phase = 'intro';
      render();
    }));
  } else {
    actions.append(button(copy.startWritingReview, () => {
      state.reviewTaskIndex = 0;
      state.phase = 'reviewWriting';
      render();
    }));
  }
}

function renderReviewReading(panel) {
  const exercise = review.exercises[state.reviewIndex];
  renderReading(panel, {
    title: exercise.title,
    intro: review.readingIntro,
    sources: exercise.sources,
    vocabulary: exercise.vocabulary,
    questions: exercise.questions
  }, state.reviewReading, true);
}

function renderReviewWriting(panel) {
  const task = review.writingTasks[state.reviewTaskIndex];
  renderWriting(panel, task, state.reviewWriting[state.reviewTaskIndex], true);
}

function renderFinal(panel) {
  const copy = ui[language];
  const reading = state.mode === 'reading';
  make('div', 'result-badge', '🎉', panel);
  make('h2', 'center', reading ? copy.finalHeading : copy.writingHeading, panel);
  make('p', 'center muted', reading ? copy.readingComplete : copy.writingComplete, panel);
  if (reading) make('p', 'center', `${copy.score}${state.score} / ${MAX_SCORE}`, panel);
  make('p', 'center muted', reading ? copy.finalSub : copy.writingSub, panel);
  const actions = make('div', 'actions', null, panel);
  actions.append(button(copy.replay, replayTrack));
  if (reading) {
    actions.append(button(copy.share, shareResult, 'secondary-button'));
    actions.append(button(copy.shareWriting, () => startTrack('writing'), 'secondary-button'));
    const shareMessage = make('p', 'word-count-note', '', panel);
    shareMessage.id = 'shareMessage';
    shareMessage.setAttribute('aria-live', 'polite');
    const fallback = make('textarea', 'share-fallback', null, panel);
    fallback.id = 'shareFallback';
    fallback.readOnly = true;
    fallback.hidden = true;
    fallback.setAttribute('aria-label', copy.shareManual);
  } else {
    actions.append(button(copy.startRead, () => startTrack('reading'), 'secondary-button'));
  }
  actions.append(button(copy.return, () => { window.location.href = '../index.html'; }, 'secondary-button'));
}

async function shareResult() {
  const copy = ui[language];
  const message = `${language === 'vi' ? 'Mình đạt' : 'I scored'} ${state.score}/${MAX_SCORE} ${language === 'vi' ? 'điểm đọc trong Dấu vết của Moka!' : 'Reading points in Moka’s Pawprint Mystery!'} #KhuongDo`;
  try {
    if (navigator.share) {
      await navigator.share({ title: copy.title, text: message, url: window.location.href });
      track('share_result', { score: state.score, max_score: MAX_SCORE, share_method: 'native' });
      return;
    }
  } catch (error) {
    if (error.name === 'AbortError') return;
    console.warn('Unable to share the DELF A2 Game 03 result natively.', error);
  }
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(`${message} ${window.location.href}`);
      track('share_result', { score: state.score, max_score: MAX_SCORE, share_method: 'clipboard' });
      document.getElementById('shareMessage').textContent = copy.shareCopied;
      return;
    }
  } catch (error) {
    console.warn('Unable to copy the DELF A2 Game 03 score.', error);
  }
  const fallback = document.getElementById('shareFallback');
  fallback.value = `${message} ${window.location.href}`;
  fallback.hidden = false;
  fallback.focus();
  fallback.select();
  document.getElementById('shareMessage').textContent = copy.shareManual;
}

function replayTrack() {
  const mode = state.mode;
  track('game_replay', { previous_score: state.score });
  startTrack(mode);
}

document.getElementById('languageToggle').addEventListener('click', () => {
  saveLanguage(language === 'vi' ? 'en' : 'vi');
});

updateLanguage();
render();
