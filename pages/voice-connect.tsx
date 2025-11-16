"use client";

import { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UltravoxSession, Transcript } from 'ultravox-client';
import axios from 'axios';

const ULTRAVOX_API_URL = 'https://api.ultravox.ai/api/calls';
const API_KEY = process.env.NEXT_PUBLIC_ULTRAVOX_API_KEY;

// Random topics for conversation starters
const randomTopics = [
  'Best practices for crop rotation',
  'Sustainable farming methods',
  'Weather impact on agriculture',
  'Organic farming techniques',
  'Water conservation in farming',
  'Soil health management',
  'Pest control methods'
];

function getRandomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export default function VoiceConnect() {
  const [callStatus, setCallStatus] = useState<string>('');
  const [transcripts, setTranscripts] = useState<string[]>([]);
  const sessionRef = useRef<UltravoxSession | null>(null);
  const [isCallActive, setIsCallActive] = useState(false);
  const [userId] = useState(`user_${Math.random().toString(36).substr(2, 9)}`);

  const createVoiceCall = async () => {
    try {
      setCallStatus('Initiating call...');
      
      // Define the call parameters
      const callParams = {
        model: 'ultravox-70B',
        user_id: userId,
        prompt: `You are a helpful agricultural assistant. Let's discuss: ${getRandomElement(randomTopics)}`,
        showSpeakerMute: true,
        showUserTranscripts: true,
        initialOutputMedium: 'MESSAGE_MEDIUM_VOICE',
        recordingEnabled: false,
        voice: 'en-US-Standard-A'
      };

      // Make API call using axios
      const response = await axios.post(ULTRAVOX_API_URL, callParams, {
        headers: {
          'X-API-Key': API_KEY || '',
          'Content-Type': 'application/json',
        },
      });

      console.log('Call created successfully:', response.data);

      // Create new session
      const session = new UltravoxSession();
      sessionRef.current = session;

      // Add event listeners
      session.addEventListener('status', () => {
        console.log('Session status changed:', session.status);
        setCallStatus(`Call status: ${session.status}`);
      });

      session.addEventListener('transcripts', () => {
        console.log('Transcripts updated:', session.transcripts);
        if (Array.isArray(session.transcripts)) {
          const newTranscripts = session.transcripts.map((t: Transcript) => t.text);
          setTranscripts(prev => [...prev, ...newTranscripts]);
        }
      });

      // Join the call
      await session.joinCall(response.data.joinUrl);
      setIsCallActive(true);
      setCallStatus('Connected to call');

    } catch (error: unknown) {
      console.error('Error creating voice call:', 
        axios.isAxiosError(error) ? error.response?.data : error instanceof Error ? error.message : String(error)
      );
      setCallStatus('Failed to initiate call. Please try again.');
      sessionRef.current = null;
    }
  };

  const endCall = async () => {
    try {
      if (sessionRef.current) {
        await sessionRef.current.leaveCall();
        console.log('Left the call');
        setCallStatus('Call ended');
        setIsCallActive(false);
        setTranscripts([]);
        sessionRef.current = null;
      }
    } catch (error) {
      console.error('Error ending call:', error);
      setCallStatus('Error ending call');
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (sessionRef.current) {
        sessionRef.current.leaveCall();
      }
    };
  }, []);

  return (
    <div className="container mx-auto p-8">
      <Card>
        <CardHeader>
          <CardTitle>Voice Connect</CardTitle>
          <CardDescription>
            Connect with our AI agricultural assistant through voice call
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {!isCallActive ? (
              <Button 
                onClick={createVoiceCall}
                className="w-full"
              >
                Start Voice Call
              </Button>
            ) : (
              <Button 
                onClick={endCall}
                variant="destructive"
                className="w-full"
              >
                End Call
              </Button>
            )}
            
            {callStatus && (
              <div className="text-sm text-gray-600">
                Status: {callStatus}
              </div>
            )}

            {transcripts.length > 0 && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <h3 className="font-medium mb-2">Conversation Transcript:</h3>
                <div className="space-y-2">
                  {transcripts.map((transcript, index) => (
                    <p key={index} className="text-sm">{transcript}</p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
