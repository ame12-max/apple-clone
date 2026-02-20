import React, { Component } from 'react'

 class StateExample extends Component {
constructor (){
 super();
 this.state ={
    count:0,
    status:"even"
}
}

increment = ()=>{
 this.setState({count: this.state.count + 1})
 
  this.setState((preventState) =>{
  if (preventState % 2 === 0)
   { return {status : "even"}}
  else {
    return  {status : "odd"}
  }
   

})
  console.log(this.state.status)
}
decrement = ()=>{
 this.setState(preventState =>({count: preventState.count - 1}))
  console.log(this.state.status)  

}
 
  render() {
    return (
     <>
     <h2>updating state</h2>
     <h3>Count : {this.state.count}</h3>
     <h3>Status : {this.state.status}</h3>
     <button onClick={this.increment}> Add 1</button>
     <button onClick={this.decrement}> Minus 1</button>
     
     </>
    )
  }
}

export default StateExample