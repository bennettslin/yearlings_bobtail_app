import { PureComponent } from 'react'
import PropTypes from 'prop-types'
import { bindActionCreators } from 'redux'
import { connect } from 'react-redux'

import { updateSessionStore } from 'flux/session/action'

import {
    SHOWN,
    HIDDEN
} from 'constants/options'

class OverviewListener extends PureComponent {

    static propTypes = {
        // Through Redux.
        isSelectedLogue: PropTypes.bool.isRequired,
        selectedSongIndex: PropTypes.number.isRequired,
        selectedOverviewOption: PropTypes.string.isRequired,
        updateSessionStore: PropTypes.func.isRequired
    }

    componentDidUpdate(prevProps) {
        const
            { selectedSongIndex } = this.props,
            { selectedSongIndex: prevSongIndex } = prevProps

        if (selectedSongIndex !== prevSongIndex) {
            const {
                isSelectedLogue,
                selectedOverviewOption
            } = this.props

            // If just hidden, show overview when now in new song.
            if (!isSelectedLogue && selectedOverviewOption === HIDDEN) {
                this.props.updateSessionStore({
                    selectedOverviewOption: SHOWN
                })

            // If shown, hide when now in logue.
            } else if (isSelectedLogue && selectedOverviewOption === SHOWN) {
                this.props.updateSessionStore({
                    selectedOverviewOption: HIDDEN
                })
            }
        }
    }

    render() {
        return null
    }
}

const mapStateToProps = ({
    songStore: {
        isSelectedLogue,
        selectedSongIndex
    },
    sessionStore: { selectedOverviewOption }
}) => ({
    isSelectedLogue,
    selectedOverviewOption,
    selectedSongIndex
})

const bindDispatchToProps = (dispatch) => (
    bindActionCreators({
        updateSessionStore
    }, dispatch)
)

export default connect(mapStateToProps, bindDispatchToProps)(OverviewListener)
