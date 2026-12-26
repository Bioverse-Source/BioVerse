import type { Grade9Difficulty, Grade9OutcomeId, Grade9TestQuestion } from '../../types/grade9';
import { OUTCOME_MAP } from './curriculum';
import { TOPIC_TEST_ROWS_A, type TopicTestRow } from './topicTestRowsA';
import { TOPIC_TEST_ROWS_B } from './topicTestRowsB';
import { TOPIC_TEST_ROWS_C } from './topicTestRowsC';
import { TOPIC_TEST_ROWS_D } from './topicTestRowsD';

const OUTCOME_LESSON: Record<Grade9OutcomeId, string> = {
  'BIY.9.1.1': 'lesson-milestones',
  'BIY.9.1.2': 'lesson-scientific-method',
  'BIY.9.1.3': 'lesson-scientific-method',
  'BIY.9.1.4': 'lesson-living-traits',
  'BIY.9.1.5': 'lesson-inorganic',
  'BIY.9.1.6': 'lesson-carbs-lipids',
  'BIY.9.1.7': 'lesson-proteins-nucleic',
  'BIY.9.1.8': 'lesson-enzymes',
  'BIY.9.2.1': 'lesson-cells',
  'BIY.9.2.2': 'lesson-membrane',
  'BIY.9.2.3': 'lesson-membrane',
  'BIY.9.2.4': 'lesson-taxonomy',
  'BIY.9.2.5': 'lesson-taxonomy',
  'BIY.9.2.6': 'lesson-biodiversity',
};

// Temel sorular: sade dil, beş seçenek. [kazanım, zorluk, soru, [A-E], doğru şık, açıklama]
const BASE_ROWS: TopicTestRow[] = [
  ['BIY.9.1.1', 'easy', 'Mantarın ince bir parçasını mikroskopla inceleyip gördüğü odalara ilk kez “hücre” adını veren bilim insanı kimdir?', ['Louis Pasteur', 'Robert Hooke', 'Gregor Mendel', 'Rosalind Franklin', 'Charles Darwin'], 1, 'Robert Hooke, 1665’te mantar kesitini inceleyerek hücre adını kullandı.'],
  ['BIY.9.1.2', 'medium', 'Aynı türden iki bitkiye farklı miktarda gübre verilip boy uzaması ölçülüyor. Bu deneyde araştırmacının kendisinin değiştirdiği şey nedir?', ['Bitkinin boyu', 'Gübre miktarı', 'Bitkinin türü', 'Saksının büyüklüğü', 'Toprağın rengi'], 1, 'Araştırmacının kendisinin değiştirdiği etken gübre miktarıdır (bağımsız değişken).'],
  ['BIY.9.1.4', 'easy', 'Aşağıdakilerden hangisi bütün canlılarda görülür ama virüslerde görülmez?', ['Kalıtım maddesi taşıma', 'Kendiliğinden değişime uğrama', 'Ribozomlarda protein üretme', 'Konak hücrede çoğalma', 'Konak dışında kristal gibi kalabilme'], 2, 'Virüslerde ribozom yoktur. Protein üretmek için konak hücrenin ribozomlarını kullanırlar.'],
  ['BIY.9.1.5', 'easy', 'Kanda oksijeni taşıyan hemoglobinin yapısında bulunan mineral hangisidir?', ['Magnezyum', 'Demir', 'İyot', 'Flor', 'Kalsiyum'], 1, 'Hemoglobinin yapısında demir vardır.'],
  ['BIY.9.1.6', 'medium', 'Bitki hücresinin duvarında bulunan ve suda çözünmeyen yapı maddesi hangisidir?', ['Nişasta', 'Glikojen', 'Selüloz', 'Maltoz', 'Laktoz'], 2, 'Selüloz, bitki hücre duvarının temel yapı maddesidir.'],
  ['BIY.9.1.7', 'medium', 'Aşağıdakilerden hangisi RNA’da bulunur ama DNA’da bulunmaz?', ['Adenin', 'Guanin', 'Urasil', 'Fosfat', 'Sitozin'], 2, 'RNA’da timin yerine urasil bulunur.'],
  ['BIY.9.1.8', 'medium', 'Bir enzim deneyinde sıcaklık 37 °C iken tepkime hızlı oluyor, 70 °C iken enzim hiç çalışmıyor. Bunun nedeni nedir?', ['Substratın bitmesi', 'Enzimin şeklinin bozulması (denatürasyon)', 'ATP’nin bitmesi', 'Ortamın soğuması', 'Enzimin ürüne dönüşmesi'], 1, 'Yüksek sıcaklık enzimin protein şeklini bozar. Enzim artık iş yapamaz.'],
  ['BIY.9.2.1', 'easy', 'Bakteri (prokaryot) hücresinde hangisi kesinlikle bulunmaz?', ['Hücre zarı', 'DNA', 'Mitokondri', 'Ribozom', 'Sitoplazma'], 2, 'Prokaryotlarda mitokondri gibi zarlı organeller bulunmaz.'],
  ['BIY.9.2.2', 'medium', 'Tuz oranı hücreden yüksek bir ortama bırakılan bitki hücresinde ne olur?', ['Su alıp şişer', 'Su verip büzülür (plazmoliz)', 'Patlar', 'Hiçbir şey olmaz', 'Tuz üretir'], 1, 'Hücre dışarıya su kaybeder ve büzülür. Buna plazmoliz denir.'],
  ['BIY.9.2.4', 'medium', 'Sınıflandırmada türden yukarı doğru çıkıldıkça hangisi artar?', ['Ortak gen sayısı', 'Benzerlik', 'Canlı çeşidi sayısı', 'Üreme uyumu', 'Ortak özellik'], 2, 'Basamak yükseldikçe kapsanan canlı çeşidi artar, ortak özellikler azalır.'],
  ['BIY.9.2.6', 'easy', 'Bir türü kendi yaşadığı doğal ortamında korumaya ne denir?', ['Doğal ortamda koruma (in-situ)', 'Doğal ortam dışında koruma (ex-situ)', 'Klonlama', 'Gen bankası', 'Yapay seçilim'], 0, 'Türü kendi yaşam alanında korumak in-situ korumadır.'],
];

// Deterministik karıştırma: doğru şık hep A olmasın. Aynı soru her açılışta aynı
// sırayla gelir (id'ye bağlı tohum), böylece çözülen sorular tutarlı kalır.
const hashSeed = (text: string): number => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const shuffleOptions = (
  options: [string, string, string, string, string],
  correctIndex: 0 | 1 | 2 | 3 | 4,
  seedText: string,
): { options: [string, string, string, string, string]; correctIndex: 0 | 1 | 2 | 3 | 4 } => {
  let seed = hashSeed(seedText);
  const order = [0, 1, 2, 3, 4];
  for (let i = order.length - 1; i > 0; i -= 1) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    const tmp = order[i];
    order[i] = order[j];
    order[j] = tmp;
  }
  const shuffled = order.map((idx) => options[idx]) as [string, string, string, string, string];
  return { options: shuffled, correctIndex: order.indexOf(correctIndex) as 0 | 1 | 2 | 3 | 4 };
};

const toQuestion = (row: TopicTestRow, id: string): Grade9TestQuestion => {
  const [outcomeId, difficulty, question, rawOptions, rawCorrectIndex, explanation] = row;
  const { options, correctIndex } = shuffleOptions(rawOptions, rawCorrectIndex, `${id}|${question}`);
  return {
    id,
    outcomeId,
    topicTitle: OUTCOME_MAP[outcomeId].title,
    difficulty,
    question,
    options,
    correctIndex,
    explanation,
    recommendedLessonId: OUTCOME_LESSON[outcomeId],
  };
};

const BASE_QUESTIONS: Grade9TestQuestion[] = BASE_ROWS.map((row, idx) => toQuestion(row, `t-9-${idx + 1}`));

const EXTRA_QUESTIONS: Grade9TestQuestion[] = [
  ...TOPIC_TEST_ROWS_A,
  ...TOPIC_TEST_ROWS_B,
  ...TOPIC_TEST_ROWS_C,
  ...TOPIC_TEST_ROWS_D,
].map((row, idx) => toQuestion(row, `t-gen-${idx + 1}`));

export const GRADE9_TEST_POOL: Grade9TestQuestion[] = [...BASE_QUESTIONS, ...EXTRA_QUESTIONS];
