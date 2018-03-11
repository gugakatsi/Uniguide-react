import React, { Component } from 'react';
import './SearchFaculty.css';
import SearchHeader from "./Header/SearchHeader";

class SearchFaculty extends Component {
    render() {
        return(
            <div>
                <SearchHeader
                    hasResult={false}
                />
            </div>
        )
    }
}

export default SearchFaculty;