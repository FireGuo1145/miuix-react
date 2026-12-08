# Miuix React

A **React + TypeScript** component library faithfully recreating the Xiaomi HyperOS (MIUI) design system from [compose-miuix-ui/miuix](https://github.com/compose-miuix-ui/miuix), paired with an interactive **React + Vite** demo application.

## Features

- **1:1 Theme System (`src/miuix/theme/`)**:
  - All 53 semantic color tokens ported directly from `Colors.kt` (`lightColorScheme`, `darkColorScheme`, `monetLightColorScheme`, `monetDarkColorScheme`).
  - All 14 typography tokens ported directly from `TextStyles.kt` (`title1`–`title4`, `headline1`–`headline2`, `subtitle`, `main`, `paragraph`, `body1`, `body2`, `button`, `footnote1`, `footnote2`).
  - `<MiuixTheme>` provider and `useMiuixTheme()` hook with live Dark/Light/Monet switching and dynamic seed color generation.
- **Core UI Components (`src/miuix/basic/`)**:
  - `Scaffold`, `TopAppBar` (collapsing large title + blur + floating glass actions), `SmallTopAppBar`, `NavigationBar`, `FloatingNavigationBar`, `FloatingActionButton`, `FloatingToolbar`
  - `Surface`, `Card`, `Text`, `SmallTitle`, `HorizontalDivider`, `Badge`, `BasicComponent`
  - `Button`, `TextButton`, `IconButton`
  - `Switch` (with thumb scale & pointer-drag tracking), `Checkbox` (tri-state with stroke-draw animation), `RadioButton`, `Slider` (HyperOS thick capsule slider with key points), `NumberPicker`
  - `TextField`, `SearchBar`, `TabRow`, `TabRowWithContour`, `BreadcrumbBar`
  - `LinearProgressIndicator`, `CircularProgressIndicator`, `InfiniteProgressIndicator`, `PullToRefresh`, `ColorPicker`
- **Preference & Overlay Components (`src/miuix/extra/`)**:
  - `ArrowPreference` (`SuperArrow`), `SwitchPreference` (`SuperSwitch`), `CheckboxPreference` (`SuperCheckbox`), `RadioButtonPreference`, `SliderPreference`
  - `DropdownPreference` (`SuperDropdown`), `SpinnerPreference` (`SuperSpinner`), `ListPopup`
  - `OverlayDialog` (`SuperDialog`), `OverlayBottomSheet` (`SuperBottomSheet`), `SnackbarProvider` / `useSnackbar`
- **Icons (`src/miuix/icons/`)**:
  - 34 crisp HyperOS-style SVG icons (`MiuixIcons`).

## Quick Start

```bash
npm install
npm run dev
```

## Build

```bash
# Build interactive Vite demo app (outputs to dist/)
npm run build

# Build reusable React component library (outputs to dist-lib/)
npm run build:lib
```
