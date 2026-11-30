# Rubik's Cube solver

Kociemba two-phase solver for 3x3x3 scrambles, written for the make.fun bounty
`rubiks-cube-solver-01-run-20261129`.

`main.ts` reads `/input/<id>/cube.txt` (Kociemba facelet order) and writes
`/output/<id>/solution.txt`: a half-turn-metric move sequence that solves the cube.
The search is deterministic: phase 1 to the <U, D, R2, F2, L2, B2> subgroup, then phase 2
inside it, and it keeps searching for shorter solutions within a fixed node budget
(counted nodes, never the clock), so repeated runs write identical bytes.

Run locally on the kit's practice set:

```sh
MAKEFUN_INPUT_DIR=practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

Licence: MIT (see LICENSE). The cubie model and two-phase tables derive from cubejs 1.3.2;
see NOTICE.
