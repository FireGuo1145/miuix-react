import React, { useState } from 'react';
import {
  ArrowPreference,
  Badge,
  BasicComponent,
  BellIcon,
  BreadcrumbBar,
  Button,
  Card,
  Checkbox,
  CheckboxPreference,
  type CheckboxState,
  CircularProgressIndicator,
  ColorPicker,
  DropdownPreference,
  HeartIcon,
  HorizontalDivider,
  IconButton,
  InfiniteProgressIndicator,
  LinearProgressIndicator,
  ListPopup,
  LockIcon,
  MoreIcon,
  NumberPicker,
  OverlayBottomSheet,
  OverlayDialog,
  PullToRefresh,
  RadioButton,
  RadioButtonPreference,
  SearchBar,
  Slider,
  SliderPreference,
  SmallTitle,
  SparklesIcon,
  SpinnerPreference,
  StarIcon,
  Switch,
  SwitchPreference,
  TabRow,
  TabRowWithContour,
  Text,
  TextField,
  TopAppBar,
  TuneIcon,
  useMiuixTheme,
  useSnackbar,
  WifiIcon,
} from '../miuix';

export interface HomePageProps {
  scrollTop: number;
  overscrollY?: number;
  showTopAppBar: boolean;
}

const SEARCH_CATALOG = [
  'SearchBar',
  'BasicComponent',
  'Switch',
  'Checkbox',
  'Button',
  'TabRow',
  'Slider',
  'TextField',
  'ProgressIndicator',
  'Preferences',
  'OverlayDialog',
  'OverlayBottomSheet',
  'ColorPicker',
];

export const HomeTopBarActions: React.FC<{ floating: boolean }> = ({ floating }) => {
  const { showSnackbar } = useSnackbar();
  const [optionsOpen, setOptionsOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [sortIdx, setSortIdx] = useState(0);
  const [moreIdx, setMoreIdx] = useState(0);

  return (
    <>
      <div style={{ position: 'relative' }}>
        <IconButton
          floating={floating}
          aria-label="Options"
          onClick={() => {
            setOptionsOpen((v) => !v);
            setMoreOpen(false);
          }}
        >
          <TuneIcon size={22} />
        </IconButton>
        <ListPopup
          open={optionsOpen}
          onClose={() => setOptionsOpen(false)}
          items={[
            {
              label: 'Sort by capture date',
              selected: sortIdx === 0,
              onClick: () => {
                setSortIdx(0);
                showSnackbar('Sorted by capture date');
              },
            },
            {
              label: 'Sort by date added',
              selected: sortIdx === 1,
              onClick: () => {
                setSortIdx(1);
                showSnackbar('Sorted by date added');
              },
            },
          ]}
        />
      </div>
      <div style={{ position: 'relative' }}>
        <IconButton
          floating={floating}
          aria-label="More"
          onClick={() => {
            setMoreOpen((v) => !v);
            setOptionsOpen(false);
          }}
        >
          <MoreIcon size={22} />
        </IconButton>
        <ListPopup
          open={moreOpen}
          onClose={() => setMoreOpen(false)}
          items={[
            {
              label: 'Selection 1',
              selected: moreIdx === 0,
              onClick: () => setMoreIdx(0),
            },
            {
              label: 'Selection 2',
              selected: moreIdx === 1,
              onClick: () => setMoreIdx(1),
            },
            {
              label: 'Trigger Snackbar',
              onClick: () =>
                showSnackbar('Miuix Snackbar triggered!', {
                  actionLabel: 'Undo',
                  onAction: () => showSnackbar('Action undone'),
                }),
            },
          ]}
        />
      </div>
    </>
  );
};

export const HomePage: React.FC = () => {
  const { colorScheme, seedColor, setSeedColor } = useMiuixTheme();
  const { showSnackbar } = useSnackbar();

  // PullToRefresh
  const [refreshing, setRefreshing] = useState(false);

  // SearchBar
  const [query, setQuery] = useState('');

  // Switch & Checkbox & Radio
  const [sw1, setSw1] = useState(false);
  const [sw2, setSw2] = useState(true);
  const [cb1, setCb1] = useState<CheckboxState>(false);
  const [cb2, setCb2] = useState<CheckboxState>(true);
  const [cb3, setCb3] = useState<CheckboxState>('indeterminate');
  const [radioVal, setRadioVal] = useState(0);

  // Buttons
  const [cancelCount, setCancelCount] = useState(0);
  const [submitCount, setSubmitCount] = useState(0);

  // TabRow
  const [tab1, setTab1] = useState(0);
  const [tab2, setTab2] = useState(1);

  // Breadcrumb
  const [crumbs, setCrumbs] = useState(['Root', 'Miuix', 'Components', 'Home']);

  // Slider
  const [sliderVal, setSliderVal] = useState(0.45);
  const [steppedSlider, setSteppedSlider] = useState(3);

  // TextField
  const [text1, setText1] = useState('');
  const [text2, setText2] = useState('Miuix React');

  // NumberPicker
  const [numVal, setNumVal] = useState(12);

  // Preferences
  const [prefSwitch, setPrefSwitch] = useState(true);
  const [prefCheck, setPrefCheck] = useState(false);
  const [prefSlider, setPrefSlider] = useState(65);
  const [dropdownIdx, setDropdownIdx] = useState(0);
  const [spinnerIdx, setSpinnerIdx] = useState(0);

  // Dialog & BottomSheet
  const [dialogOpen, setDialogOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  const cycleTriState = (cur: CheckboxState): CheckboxState =>
    cur === false ? true : cur === true ? 'indeterminate' : false;

  const suggestions = SEARCH_CATALOG.filter((item) =>
    item.toLowerCase().includes(query.trim().toLowerCase()),
  ).slice(0, 4);

  const handleRefresh = () => {
    setRefreshing(true);
    window.setTimeout(() => {
      setRefreshing(false);
      showSnackbar('Refreshed Miuix catalog');
    }, 900);
  };

  return (
    <>
      <PullToRefresh refreshing={refreshing} onRefresh={handleRefresh}>
        <div style={{ padding: '0 12px' }}>
          {/* SearchBar */}
          <SmallTitle text="SearchBar" style={{ paddingLeft: 16 }} />
          <div style={{ marginBottom: 12 }}>
            <SearchBar
              query={query}
              onQueryChange={setQuery}
              placeholder="Search components"
              suggestions={suggestions}
              onSuggestionSelect={(s) => showSnackbar(`Selected: ${s}`)}
            />
          </div>

          {/* BasicComponent */}
          <SmallTitle text="Basic Component" style={{ paddingLeft: 16 }} />
          <Card style={{ marginBottom: 12 }}>
            <BasicComponent
              startAction={<span style={{ fontSize: 15 }}>Start</span>}
              title="Title"
              summary="Summary"
              endActions={
                <>
                  <span>End1</span>
                  <span>End2</span>
                </>
              }
              onClick={() => showSnackbar('Clicked BasicComponent')}
            />
            <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
            <BasicComponent
              startAction={<span style={{ fontSize: 15 }}>Start</span>}
              title="Title"
              summary="Summary (Disabled)"
              endActions={
                <>
                  <span>End1</span>
                  <span>End2</span>
                </>
              }
              disabled
            />
          </Card>

          {/* Switch */}
          <SmallTitle text="Switch" style={{ paddingLeft: 16 }} />
          <Card insidePadding="14px 16px" style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Switch checked={sw1} onCheckedChange={setSw1} ariaLabel="Switch off" />
              <Switch checked={sw2} onCheckedChange={setSw2} ariaLabel="Switch on" />
              <Switch checked={false} disabled ariaLabel="Disabled switch off" />
              <Switch checked={true} disabled ariaLabel="Disabled switch on" />
            </div>
          </Card>

          {/* Checkbox */}
          <SmallTitle text="Checkbox" style={{ paddingLeft: 16 }} />
          <Card insidePadding="14px 16px" style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Checkbox
                state={cb1}
                onClick={() => setCb1((s) => cycleTriState(s))}
                ariaLabel="Checkbox 1"
              />
              <Checkbox
                state={cb2}
                onClick={() => setCb2((s) => cycleTriState(s))}
                ariaLabel="Checkbox 2"
              />
              <Checkbox
                state={cb3}
                onClick={() => setCb3((s) => cycleTriState(s))}
                ariaLabel="Checkbox indeterminate"
              />
              <Checkbox state={false} disabled ariaLabel="Disabled unchecked" />
              <Checkbox state={true} disabled ariaLabel="Disabled checked" />
              <Checkbox state="indeterminate" disabled ariaLabel="Disabled indeterminate" />
            </div>
          </Card>

          {/* RadioButton */}
          <SmallTitle text="RadioButton" style={{ paddingLeft: 16 }} />
          <Card insidePadding="14px 16px" style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              {[0, 1, 2].map((idx) => (
                <RadioButton
                  key={idx}
                  selected={radioVal === idx}
                  onClick={() => setRadioVal(idx)}
                  ariaLabel={`Radio ${idx + 1}`}
                />
              ))}
              <RadioButton selected={false} disabled ariaLabel="Disabled radio off" />
              <RadioButton selected={true} disabled ariaLabel="Disabled radio on" />
            </div>
          </Card>

          {/* Button */}
          <SmallTitle text="Button" style={{ paddingLeft: 16 }} />
          <div style={{ display: 'flex', gap: 12, marginBottom: 10 }}>
            <Button style={{ flex: 1 }} onClick={() => setCancelCount((c) => c + 1)}>
              {cancelCount > 0 ? `Click: ${cancelCount}` : 'Cancel'}
            </Button>
            <Button
              variant="primary"
              style={{ flex: 1 }}
              onClick={() => setSubmitCount((c) => c + 1)}
            >
              {submitCount > 0 ? `Click: ${submitCount}` : 'Submit'}
            </Button>
          </div>
          <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
            <Button style={{ flex: 1 }} disabled>
              Disabled
            </Button>
            <Button variant="primary" style={{ flex: 1 }} disabled>
              Disabled
            </Button>
          </div>

          {/* TabRow */}
          <SmallTitle text="TabRow" style={{ paddingLeft: 16 }} />
          <Card insidePadding={12} style={{ marginBottom: 12 }}>
            <TabRow
              tabs={['Tab 1', 'Tab 2', 'Tab 3']}
              selectedTabIndex={tab1}
              onTabSelected={setTab1}
            />
            <div
              style={{
                marginTop: 10,
                padding: 14,
                borderRadius: 12,
                background: 'var(--miuix-surface)',
                fontSize: 14,
                color: 'var(--miuix-on-surface-variant-summary)',
              }}
            >
              Content of Tab {tab1 + 1}
            </div>
            <div style={{ marginTop: 12 }}>
              <TabRowWithContour
                tabs={['Overview', 'Specs', 'Reviews']}
                selectedTabIndex={tab2}
                onTabSelected={setTab2}
              />
            </div>
          </Card>

          {/* BreadcrumbBar */}
          <SmallTitle text="BreadcrumbBar" style={{ paddingLeft: 16 }} />
          <Card insidePadding="8px 12px" style={{ marginBottom: 12 }}>
            <BreadcrumbBar
              items={crumbs}
              onItemClick={(idx) => {
                if (idx < crumbs.length - 1) {
                  setCrumbs(crumbs.slice(0, idx + 1));
                } else {
                  setCrumbs(['Root', 'Miuix', 'Components', 'Home']);
                }
              }}
            />
          </Card>

          {/* Slider */}
          <SmallTitle text="Slider" style={{ paddingLeft: 16 }} />
          <Card insidePadding={16} style={{ marginBottom: 12, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                <span>Continuous</span>
                <span style={{ color: 'var(--miuix-on-surface-variant-summary)' }}>
                  {Math.round(sliderVal * 100)}%
                </span>
              </div>
              <Slider value={sliderVal} onValueChange={setSliderVal} min={0} max={1} />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                <span>Stepped with KeyPoints</span>
                <span style={{ color: 'var(--miuix-on-surface-variant-summary)' }}>
                  {steppedSlider} / 5
                </span>
              </div>
              <Slider
                value={steppedSlider}
                onValueChange={setSteppedSlider}
                min={0}
                max={5}
                step={1}
                showKeyPoints
              />
            </div>
            <Slider value={0.6} disabled ariaLabel="Disabled slider" />
          </Card>

          {/* TextField */}
          <SmallTitle text="TextField" style={{ paddingLeft: 16 }} />
          <Card insidePadding={16} style={{ marginBottom: 12, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <TextField
              label="Username"
              value={text1}
              onValueChange={setText1}
              placeholder="Enter your name"
              clearable
            />
            <TextField
              label="Password"
              type="password"
              value={text2}
              onValueChange={setText2}
              leadingIcon={<LockIcon size={18} />}
              clearable
              helperText="HyperOS rounded TextField with focus ring"
            />
          </Card>

          {/* ProgressIndicator, Badge & NumberPicker */}
          <SmallTitle text="Progress, Badge & NumberPicker" style={{ paddingLeft: 16 }} />
          <Card insidePadding={16} style={{ marginBottom: 12, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <LinearProgressIndicator progress={sliderVal} />
            <LinearProgressIndicator />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <CircularProgressIndicator progress={sliderVal} size={30} />
                <InfiniteProgressIndicator size={30} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <Badge dot>
                  <BellIcon size={22} />
                </Badge>
                <Badge content={9}>
                  <HeartIcon size={22} />
                </Badge>
                <Badge content="99+">
                  <StarIcon size={22} />
                </Badge>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text styleName="body2" color="var(--miuix-on-surface-variant-summary)">
                NumberPicker
              </Text>
              <NumberPicker value={numVal} onValueChange={setNumVal} min={0} max={99} unit="px" />
            </div>
          </Card>

          {/* miuix-preference */}
          <SmallTitle text="miuix-preference" style={{ paddingLeft: 16 }} />
          <Card style={{ marginBottom: 12 }}>
            <SwitchPreference
              title="SwitchPreference"
              summary="Tap anywhere on the row to toggle"
              startAction={<WifiIcon size={20} color={colorScheme.primary} />}
              checked={prefSwitch}
              onCheckedChange={setPrefSwitch}
            />
            <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
            <CheckboxPreference
              title="CheckboxPreference"
              summary="Supports start or end placement"
              checked={prefCheck}
              onCheckedChange={setPrefCheck}
            />
            <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
            <RadioButtonPreference
              title="RadioButtonPreference"
              summary="Selected option in a preference group"
              selected={radioVal === 0}
              onClick={() => setRadioVal(0)}
              radioLocation="end"
            />
            <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
            <DropdownPreference
              title="DropdownPreference"
              summary="Anchored Miuix ListPopup menu"
              items={['System Default', 'Always Light', 'Always Dark']}
              selectedIndex={dropdownIdx}
              onSelectedIndexChange={setDropdownIdx}
            />
            <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
            <SpinnerPreference
              title="SpinnerPreference"
              summary="Rich multi-line option selector"
              items={[
                { title: 'Balanced', summary: 'Optimal battery and performance' },
                { title: 'Performance', summary: 'Maximum frame rate and speed' },
                { title: 'Power Saver', summary: 'Extend battery duration' },
              ]}
              selectedIndex={spinnerIdx}
              onSelectedIndexChange={setSpinnerIdx}
            />
            <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
            <SliderPreference
              title="SliderPreference"
              summary="Embedded HyperOS slider"
              value={prefSlider}
              onValueChange={setPrefSlider}
              min={0}
              max={100}
              valueFormatter={(v) => `${v}%`}
            />
          </Card>

          {/* Overlays & Glass */}
          <SmallTitle text="Overlays & Glass" style={{ paddingLeft: 16 }} />
          <Card style={{ marginBottom: 12 }}>
            <ArrowPreference
              title="OverlayDialog (SuperDialog)"
              summary="HyperOS modal dialog with actions"
              onClick={() => setDialogOpen(true)}
            />
            <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
            <ArrowPreference
              title="OverlayBottomSheet (SuperBottomSheet)"
              summary="Rounded bottom sheet with drag handle"
              onClick={() => setSheetOpen(true)}
            />
            <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
            <ArrowPreference
              title="Snackbar"
              summary="Show bottom floating notification"
              onClick={() =>
                showSnackbar('Hello from Miuix React!', {
                  actionLabel: 'Dismiss',
                })
              }
            />
          </Card>

          {/* Live ColorPicker */}
          <SmallTitle text="ColorPicker (Live Monet Seed)" style={{ paddingLeft: 16 }} />
          <Card insidePadding={16} style={{ marginBottom: 16 }}>
            <ColorPicker color={seedColor} onColorChange={setSeedColor} />
          </Card>

          {/* Glass showcase */}
          <SmallTitle text="miuix-glass" style={{ paddingLeft: 16 }} />
          <div
            style={{
              position: 'relative',
              borderRadius: 20,
              padding: 18,
              marginBottom: 16,
              background: `linear-gradient(135deg, ${colorScheme.primary}, #8B5CF6 60%, #EC4899)`,
              overflow: 'hidden',
            }}
          >
            <div
              className="miuix-glass"
              style={{
                borderRadius: 16,
                padding: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <SparklesIcon size={24} color={colorScheme.primary} />
              <div>
                <div style={{ fontWeight: 600, fontSize: 15 }}>HyperOS Glass Surface</div>
                <div style={{ fontSize: 12, color: 'var(--miuix-on-surface-variant-summary)' }}>
                  Translucent backdrop blur + luminous border
                </div>
              </div>
            </div>
          </div>
        </div>
      </PullToRefresh>

      {/* OverlayDialog */}
      <OverlayDialog
        open={dialogOpen}
        onDismiss={() => setDialogOpen(false)}
        title="Miuix Dialog"
        summary="This is a HyperOS-styled OverlayDialog recreated from compose-miuix-ui/miuix."
        actions={
          <>
            <Button style={{ flex: 1 }} onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              style={{ flex: 1 }}
              onClick={() => {
                setDialogOpen(false);
                showSnackbar('Dialog confirmed');
              }}
            >
              Confirm
            </Button>
          </>
        }
      />

      {/* OverlayBottomSheet */}
      <OverlayBottomSheet
        open={sheetOpen}
        onDismiss={() => setSheetOpen(false)}
        title="Bottom Sheet"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Text styleName="body2" color="var(--miuix-on-surface-variant-summary)">
            OverlayBottomSheet adapts cleanly to Miuix light, dark, and Monet color schemes.
          </Text>
          <Card color="var(--miuix-surface)" insidePadding={12}>
            <SwitchPreference
              title="Enable Glass Blur"
              checked={prefSwitch}
              onCheckedChange={setPrefSwitch}
            />
          </Card>
          <Button variant="primary" fullWidth onClick={() => setSheetOpen(false)}>
            Done
          </Button>
        </div>
      </OverlayBottomSheet>
    </>
  );
};
