import React from 'react'
import PropTypes from 'prop-types'
import cx from 'classnames'
import Aurora from '../Aurora'
import Thought from '../Thought'
import Cloud from '../Cloud'
import Rain from '../../../../src/components/Stage/Rain'
import { TIME_STAGE } from '../../../../src/constants/scene/sky'

const AdminSky = ({
    sceneSkyTime = TIME_STAGE,
    sceneSeason,
    isRaining = false,

}) => (
    <div
        {...{
            className: cx(
                'AdminSky',
            ),
        }}
    >
        <div
            {...{
                className: cx(
                    'TimeOfDay',
                    'TimeOfDay__space',
                    'Sky__filter',
                    'abF',
                    sceneSkyTime,
                ),
            }}
        />
        <div
            {...{
                className: cx(
                    'TimeOfDay',
                    'TimeOfDay__horizon',
                    'Sky__filter',
                    'abF',
                    sceneSkyTime,
                ),
            }}
        />
        <div
            {...{
                className: cx(
                    'Season',
                    'Season__space',
                    'Sky__filter',
                    'abF',
                    sceneSeason,
                ),
            }}
        />
        <div
            {...{
                className: cx(
                    'Season',
                    'Season__horizon',
                    'Sky__filter',
                    'abF',
                    sceneSeason,
                ),
            }}
        />
        <Cloud {...{ time: sceneSkyTime, season: sceneSeason }} />
        <Aurora {...{ season: sceneSeason }} />
        <Thought {...{ season: sceneSeason }} />
        {isRaining && (
            <Rain isRaining {...{ stageWidth: 200, stageHeight: 150 }} />
        )}
        <div
            {...{
                className: cx(
                    'AdminSky__text',
                    'font__text',
                    'textShadow__light',
                ),
            }}
        >
            <div>{`${sceneSkyTime === TIME_STAGE ? '' : `${sceneSkyTime} | `}${isRaining ? 'rain' : sceneSeason}`}</div>
        </div>
    </div>
)

AdminSky.propTypes = {
    sceneSkyTime: PropTypes.string,
    sceneSeason: PropTypes.string.isRequired,
    isRaining: PropTypes.bool,
}

export default AdminSky

