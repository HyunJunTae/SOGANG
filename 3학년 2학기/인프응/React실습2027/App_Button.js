
import React from 'react' ;
import ReactDOM from 'react-dom/client' ;

const ON = "on";
const OFF = "off" ;

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {name:OFF};
    this.toggleBtnName = this.toggleBtnName.bind(this);
  } 
  toggleBtnName() {
      let changedName ;
      if (this.state.name === ON) {
        changedName = OFF ;
        console.log( "ON") ;
      } else {
        changedName = ON ;
        console.log( "OFF") ;
      }
      this.setState({name:changedName} );
  }

  render() {
      return (
          <div>
              <button onClick={this.toggleBtnName}>
                {this.state.name}
              </button>
          </div>
      );
  }
}

export default App;