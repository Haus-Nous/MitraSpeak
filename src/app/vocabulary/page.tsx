'use client';

import React, { useState, useEffect } from 'react';
import {
  BookMarked,
  Plus,
  Trash2,
  Search,
  X,
} from 'lucide-react';
import SpeechPlayer from '@/components/SpeechPlayer';
import LevelSelector from '@/components/LevelSelector';
import SectionSubNav from '@/components/SectionSubNav';
import { useAccessibility } from '@/components/ui/AccessibilityProvider';
import { ProficiencyTier, TierBadge } from '@/lib/curriculum';

interface VocabItem {
  id: string;
  word: string;
  hindiMeaning: string;
  phonetic?: string | null;
  exampleSentence?: string | null;
  category: string;
  difficulty?: string;
  createdAt: string;
}

const DEFAULT_VOCABULARY: VocabItem[] = [
  {
    id: 'vocab-1',
    word: 'Coriander',
    hindiMeaning: 'धनिया (hara dhaniya)',
    phonetic: 'koh-ree-AN-der',
    exampleSentence: 'Bhaiya, please put some fresh coriander in the bag.',
    category: 'Market',
    difficulty: 'BEGINNER',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'vocab-2',
    word: 'Dizziness',
    hindiMeaning: 'चक्कर आना (chakkar aana)',
    phonetic: 'DIZ-ee-nis',
    exampleSentence: 'I am feeling some dizziness since this morning.',
    category: 'Health',
    difficulty: 'INTERMEDIATE',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'vocab-3',
    word: 'Heartiest Congratulations',
    hindiMeaning: 'हार्दिक बधाई एवं शुभकामनाएँ',
    phonetic: 'HAHR-tee-ist kahn-graj-oo-LAY-shunz',
    exampleSentence: 'Heartiest congratulations to the newlywed couple!',
    category: 'Polite',
    difficulty: 'INTERMEDIATE',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'vocab-4',
    word: 'Boarding Gate',
    hindiMeaning: 'विमान में चढ़ने का द्वार',
    phonetic: 'BOHR-ding gayt',
    exampleSentence: 'Excuse me, could you tell me where gate number 14 is?',
    category: 'Everyday',
    difficulty: 'ADVANCED',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'vocab-5',
    word: 'Bedtime Story',
    hindiMeaning: 'सोते समय की कहानी',
    phonetic: 'BED-tym STOR-ee',
    exampleSentence: 'Dadi will tell you a wonderful bedtime story tonight.',
    category: 'Family',
    difficulty: 'BEGINNER',
    createdAt: new Date().toISOString(),
  },
];

const CARD_PASTELS = [
  'bg-sunshine-50 border-sunshine-400',
  'bg-lavender-50 border-lavender-300',
  'bg-tealbrand-50 border-tealbrand-200',
  'bg-blush-100 border-coral-300',
];

export default function VocabularyPage() {
  const { highContrast } = useAccessibility();
  const [items, setItems] = useState<VocabItem[]>(DEFAULT_VOCABULARY);
  const [selectedLevel, setSelectedLevel] = useState<ProficiencyTier>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [showAddModal, setShowAddModal] = useState(false);
  const [newWord, setNewWord] = useState('');
  const [newMeaning, setNewMeaning] = useState('');
  const [newPhonetic, setNewPhonetic] = useState('');
  const [newExample, setNewExample] = useState('');
  const [newCategory, setNewCategory] = useState('Everyday');
  const [newDifficulty, setNewDifficulty] = useState<'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED'>('BEGINNER');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchVocabulary = async () => {
    try {
      const res = await fetch('/api/vocabulary');
      if (res.ok) {
        const data = await res.json();
        if (data.vocabulary && data.vocabulary.length > 0) {
          setItems(data.vocabulary);
        }
      }
    } catch (err) {
      console.warn('Using local fallback vocabulary:', err);
    }
  };

  useEffect(() => {
    fetchVocabulary();
  }, []);

  const handleAddWord = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWord.trim() || !newMeaning.trim()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/vocabulary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          word: newWord.trim(),
          hindiMeaning: newMeaning.trim(),
          phonetic: newPhonetic.trim() || undefined,
          exampleSentence: newExample.trim() || undefined,
          category: newCategory,
          difficulty: newDifficulty,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.item) {
          setItems((prev) => [data.item, ...prev]);
        }
        setShowAddModal(false);
        setNewWord('');
        setNewMeaning('');
        setNewPhonetic('');
        setNewExample('');
        setNewDifficulty('BEGINNER');
      } else {
        alert('Failed to save word. Please try again.');
      }
    } catch (err) {
      console.error(err);
      alert('Error saving word.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to remove this word? • क्या आप इस शब्द को हटाना चाहते हैं?')) {
      return;
    }

    try {
      const res = await fetch(`/api/vocabulary?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        setItems((prev) => prev.filter((item) => item.id !== id));
      }
    } catch (err) {
      console.error('Delete error:', err);
      setItems((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const categories = ['All', 'Everyday', 'Market', 'Health', 'Family', 'Polite'];

  const filteredItems = items.filter((item) => {
    const itemDiff = (item.difficulty || 'BEGINNER').toLowerCase();
    const matchesLevel = selectedLevel === 'all' || itemDiff === selectedLevel.toLowerCase();
    const matchesCategory =
      selectedCategory === 'All' || item.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      item.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.hindiMeaning.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.exampleSentence && item.exampleSentence.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesLevel && matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8 py-2 max-w-5xl mx-auto">
      <SectionSubNav section="scenarios" />
      {/* Top Banner */}
      <div
        className={`p-6 sm:p-8 rounded-[32px] border-2 transition-all ${
          highContrast
            ? 'bg-slate-900 border-emerald-400 text-white'
            : 'bg-cobalt-500 text-white border-ink-900/15 shadow-tactile-lg'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs sm:text-sm font-black bg-coral-500 text-white">
              <BookMarked className="w-4 h-4" />
              <span>व्यक्तिगत शब्दकोश &bull; Personal Word Bank</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
              My Vocabulary &bull; मेरा शब्दकोश
            </h1>
            <p className="text-lg sm:text-xl text-white/95 font-semibold">
              बातचीत से सहेजे गए महत्वपूर्ण शब्द और वाक्य। जब चाहें ऑडियो सुनें और दोहराएँ।
            </p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="px-6 py-3.5 rounded-full font-black text-lg min-h-[54px] flex items-center justify-center gap-2 transition-all shadow-tactile bg-sunshine-400 text-ink-900 hover:bg-sunshine-300 border-2 border-ink-900 shrink-0"
          >
            <Plus className="w-6 h-6" />
            <span>Add Word &bull; नया शब्द</span>
          </button>
        </div>
      </div>

      <LevelSelector selectedTier={selectedLevel} onSelectTier={setSelectedLevel} />

      {/* Search & Category Pills */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`!min-h-[44px] px-4 py-2 rounded-full text-sm sm:text-base font-black whitespace-nowrap transition-all border-2 ${
                  isActive
                    ? 'bg-ink-900 text-white border-ink-900 shadow-sm'
                    : 'bg-white text-ink-900 border-ink-900/15 hover:bg-sunshine-100'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative min-w-[260px]">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 opacity-50" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search word or meaning... खोजें"
            className="w-full pl-11 pr-4 py-3 rounded-full border-2 border-ink-900/15 bg-white text-ink-900 text-base font-bold focus:outline-none focus:ring-4 focus:border-cobalt-500 focus:ring-cobalt-100"
          />
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="text-center py-16 px-4 rounded-[32px] border-2 border-dashed border-ink-900/20 bg-white">
          <BookMarked className="w-16 h-16 mx-auto opacity-40 mb-4" />
          <h3 className="text-2xl font-black">No Words Found &bull; कोई शब्द नहीं मिला</h3>
          <p className="opacity-70 text-lg mt-2 max-w-md mx-auto font-semibold">
            बातचीत के दौरान सुझाव कार्ड से किसी भी शब्द को सहेजें या &apos;Add Word&apos; बटन से जोड़ें।
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setSelectedLevel('all');
            }}
            className="mt-6 px-7 py-3 bg-cobalt-500 text-white rounded-full font-black"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              className={`p-6 rounded-[28px] border-2 flex flex-col justify-between transition-all hover:-translate-y-0.5 ${
                highContrast
                  ? 'bg-black border-slate-700 text-white'
                  : `${CARD_PASTELS[idx % CARD_PASTELS.length]} shadow-card text-ink-900`
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-2xl font-black leading-tight">{item.word}</h3>
                    <p className="text-lg font-extrabold text-tealbrand-700 mt-0.5">{item.hindiMeaning}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 flex-wrap justify-end">
                    <TierBadge level={item.difficulty || 'BEGINNER'} />
                    <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-white text-ink-900 border border-ink-900/10">
                      {item.category}
                    </span>
                  </div>
                </div>

                {item.phonetic && (
                  <p className="text-sm font-bold opacity-75">
                    Phonetic: <span className="font-mono text-cobalt-700">{item.phonetic}</span>
                  </p>
                )}

                {item.exampleSentence && (
                  <div className="p-3.5 rounded-2xl border border-ink-900/10 bg-white/85 text-sm font-bold">
                    &ldquo;{item.exampleSentence}&rdquo;
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-4 mt-4 border-t-2 border-ink-900/10">
                <SpeechPlayer
                  text={item.exampleSentence ? `${item.word}. ${item.exampleSentence}` : item.word}
                  label="Listen • सुनें"
                  className="!py-1.5 !px-4 !text-sm !min-h-[42px]"
                />

                <button
                  onClick={() => handleDelete(item.id)}
                  aria-label={`Remove ${item.word}`}
                  className="!min-h-[42px] !min-w-[42px] p-2.5 rounded-full bg-white text-coral-500 hover:bg-coral-500 hover:text-white border border-ink-900/10 transition-colors flex items-center justify-center"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-900/60 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-lg rounded-[32px] p-6 sm:p-8 border-2 border-ink-900 bg-cream-50 text-ink-900 shadow-2xl relative">
            <button
              onClick={() => setShowAddModal(false)}
              className="!min-h-[40px] absolute top-5 right-5 p-2 rounded-full opacity-60 hover:opacity-100 hover:bg-cream-200"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="space-y-1 mb-6">
              <h2 className="text-2xl font-black">Add New Word &bull; नया शब्द जोड़ें</h2>
              <p className="opacity-70 text-sm font-bold">अपनी पसंद का कोई भी शब्द या वाक्य सहेजें</p>
            </div>

            <form onSubmit={handleAddWord} className="space-y-4">
              <div>
                <label className="block text-sm font-black mb-1">
                  English Word or Phrase <span className="text-coral-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={newWord}
                  onChange={(e) => setNewWord(e.target.value)}
                  placeholder="e.g. Can you please repeat?"
                  className="w-full px-4 py-3 rounded-2xl border-2 border-ink-900/15 bg-white text-base font-bold focus:outline-none focus:border-cobalt-500"
                />
              </div>

              <div>
                <label className="block text-sm font-black mb-1">
                  Hindi Meaning &bull; हिंदी अर्थ <span className="text-coral-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={newMeaning}
                  onChange={(e) => setNewMeaning(e.target.value)}
                  placeholder="उदा. क्या आप दोबारा बोल सकते हैं?"
                  className="w-full px-4 py-3 rounded-2xl border-2 border-ink-900/15 bg-white text-base font-bold focus:outline-none focus:border-cobalt-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-black mb-1">Level &bull; स्तर</label>
                  <select
                    value={newDifficulty}
                    onChange={(e) => setNewDifficulty(e.target.value as any)}
                    className="w-full px-3 py-3 rounded-2xl border-2 border-ink-900/15 bg-white text-sm font-bold"
                  >
                    <option value="BEGINNER">🟢 शुरुआती</option>
                    <option value="INTERMEDIATE">🟡 मध्यम</option>
                    <option value="ADVANCED">🔴 उन्नत</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-black mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-3 py-3 rounded-2xl border-2 border-ink-900/15 bg-white text-sm font-bold"
                  >
                    <option value="Everyday">Everyday</option>
                    <option value="Market">Market</option>
                    <option value="Health">Health</option>
                    <option value="Family">Family</option>
                    <option value="Polite">Polite</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-black mb-1">Phonetic</label>
                  <input
                    type="text"
                    value={newPhonetic}
                    onChange={(e) => setNewPhonetic(e.target.value)}
                    placeholder="kæn juː pliːz"
                    className="w-full px-3 py-3 rounded-2xl border-2 border-ink-900/15 bg-white text-sm font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-black mb-1">
                  Example Sentence &bull; उदाहरण वाक्य
                </label>
                <textarea
                  rows={2}
                  value={newExample}
                  onChange={(e) => setNewExample(e.target.value)}
                  placeholder="e.g. Could you please repeat that more slowly?"
                  className="w-full px-4 py-2.5 rounded-2xl border-2 border-ink-900/15 bg-white text-base font-bold"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-5 py-3 rounded-full font-black border-2 border-ink-900/15 bg-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-7 py-3 rounded-full font-black text-base bg-sunshine-400 text-ink-900 border-2 border-ink-900 shadow-tactile hover:bg-sunshine-300"
                >
                  {isSubmitting ? 'Saving...' : 'Save Word • सहेजें'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
