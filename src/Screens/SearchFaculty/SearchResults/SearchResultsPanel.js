import React, {Component} from 'react';
import PropTypes from 'prop-types';
import './SearchResultsPanel.css';
import FacultyPanel from "../../../components/Faculty/Panel/FacultyPanel";
import Faculty from "../../../components/Faculty/Faculty";

class SearchResultsPanel extends Component {
    state = {
        faculty: {},
        scores: [],
        loading: true,
    };

    handleData = (data) => {
        this.setState({
            loading: false,
            scores: data,
        })
    };

    componentDidMount() {
        fetch(this.props.url)
            .then(response => response.json())
            .then(data => this.handleData(data))
            .catch(error => alert(error))
    }

    render() {
        if (this.state.loading) {
            return <h1> Loading... </h1>
        } else {
            return(
                <div>
                    <div className="container">
                        <Faculty
                            faculty={this.state.faculty}
                        />
                    </div>
                    <div>
                        {
                            this.state.scores.map((score) => {

                            })
                        }
                    </div>
                </div>
            );
        }
    }
}

SearchResultsPanel.propTypes = {
    url: PropTypes.string,
    onError: PropTypes.func,
};

export default SearchResultsPanel;