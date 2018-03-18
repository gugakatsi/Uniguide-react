import React, {Component} from 'react';
import FacultyPanel from "./Panel/FacultyPanel";
import PropTypes from 'prop-types';

class Faculty extends Component {
    state = {
        isDetailsVisible: false,
        isFavorite: false,
    };

    onArrowClick = (visible) => {
        this.setState({
            isDetailsVisible: !visible,
        })
    };

    render() {
        return(
            <FacultyPanel
                faculty={this.props.faculty}
                isRemovable={this.props.isRemovable}
                onArrowClick={this.onArrowClick}
                detailsVisible={this.state.isDetailsVisible}
            />
        )
    }
}

Faculty.propTypes = {
    faculty: PropTypes.object,
    isRemovable: PropTypes.bool,
};

export default Faculty;