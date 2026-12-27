# Spec Delta

## MODIFIED Requirements

### Requirement: Dismiss bottom sheets easily
Overlays SHALL appear as bottom sheets over a dimmed backdrop. Tapping the backdrop or pressing Escape SHALL close the sheet and SHALL NOT delete data. Unless its cancel or close button deletes data, the effect SHALL be the same as that button.

#### Scenario: Tap the backdrop
- **WHEN** a sheet whose cancel or close button deletes nothing is open and the user taps the backdrop
- **THEN** the sheet closes as if it had been cancelled

#### Scenario: Press Escape
- **WHEN** a sheet whose cancel or close button deletes nothing is open and the user presses Escape
- **THEN** the sheet closes as if it had been cancelled

#### Scenario: Cancel button deletes data
- **WHEN** a sheet's cancel button would delete data and the user taps the backdrop or presses Escape
- **THEN** the sheet closes and no data is deleted

### Requirement: Keep text readable
All text SHALL have a contrast ratio of at least 4.5:1 against its background, in both light and dark mode. Text in disabled controls is exempt.

#### Scenario: Secondary text
- **WHEN** hints, badges, placeholders or labels are shown in either colour scheme
- **THEN** their contrast ratio is at least 4.5:1

#### Scenario: Disabled control
- **WHEN** a control is disabled
- **THEN** its text can be dimmed below 4.5:1
