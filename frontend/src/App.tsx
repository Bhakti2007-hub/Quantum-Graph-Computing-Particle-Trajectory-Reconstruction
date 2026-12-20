import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AppShell } from './components/layout/AppShell';
import { LandingPage } from './pages/LandingPage';
import { ObservatoryPage } from './pages/ObservatoryPage';
import { ResearchPage } from './pages/ResearchPage';
import { DocumentationPage } from './pages/DocumentationPage';
import { ModuleBlueprintPage } from './pages/ModuleBlueprintPage';
import { useApiHealth } from './hooks/useApiHealth';

const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.div
    initial={{ opacity: 0.92 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0.92 }}
    transition={{ duration: 0.16 }}
    className="flex-1 flex flex-col"
  >
    {children}
  </motion.div>
);

export const App: React.FC = () => {
  const { state, health, systemInfo, error, latencyMs, refresh } = useApiHealth();

  return (
    <BrowserRouter>
      <AppShell apiState={state} latencyMs={latencyMs} onRefreshApi={refresh}>
        <AnimatePresence mode="wait">
          <Routes>
            <Route
              path="/"
              element={
                <PageWrapper>
                  <LandingPage apiState={state} health={health} latencyMs={latencyMs} />
                </PageWrapper>
              }
            />
            <Route
              path="/observatory"
              element={
                <PageWrapper>
                  <ObservatoryPage />
                </PageWrapper>
              }
            />
            <Route
              path="/events"
              element={
                <PageWrapper>
                  <ModuleBlueprintPage variant="events" />
                </PageWrapper>
              }
            />
            <Route
              path="/graph"
              element={
                <PageWrapper>
                  <ModuleBlueprintPage variant="graph" />
                </PageWrapper>
              }
            />
            <Route
              path="/quantum"
              element={
                <PageWrapper>
                  <ModuleBlueprintPage variant="quantum" />
                </PageWrapper>
              }
            />
            <Route
              path="/experiments"
              element={
                <PageWrapper>
                  <ModuleBlueprintPage variant="experiments" />
                </PageWrapper>
              }
            />
            <Route
              path="/results"
              element={
                <PageWrapper>
                  <ModuleBlueprintPage variant="results" />
                </PageWrapper>
              }
            />
            <Route
              path="/research"
              element={
                <PageWrapper>
                  <ResearchPage />
                </PageWrapper>
              }
            />
            <Route
              path="/docs"
              element={
                <PageWrapper>
                  <DocumentationPage
                    apiState={state}
                    health={health}
                    systemInfo={systemInfo}
                    error={error}
                    latencyMs={latencyMs}
                    onRefresh={refresh}
                  />
                </PageWrapper>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </AppShell>
    </BrowserRouter>
  );
};

export default App;
