"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { getRandomMessage, type AgentMessage } from "@/lib/terminal-messages";

const MAX_LINES = 50;
const BASE_INTERVAL = 2500;
const JITTER = 1000;

export interface TerminalLine {
  id: number;
  timestamp: string;
  agent: AgentMessage["agent"];
  message: string;
  level: AgentMessage["level"];
}

export function useTerminalEffect() {
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const idRef = useRef(0);

  const addLine = useCallback(() => {
    const msg = getRandomMessage();
    const now = new Date();
    const timestamp = now.toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    setLines((prev) => {
      const newLine: TerminalLine = {
        id: idRef.current++,
        timestamp,
        agent: msg.agent,
        message: msg.message,
        level: msg.level,
      };
      const updated = [...prev, newLine];
      return updated.length > MAX_LINES ? updated.slice(-MAX_LINES) : updated;
    });
  }, []);

  useEffect(() => {
    // Add a few initial lines
    for (let i = 0; i < 5; i++) {
      addLine();
    }

    const scheduleNext = () => {
      const delay = BASE_INTERVAL + (Math.random() - 0.5) * JITTER;
      return setTimeout(() => {
        addLine();
        timerRef = scheduleNext();
      }, delay);
    };

    let timerRef = scheduleNext();
    return () => clearTimeout(timerRef);
  }, [addLine]);

  return lines;
}
