import {
    BENNETT,
    CATHERINE,
} from '../../../../../../src/constants/scene/actors'
import { PIOUS } from '../../../../../../src/constants/scene/actors/bennett'
import { PUZZLED } from '../../../../../../src/constants/scene/actors/catherine'

export default {
    [BENNETT]: {
        [PIOUS]: {
            yIndex: 5,
            xPosition: 4,
        },
    },
    [CATHERINE]: {
        [PUZZLED]: {
            yIndex: 3,
            xPosition: 7,
            zOffset: -0.05,
        },
    },
}
