import React, {Component} from 'react';
import FacultyPanel from "./Panel/FacultyPanel";
import PropTypes from 'prop-types';

class Faculty extends Component {
    state = {
        isDetailsVisible: false,
    };

    onArrowClick = (visible) => {
        this.setState({
            isDetailsVisible: !visible,
        })
    };

    onFavoriteClick = (facultyId) => {
        localStorage.setItem(facultyId, facultyId);
    };

    checkFavorite = (facultyId) => {
        // TODO
    };

    render() {
        return(
            <FacultyPanel
                faculty={this.props.faculty}
                onFavoriteClick={this.onFavoriteClick}
                onArrowClick={this.onArrowClick}
                detailsVisible={this.state.isDetailsVisible}
            />
        )
    }
}

Faculty.propTypes = {
    faculty: PropTypes.string,
};

export default Faculty;