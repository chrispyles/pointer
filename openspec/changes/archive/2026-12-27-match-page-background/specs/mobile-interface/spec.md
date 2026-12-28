# mobile-interface Specification Delta

## MODIFIED Requirements

### Requirement: Support dark mode
The system SHALL follow the device's colour scheme preference on the setup and summary screens. The game screen background SHALL always be dark. The page background behind each screen SHALL match that screen's background, so that areas coloured by the device, such as the iPhone status bar, do not stand out.

#### Scenario: Device in dark mode
- **WHEN** the device prefers a dark colour scheme
- **THEN** the setup and summary screens use dark colours

#### Scenario: Device in light mode during a game
- **WHEN** the device prefers a light colour scheme and a game is in progress
- **THEN** the game screen background is still dark

#### Scenario: Page background matches the screen
- **WHEN** any screen is shown in either colour scheme
- **THEN** the page background is the same colour as the screen's background
