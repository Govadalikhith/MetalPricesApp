import React, { Component } from "react";
import { BrowserRouter, Switch, Route } from "react-router-dom";

import HomeScreen from "./pages/HomeScreen";
import DetailsScreen from "./pages/DetailsScreen";

class App extends Component {
  render() {
    return (
      <BrowserRouter>
        <Switch>
          <Route exact path="/" component={HomeScreen} />
          <Route path="/details/:metal" component={DetailsScreen} />
        </Switch>
      </BrowserRouter>
    );
  }
}

export default App;