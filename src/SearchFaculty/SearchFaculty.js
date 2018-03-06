import React, { Component } from 'react';
import './SearchFaculty.css';
import Faculty from "../components/Faculty/Faculty";

class SearchFaculty extends Component {
    render() {
        return(
            <div style={{paddingLeft: 140}}>
                <h1> Up and down </h1>
                <ul>
                    {
                        Object.keys(localStorage).map((key, index) => {
                            return(
                                <Faculty
                                    key={index}
                                    faculty={JSON.parse(localStorage.getItem(key))}
                                />
                            )
                        })
                    }
                </ul>
            </div>
        )
    }
}

export default SearchFaculty;