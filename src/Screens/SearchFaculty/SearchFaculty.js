import React, { Component } from 'react';
import './SearchFaculty.css';
import SearchHeader from "./Header/SearchHeader";
import SearchForm from "./SearchForm/SearchForm";
import ErrorModal from "../../components/modal/ErrorModal";
import SearchResultsPanel from "./SearchResults/SearchResultsPanel";

const facultyIdError = "პროგრამის კოდი უნდა იყო 7 ნიშნა";
const facultyEmptyError = "მსგავსი კოდით ქულები არ მოიძებნა";

class SearchFaculty extends Component {
    state = {
        errorMessage: facultyIdError,
        errorVisible: false,
        hasResult: false,
        scoreUrl: '',
        facultyUrl: '',
    };

    generateUrl = (id) => {
        const scoreUrl = `https://api-uniguide.herokuapp.com/v1/scores/${id}`;
        const facultyUrl = `https://api-uniguide.herokuapp.com/v1/faculties/${id}`;
        this.setState({
            hasResult: true,
            scoreUrl: scoreUrl,
            facultyUrl: facultyUrl,
        })
    };

    /*

     */
    displayContent = () => {
        const {
            hasResult,
            scoreUrl,
            facultyUrl
        } = this.state;

        if (hasResult) {
            return(
                <SearchResultsPanel
                    onError={this.showEmptyError}
                    scoreUrl={scoreUrl}
                    facultyUrl={facultyUrl}
                />
            )
        } else {
            return(
                <SearchForm
                    onSuccess={this.generateUrl}
                    onError={this.showIdError}
                />
            )
        }
    };


    /*
        Modal stuff
     */
    showIdError = () => {
        this.setState({
            errorMessage: facultyIdError,
            errorVisible: true,
        });
    };

    showEmptyError = (facultyExists) => {
        this.setState({
            errorMessage: facultyEmptyError,
            errorVisible: true,
            hasResult: facultyExists,
        });
    };

    closeError = () => {
        this.setState({
            errorVisible: false,
        })
    };

    render() {
        return(
            <div>
                <SearchHeader
                    hasResult={this.state.hasResult}
                    onClick={() => {
                        this.setState({
                            hasResult: false,
                        })
                    }}
                />
                {
                    this.displayContent()
                }
                <ErrorModal
                    visible={this.state.errorVisible}
                    onClose={this.closeError}
                    problemTitle={"დაფიქსირდა შეცდომა"}
                    problemContent={this.state.errorMessage}
                />
            </div>
        )
    }
}

export default SearchFaculty;