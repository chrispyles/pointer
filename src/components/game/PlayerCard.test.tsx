import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { PlayerCard } from './PlayerCard'

const PLAYER = { id: 'p1', name: 'Alice' }

function setup(props: Partial<Parameters<typeof PlayerCard>[0]> = {}) {
  const onScoreInput = jest.fn()
  render(
    <PlayerCard
      player={PLAYER}
      score={0}
      isLeader={false}
      onScoreInput={onScoreInput}
      {...props}
    />,
  )
  return { onScoreInput }
}

describe('PlayerCard', () => {
  it('renders the player name', () => {
    setup()
    expect(screen.getByText('Alice')).toBeInTheDocument()
  })

  it('renders the current score', () => {
    setup({ score: 42 })
    expect(screen.getByText('42')).toBeInTheDocument()
  })

  it('shows "tap to score" hint when not leader', () => {
    setup({ isLeader: false })
    expect(screen.getByText('tap to score')).toBeInTheDocument()
  })

  it('shows "Leader" badge when isLeader is true', () => {
    setup({ isLeader: true })
    expect(screen.getByText('Leader')).toBeInTheDocument()
  })

  it('does not show "tap to score" when player is leader', () => {
    setup({ isLeader: true })
    expect(screen.queryByText('tap to score')).not.toBeInTheDocument()
  })

  it('calls onScoreInput when the card is tapped', async () => {
    const { onScoreInput } = setup()
    await userEvent.click(screen.getByRole('button', { name: /Enter score for Alice/ }))
    expect(onScoreInput).toHaveBeenCalledTimes(1)
  })
})
