import React from 'react';
import BrowserRouter from "react-router-dom/es/BrowserRouter";
import Switch from "react-router-dom/es/Switch";
import Route from "react-router-dom/es/Route";
import ChooseSubjects from "../ChooseSubjects/ChooseSubjects";
import SearchFaculty from "../SearchFaculty/SearchFaculty";
import Navbar from "../components/Navbar/Navbar";

const Router = () => {
    return(
        <BrowserRouter>
            <div>
                <Switch>
                    <Route exact path='/' component={ChooseSubjects} />
                    <Route path="/search" component={SearchFaculty} />
                    <Route component={<h1> hey </h1>} />
                </ Switch>
            </div>
        </BrowserRouter>
    );
};

export default Router;
