import navShown from '../../../../assets/svgs/app/carouselNav/navShown'
import popupShown from '../../../../assets/svgs/app/carouselNav/popupShown'

const ANNOTATION_TOGGLE_MAP = {
    [false]: navShown,
    [true]: popupShown,
}

export default ({ buttonOption }) => {
    return ANNOTATION_TOGGLE_MAP[buttonOption]
}
