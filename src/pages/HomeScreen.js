import { Component } from "react";
import withRouter from "../components/withRouter"; 
import "./HomeScreen.css";

const metals = [
  { name: "Gold", price: 6000, time: "10:30 AM", img: "https://img.icons8.com/color/96/gold-bars.png" },
  { name: "Silver", price: 75, time: "10:31 AM", img: "https://img.icons8.com/fluency/96/silver-bars.png" },
  { name: "Platinum", price: 2500, time: "10:32 AM", img: "https://img.icons8.com/color/96/metal.png"},
  { name: "Palladium", price: 3000, time: "10:33 AM", img: "https://img.icons8.com/fluency/96/metal.png" }
];

class HomeScreen extends Component {

  handleClick = (name) => {
    this.props.history.push(`/details/${name.toLowerCase()}`);
  };

  render() {
    return (
      <div className="container">
        <div className="mobile">
          <h2 className="title"> Metal Prices</h2>

          <div className="grid">
            {metals.map((item) => (
              <div
                className="card"
                key={item.name}
                onClick={() => this.handleClick(item.name)}
              >
                <div className="icon">
                  <img src={item.img} alt={item.name} className="image" />
                </div>

                <p className="name">{item.name}</p>
                <hr />

                <p className="price">₹{item.price}</p>
                <hr />

                <p className="time">Updated: {item.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
}

export default withRouter(HomeScreen);