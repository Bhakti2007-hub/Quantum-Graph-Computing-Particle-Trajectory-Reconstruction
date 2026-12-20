import { useCallback, useEffect, useState } from 'react';
import { getApiHealth, getSystemInfo } from '../services/apiClient';
import type { ConnectionState, HealthResponse, SystemInfoResponse } from '../types/api';

interface ApiStatusResult {
  state: ConnectionState;
  health: HealthResponse | null;
  systemInfo: SystemInfoResponse | null;
  error: string | null;
  latencyMs: number | null;
  refresh: () => void;
}

export function useApiHealth(pollIntervalMs = 30000): ApiStatusResult {
  const [state, setState] = useState<ConnectionState>('checking');
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [systemInfo, setSystemInfo] = useState<SystemInfoResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [latencyMs, setLatencyMs] = useState<number | null>(null);
  const [nonce, setNonce] = useState(0);

  const refresh = useCallback(() => {
    setNonce((n) => n + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;

    const runCheck = async () => {
      const started = performance.now();
      try {
        const [healthRes, infoRes] = await Promise.all([
          getApiHealth(controller.signal),
          getSystemInfo(controller.signal),
        ]);
        if (cancelled) return;
        setHealth(healthRes);
        setSystemInfo(infoRes);
        setLatencyMs(Math.round(performance.now() - started));
        setError(null);
        setState('connected');
      } catch (err) {
        if (cancelled || controller.signal.aborted) return;
        setHealth(null);
        setSystemInfo(null);
        setLatencyMs(null);
        setError(err instanceof Error ? err.message : 'Unable to reach FastAPI backend');
        setState('offline');
      }
    };

    void runCheck();
    const timer = window.setInterval(() => {
      void runCheck();
    }, pollIntervalMs);

    return () => {
      cancelled = true;
      controller.abort();
      window.clearInterval(timer);
    };
  }, [pollIntervalMs, nonce]);

  return { state, health, systemInfo, error, latencyMs, refresh };
}
