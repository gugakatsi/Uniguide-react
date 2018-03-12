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
                <div>
                    <SearchHeader
                        hasResult={true}
                    />
                    <SearchResultsPanel
                        onError={this.showEmptyError}
                        scoreUrl={scoreUrl}
                        facultyUrl={facultyUrl}
                    />
                </div>
            )
        } else {
            return(
                <div>
                    <SearchHeader
                        hasResult={false}
                    />
                    <SearchForm
                        onSuccess={this.generateUrl}
                        onError={this.showIdError}
                    />
                </div>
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

    showEmptyError = () => {
        this.setState({
            errorMessage: facultyEmptyError,
            errorVisible: true,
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
                {
                    this.displayContent()
                }
                <ErrorModal
                    visible={this.state.closeError}
                    onClose={this.onErrorClose}
                    problemTitle={"დაფიქსირდა შეცდომა"}
                    problemContent={this.state.errorMessage}
                />
            </div>
        )
    }
}

export default SearchFaculty;