import React, { Component } from "react";
import "./DetailsScreen.css";

class DetailsScreen extends Component {
  state = {
    loading: true,
    data: null,
  };

  componentDidMount() {
    this.loadDetails();
  }

  loadDetails = () => {
    const { metal } = this.props.match.params;

    setTimeout(() => {
      this.setState({
        loading: false,
        data: {
          name: metal,
          price: 6000,
          open: 5900,
          close: 5950,
          date: new Date().toDateString(),
          time: new Date().toLocaleTimeString(),
        },
      });
    }, 1000);
  };

  render() {
    const { loading, data } = this.state;

    if (loading) {
      return <div className="details loading">Loading...</div>;
    }

    return (
      <div className="container">
        <div className="mobile">
          <h2 className="title">🌿 {data.name.toUpperCase()} Details</h2>

          <div className="card">
            <p><strong>Price:</strong> ₹{data.price}</p>
            <p><strong>Previous Open:</strong> ₹{data.open}</p>
            <p><strong>Previous Close:</strong> ₹{data.close}</p>
            <p><strong>Date:</strong> {data.date}</p>
            <p><strong>Time:</strong> {data.time}</p>
          </div>
        </div>
      </div>
    );
  }
}

export default DetailsScreen;