import React, {Component} from 'react';
import PropTypes from 'prop-types';
import './SearchResultsPanel.css';
import FacultyPanel from "../../../components/Faculty/Panel/FacultyPanel";
import Faculty from "../../../components/Faculty/Faculty";
import TableHeader from "./TableHeader/TableHeader";
import ScoreRow from "./ScoreRow/ScoreRow";

class SearchResultsPanel extends Component {
    state = {
        faculty: undefined,
        scores: [],
        loading: true,
    };

    handleData = (data) => {
        this.setState({
            loading: false,
            scores: data,
        })
    };

    handleFacultyData = (data) => {
        this.setState({
            faculty: data,
        })
    };

    handleError = (error) => {
        this.setState({
            loading: false,
        });
        this.props.onError();
    };

    componentDidMount() {
        Promise.all([
            fetch(this.props.scoreUrl)
                .then(response => response.json()),
            fetch(this.props.facultyUrl)
                .then(response => response.json())
        ]).then(responses => {
            this.handleData(responses[0]);
            this.handleFacultyData(responses[1]);
        }).catch(error => {
            this.handleError(error)
        });
    }

    render() {
        if (this.state.loading) {
            return <h1> Loading... </h1>
        } else {
            return(
                <div>
                    <div className="container faculty-container">
                        {
                            this.state.faculty === undefined
                                ?
                                null
                                :
                                <Faculty
                                    faculty={this.state.faculty}
                                />
                        }
                    </div>
                    <div>
                        <div>
                            <TableHeader
                                scores={this.state.scores}
                            />
                        </div>
                    </div>
                </div>
            );
        }
    }
}

SearchResultsPanel.propTypes = {
    scoreUrl: PropTypes.string,
    facultyUrl: PropTypes.string,
    onError: PropTypes.func,
};

export default SearchResultsPanel;