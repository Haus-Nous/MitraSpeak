'use client';

import React, { useState } from 'react';
import {
  Send,
  Sparkles,
  RotateCcw,
  User,
  Bot,
  ShoppingBag,
  Building,
  HeartPulse,
} from 'lucide-react';
import AudioWaveform from '@/components/AudioWaveform';
import WhatsAppVoiceButton from '@/components/WhatsAppVoiceButton';
import SpeechPlayer from '@/components/SpeechPlayer';
import SectionSubNav from '@/components/SectionSubNav';
import { useAccessibility } from '@/components/ui/AccessibilityProvider';

interface DialogueMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  score?: number;
  coaching?: string;
  timestamp: string;
}

const SCENARIOS = [
  {
    id: 'doctor_consultation',
    title: 'Clinic Visit: Describing Symptoms',
    character: 'Dr. Adams (Physician)',
    role: 'Doctor asking about your symptoms and health history',
    initialMessage:
      'Good morning Arthur! Please take a seat. What symptoms have you been experiencing recently?',
    icon: HeartPulse,
    samplePrompt: 'Good morning Doctor. I have had a mild ache in my shoulder for the past two days.',
  },
  {
    id: 'supermarket_checkout',
    title: 'Supermarket Cashier Checkout',
    character: 'Sarah (Store Cashier)',
    role: 'Cashier ringing up your grocery items and scanning produce',
    initialMessage:
      'Hello there! Your total is $22.50 today. Would you like to pay with card or cash?',
    icon: ShoppingBag,
    samplePrompt: 'I will pay by card, please. Could I also have a printed receipt?',
  },
  {
    id: 'lobby_greeting',
    title: 'Morning Building Manager Meeting',
    character: 'Mrs. Gable (Building Manager)',
    role: 'Warm courteous neighborly exchange',
    initialMessage:
      'Good morning Arthur! It is so lovely to see you downstairs. How is your morning going?',
    icon: Building,
    samplePrompt: 'Good morning Mrs. Gable! I am doing well, thank you. How are you today?',
  },
];

export default function RoleplaySimulatorPage() {
  const { highContrast } = useAccessibility();
  const [selectedScenario, setSelectedScenario] = useState(SCENARIOS[0]);
  const [isRecording, setIsRecording] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [messages, setMessages] = useState<DialogueMessage[]>([
    {
      id: 'init-1',
      sender: 'ai',
      text: SCENARIOS[0].initialMessage,
      timestamp: 'Just now',
    },
  ]);

  const handleSelectScenario = (sc: (typeof SCENARIOS)[0]) => {
    setSelectedScenario(sc);
    setInputMessage('');
    setMessages([
      {
        id: `init-${Date.now()}`,
        sender: 'ai',
        text: sc.initialMessage,
        timestamp: 'Just now',
      },
    ]);
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isSubmitting) return;

    const userMsg: DialogueMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: 'Just now',
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/roleplay/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scenarioId: selectedScenario.id,
          character: selectedScenario.character,
          message: text,
          history: messages.map((m) => ({
            role: m.sender === 'user' ? 'user' : 'assistant',
            text: m.text,
          })),
        }),
      });

      const data = await res.json();
      if (res.ok) {
        const aiMsg: DialogueMessage = {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: data.reply,
          score: data.speechClarityScore,
          coaching: data.supportiveCoaching,
          timestamp: 'Just now',
        };
        setMessages((prev) => [...prev, aiMsg]);
      } else {
        alert(data.error || 'Failed to evaluate response.');
      }
    } catch (e) {
      console.error(e);
      alert('Error connecting to roleplay dialogue engine.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWaveformStop = () => {
    setIsRecording(false);
    if (!inputMessage) {
      setInputMessage(selectedScenario.samplePrompt);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-2">
      <SectionSubNav section="speak" />
      <div className="p-6 sm:p-8 rounded-[32px] bg-cobalt-500 text-white border-2 border-ink-900/15 shadow-tactile-lg space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-sunshine-400 text-ink-900">
          <Sparkles className="w-4 h-4" />
          <span>Interactive Speech &amp; Voice Simulator</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
          Conversational English Roleplay Simulator
        </h1>
        <p className="text-base sm:text-lg text-white/90 font-semibold max-w-2xl">
          Practice speaking naturally in everyday scenarios. The Web Audio visualizer tracks vocal rhythm, and AI coaching provides supportive guidance.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {SCENARIOS.map((sc) => {
          const Icon = sc.icon;
          const isSelected = selectedScenario.id === sc.id;
          return (
            <button
              key={sc.id}
              type="button"
              onClick={() => handleSelectScenario(sc)}
              className={`p-4 rounded-[24px] border-2 text-left transition-all min-h-[72px] flex items-center gap-3.5 ${
                isSelected
                  ? highContrast
                    ? 'bg-amber-400 text-black border-white shadow-lg'
                    : 'bg-sunshine-400 text-ink-900 border-ink-900 shadow-tactile'
                  : 'bg-white border-ink-900/15 text-ink-900 hover:bg-sunshine-50 shadow-sm'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  isSelected ? 'bg-ink-900 text-sunshine-400' : 'bg-lavender-100 text-cobalt-600'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div className="overflow-hidden">
                <div className="font-black text-sm leading-tight truncate">{sc.title}</div>
                <div className="text-xs opacity-75 font-bold truncate">{sc.character}</div>
              </div>
            </button>
          );
        })}
      </div>

      <AudioWaveform
        isRecording={isRecording}
        onToggleRecording={() => setIsRecording(!isRecording)}
        onRecordingComplete={handleWaveformStop}
      />

      <div
        className={`p-6 sm:p-8 rounded-[32px] border-2 space-y-6 ${
          highContrast ? 'bg-slate-900 border-amber-400' : 'bg-white border-ink-900/15 shadow-card'
        }`}
      >
        <div className="flex items-center justify-between border-b-2 border-cream-200 pb-4">
          <div className="flex items-center gap-2">
            <span className="font-black text-lg">{selectedScenario.character}</span>
            <span className="text-xs opacity-60 font-bold">&bull; {selectedScenario.role}</span>
          </div>

          <button
            type="button"
            onClick={() => handleSelectScenario(selectedScenario)}
            className="!min-h-[38px] px-3.5 py-1.5 rounded-full bg-cream-100 text-xs font-black flex items-center gap-1 hover:bg-sunshine-200"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Restart Scenario
          </button>
        </div>

        <div className="space-y-5 min-h-[220px]">
          {messages.map((m) => {
            const isAi = m.sender === 'ai';
            return (
              <div
                key={m.id}
                className={`flex gap-3.5 ${isAi ? 'items-start' : 'items-start flex-row-reverse'}`}
              >
                <div
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 font-bold ${
                    isAi ? 'bg-lavender-100 text-cobalt-600' : 'bg-sunshine-300 text-ink-900'
                  }`}
                >
                  {isAi ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
                </div>

                <div className={`max-w-[85%] space-y-2 ${isAi ? 'text-left' : 'text-right'}`}>
                  <div
                    className={`p-5 rounded-[24px] text-base leading-relaxed inline-block border-2 ${
                      isAi
                        ? 'bg-cream-50 border-ink-900/10 text-ink-900'
                        : 'bg-cobalt-500 border-cobalt-600 text-white shadow-sm'
                    }`}
                  >
                    <p className="font-bold text-base">{m.text}</p>

                    {isAi && (
                      <div className="mt-3 pt-2 border-t border-ink-900/10">
                        <SpeechPlayer text={m.text} label="Listen to Voice" className="!min-h-[38px] !text-xs" />
                      </div>
                    )}
                  </div>

                  {m.coaching && (
                    <div className="p-3.5 rounded-2xl text-left border-2 bg-sunshine-50 border-sunshine-400 text-ink-900 text-sm space-y-1">
                      <div className="flex items-center justify-between font-black text-xs uppercase tracking-wider">
                        <span className="flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5 text-coral-500" />
                          AI English Coach
                        </span>
                        {m.score !== undefined && (
                          <span className="text-tealbrand-700 font-black">Fluency Score: {m.score}/100</span>
                        )}
                      </div>
                      <p className="text-sm font-bold">{m.coaching}</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {isSubmitting && (
            <div className="flex items-center gap-2 text-sm opacity-65 italic pl-14 font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-cobalt-500 animate-ping" />
              <span>Analyzing speech, grammar &amp; tone...</span>
            </div>
          )}
        </div>

        <div className="pt-4 border-t-2 border-cream-200 space-y-4">
          <div className="flex flex-col items-center justify-center">
            <WhatsAppVoiceButton
              isRecording={isRecording}
              onToggleRecording={(rec) => setIsRecording(rec)}
              onSpeechRecognized={(spokenTranscript) => {
                setInputMessage(spokenTranscript);
                handleSendMessage(spokenTranscript);
              }}
              onInterimSpeech={(interim) => setInputMessage(interim)}
              disabled={isSubmitting}
              label="बोलने के लिए माइक दबाएं (Tap to Speak)"
            />
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="font-black opacity-70">Suggested Response:</span>
            <button
              type="button"
              onClick={() => {
                setInputMessage(selectedScenario.samplePrompt);
                handleSendMessage(selectedScenario.samplePrompt);
              }}
              className="!min-h-[36px] text-cobalt-600 underline font-bold truncate max-w-md text-left hover:opacity-80"
            >
              &ldquo;{selectedScenario.samplePrompt}&rdquo;
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-3"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="या यहाँ लिखकर भेजें (Or type response here)..."
              className="flex-1 px-5 py-3.5 rounded-full border-2 border-ink-900/15 bg-cream-50 font-bold min-h-[52px] text-base focus:outline-none focus:ring-4 focus:border-cobalt-500 focus:ring-cobalt-100"
            />

            <button
              type="submit"
              disabled={!inputMessage.trim() || isSubmitting}
              className={`px-7 py-3.5 rounded-full font-black min-h-[52px] flex items-center gap-2 transition-all ${
                !inputMessage.trim() || isSubmitting
                  ? 'opacity-40 cursor-not-allowed bg-cream-300'
                  : 'bg-cobalt-500 text-white hover:bg-cobalt-600 shadow-tactile'
              }`}
            >
              <span>Send</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
