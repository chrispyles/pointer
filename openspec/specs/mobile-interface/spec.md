# mobile-interface Specification

## Purpose

Sets the touch, readability and overlay rules that every Pointer screen follows on a phone.

## Requirements

### Requirement: Fit small phone screens
The system SHALL present every screen as a single column that is usable at a viewport width of 375px without horizontal scrolling.

#### Scenario: Narrow phone
- **WHEN** any screen is viewed at 375px wide
- **THEN** all content and controls are reachable without scrolling sideways

### Requirement: Provide large touch targets
Every interactive element SHALL have a touch target of at least 48×48px.

#### Scenario: Any control
- **WHEN** a button or input is shown on any screen or sheet
- **THEN** its tappable area is at least 48px wide and 48px high

### Requirement: Keep text readable
All text SHALL have a contrast ratio of at least 4.5:1 against its background, in both light and dark mode.

#### Scenario: Secondary text
- **WHEN** hints, badges or labels are shown in either colour scheme
- **THEN** their contrast ratio is at least 4.5:1

### Requirement: Support dark mode
The system SHALL follow the device's colour scheme preference on the setup and summary screens. The game screen background SHALL always be dark.

#### Scenario: Device in dark mode
- **WHEN** the device prefers a dark colour scheme
- **THEN** the setup and summary screens use dark colours

#### Scenario: Device in light mode during a game
- **WHEN** the device prefers a light colour scheme and a game is in progress
- **THEN** the game screen background is still dark

### Requirement: Dismiss bottom sheets easily
Overlays SHALL appear as bottom sheets over a dimmed backdrop. Tapping the backdrop or pressing Escape SHALL have the same effect as the sheet's cancel or close button.

#### Scenario: Tap the backdrop
- **WHEN** a sheet is open and the user taps the backdrop
- **THEN** the sheet closes as if it had been cancelled

#### Scenario: Press Escape
- **WHEN** a sheet is open and the user presses Escape
- **THEN** the sheet closes as if it had been cancelled

### Requirement: Manage focus in bottom sheets
An open sheet SHALL keep keyboard focus inside it, and closing the sheet SHALL return focus to the control that opened it.

#### Scenario: Tab past the last control
- **WHEN** focus is on the last control in a sheet and the user presses Tab
- **THEN** focus moves to the first control in the sheet

#### Scenario: Close the sheet
- **WHEN** a sheet opened from a control is closed and that control is still on screen
- **THEN** focus returns to that control

### Requirement: Animate bottom sheets in
Bottom sheets SHALL slide up from the bottom of the screen while the backdrop fades in.

#### Scenario: Open a sheet
- **WHEN** any bottom sheet opens
- **THEN** it slides up into place and the backdrop fades in
