import React, { Component } from "react";
import "./MetalCard.css";

class MetalCard extends Component {
  render() {
    const { data, loading, error, onRetry, onClick } = this.props;

    if (loading) return <div className="card">Loading...</div>;

    if (error)
      return (
        <div className="card error">
          <p>{error}</p>
          <button onClick={onRetry}>Retry</button>
        </div>
      );

    return (
      <div className="card" onClick={onClick}>
        <h3>{data.name}</h3>
        <p>₹{data.price}</p>
        <p>{data.time}</p>
      </div>
    );
  }
}

export default MetalCard;