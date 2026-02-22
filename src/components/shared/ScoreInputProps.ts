export interface ScoreInputProps {
  open: boolean;
  playerName: string;
  onSubmit: (delta: number) => void;
  onCancel: () => void;
}
