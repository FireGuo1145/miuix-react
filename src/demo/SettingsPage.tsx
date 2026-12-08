import React, { useState } from 'react';
import {
  ArrowPreference,
  Button,
  Card,
  ColorPicker,
  DropdownPreference,
  HorizontalDivider,
  InfoIcon,
  type MiuixColorMode,
  OverlayDialog,
  SmallTitle,
  SwitchPreference,
  TopAppBar,
  useMiuixTheme,
} from '../miuix';

export interface DemoSettings {
  showTopAppBar: boolean;
  showNavigationBar: boolean;
  useFloatingNavigationBar: boolean;
  showNavigationBadge: boolean;
  navDisplayMode: 'iconAndText' | 'iconOnly' | 'iconWithSelectedLabel';
  showFloatingToolbar: boolean;
  showFloatingActionButton: boolean;
  phoneFrameMode: boolean;
  showStatusBar: boolean;
}

export interface SettingsPageProps {
  settings: DemoSettings;
  onUpdateSettings: (patch: Partial<DemoSettings>) => void;
}

const COLOR_MODES: { mode: MiuixColorMode; label: string }[] = [
  { mode: 'light', label: 'Light' },
  { mode: 'dark', label: 'Dark' },
  { mode: 'monetLight', label: 'Monet Light' },
  { mode: 'monetDark', label: 'Monet Dark' },
];

const NAV_DISPLAY_MODES: { value: DemoSettings['navDisplayMode']; label: string }[] = [
  { value: 'iconAndText', label: 'IconAndText' },
  { value: 'iconOnly', label: 'IconOnly' },
  { value: 'iconWithSelectedLabel', label: 'IconWithSelectedLabel' },
];

export const SettingsPage: React.FC<SettingsPageProps> = ({
  settings,
  onUpdateSettings,
}) => {
  const { colorMode, setColorMode, seedColor, setSeedColor } = useMiuixTheme();
  const [aboutOpen, setAboutOpen] = useState(false);

  const colorModeIdx = Math.max(
    0,
    COLOR_MODES.findIndex((m) => m.mode === colorMode),
  );
  const navModeIdx = Math.max(
    0,
    NAV_DISPLAY_MODES.findIndex((m) => m.value === settings.navDisplayMode),
  );

  return (
    <>
      <div style={{ padding: '0 12px' }}>
        <SmallTitle text="Theme" style={{ paddingLeft: 16 }} />
        <Card style={{ marginBottom: 12 }}>
          <DropdownPreference
            title="Color Mode"
            summary="Switch between Light, Dark, and Monet dynamic palettes"
            items={COLOR_MODES.map((m) => m.label)}
            selectedIndex={colorModeIdx}
            onSelectedIndexChange={(idx) => setColorMode(COLOR_MODES[idx].mode)}
          />
          {(colorMode === 'monetLight' || colorMode === 'monetDark') && (
            <>
              <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
              <div style={{ padding: 16 }}>
                <ColorPicker color={seedColor} onColorChange={setSeedColor} />
              </div>
            </>
          )}
        </Card>

        <SmallTitle text="Layout" style={{ paddingLeft: 16 }} />
        <Card style={{ marginBottom: 12 }}>
          <SwitchPreference
            title="Show TopAppBar"
            checked={settings.showTopAppBar}
            onCheckedChange={(v) => onUpdateSettings({ showTopAppBar: v })}
          />
          <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
          <SwitchPreference
            title="Show NavigationBar"
            checked={settings.showNavigationBar}
            onCheckedChange={(v) => onUpdateSettings({ showNavigationBar: v })}
          />
          {settings.showNavigationBar && (
            <>
              <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
              <SwitchPreference
                title="Use FloatingNavigationBar"
                summary="HyperOS translucent glass capsule"
                checked={settings.useFloatingNavigationBar}
                onCheckedChange={(v) => onUpdateSettings({ useFloatingNavigationBar: v })}
              />
              <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
              <SwitchPreference
                title="Show Navigation Badge"
                checked={settings.showNavigationBadge}
                onCheckedChange={(v) => onUpdateSettings({ showNavigationBadge: v })}
              />
              <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
              <DropdownPreference
                title="NavigationBar Mode"
                items={NAV_DISPLAY_MODES.map((m) => m.label)}
                selectedIndex={navModeIdx}
                onSelectedIndexChange={(idx) =>
                  onUpdateSettings({ navDisplayMode: NAV_DISPLAY_MODES[idx].value })
                }
              />
            </>
          )}
          <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
          <SwitchPreference
            title="Show FloatingToolbar"
            checked={settings.showFloatingToolbar}
            onCheckedChange={(v) => onUpdateSettings({ showFloatingToolbar: v })}
          />
          <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
          <SwitchPreference
            title="Show FloatingActionButton"
            checked={settings.showFloatingActionButton}
            onCheckedChange={(v) => onUpdateSettings({ showFloatingActionButton: v })}
          />
        </Card>

        <SmallTitle text="Preview Frame" style={{ paddingLeft: 16 }} />
        <Card style={{ marginBottom: 12 }}>
          <SwitchPreference
            title="Phone Frame Mode"
            summary="Show mobile viewport bezel on desktop"
            checked={settings.phoneFrameMode}
            onCheckedChange={(v) => onUpdateSettings({ phoneFrameMode: v })}
          />
          {settings.phoneFrameMode && (
            <>
              <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
              <SwitchPreference
                title="Show Android Status Bar"
                checked={settings.showStatusBar}
                onCheckedChange={(v) => onUpdateSettings({ showStatusBar: v })}
              />
            </>
          )}
        </Card>

        <SmallTitle text="Other" style={{ paddingLeft: 16 }} />
        <Card style={{ marginBottom: 16 }}>
          <ArrowPreference
            title="About Miuix React"
            summary="Recreated from compose-miuix-ui/miuix"
            startAction={<InfoIcon size={20} color="var(--miuix-primary)" />}
            onClick={() => setAboutOpen(true)}
          />
        </Card>
      </div>

      <OverlayDialog
        open={aboutOpen}
        onDismiss={() => setAboutOpen(false)}
        title="Miuix React"
        summary="A React + TypeScript component library faithfully recreating the Xiaomi HyperOS design language from compose-miuix-ui/miuix."
        actions={
          <Button variant="primary" fullWidth onClick={() => setAboutOpen(false)}>
            Close
          </Button>
        }
      />
    </>
  );
};
