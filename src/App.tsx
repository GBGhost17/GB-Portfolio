import React from 'react';
import { AppProvider, useApp } from '@/context/AppContext';
import { CliShell } from '@/components/cli/CliShell';
import { GuiPortfolio } from '@/components/gui/GuiPortfolio';

const PortfolioRouter: React.FC = () => {
  const { viewMode, isMobile } = useApp();
  if (isMobile || viewMode === 'gui') {
    return <GuiPortfolio />;
  }
  return <CliShell />;
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <PortfolioRouter />
    </AppProvider>
  );
};

export default App;
