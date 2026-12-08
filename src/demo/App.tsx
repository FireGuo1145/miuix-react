import React, { useMemo, useRef, useState } from 'react';
import {
  DesktopIcon,
  EditIcon,
  FloatingActionButton,
  FloatingToolbar,
  HomeIcon,
  IconButton,
  ImageIcon,
  MiuixTheme,
  MoonIcon,
  NavigationBar,
  type NavigationBarItemData,
  PaletteIcon,
  PhoneIcon,
  PlusIcon,
  Scaffold,
  SettingsIcon,
  ShareIcon,
  SnackbarProvider,
  SunIcon,
  TextStyleIcon,
  TopAppBar,
  TrashIcon,
  useMiuixTheme,
  useSnackbar,
} from '../miuix';
import { HomePage, HomeTopBarActions } from './HomePage';
import { IconPage } from './IconPage';
import { ColorPage } from './ColorPage';
import { TextStylePage } from './TextStylePage';
import { type DemoSettings, SettingsPage } from './SettingsPage';
import './demo.css';

const AndroidStatusBar: React.FC = () => (
  <div className="demo-status-bar" aria-label="Android status bar">
    <span>23:31</span>
    <div className="demo-status-right" aria-hidden="true">
      <span className="demo-speed">
        17.0
        <br />
        KB/s
      </span>
      <span className="demo-network">5G</span>
      <svg width="16" height="13" viewBox="0 0 20 16" fill="currentColor">
        <rect x="1" y="10" width="3" height="5" rx="1" />
        <rect x="6" y="7" width="3" height="8" rx="1" />
        <rect x="11" y="4" width="3" height="11" rx="1" />
        <rect x="16" y="1" width="3" height="14" rx="1" />
      </svg>
      <svg
        width="15"
        height="13"
        viewBox="0 0 20 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <path d="M1 5.5a14 14 0 0 1 18 0M4 9a9.5 9.5 0 0 1 12 0M7 12a5 5 0 0 1 6 0" />
        <circle cx="10" cy="14" r="1" fill="currentColor" stroke="none" />
      </svg>
      <span className="demo-battery">99</span>
    </div>
  </div>
);

const DemoShell: React.FC = () => {
  const { isDark, setColorMode } = useMiuixTheme();
  const { showSnackbar } = useSnackbar();
  const [tab, setTab] = useState(0);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const [settings, setSettings] = useState<DemoSettings>({
    showTopAppBar: true,
    showNavigationBar: true,
    useFloatingNavigationBar: true,
    showNavigationBadge: true,
    navDisplayMode: 'iconAndText',
    showFloatingToolbar: false,
    showFloatingActionButton: false,
    phoneFrameMode: true,
    showStatusBar: true,
  });

  const updateSettings = (patch: Partial<DemoSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const navItems = useMemo<NavigationBarItemData[]>(
    () => [
      { id: 'home', label: 'Home', icon: <HomeIcon size={22} /> },
      {
        id: 'icon',
        label: 'Icon',
        icon: <ImageIcon size={22} />,
        badge: settings.showNavigationBadge ? true : undefined,
      },
      { id: 'color', label: 'Color', icon: <PaletteIcon size={22} /> },
      { id: 'text', label: 'TextStyle', icon: <TextStyleIcon size={22} /> },
      {
        id: 'settings',
        label: 'Settings',
        icon: <SettingsIcon size={22} />,
        badge: settings.showNavigationBadge ? 3 : undefined,
      },
    ],
    [settings.showNavigationBadge],
  );

  const handleTabSelect = (nextIdx: number) => {
    if (nextIdx === tab) {
      scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setTab(nextIdx);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  };

  const renderTopBar = (currentScrollTop: number, currentOverscrollY: number) => {
    if (!settings.showTopAppBar) return null;
    switch (tab) {
      case 0:
        return (
          <TopAppBar
            title="Home"
            scrollTop={currentScrollTop}
            overscrollY={currentOverscrollY}
            actions={<HomeTopBarActions floating={currentScrollTop > 4} />}
          />
        );
      case 1:
        return (
          <TopAppBar
            title="Icon"
            scrollTop={currentScrollTop}
            overscrollY={currentOverscrollY}
          />
        );
      case 2:
        return (
          <TopAppBar
            title="Color"
            scrollTop={currentScrollTop}
            overscrollY={currentOverscrollY}
          />
        );
      case 3:
        return (
          <TopAppBar
            title="Text Style"
            scrollTop={currentScrollTop}
            overscrollY={currentOverscrollY}
          />
        );
      case 4:
      default:
        return (
          <TopAppBar
            title="Settings"
            subtitle="Miuix React v0.1.0"
            scrollTop={currentScrollTop}
            overscrollY={currentOverscrollY}
          />
        );
    }
  };

  const renderPage = () => {
    switch (tab) {
      case 0:
        return <HomePage />;
      case 1:
        return <IconPage />;
      case 2:
        return <ColorPage />;
      case 3:
        return <TextStylePage />;
      case 4:
      default:
        return <SettingsPage settings={settings} onUpdateSettings={updateSettings} />;
    }
  };

  return (
    <div className={`demo-stage ${settings.phoneFrameMode ? 'is-phone' : 'is-full'}`}>
      {/* Quick desktop controls */}
      <div className="demo-quick-controls">
        <button
          type="button"
          className="demo-pill-btn"
          onClick={() => setColorMode(isDark ? 'light' : 'dark')}
          title="Toggle Dark / Light Mode"
        >
          {isDark ? <SunIcon size={16} /> : <MoonIcon size={16} />}
          <span>{isDark ? 'Light' : 'Dark'}</span>
        </button>
        <button
          type="button"
          className="demo-pill-btn"
          onClick={() => updateSettings({ phoneFrameMode: !settings.phoneFrameMode })}
          title="Toggle Phone Frame / Full Viewport"
        >
          {settings.phoneFrameMode ? <DesktopIcon size={16} /> : <PhoneIcon size={16} />}
          <span>{settings.phoneFrameMode ? 'Full' : 'Phone'}</span>
        </button>
      </div>

      <div className={`demo-device ${settings.phoneFrameMode ? 'is-phone' : 'is-full'}`}>
        {settings.phoneFrameMode && settings.showStatusBar && <AndroidStatusBar />}

        <div className="demo-screen-body">
          <Scaffold
            scrollRef={scrollRef}
            floatingBottomBar={settings.useFloatingNavigationBar}
            bottomBar={
              settings.showNavigationBar ? (
                <NavigationBar
                  items={navItems}
                  selectedIndex={tab}
                  onSelect={handleTabSelect}
                  floating={settings.useFloatingNavigationBar}
                  displayMode={settings.navDisplayMode}
                />
              ) : undefined
            }
            floatingActionButton={
              settings.showFloatingActionButton ? (
                <FloatingActionButton
                  aria-label="Create"
                  onClick={() => showSnackbar('FloatingActionButton clicked')}
                >
                  <PlusIcon size={24} />
                </FloatingActionButton>
              ) : undefined
            }
            floatingToolbar={
              settings.showFloatingToolbar ? (
                <FloatingToolbar>
                  <IconButton
                    size={36}
                    aria-label="Edit"
                    onClick={() => showSnackbar('Edit clicked')}
                  >
                    <EditIcon size={20} />
                  </IconButton>
                  <IconButton
                    size={36}
                    aria-label="Share"
                    onClick={() => showSnackbar('Share clicked')}
                  >
                    <ShareIcon size={20} />
                  </IconButton>
                  <IconButton
                    size={36}
                    aria-label="Delete"
                    onClick={() => showSnackbar('Delete clicked')}
                  >
                    <TrashIcon size={20} />
                  </IconButton>
                </FloatingToolbar>
              ) : undefined
            }
            topBarHeight={tab === 4 ? 116 : 98}
            topBar={(st, oy) => renderTopBar(st, oy)}
          >
            {renderPage()}
          </Scaffold>
        </div>

        {settings.phoneFrameMode && <div className="demo-gesture-pill" aria-hidden="true" />}
      </div>
    </div>
  );
};

export const App: React.FC = () => (
  <MiuixTheme colorMode="light">
    <SnackbarProvider>
      <DemoShell />
    </SnackbarProvider>
  </MiuixTheme>
);

export default App;
