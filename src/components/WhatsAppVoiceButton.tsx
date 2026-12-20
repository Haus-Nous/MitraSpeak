'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Mic, Square, AlertCircle } from 'lucide-react';
import { useAccessibility } from './ui/AccessibilityProvider';

interface WhatsAppVoiceButtonProps {
  isRecording?: boolean;
  onToggleRecording?: (isRecording: boolean) => void;
  onSpeechRecognized?: (transcript: string) => void;
  onInterimSpeech?: (interim: string) => void;
  disabled?: boolean;
  label?: string;
  lang?: string;
  size?: 'small' | 'normal' | 'large';
}

export default function WhatsAppVoiceButton({
  isRecording: externalIsRecording,
  onToggleRecording,
  onSpeechRecognized,
  onInterimSpeech,
  disabled = false,
  label,
  lang = 'en-IN',
  size = 'normal',
}: WhatsAppVoiceButtonProps) {
  const { highContrast } = useAccessibility();
  const [internalRecording, setInternalRecording] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const recognitionRef = useRef<any>(null);
  const onSpeechRecognizedRef = useRef(onSpeechRecognized);
  const onInterimSpeechRef = useRef(onInterimSpeech);
  const onToggleRecordingRef = useRef(onToggleRecording);

  useEffect(() => {
    onSpeechRecognizedRef.current = onSpeechRecognized;
    onInterimSpeechRef.current = onInterimSpeech;
    onToggleRecordingRef.current = onToggleRecording;
  }, [onSpeechRecognized, onInterimSpeech, onToggleRecording]);

  const isRecording = externalIsRecording !== undefined ? externalIsRecording : internalRecording;

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (e) {}
      }
    };
  }, []);

  const stopRecognition = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
    }
    setInternalRecording(false);
    if (onToggleRecordingRef.current) {
      onToggleRecordingRef.current(false);
    }
  }, []);

  const startRecognition = useCallback(async () => {
    setErrorMessage(null);
    setLiveTranscript('');

    if (typeof window === 'undefined') return;

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setErrorMessage('आपके ब्राउज़र में स्पीच रिकॉग्निशन समर्थित नहीं है। कृपया Chrome या Safari का उपयोग करें।');
      return;
    }

    if (navigator?.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((track) => track.stop());
      } catch (permErr: any) {
        console.warn('Microphone permission request error:', permErr);
        if (permErr?.name === 'NotAllowedError' || permErr?.name === 'PermissionDeniedError') {
          setErrorMessage('माइक्रोफ़ोन की अनुमति नहीं मिली। कृपया ब्राउज़र सेटिंग्स में माइक को Allow करें।');
          return;
        }
      }
    }

    try {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (e) {}
      }

      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = lang || 'en-IN';
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setInternalRecording(true);
        setErrorMessage(null);
        if (onToggleRecordingRef.current) {
          onToggleRecordingRef.current(true);
        }
      };

      recognition.onresult = (event: any) => {
        let interimText = '';
        let finalText = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const res = event.results[i];
          if (res.isFinal) {
            finalText += res[0].transcript;
          } else {
            interimText += res[0].transcript;
          }
        }

        if (interimText) {
          setLiveTranscript(interimText);
          if (onInterimSpeechRef.current) {
            onInterimSpeechRef.current(interimText);
          }
        }

        if (finalText) {
          const cleanedFinal = finalText.trim();
          setLiveTranscript(cleanedFinal);
          if (onSpeechRecognizedRef.current) {
            onSpeechRecognizedRef.current(cleanedFinal);
          }
          setInternalRecording(false);
          if (onToggleRecordingRef.current) {
            onToggleRecordingRef.current(false);
          }
        }
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition error event:', event?.error);
        const err = event?.error;
        if (err === 'not-allowed') {
          setErrorMessage('माइक की अनुमति नहीं मिली। कृपया ब्राउज़र में माइक Allow करें।');
        } else if (err === 'no-speech') {
          setErrorMessage('आवाज़ नहीं सुनाई दी। कृपया माइक दबाकर साफ़ और थोड़ा तेज़ बोलें।');
        } else if (err === 'network') {
          setErrorMessage('नेटवर्क की समस्या। कृपया इंटरनेट कनेक्शन जाँचें।');
        }
        setInternalRecording(false);
        if (onToggleRecordingRef.current) {
          onToggleRecordingRef.current(false);
        }
      };

      recognition.onend = () => {
        setInternalRecording(false);
        if (onToggleRecordingRef.current) {
          onToggleRecordingRef.current(false);
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (e: any) {
      console.warn('Failed to start speech recognition:', e);
      setErrorMessage('माइक शुरू नहीं हो सका। कृपया दोबारा दबाएँ।');
      setInternalRecording(false);
      if (onToggleRecordingRef.current) {
        onToggleRecordingRef.current(false);
      }
    }
  }, [lang]);

  const handleClick = () => {
    if (disabled) return;
    if (isRecording) {
      stopRecognition();
    } else {
      startRecognition();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center gap-2.5 py-1 w-full max-w-sm mx-auto">
      <div className="relative">
        {isRecording && (
          <>
            <span className="absolute -inset-3 rounded-full bg-coral-400 opacity-75 animate-ping" />
            <span className="absolute -inset-6 rounded-full bg-sunshine-300 opacity-40 animate-pulse" />
          </>
        )}

        <button
          type="button"
          onClick={handleClick}
          disabled={disabled}
          aria-label={isRecording ? 'बोलना समाप्त करें (Stop speaking)' : 'बोलने के लिए दबाएं (Tap to speak)'}
          className={`relative z-10 ${
            size === 'small'
              ? 'w-14 h-14'
              : size === 'large'
              ? 'w-24 h-24 sm:w-28 sm:h-28'
              : 'w-20 h-20'
          } rounded-full flex items-center justify-center transition-all duration-200 transform active:scale-95 shadow-tactile-lg focus:outline-none focus:ring-4 border-2 ${
            isRecording
              ? 'bg-coral-500 hover:bg-coral-600 text-white border-ink-900 focus:ring-coral-200 ring-4 ring-coral-200 animate-pulse'
              : highContrast
              ? 'bg-amber-400 hover:bg-amber-300 text-black border-white focus:ring-amber-200'
              : 'bg-tealbrand-500 hover:bg-tealbrand-600 text-white border-ink-900/20 focus:ring-tealbrand-200 ring-4 ring-tealbrand-100'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
        >
          {isRecording ? (
            <Square className={size === 'small' ? 'w-5 h-5 fill-current' : 'w-8 h-8 fill-current'} />
          ) : (
            <Mic className={size === 'small' ? 'w-6 h-6' : 'w-9 h-9'} />
          )}
        </button>
      </div>

      {isRecording && (
        <div className="w-full bg-sunshine-100 border-2 border-sunshine-400 rounded-2xl px-4 py-2 text-center animate-fade-in shadow-sm">
          <div className="flex items-center justify-center gap-1.5 text-xs font-black text-ink-900">
            <span className="w-2.5 h-2.5 rounded-full bg-coral-500 animate-ping" />
            <span>आपकी आवाज़ सुनी जा रही है:</span>
          </div>
          <p className="text-sm font-black text-ink-900 mt-0.5 truncate">
            {liveTranscript ? `“${liveTranscript}”` : 'बोलिए... (Say your answer)'}
          </p>
        </div>
      )}

      {errorMessage && !isRecording && (
        <div className="w-full bg-coral-50 border-2 border-coral-300 rounded-2xl p-2.5 text-center flex items-center justify-center gap-1.5 text-xs text-coral-600 font-bold">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {!isRecording && (
        <div className="text-center space-y-0.5">
          <p className="text-sm sm:text-base font-black flex items-center justify-center gap-1.5">
            <span>{label || 'बोलने के लिए माइक बटन दबाएं'}</span>
          </p>
          <p className="text-xs font-bold opacity-60">
            Tap mic to speak &bull; बोलते ही शब्द लिखे जाएँगे
          </p>
        </div>
      )}
    </div>
  );
}
