# CUBE//OS

A next-generation interactive Rubik's Cube experience where solving, learning, AI, and visualization come together.

## Vision
CUBE//OS is being built as a visual cube laboratory—not just another cube simulator.

## Roadmap
- [ ] Core cube state engine
- [ ] Move notation and validation
- [ ] Scramble / undo / redo
- [ ] Interactive 3D cube
- [ ] Replay timeline and ghost solves
- [ ] X-ray/internal cube visualization
- [ ] Solver
- [ ] AI coaching
- [ ] Solve analytics and generative visualization

## Development
The 3D cube uses a tested integer quarter-turn model so the animated layer and its logical coordinates stay in sync. The current UI has scramble, undo and reset; the solver and replay roadmap items are not implemented.

Run the move tests with Node.js 22.18 or later:

```sh
npm test
```
