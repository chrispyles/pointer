# Spec Delta

## ADDED Requirements

### Requirement: Open score entry from a player card
The system SHALL open a score entry sheet naming the player when the user taps that player's card. The sheet SHALL start empty and positive every time it opens.

#### Scenario: Open the sheet
- **WHEN** the user taps Alice's card
- **THEN** a numpad sheet opens that names Alice and shows a placeholder 0

#### Scenario: Reopen after an entry
- **WHEN** the user submits a score and then taps a card again
- **THEN** the sheet does not show the earlier value

### Requirement: Type a signed round score
The system SHALL let the user type a whole number of up to 4 digits on an on-screen numpad, without a leading zero, and correct it with backspace.

#### Scenario: Type digits
- **WHEN** the user taps 1 then 3
- **THEN** the sheet shows +13

#### Scenario: Leading zero
- **WHEN** no digits are entered and the user taps 0
- **THEN** the entry stays empty

#### Scenario: Fifth digit
- **WHEN** 4 digits are entered and the user taps another
- **THEN** the entry does not change

#### Scenario: Backspace
- **WHEN** the entry is +13 and the user taps backspace
- **THEN** the sheet shows +1

### Requirement: Toggle the sign
The system SHALL let the user switch an entry between positive and negative, and SHALL show the two in visibly different colours.

#### Scenario: Make an entry negative
- **WHEN** the entry is +5 and the user taps the sign key
- **THEN** the sheet shows −5 in the negative colour

### Requirement: Apply the round score
The system SHALL add the signed entry to the player's total and close the sheet when the user taps Done. Done SHALL be disabled while the entry is empty.

#### Scenario: Submit a positive score
- **WHEN** Alice has 10 and the user submits +13 for her
- **THEN** Alice's total is 23 and the sheet closes

#### Scenario: Submit a negative score
- **WHEN** Alice has 10 and the user submits −5 for her
- **THEN** Alice's total is 5 and the sheet closes

#### Scenario: Nothing entered
- **WHEN** no digits are entered
- **THEN** Done is disabled

### Requirement: Cancel score entry
The system SHALL leave scores unchanged when score entry is cancelled.

#### Scenario: Cancel after typing
- **WHEN** the user types a value and then cancels
- **THEN** the sheet closes and the player's total is unchanged

## REMOVED Requirements

### Requirement: Change scores with steppers
**Reason**: Fixed steps take too many taps for games with large or irregular scores.
**Migration**: Tap the player card and enter the round score on the numpad.
