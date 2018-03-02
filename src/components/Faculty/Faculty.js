import React, {Component} from 'react';
import FacultyPanel from "./Panel/FacultyPanel";

class Faculty extends Component {
    state = {
        isDetailsVisible: false,
    };

    onArrowClick = (visible) => {
        this.setState({
            isDetailsVisible: !visible,
        })
    };

    onFavoriteClick = () => {

    };

    render() {
        return(
            <FacultyPanel
                onFavoriteClick={this.onFavoriteClick}
                onArrowClick={this.onArrowClick}
                detailsVisible={this.state.isDetailsVisible}
            />
        )
    }
}

export default Faculty;