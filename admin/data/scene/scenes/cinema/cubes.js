import { CINEMA_KEY } from '../../../../../src/constants/scene/scenes'

import {
    DARK_ROOM_COLOUR as Z,
    PAVEMENT_COLOUR as V,
    ROOF_COLOUR as C,
    VELVET_FLOOR_COLOUR as F,
    CINEMA_EXTERIOR_COLOUR as X,
} from '../../../../../src/constants/scene/cubes/colours'

import { e, f, k } from '../../../../../src/constants/scene/cubes/zIndices'

export default {
    [CINEMA_KEY]: {
        ceiling: {
            hslaColours: [
                [Z],
                [C],
                [C, C, X, X, X, X, X, X, X, X, C],
                [X, X, X, C, C, C, C, C, C, X],
                [C],
            ],
            zIndices: [
                [0],
                [k],
                [f, f, 1, 1, e, e, e, e, 1, 1, f],
                [1, 1, 1, f, f, f, f, f, f, 1],
                [f],
            ],
        },
        floor: {
            hslaColours: [
                [X],
                [Z],
                [F],
                [F],
                [V, V, V, F, F, F, F, F, F, V],
            ],
            zIndices: [
                [0],
                [1],
            ],
        },
    },
}
