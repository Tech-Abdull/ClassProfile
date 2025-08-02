// src/App.js

import React, { Component } from "react";
import "./App.css";

class App extends Component {
  constructor() {
    super();
    this.state = {
      person: {
        fullName: "Lionel Messi",
        bio: "Argentinian football legend. Plays for Inter Miami.",
        imgSrc: "https://upload.wikimedia.org/wikipedia/commons/8/80/Lionel_Messi_20180626.jpg",
        profession: "Professional Footballer",
      },
      shows: false,
      mountedTime: 0,
    };
    this.timer = null;
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        mountedTime: prevState.mountedTime + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  render() {
    const { person, shows, mountedTime } = this.state;

    return (
      <div className="App" style={{ textAlign: "center", marginTop: "50px" }}>
        <button onClick={this.toggleShow}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div style={{ marginTop: "20px" }}>
            <img
              src={person.imgSrc}
              alt="Profile"
              style={{ width: "200px", borderRadius: "10px" }}
            />
            <h2>{person.fullName}</h2>
            <p>{person.bio}</p>
            <h4>{person.profession}</h4>
          </div>
        )}

        <p style={{ marginTop: "30px" }}>
          Component mounted {mountedTime} second{mountedTime !== 1 && "s"} ago.
        </p>
      </div>
    );
  }
}

export default App;
