import React from 'react';
import Faculty from "../../components/Faculty/Faculty";

const Favorites = () => {
    return(
        <div className="row">
            <div className="col-md-offset-1 col-md-10">
                {
                    Object.keys(localStorage).map((key, index) => {
                        return(
                            <div style={{backgroundColor: '#fff'}}>
                                <Faculty
                                    key={index}
                                    faculty={JSON.parse(localStorage.getItem(key))}
                                />
                            </div>
                        )
                    })
                }
            </div>
        </div>
    );
};

export default Favorites;