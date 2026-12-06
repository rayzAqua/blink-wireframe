import React, { useState } from 'react';
import { AppHeader } from './header/AppHeader';
import { Sidebar } from '../features/navigation';
import { WireframeScreenViewer } from '../features/viewer';
import { ScreenSpecPanel } from '../features/inspector';
import { MembershipShowcase } from '../features/design-system-view/MembershipShowcase';
import { useWorkspace } from '../features/workspace';
import './WireframeLayout.css';

const tabs = [
  { id: 'flows', label: 'Luồng nghiệp vụ' },
  { id: 'membership', label: 'Thẻ khách hàng' },
] as const;

type WireframeTab = (typeof tabs)[number]['id'];

export const WireframeLayout: React.FC = () => {
  const { isSidebarOpen, setIsSidebarOpen } = useWorkspace();
  const [activeTab, setActiveTab] = useState<WireframeTab>('flows');
  const showFlows = activeTab === 'flows';

  return (
    <div className="wireframe-layout">
      <AppHeader showScreenControls={showFlows} />
      <div className="tabs wireframe-layout__tabs" role="tablist" aria-label="Wireframes">
        {tabs.map(({ id, label }) => (
          <button
            key={id}
            id={`wireframe-tab-${id}`}
            className={`tabs__item ${activeTab === id ? 'tabs__item--active' : ''}`}
            type="button"
            role="tab"
            aria-selected={activeTab === id}
            aria-controls={`wireframe-panel-${id}`}
            tabIndex={activeTab === id ? 0 : -1}
            onClick={() => setActiveTab(id)}
            onKeyDown={(event) => {
              if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
              event.preventDefault();
              const nextTab = event.key === 'Home' ? 'flows'
                : event.key === 'End' ? 'membership'
                : id === 'flows' ? 'membership' : 'flows';
              setActiveTab(nextTab);
              event.currentTarget.ownerDocument.getElementById(`wireframe-tab-${nextTab}`)?.focus();
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div
        id="wireframe-panel-flows"
        className="wireframe-layout__body"
        role="tabpanel"
        aria-labelledby="wireframe-tab-flows"
        hidden={!showFlows}
      >
        <div
          className={`wireframe-layout__backdrop ${isSidebarOpen ? 'wireframe-layout__backdrop--visible' : ''}`}
          onClick={() => setIsSidebarOpen(false)}
          aria-label="Đóng thanh điều hướng"
        />
        <Sidebar />
        <WireframeScreenViewer />
        <ScreenSpecPanel />
      </div>
      <div
        id="wireframe-panel-membership"
        className="wireframe-layout__membership"
        role="tabpanel"
        aria-labelledby="wireframe-tab-membership"
        hidden={showFlows}
      >
        <div className="showcase-content">
          <MembershipShowcase />
        </div>
      </div>
    </div>
  );
};
