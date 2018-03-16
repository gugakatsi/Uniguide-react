import React, {Component} from 'react';
import PropTypes from 'prop-types';
import './SearchResultsPanel.css';
import Faculty from "../../../components/Faculty/Faculty";
import TableHeader from "./TableHeader/TableHeader";
import LoadingIndicator from "../../../components/LoadingIndicator/LoadingIndicator";

class SearchResultsPanel extends Component {
    state = {
        faculty: undefined,
        scores: [],
        loading: true,
        scoresEmpty: false,
    };

    handleData = (responses) => {
        if (responses[1] == null) {
            this.props.onError(false)
        } else {
            this.handleFacultyData(responses[1]);
            this.handleScoreData(responses[0]);
        }
    };

    handleScoreData = (data) => {
        alert(data);
        if (data.length === 0) {
            this.setState({
                loading: false,
                scoresEmpty: true,
            })
        } else {
            this.setState({
                loading: false,
                scores: data,
            })
        }
    };

    handleFacultyData = (data) => {
        this.setState({
            loading: false,
            faculty: data,
        })
    };

    handleError = (error) => {
        this.props.onError(false);
    };

    componentDidMount() {
        Promise.all([
            fetch(this.props.scoreUrl)
                .then(response => response.json()),
            fetch(this.props.facultyUrl)
                .then(response => response.json())
        ]).then(responses => {
            this.handleData(responses);
        }).catch(error => {
            this.handleError(error)
        });
    }

    render() {
        if (this.state.loading) {
            return(
                <div style={{marginTop: 50}}>
                    <LoadingIndicator />
                </div>
            )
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
                            {
                                this.state.scoresEmpty
                                    ?
                                    <h1>
                                        ფაკულტეტისთვის ქულები ვერ მოიძებნა
                                    </h1>
                                    :
                                    <TableHeader
                                        scores={this.state.scores}
                                    />
                            }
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