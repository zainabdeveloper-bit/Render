import React, { Component } from 'react'
export class Render extends Component {
  // constructor(){
  //   super();
  //     this.state={
  //       dept:"CS"
      
  //   }
  // }
  render() {
    console.log("RENDER METHOD" ,this.props)
    return (
      <>
        <h2>Hello, Render Method\ Life Cycle METHOD</h2>
        <h3>hello, {this.props.data}</h3>
        {/* <h3>{this.state.dep}</h3>
        <button onClick={()=>this.setState({dep:"IT"})}></button> */}
      </>
    )
  }
}
export default Render
